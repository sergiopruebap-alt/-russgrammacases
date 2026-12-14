/* Perfiles de «Падежи·Trainer», como en Netflix: cada quien elige su perfil, con su nombre, su PIN de 4
   números y su avance en la nube. Una sola función (api/prof.js) atiende todo:
     GET                       estado del servicio   {ok, store, admin}
     POST  {a:'list'}          nombres de los perfiles, solo si el administrador activó la lista pública
     POST  {a:'create'}        crear perfil          name, pin, state (el avance que sube con el perfil, si hay)
     POST  {a:'login'}         entrar                name, pin
     POST  {a:'me'}            sesión actual         → {name, ver, at, state, adm} o {anon:true}
     POST  {a:'save'}          guardar el avance     ver (el último que se bajó), state; y con ellos, si los
                                                    hay, el uso medido por la app: tm (segundos), ans y hit
                                                    (respuestas y aciertos), pg (cómo va el nivel), day
     POST  {a:'pin'}           cambiar el PIN        old, pin
     POST  {a:'logout'}        salir
     POST  {a:'admin'}         administrador         op: list · pin (name, pin) · del (name) · public (val) ·
                                                    noadm (name) · backups (name) · restore (name, k). Se entra
                                                    con la clave (key) o con la sesión de un perfil que ya es
                                                    administrador; con la clave y claim:1 desde una sesión, ese
                                                    perfil pasa a serlo para siempre

   El PIN no se guarda: solo un derivado lento (scrypt con sal). La sesión va en una cookie HttpOnly.
   El avance es un objeto JSON que el servidor casi no interpreta (solo lo combina y cuenta sus palabras, para
   el panel). Para que dos dispositivos no se pisen, cada guardado se COMBINA con lo que ya había
   (lib/merge.js): de cada palabra se queda la copia que la vio más recientemente, así lo guardado en un
   teléfono y lo guardado en un ordenador se suman y nada se pierde. Si la combinación le aportó algo al
   dispositivo que guarda, se le devuelve en «state» para que lo incorpore.
   Copias de seguridad: una al día por perfil, durante BAK_DAYS, que el administrador puede restaurar. */
import crypto from 'node:crypto';
import { store, persistent, StoreError } from './store.js';
import { mergeStates } from './merge.js';

const MAX_STATE = 300 * 1024;       // tamaño máximo del avance guardado, en caracteres
const SESS_DAYS = 180;              // la sesión dura 180 días sin usarse
const TRY_MAX = 5, TRY_WIN = 900;   // 5 PIN equivocados en 15 min …
const LOCK_SEC = 600;               // … y toca esperar 10 min
const IP_CREATE = 30;               // perfiles nuevos al día desde una misma conexión
const IP_FAIL = 40;                 // intentos fallidos en 15 min desde una misma conexión
const ADM_FAIL = 10;                // claves de administrador equivocadas en 15 min desde una misma conexión
const ADM_MIN = 8;                  // longitud mínima de la clave de administrador
const MAX_TM = 86400;               // segundos de uso que caben en un parte (un día, como mucho)
const MAX_ANS = 5000;               // respuestas que caben en un parte
const KEEP_DAYS = 60;               // días de actividad que se guardan por perfil
const DAY_MS = 864e5, DAY_OK = /^\d{4}-\d{2}-\d{2}$/;
const SCRYPT = { N: 16384, r: 8, p: 1 };
const NAME_OK = /^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} ._-]{1,23}$/u;
const PIN_OK = /^[0-9]{4}$/;
const NO_SALT = '00000000000000000000000000000000';
const ADMIN = process.env.ADMIN_KEY || '';

