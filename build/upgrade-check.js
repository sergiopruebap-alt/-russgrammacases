// De un solo uso (2026-12-14): ¿los perfiles creados por el servidor que estuvo publicado HASTA hoy se ven igual
// en «Cómo van» con el servidor nuevo y siguen guardando? Toma el código publicado desde git (commit c447188),
// crea usuarios con él, pasa sus datos al servidor nuevo y compara. Uso: node build/upgrade-check.js
const { execFileSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url');
process.env.KALINKA_LOCAL = '1'; process.env.ADMIN_KEY = 'clave de pruebas';
const OLD = process.argv[2] || 'c447188', root = path.join(__dirname, '..');
const show = p => execFileSync('git', ['show', OLD + ':' + p], { cwd: root, maxBuffer: 64 * 1024 * 1024 });
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kalinka-upgrade-'));
const put = (sub, files) => { const d = path.join(dir, sub); fs.mkdirSync(d, { recursive: true }); files.forEach(([n, c]) => fs.writeFileSync(path.join(d, n), c)); return pathToFileURL(path.join(d, 'core.js')).href; };
const oldUrl = put('old', [['core.js', show('deploy/lib/core.js')], ['store.js', show('deploy/lib/store.js')]]);
const newUrl = put('new', [['core.js', fs.readFileSync(path.join(root, 'deploy/lib/core.js'))], ['store.js', fs.readFileSync(path.join(root, 'deploy/lib/store.js'))], ['merge.js', fs.readFileSync(path.join(root, 'deploy/lib/merge.js'))]]);
const newStoreUrl = pathToFileURL(path.join(dir, 'new', 'store.js')).href;
const KEY = { 'Content-Type': 'application/json', 'x-forwarded-for': '9.9.9.9' };
let fails = 0;
const ok = (name, cond, detail) => { console.log((cond ? '  ok  ' : '  FALLA  ') + name + (cond ? '' : '  → ' + JSON.stringify(detail))); if (!cond) fails++; };
const call = async (handle, body, cookie, ip) => {
  const r = await handle(new Request('http://x/api/prof', { method: 'POST', headers: Object.assign({}, KEY, cookie ? { cookie } : {}, ip ? { 'x-forwarded-for': ip } : {}), body: JSON.stringify(body) }));
  const sc = r.headers.get('set-cookie'), j = await r.json();
  return { s: r.status, j, c: sc ? (/kp=([0-9a-f]{64})/.exec(sc) || [])[1] : null };
};
const day = i => new Date(Date.now() + i * 864e5).toISOString().slice(0, 10);
(async () => {
  const old = await import(oldUrl), cur = await import(newUrl), store = (await import(newStoreUrl)).store, oldStore = (await import(pathToFileURL(path.join(dir, 'old', 'store.js')).href)).store;
  /* 1) con el servidor de antes: dos usuarias con avance de varios días (como lo manda la app) y una administradora */
  const users = [['Ana', '1234', true, [[-6, 900, 30, 4, 60], [-3, 1800, 60, 9, 130], [-1, 600, 20, 11, 165]]], ['Boris', '2345', false, [[-2, 1200, 40, 3, 70]]]];
  const mem = {}; for (let k = 0; k < 80; k++) mem['a1.nom.' + (k % 9) + '.' + k] = { b: k % 3, d: Date.now() + 864e5, n: 2, x: 0, r: 0, s: 0, t: Date.now() };
  const state = { lvl: 'a1', mode: 'easy', lang: 'es', theme: 'dark', mem, rec: { 'a1.0': Array.from({ length: 10 }, () => ({ c: 1, f: 1 })) }, log: Array.from({ length: 40 }, () => ({ c: 1, f: 1 })), best: 5, last: { a1: 5, b1: -1 }, legacy: { a1: -1, b1: -1 }, fails: [], res: null, brk: null, own: null, rst: 0 };
  const ck = {};
  for (const [name, pin, adm, days] of users) {
    let r = await call(old.handle, { a: 'create', name, pin }); ck[name] = 'kp=' + r.c; let ver = r.j.ver || 0;
    for (const [k, [off, tm, ans, L, W]] of days.entries()) {
      r = await call(old.handle, Object.assign({ a: 'save', ver, state: JSON.parse(JSON.stringify(state)) }, { tm, ans, hit: Math.round(ans * .85), day: day(off), pg: { lv: 'a1', L, T: 57, S: L * 2, W, F: Math.round(W / 2), TW: 1180 } }), ck[name]);
      if (r.s !== 200) throw new Error('guardado antiguo rechazado ' + r.s + ' ' + JSON.stringify(r.j)); ver = r.j.ver;
    }
    if (adm) { r = await call(old.handle, Object.assign({ a: 'admin', op: 'list', claim: 1 }, { key: process.env.ADMIN_KEY }), ck[name]); if (!(r.s === 200 && r.j.adm)) throw new Error('no se pudo hacer administradora a Ana'); }
  }
  const oldList = await call(old.handle, Object.assign({ a: 'admin', op: 'list' }, { key: process.env.ADMIN_KEY }));
  const oldMe = await call(old.handle, { a: 'me' }, ck.Ana);
  console.log('servidor de antes (' + OLD + '): «Cómo van» → ' + JSON.stringify(oldList.j.profiles.map(p => ({ name: p.name, adm: p.adm, words: p.words, st: p.st && { tm: p.st.tm, A: p.st.A, dd: p.st.dd, pg: p.st.pg } }))));
  /* 2) se pasa todo lo guardado (misma base de datos) al servidor nuevo */
  const names = await oldStore.smembers('p');
  for (const n of names) { const v = await oldStore.get('u:' + n); await store.set('u:' + n, v); await store.sadd('p', n); }
  const moved = names.length;
  console.log('perfiles pasados al servidor nuevo: ' + moved);
  /* 3) con el servidor nuevo: el panel dice lo mismo, la administradora sigue siéndolo y los dos guardan */
  const newList = await call(cur.handle, Object.assign({ a: 'admin', op: 'list' }, { key: process.env.ADMIN_KEY }));
  ok('«Cómo van» carga con el servidor nuevo', newList.s === 200 && Array.isArray(newList.j.profiles), newList);
  ok('las tarjetas de avance son idénticas a las de antes', JSON.stringify(newList.j.profiles.map(p => [p.name, p.adm, p.words, p.st])) === JSON.stringify(oldList.j.profiles.map(p => [p.name, p.adm, p.words, p.st])), { antes: oldList.j.profiles, ahora: newList.j.profiles });
  /* las sesiones eran del servidor de antes: se vuelve a entrar */
  for (const [name, pin] of users) { const r = await call(cur.handle, { a: 'login', name, pin }); ck[name] = 'kp=' + r.c; ok(name + ' entra con su PIN', r.s === 200 && !!r.c, r); }
  const meA = await call(cur.handle, { a: 'me' }, ck.Ana);
  ok('Ana sigue administradora', meA.j.adm === true, meA);
  ok('su avance se lee igual (palabras aprendidas)', Object.keys(meA.j.state.mem).length === Object.keys(oldMe.j.state.mem).length, { antes: Object.keys(oldMe.j.state.mem).length, ahora: Object.keys((meA.j.state || { mem: {} }).mem).length });
  const withAna = await call(cur.handle, { a: 'admin', op: 'list' }, ck.Ana);
  ok('Ana abre «Cómo van» con su sesión, sin clave', withAna.s === 200 && withAna.j.adm === true && withAna.j.profiles.length === 2, withAna);
  /* Boris sigue con la página antigua abierta (respuestas sin fecha) y guarda; luego la nueva */
  const st2 = JSON.parse(JSON.stringify(state)); st2.rec['a1.0'].push({ c: 0, f: 0 }); st2.log.push({ c: 0, f: 0 }); st2.mem['a1.nom.1.10'].x = 1; st2.mem['a1.nom.1.10'].b = 0; st2.mem['a1.nom.1.10'].t = Date.now();   /* al fallar, la app marca cuándo se vio */
  let ver = (await call(cur.handle, { a: 'me' }, ck.Boris)).j.ver;
  const sOld = await call(cur.handle, { a: 'save', ver, state: st2, tm: 300, ans: 10, hit: 9, day: day(0), pg: { lv: 'a1', L: 4, T: 57, S: 8, W: 90, F: 45, TW: 1180 } }, ck.Boris);
  ok('Boris guarda desde la página antigua', sOld.s === 200, sOld);
  const st3 = JSON.parse(JSON.stringify(st2)); st3.log.push({ c: 1, f: 1, t: Date.now() }); st3.rec['a1.0'].push({ c: 1, f: 1, t: Date.now() });
  const sNew = await call(cur.handle, { a: 'save', ver: sOld.j.ver, state: st3, tm: 600, ans: 12, hit: 11, day: day(0), pg: { lv: 'a1', L: 6, T: 57, S: 12, W: 110, F: 55, TW: 1180 } }, ck.Boris);
  ok('Boris guarda desde la página nueva', sNew.s === 200, sNew);
  const last = await call(cur.handle, { a: 'me' }, ck.Boris);
  ok('lo suyo sigue ahí (80 palabras, la fallada marcada)', Object.keys(last.j.state.mem).length === 80 && last.j.state.mem['a1.nom.1.10'].x === 1, { palabras: Object.keys(last.j.state.mem).length, x: last.j.state.mem['a1.nom.1.10'] && last.j.state.mem['a1.nom.1.10'].x });
  const panel = await call(cur.handle, { a: 'admin', op: 'list' }, ck.Ana);
  const b = panel.j.profiles.find(p => p.name === 'Boris');
  ok('«Cómo van» enseña el avance nuevo de Boris (6 lecciones, 110 palabras, el tiempo sumado)', b && b.st && b.st.pg && b.st.pg.L === 6 && b.st.pg.W === 110 && b.st.tm === 1200 + 300 + 600, b && b.st && { pg: b.st.pg, tm: b.st.tm });
  ok('y el de Ana no cambió (11 lecciones, 165 palabras)', panel.j.profiles.find(p => p.name === 'Ana').st.pg.L === 11 && panel.j.profiles.find(p => p.name === 'Ana').st.pg.W === 165, panel.j.profiles.find(p => p.name === 'Ana').st.pg);
  console.log(fails ? '\n' + fails + ' comprobación(es) FALLAN' : '\nTodo correcto: 11 comprobaciones');
  fs.rmSync(dir, { recursive: true, force: true }); process.exit(fails ? 1 : 0);
})().catch(e => { console.log('ERROR ' + (e && e.stack || e)); process.exit(2); });
