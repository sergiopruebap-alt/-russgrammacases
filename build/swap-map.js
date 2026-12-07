// Segunda pasada de la portada: camino en dos columnas con el título al lado del nodo y
// la lista de niveles dentro de «Cómo vas». Uso: node build/swap-map.js (una sola vez; si algo
// no cuadra exactamente, no escribe nada)
const fs = require('fs');
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };
const lines = f => fs.readFileSync(f, 'utf8').replace(/\n$/, '').split(/\r?\n/);

/* ── src/app.js ── */
let L = fs.readFileSync('src/app.js', 'utf8').split(/\r?\n/);
{ const m = L.findIndex(l => l.includes('MAPA DEL NIVEL (SVG)')), w = L.findIndex(l => l.startsWith('function where(v,l){'));
  one(m >= 1 && w > m && L[m - 1].startsWith('/*'), 'no encuentro el bloque del mapa');
  if (!errs.length) L = L.slice(0, m - 1).concat(lines('build/map2.js'), L.slice(w)); }
{ const a = L.findIndex(l => l.startsWith('  /* los niveles no se eligen')), b = L.findIndex((l, i) => i > a && l.includes("U('howT')+'</p></div></div>'"));
  one(a >= 0 && b === a + 12, 'el bloque bajo de renderHome no tiene la forma esperada (a=' + a + ', b=' + b + ')');
  if (!errs.length) L = L.slice(0, a).concat(lines('build/home2.txt'), L.slice(b + 1)); }
{ const s = L.join('\n'), re = /lvlN:\[[^\]]*\],/; one(re.test(s), 'no encuentro lvlN en el diccionario');
  if (!errs.length) L = s.replace(re, m => m + "levels:['Niveles','Levels','Уровни','المستويات'],").split('\n'); }

/* ── src/extra.css ── */
let C = fs.readFileSync('src/extra.css', 'utf8').split(/\r?\n/);
const at = p => { const i = C.findIndex(l => l.startsWith(p)); one(i >= 0, 'css: falta ' + p); return i; };
{ const a = at('.lvls{'), b = at('.lvst.lock{'); one(b === a + 6, 'css: el bloque de niveles no tiene la forma esperada');
  if (!errs.length) C.splice(a, 7,
    '.lvls{display:grid;gap:6px}',
    '.lvst{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;text-align:start;padding:8px 11px;border-radius:12px;font-size:13px;font-weight:700;color:var(--tx2);background:var(--bg3);border:1.5px solid transparent;transition:.15s;cursor:pointer;font-family:inherit}',
    '.lvst b{width:22px;height:22px;border-radius:50%;background:var(--bg2);color:var(--tx2);font-size:11.5px;display:grid;place-items:center;flex-shrink:0}',
    '.lvst span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lvst i{font-style:normal;font-size:12px;margin-inline-start:auto;flex-shrink:0}',
    '.lvst:hover{border-color:var(--line)}',
    '.lvst.on{border-color:var(--ac);color:var(--tx);background:color-mix(in srgb,var(--ac) 14%,var(--bg3))}.lvst.on b{background:var(--ac);color:#fff}',
    '.lvst.done b{background:var(--ok);color:#04150d}',
    '.lvst.lock{opacity:.55}.lvst.lock:hover{opacity:.85;border-color:transparent}'); }
if (!errs.length) { const i = at('.side-in h3{'); C.splice(i + 1, 0, '.side-in h3.lvh{margin-top:18px}'); }
if (!errs.length) { const i = at('.srow{'); C.splice(i + 1, 0, '.srows{display:grid;grid-template-columns:1fr 1fr;gap:10px}.srows .srow{margin-top:8px}'); }
{ const a = C.findIndex(l => l.trim() === '/* el camino */'), b = C.findIndex(l => l.trim() === '/* la guía */');
  one(a >= 0 && b > a, 'css: no encuentro el bloque del camino');
  if (!errs.length) C.splice(a, b - a, ...lines('build/map2.css')); }
{ const i = at('@media(max-width:1020px){'); one(i >= 0 && C[i].includes('.haside{position:static}'), 'css: la regla de 1020px no es la esperada');
  if (!errs.length) C.splice(i, 1,
    '/* tabletas y móviles: «Cómo vas» se vuelve una franja compacta */',
    '@media(max-width:1020px){',
    '  .hmap{grid-template-columns:1fr;grid-template-areas:"head" "side" "map"}.haside{position:static}',
    '  .side-in{padding:13px 14px}.side-in h3{display:none}',
    '  .tiles{grid-template-columns:repeat(4,1fr);gap:6px}',
    '  .tile{padding:7px 9px;border-radius:10px}.tile .v{font-size:16px}.tile .v .ti{font-size:14px}.tile .l{font-size:9px;letter-spacing:.3px}',
    '  .srow{font-size:12.5px}',
    '  .lvls{grid-template-columns:1fr 1fr;gap:6px}.lvst{padding:6px 9px;font-size:12px;gap:7px}.lvst b{width:18px;height:18px;font-size:10.5px}',
    '}'); }

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', L.join('\n')); fs.writeFileSync('src/extra.css', C.join('\n'));
console.log('ok: mapa en dos columnas + niveles en «Cómo vas» · app.js ' + L.length + ' líneas · extra.css ' + C.length + ' líneas');