const norm = s => String(s || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
const num = x => (typeof x === 'number' && isFinite(x)) ? x : 0;
const derive = (pin, salt) => new Promise((res, rej) => crypto.scrypt(pin, salt, 64, SCRYPT, (e, k) => (e ? rej(e) : res(k))));
const same = (a, b) => { try { return crypto.timingSafeEqual(a, Buffer.from(String(b), 'hex')); } catch (e) { return false; } };
const sha256 = s => crypto.createHash('sha256').update(String(s)).digest();
const adminOk = key => ADMIN.length >= ADM_MIN && typeof key === 'string' && crypto.timingSafeEqual(sha256(key), sha256(ADMIN));
const read = async n => { const raw = await store.get('u:' + n); return raw ? JSON.parse(raw) : null; };
const write = (n, rec) => store.set('u:' + n, JSON.stringify(rec));
/* contador con caducidad: devuelve el valor tras sumar uno */
const bump = async (k, win) => { const v = await store.incr(k); if (v === 1) await store.expire(k, win); return v; };
/* de la conexión solo se guarda una huella irreversible, para los límites */
const ipKey = req => 'ip:' + crypto.createHash('sha256').update((req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'local').digest('hex').slice(0, 16);

const json = (status, body, headers) => new Response(JSON.stringify(body), { status, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, headers) });
const fail = (status, error, extra) => json(status, Object.assign({ error }, extra || {}));
/* solo se aceptan peticiones de la propia web (con SameSite=Lax la cookie ya no viaja a otros sitios) */
function sameOrigin(req) {
  const o = req.headers.get('origin'); if (!o) return true;
  try { const host = req.headers.get('x-forwarded-host') || req.headers.get('host'); return !host || new URL(o).host === host.split(',')[0].trim(); } catch (e) { return false; }
}
async function body(req) {
  const raw = await req.text();
  if (raw.length > MAX_STATE + 8192) throw { status: 413, error: 'big' };
  let b; try { b = JSON.parse(raw); } catch (e) { throw { status: 400, error: 'json' }; }
  if (!b || typeof b !== 'object' || Array.isArray(b)) throw { status: 400, error: 'json' };
  return b;
}
function stateOk(s) {
  if (s === undefined || s === null) return null;
  let text; try { text = JSON.stringify(s); } catch (e) { text = ''; }
  if (typeof s !== 'object' || Array.isArray(s) || !text) throw { status: 400, error: 'state' };
  if (text.length > MAX_STATE) throw { status: 413, error: 'big' };
  return JSON.parse(text);
}
function creds(b) {
  const disp = String(b.name || '').normalize('NFC').trim().replace(/\s+/g, ' '), pin = String(b.pin || '');
  if (!NAME_OK.test(disp)) throw { status: 400, error: 'name' };
  if (!PIN_OK.test(pin)) throw { status: 400, error: 'pin' };
  return { disp, n: norm(disp), pin };
}
const cookie = req => (/^(?:.*;\s*)?kp=([0-9a-f]{64})(?:;|$)/.exec(req.headers.get('cookie') || '') || [])[1] || null;
const cookieHeader = (req, token) => 'kp=' + token + '; Path=/; Max-Age=' + (token ? SESS_DAYS * 86400 : 0) + '; HttpOnly; SameSite=Lax' + (new URL(req.url).protocol === 'https:' ? '; Secure' : '');
async function session(req, n) {
  const token = crypto.randomBytes(32).toString('hex');
  await store.set('s:' + token, n, SESS_DAYS * 86400);
  return { 'Set-Cookie': cookieHeader(req, token) };
}
/* el perfil de la sesión: {token, n, rec} o null */
async function who(req) {
  const t = cookie(req); if (!t) return null;
  const n = await store.get('s:' + t); if (!n) return null;
  const rec = await read(n); return rec ? { t, n, rec } : null;
}
/* un bloqueo por intentos sigue vigente */
async function locked(n) {
  const wait = await store.ttl('l:' + n);
  if (wait > 0) throw { status: 429, error: 'locked', wait: Math.max(1, Math.ceil(wait / 60)) };
}
/* un PIN malo cuenta: por perfil y por conexión */
async function miss(n, req) {
  const k = await bump('a:' + n, TRY_WIN);
  if (k >= TRY_MAX) {
    await store.set('l:' + n, '1', LOCK_SEC); await store.del('a:' + n);
    throw { status: 429, error: 'locked', wait: Math.ceil(LOCK_SEC / 60) };
  }
  if ((await bump(ipKey(req) + ':f', TRY_WIN)) > IP_FAIL) throw { status: 429, error: 'locked', wait: Math.ceil(TRY_WIN / 60) };
  return fail(401, 'bad', { left: TRY_MAX - k });
}
/* todos los perfiles, por nombre */
async function allProfiles() {
  const ns = (await store.smembers('p') || []).filter(Boolean);
  if (!ns.length) return [];
  const recs = await store.mget(ns.map(n => 'u:' + n));
  return recs.map(r => { try { return r ? JSON.parse(r) : null; } catch (e) { return null; } }).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name));
}
const isPublic = async () => (await store.get('cfg:public')) === '1';
const wordsOf = s => (s && s.mem && typeof s.mem === 'object' ? Object.keys(s.mem).length : 0);
/* ── copias de seguridad: una al día por perfil ──
   Antes del primer guardado de cada día se guarda cómo estaba el avance (es decir, como quedó el día anterior)
   y caduca a los BAK_DAYS. La lista de copias va en la ficha del perfil (rec.h: {k, at, words}) y el contenido
   en h:<perfil>:<clave>: así cuesta una orden al día por perfil, no una por guardado. Al restaurar, el avance
   que había también se guarda (clave «r» + fecha), así que restaurar se puede deshacer. */
