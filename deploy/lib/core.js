/* Perfiles de «Падежи·Trainer», como en Netflix: cada quien elige su perfil, con su nombre, su PIN de 4
   números y su avance en la nube. Una sola función (api/prof.js) atiende todo:
     GET                       estado del servicio   {ok, store, admin}
     POST  {a:'list'}          nombres de los perfiles, solo si el administrador activó la lista pública
     POST  {a:'create'}        crear perfil          name, pin, state (el avance que sube con el perfil, si hay)
     POST  {a:'login'}         entrar                name, pin
     POST  {a:'me'}            sesión actual         → {name, ver, at, state} o {anon:true}
     POST  {a:'save'}          guardar el avance     ver (el último que se bajó), state
     POST  {a:'pin'}           cambiar el PIN        old, pin
     POST  {a:'logout'}        salir
     POST  {a:'admin'}         administrador         key y op: list · pin (name, pin) · del (name) · public (val)
   El PIN no se guarda: solo un derivado lento (scrypt con sal). La sesión va en una cookie HttpOnly.
   El avance es un objeto JSON que el servidor no interpreta: así las versiones futuras de la app pueden
   cambiar su forma sin tocar esto. Para que no se pisen dos dispositivos, cada guardado lleva el número de
   versión que vio el que guarda; si la nube ya va por otro, se rechaza (409) y la app decide. */
import crypto from 'node:crypto';
import { store, persistent, StoreError } from './store.js';

const MAX_STATE = 300 * 1024;       // tamaño máximo del avance guardado, en caracteres
const SESS_DAYS = 180;              // la sesión dura 180 días sin usarse
const TRY_MAX = 5, TRY_WIN = 900;   // 5 PIN equivocados en 15 min …
const LOCK_SEC = 600;               // … y toca esperar 10 min
const IP_CREATE = 30;               // perfiles nuevos al día desde una misma conexión
const IP_FAIL = 40;                 // intentos fallidos en 15 min desde una misma conexión
const ADM_FAIL = 10;                // claves de administrador equivocadas en 15 min desde una misma conexión
const ADM_MIN = 8;                  // longitud mínima de la clave de administrador
const SCRYPT = { N: 16384, r: 8, p: 1 };
const NAME_OK = /^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} ._-]{1,23}$/u;
const PIN_OK = /^[0-9]{4}$/;
const NO_SALT = '00000000000000000000000000000000';
const ADMIN = process.env.ADMIN_KEY || '';

const norm = s => String(s || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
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
    return json(200, { name: rec.name, ver: rec.ver, at: rec.at, state: rec.state || null }, await session(req, n));
  }
  return miss(n, req);
}

async function me(req) {
  const w = await who(req); if (!w) return json(200, { anon: true });
  await store.expire('s:' + w.t, SESS_DAYS * 86400);
  return json(200, { name: w.rec.name, ver: w.rec.ver, at: w.rec.at, state: w.rec.state || null });
}

async function save(req, b) {
  const w = await who(req); if (!w) throw { status: 401, error: 'anon' };
  if (!Number.isInteger(b.ver) || b.ver < 0) throw { status: 400, error: 'ver' };
  const state = stateOk(b.state), rec = w.rec;
  if (rec.ver !== b.ver) return fail(409, 'stale', { ver: rec.ver, at: rec.at, state: rec.state || null });
  rec.state = state; rec.ver += 1; rec.at = Date.now();
  await write(w.n, rec);
  await store.expire('s:' + w.t, SESS_DAYS * 86400);
  return json(200, { ver: rec.ver, at: rec.at });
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

/* la clave de administrador va en la variable ADMIN_KEY: ve todos los perfiles, renueva PINes olvidados,
   borra perfiles y decide si al entrar se ve la lista de todos */
async function admin(req, b) {
  const ip = ipKey(req) + ':adm', fails = +(await store.get(ip) || 0);
  if (fails > ADM_FAIL) throw { status: 429, error: 'locked', wait: Math.max(1, Math.ceil((await store.ttl(ip)) / 60)) };   // con la conexión bloqueada no se prueba ni la clave buena
  if (!adminOk(b.key)) {
    if ((await bump(ip, TRY_WIN)) > ADM_FAIL) throw { status: 429, error: 'locked', wait: Math.ceil(TRY_WIN / 60) };
    return fail(403, 'noadmin');
  }
  await store.del(ip);
  if (b.op === 'list') {
    const ps = (await allProfiles()).map(r => ({ name: r.name, at: r.at, words: r.state && r.state.mem && typeof r.state.mem === 'object' ? Object.keys(r.state.mem).length : 0 }));
    return json(200, { profiles: ps, public: await isPublic() });
  }
  if (b.op === 'pin') {
    const n = norm(b.name), next = String(b.pin || ''), rec = n ? await read(n) : null;
    if (!rec) throw { status: 404, error: 'nofile' };
    if (!PIN_OK.test(next)) throw { status: 400, error: 'pin' };
    rec.salt = crypto.randomBytes(16).toString('hex'); rec.hash = (await derive(next, rec.salt)).toString('hex');
    await write(n, rec); await store.del('a:' + n); await store.del('l:' + n);   // renueva y quita el bloqueo
    return json(200, { ok: true });
  }
  if (b.op === 'del') {
    const n = norm(b.name), rec = n ? await read(n) : null;
    if (!rec) throw { status: 404, error: 'nofile' };
    await store.del('u:' + n); await store.srem('p', n); await store.del('a:' + n); await store.del('l:' + n);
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
