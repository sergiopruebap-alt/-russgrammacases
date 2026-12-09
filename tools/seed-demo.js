// Llena la base de datos de PRUEBA (la memoria del servidor local de tools/devsite.js) con perfiles de
// ejemplo para mirar el panel «Cómo van». No sirve contra la web publicada: allí la base de datos es real.
// Uso: node tools/seed-demo.js ["clave de administrador"]        (la clave es la de ADMIN_KEY del servidor local)
const base = process.env.SEED_URL || 'http://localhost:8766/api/prof', KEY = process.argv[2] || process.env.ADMIN_KEY || '';
const call = async (body, cookie) => {
  const r = await fetch(base, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, cookie ? { cookie } : {}), body: JSON.stringify(body) });
  const sc = r.headers.get('set-cookie'), j = await r.json();
  return { s: r.status, j, c: sc ? (/kp=([0-9a-f]{64})/.exec(sc) || [])[1] : null };
};
const day = i => new Date(Date.now() + i * 864e5).toISOString().slice(0, 10);
/* un perfil de ejemplo: name, pin, level (T = lecciones del nivel, TW = palabras) y days = un parte por día, del más viejo al más reciente */
const DEMO = [
  { name: 'Lucía', pin: '1122', lv: 'a1', T: 57, TW: 1180, days: [[900, 30, 20, 3, 4, 120], [1800, 34, 24, 5, 6, 165], [1200, 30, 27, 9, 11, 210]] },
  { name: 'Diego', pin: '2233', lv: 'b1', T: 36, TW: 700, days: [[2400, 60, 41, 8, 10, 330], [3600, 72, 61, 12, 20, 400]] },
  { name: 'Pedro', pin: '3344' },
  { name: 'Marta', pin: '4433', lv: 'a1', T: 57, TW: 1180, days: [[1500, 40, 30, 6, 7, 210]] },
  { name: 'Luis', pin: '5544', lv: 'a1', T: 57, TW: 1180, days: Array.from({ length: 11 }, (_, k) => [60 * (k + 1), 20, 5 + (k + 1), k + 1, 2 * (k + 1), 10 * (k + 1)]) }
];
(async () => {
  for (const d of DEMO) {
    let r = await call({ a: 'create', name: d.name, pin: d.pin }), c = r.c;
    if (r.s === 409) { r = await call({ a: 'login', name: d.name, pin: d.pin }); c = r.c; }
    if (!c) { console.log('No pude entrar como ' + d.name + ' (' + r.s + ' ' + (r.j.error || '') + ')'); continue; }
    let ver = r.j.ver || 0;
    /* cada parte va a un día: la más vieja, tantos días atrás como partes haya */
    for (const [k, [tm, ans, hit, L, S, W]] of (d.days || []).entries()) {
      r = await call({ a: 'save', ver, state: { lvl: d.lv, mem: {}, log: [] }, tm, ans, hit, day: day(k - d.days.length + 1), pg: { lv: d.lv, L, T: d.T, S, W, F: Math.round(W / 2), TW: d.TW } }, 'kp=' + c);
      if (r.s !== 200) { console.log('  guardado rechazado (' + r.s + ' ' + (r.j.error || '') + ')'); break; }
      ver = r.j.ver;
    }
    console.log(d.name + ': perfil de ejemplo' + (d.days ? ' con ' + d.days.length + ' partes de uso' : ' sin actividad'));
  }
  if (KEY) {
    const l = await call({ a: 'login', name: 'Luis', pin: '5544' });
    const r = await call(Object.assign({ a: 'admin', op: 'list', claim: 1 }, { key: KEY }), l.c ? 'kp=' + l.c : null);
    console.log(r.s === 200 && r.j.adm ? 'Luis: hecho administrador permanente' : 'No se pudo hacer administrador a Luis (' + r.s + ' ' + (r.j.error || '') + ')');
  } else console.log('(sin clave: nadie se hace administrador)');
})();