const BAK_DAYS = 30, BAK_KEY = /^\w{4,24}$/;
const sizeOf = s => { try { return JSON.stringify(s).length; } catch (e) { return Infinity; } };
async function putCopy(n, rec, k) {
  if (!rec.state) return;
  if (!(await store.setNXex('h:' + n + ':' + k, JSON.stringify({ at: rec.at || 0, state: rec.state }), (BAK_DAYS + 2) * 86400))) return;
  rec.h = (Array.isArray(rec.h) ? rec.h : []).filter(x => x && x.k !== k).concat({ k, at: rec.at || 0, words: wordsOf(rec.state) }).slice(-(BAK_DAYS + 12));
}
async function backup(n, rec, now) {
  if (!rec.state) return;   // un perfil sin avance todavía no tiene nada que copiar (ni se da el día por hecho)
  const day = new Date(now).toISOString().slice(0, 10).replace(/-/g, '');
  if (rec.hday === day) return;
  await putCopy(n, rec, day);
  rec.hday = day;
  rec.h = (Array.isArray(rec.h) ? rec.h : []).filter(x => x && typeof x.k === 'string' && now - copyTime(x) < (BAK_DAYS + 1) * 864e5);   // fuera las caducadas
}
/* cuándo se hizo una copia: las diarias llevan la fecha (aaaammdd) y las de antes de restaurar, «r» y la hora */
const copyTime = x => /^\d{8}$/.test(x.k) ? Date.UTC(+x.k.slice(0, 4), +x.k.slice(4, 6) - 1, +x.k.slice(6, 8)) : +String(x.k).slice(1) || 0;
/* ── uso medido por la app: cuánto tiempo, cuántas respuestas y cómo va el nivel, por días ──
   Cada guardado puede traer tm (segundos de uso desde el último parte), ans y hit (respuestas y aciertos) y
   pg (lecciones superadas, estrellas y palabras del nivel). El día lo pone el dispositivo, que es el que sabe
   la fecha local; se guardan los últimos días para que el administrador vea si hay mejora. */
const utcDay = t => new Date(t).toISOString().slice(0, 10);
const dayMs = k => Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10));
const cnt = (v, max) => (Number.isInteger(v) && v >= 0 && v <= max ? v : 0);
function pgOk(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p)) return null;
  const o = { lv: p.lv === 'b1' ? 'b1' : 'a1' };
  for (const k of ['L', 'T', 'S', 'W', 'F', 'TW']) o[k] = cnt(p[k], 1e6);
  return o;
}
/* suma el parte a lo ya guardado en el perfil; devuelve false si no traía nada */
function track(rec, b, now) {
  const tm = cnt(b.tm, MAX_TM), a = cnt(b.ans, MAX_ANS), c = Math.min(a, cnt(b.hit, MAX_ANS)), pg = pgOk(b.pg);
  if (!tm && !a && !pg) return false;
  let day = typeof b.day === 'string' && DAY_OK.test(b.day) ? b.day : utcDay(now);
  const age = (dayMs(day) - now) / DAY_MS;
  if (!(age <= 2 && age >= -KEEP_DAYS)) day = utcDay(now);   /* solo fechas de hoy en los últimos 60 días, o de mañana */
  const st = rec.st || (rec.st = { tm: 0, A: 0, C: 0, dd: 0, at: 0, pg: null, d: {} });
  const d = st.d[day] || (st.d[day] = { t: 0, a: 0, c: 0 });
  if ((tm || a) && !d.t && !d.a) st.dd++;   /* un día más de práctica */
  st.tm += tm; st.A += a; st.C += c; d.t += tm; d.a += a; d.c += c;
  if (pg) { st.pg = pg; d.p = pg; }
  if (tm || a) st.at = now;
  const ks = Object.keys(st.d);
  if (ks.length > KEEP_DAYS + 10) { ks.sort().slice(0, ks.length - KEEP_DAYS).forEach(k => delete st.d[k]); }
  return true;
}
/* lo esencial de la actividad de un perfil, listo para pintar: sus últimos 14 días, su última semana y la
   anterior, y cuánto cambió el avance respecto a 7 días antes de su último día */
