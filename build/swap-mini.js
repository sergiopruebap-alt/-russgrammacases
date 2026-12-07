// Barra fina fija (nivel + progreso + seguir) que aparece al bajar por el camino.
// Uso: node build/swap-mini.js (una sola vez; si algo no cuadra exactamente, no escribe nada)
const fs = require('fs');
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };

/* ── src/app.js ── */
let L = fs.readFileSync('src/app.js', 'utf8').split(/\r?\n/);
{ const a = L.findIndex(l => l.startsWith('  const tile=(ic,v,l)=>')); one(a >= 0, 'no encuentro const tile');
  if (!errs.length) L.splice(a, 0, ...fs.readFileSync('build/mini.txt', 'utf8').replace(/\n$/, '').split('\n')); }
let s = L.join('\n');
const rep = (from, to) => { const n = s.split(from).length - 1; one(n === 1, 'esperado 1, hay ' + n + ': ' + from.slice(0, 70)); if (!errs.length) s = s.split(from).join(to); };
rep("'<div class=\"hmap\">'+head+'<aside class=\"haside\">'", "'<div class=\"hmap\">'+head+mini+'<aside class=\"haside\">'");
rep("S.view=w; S.jump=w==='home'; if(arg!==undefined) S.cid=arg;", "S.view=w; S.jump=w==='home'; document.body.classList.remove('hstuck'); if(arg!==undefined) S.cid=arg;");
rep("let mapNarrow=window.innerWidth<700;", "/* al bajar por el camino, la barra fina sustituye a la cabecera */\nwindow.addEventListener('scroll',()=>{ const h=document.querySelector('.lh'); document.body.classList.toggle('hstuck',!!h&&h.getBoundingClientRect().bottom<64); },{passive:true});\nlet mapNarrow=window.innerWidth<700;");

/* ── src/extra.css ── */
let C = fs.readFileSync('src/extra.css', 'utf8').split(/\r?\n/);
{ const i = C.findIndex(l => l.startsWith('.lh .btn.big{')); one(i >= 0, 'css: falta .lh .btn.big');
  if (!errs.length) C.splice(i + 1, 0,
    '/* barra fina fija (aparece cuando la cabecera sale de pantalla) */',
    '.lhm{display:none;position:fixed;top:64px;left:12px;right:12px;z-index:30;align-items:center;gap:14px;background:linear-gradient(125deg,#241b52 0%,#4a32b8 100%);color:#fff;border-radius:14px;padding:7px 8px 7px 16px;box-shadow:0 10px 30px rgba(0,0,0,.42)}',
    'body.hstuck .lhm{display:flex}',
    '.lhm .t{font-size:13.5px;font-weight:800;white-space:nowrap}.lhm .t b{color:rgba(255,255,255,.72);font-size:11px;text-transform:uppercase;letter-spacing:.7px;margin-inline-end:6px}',
    '.lhm .bar{flex:1;height:8px;border-radius:6px;background:rgba(255,255,255,.22);overflow:hidden}.lhm .bar i{display:block;height:100%;background:#fff;border-radius:6px}',
    '.lhm .pc{font-size:12.5px;font-weight:800;min-width:40px;text-align:end}',
    '.lhm .btn.pri{background:#fff;color:#2a1d6e;padding:8px 14px;font-size:13px;box-shadow:0 4px 14px rgba(0,0,0,.22)}',
    '.lhm .btn:not(.pri){background:rgba(255,255,255,.16);color:#fff;padding:8px 14px;font-size:13px}',
    'body.hstuck .haside{top:130px}'); }

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', s); fs.writeFileSync('src/extra.css', C.join('\n'));
console.log('ok: barra fina fija · app.js ' + s.split('\n').length + ' líneas · extra.css ' + C.length + ' líneas');