function brief(st) {
  const ks = Object.keys(st.d || {}).sort(); if (!ks.length) return null;
  const t0 = dayMs(ks[ks.length - 1]), at = i => utcDay(t0 + i * DAY_MS), day = k => st.d[k] || { t: 0, a: 0, c: 0 };
  const win = f => { const o = { t: 0, a: 0, c: 0 }; for (let i = f; i < f + 7; i++) { const x = day(at(i)); o.t += x.t || 0; o.a += x.a || 0; o.c += x.c || 0; } return o; };
  const days = []; for (let i = -13; i <= 0; i++) { const k = at(i), x = day(k); days.push({ k, t: x.t || 0, a: x.a || 0, c: x.c || 0 }); }
  /* con qué se compara: cómo iba 7 días antes de su último día; si todavía no hay, el primer día con datos */
  let ref = null;
  for (let i = -7; i >= -13 && !ref; i--) if (day(at(i)).p) ref = day(at(i)).p;
  for (let i = 0; i < ks.length - 1 && !ref; i++) if (st.d[ks[i]].p) ref = st.d[ks[i]].p;
  const pg = st.pg || null, dl = pg && ref ? { L: pg.L - ref.L, S: pg.S - ref.S, W: pg.W - ref.W, F: pg.F - ref.F } : null;
  return { tm: st.tm, A: st.A, C: st.C, dd: st.dd, seen: st.at || 0, pg, days, w1: win(-6), w2: win(-13), dl };
}

async function list() {
  if (!(await isPublic())) return json(200, { profiles: [] });
  return json(200, { profiles: (await allProfiles()).map(r => r.name) });
}

async function create(req, b) {
  const { disp, n, pin } = creds(b);
  const state = stateOk(b.state);
  if ((await bump(ipKey(req) + ':c', 86400)) > IP_CREATE) throw { status: 429, error: 'many' };
  const salt = crypto.randomBytes(16).toString('hex'), hash = (await derive(pin, salt)).toString('hex');
  const rec = { n, name: disp, salt, hash, ver: state ? 1 : 0, at: Date.now(), state };
  if (!(await store.setNX('u:' + n, JSON.stringify(rec)))) throw { status: 409, error: 'taken' };
  await store.sadd('p', n);
  return json(200, { name: disp, ver: rec.ver, at: rec.at }, await session(req, n));
}

async function login(req, b) {
  const { n, pin } = creds(b);
  await locked(n);
  const rec = await read(n);
  /* se calcula el derivado aunque el nombre no exista: el tiempo de respuesta no delata si el perfil existe */
  const key = await derive(pin, rec ? rec.salt : NO_SALT), ok = !!rec && same(key, rec.hash);
  if (ok) {
    await store.del('a:' + n);
    return json(200, { name: rec.name, ver: rec.ver, at: rec.at, state: rec.state || null, adm: !!rec.adm }, await session(req, n));
  }
  return miss(n, req);
}

async function me(req) {
  const w = await who(req); if (!w) return json(200, { anon: true });
  await store.expire('s:' + w.t, SESS_DAYS * 86400);
  return json(200, { name: w.rec.name, ver: w.rec.ver, at: w.rec.at, state: w.rec.state || null, adm: !!w.rec.adm });
}

/* Guardar. Un dispositivo con una versión vieja ya no se rechaza: su avance se combina con el que había y así
   no se pierde lo de ninguno. Si la combinación le aportó algo que ese dispositivo no tenía, se le devuelve en
   «state» para que lo incorpore.
   El servidor no se fía de que los dispositivos se enteren de un reinicio: la ficha recuerda la fecha del
   último (rec.rst) y descarta siempre lo anterior; rec.rstX es el último que el administrador deshizo al
   restaurar una copia, para que el dispositivo que reinició no lo vuelva a aplicar. */
async function save(req, b) {
  const w = await who(req); if (!w) throw { status: 401, error: 'anon' };
  if (!Number.isInteger(b.ver) || b.ver < 0) throw { status: 400, error: 'ver' };
  const state = stateOk(b.state), n = w.n, now = Date.now(), incoming = num(state.rst);
  for (let tries = 0; ; tries++) {
    const rec = tries ? await read(n) : w.rec; if (!rec) throw { status: 401, error: 'anon' };
    await backup(n, rec, now);
    const rst = incoming > num(rec.rstX) ? Math.max(incoming, num(rec.rst)) : num(rec.rst);
    const m = rec.state ? mergeStates(state, rec.state, { rst }) : { state, took: 0 };
    /* si la combinación aportó algo, mira si entró otro guardado mientras tanto y, en ese caso, repite */
    const cur = m.took > 0 && tries < 2 ? await read(n) : null;
    if (cur && cur.ver !== rec.ver) continue;
    let out = m.state;
    if (sizeOf(out) > MAX_STATE) out = state;   // no cabe la combinación: se queda con lo que trae el dispositivo
    out.rst = rst;
    const merged = m.took > 0 || rst > incoming;   // a este dispositivo le faltaba algo
    rec.state = out; rec.ver += 1; rec.at = now; rec.rst = rst;
    track(rec, b, now);
    await write(n, rec);
    await store.expire('s:' + w.t, SESS_DAYS * 86400);
    return json(200, Object.assign({ ver: rec.ver, at: rec.at }, merged && out === m.state ? { merged: 1, state: out } : {}));
  }
}

/* el propio usuario cambia su PIN: hace falta el actual */
async function pin(req, b) {
  const w = await who(req); if (!w) throw { status: 401, error: 'anon' };
  await locked(w.n);
  const next = String(b.pin || '');
  if (!PIN_OK.test(next)) throw { status: 400, error: 'pin' };
  if (!same(await derive(String(b.old || ''), w.rec.salt), w.rec.hash)) return miss(w.n, req);
  w.rec.salt = crypto.randomBytes(16).toString('hex'); w.rec.hash = (await derive(next, w.rec.salt)).toString('hex');
  await write(w.n, w.rec); await store.del('a:' + w.n);
  return json(200, { ok: true });
}

async function logout(req) {
  const t = cookie(req); if (t) await store.del('s:' + t);
  return json(200, { ok: true }, { 'Set-Cookie': cookieHeader(req, '') });
}

/* el panel de administrador se entra de dos maneras: con la clave de la variable ADMIN_KEY, o con la sesión
   de un perfil que ya es administrador. Quien entra con la clave desde su propio perfil (claim) lo convierte
   en administrador permanente: desde ahí entra con su sesión, sin clave. */
async function admin(req, b) {
  const w = await who(req), own = !!(w && w.rec.adm), key = adminOk(b.key);
  if (!own) {
    const ip = ipKey(req) + ':adm', fails = +(await store.get(ip) || 0);
    if (fails > ADM_FAIL) throw { status: 429, error: 'locked', wait: Math.max(1, Math.ceil((await store.ttl(ip)) / 60)) };   // con la conexión bloqueada no se prueba ni la clave buena
    if (!key) {
      if ((await bump(ip, TRY_WIN)) > ADM_FAIL) throw { status: 429, error: 'locked', wait: Math.ceil(TRY_WIN / 60) };
      return fail(403, 'noadmin');
    }
    await store.del(ip);
  } else if (key) await store.del(ipKey(req) + ':adm');
  if (b.claim === 1 && key && w && !w.rec.adm) { w.rec.adm = 1; await write(w.n, w.rec); }
  const isAdm = !!(w && w.rec.adm);
  if (b.op === 'list') {
    const ps = (await allProfiles()).map(r => Object.assign({ name: r.name, at: r.at, adm: !!r.adm, words: wordsOf(r.state), baks: Array.isArray(r.h) ? r.h.length : 0 }, r.st ? { st: brief(r.st) } : {}));
    return json(200, { profiles: ps, public: await isPublic(), adm: isAdm });
  }
  if (b.op === 'noadm') {
    const n = norm(b.name), rec = n ? await read(n) : null;
    if (!rec) throw { status: 404, error: 'nofile' };
    if (rec.adm) { delete rec.adm; await write(n, rec); }
    return json(200, { ok: true });
  }
  if (b.op === 'pin') {
    const n = norm(b.name), next = String(b.pin || ''), rec = n ? await read(n) : null;
    if (!rec) throw { status: 404, error: 'nofile' };
    if (!PIN_OK.test(next)) throw { status: 400, error: 'pin' };
    rec.salt = crypto.randomBytes(16).toString('hex'); rec.hash = (await derive(next, rec.salt)).toString('hex');
    await write(n, rec); await store.del('a:' + n); await store.del('l:' + n);   // renueva y quita el bloqueo
    return json(200, { ok: true });
  }
  if (b.op === 'backups') {
    const n = norm(b.name), rec = n ? await read(n) : null;
    if (!rec) throw { status: 404, error: 'nofile' };
    return json(200, { ok: true, name: rec.name, days: (Array.isArray(rec.h) ? rec.h : []).filter(x => x && typeof x.k === 'string').reverse() });
  }
  if (b.op === 'restore') {
    const n = norm(b.name), rec = n ? await read(n) : null, k = String(b.k || '');
    if (!rec) throw { status: 404, error: 'nofile' };
    if (!BAK_KEY.test(k)) throw { status: 400, error: 'action' };
    let snap = null; try { snap = JSON.parse(await store.get('h:' + n + ':' + k)); } catch (e) {}
    if (!snap || typeof snap !== 'object' || !snap.state || typeof snap.state !== 'object') throw { status: 404, error: 'gone' };
    const now = Date.now();
    await putCopy(n, rec, 'r' + now);                       /* el avance actual también queda en copias */
    rec.rstX = num(rec.rst) || num(rec.rstX); rec.rst = 0;  /* deshace el último reinicio: lo restaurado no se descarta */
    rec.state = mergeStates(rec.state || {}, snap.state, { rst: 0 }).state; rec.state.rst = 0; rec.state.own = rec.name;
    rec.ver += 1; rec.at = now;
    await write(n, rec);
    return json(200, { ok: true, words: wordsOf(rec.state) });
  }
  if (b.op === 'del') {
    const n = norm(b.name), rec = n ? await read(n) : null;
    if (!rec) throw { status: 404, error: 'nofile' };
    await store.del('u:' + n); await store.srem('p', n); await store.del('a:' + n); await store.del('l:' + n);
    for (const x of (Array.isArray(rec.h) ? rec.h : [])) if (x && typeof x.k === 'string') await store.del('h:' + n + ':' + x.k);
    return json(200, { ok: true });
  }
  if (b.op === 'public') {
    if (b.val) await store.set('cfg:public', '1'); else await store.del('cfg:public');
    return json(200, { ok: true, public: !!b.val });
  }
  throw { status: 400, error: 'action' };
}

export async function handle(request) {
  try {
    const p = new URL(request.url).pathname;
    if (p !== '/api/prof' && p !== '/api/prof/') return fail(404, 'nofunc');
    if (request.method === 'GET' || request.method === 'HEAD') return json(200, { ok: true, store: persistent, admin: ADMIN.length >= ADM_MIN });
    if (request.method !== 'POST') return fail(405, 'method');
    if (!sameOrigin(request)) return fail(403, 'origin');
    const b = await body(request);
    switch (b.a) {
      case 'list': return await list();
      case 'create': return await create(request, b);
      case 'login': return await login(request, b);
      case 'me': return await me(request);
      case 'save': return await save(request, b);
      case 'pin': return await pin(request, b);
      case 'logout': return await logout(request);
      case 'admin': return await admin(request, b);
      default: return fail(400, 'action');
    }
  } catch (e) {
    if (e && e.status) return fail(e.status, e.error, { left: e.left, wait: e.wait });
    if (e instanceof StoreError) { console.error('perfil: base de datos:', e.message); return fail(503, 'store'); }
    console.error('perfil:', (e && e.stack) || e);
    return fail(500, 'server');
  }
}
