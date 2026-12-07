// Limpieza de interfaz del 2026-12-06: fuera CAF, «Puntos débiles» y «Plan de estudio»; la biblioteca y
// la teoría se quedan solo con los casos gramaticales. Cada cambio comprueba que lo que busca está una
// sola vez; si algo falla no se escribe nada. Uso: node build/tidy-ui.js  (se ejecuta una sola vez)
const fs = require('fs');
let errs = [];
const one = (cond, msg) => { if (!cond) errs.push(msg); };
const ASCII = /^[\x20-\x7e]*$/;

/* ── src/app.js ── */
const F = 'src/app.js';
const src = fs.readFileSync(F, 'utf8'); const CRLF = src.includes('\r\n');
let L = src.split(/\r?\n/);
const added = [];
const idx = (pred, what) => { const r = L.map((l, i) => pred(l) ? i : -1).filter(i => i >= 0); one(r.length === 1, what + ': esperado 1, hay ' + r.length); return r; };
const drop = (pred, what) => { const r = idx(pred, what); if (r.length === 1) L.splice(r[0], 1); };
/* código nuevo = ASCII puro (así no se cuela una cirílica parecida a una latina); los comentarios pueden llevar acentos */
const add = (at, lines) => { lines.forEach(s => one(/^\s*(\/\*|\/\/)/.test(s) || ASCII.test(s), 'línea nueva con caracteres no ASCII: ' + s)); added.push.apply(added, lines); L.splice.apply(L, [at, 0].concat(lines)); };

/* 1 · textos de interfaz que ya no se usan (CAF, tarjeta de puntos débiles, plan) */
{ const dead = L.map((l, i) => /^(cafT|weakT|noWeak|cx|plan|opens):\[/.test(l) ? i : -1).filter(i => i >= 0);
  one(dead.length === 6, 'textos muertos: esperados 6, hay ' + dead.length);
  for (let k = dead.length - 1; k >= 0; k--) L.splice(dead[k], 1); }

/* 2 · subtítulo de la biblioteca, en los cuatro idiomas */
const LIBSUB = [
  'Los casos gramaticales del nivel, cada uno con su teoría y sus ejercicios, para práctica libre; lo que practiques aquí también cuenta para el árbol. Los repasos no van aparte: entran solos dentro de cada lección de la ruta.',
  'The grammar cases of the level, each with its theory and exercises, for free practice; what you practise here also counts towards the tree. Reviews are not kept apart: they come up on their own inside each lesson of the path.',
  'Грамматические падежи уровня, каждый со своей теорией и упражнениями, для свободной практики; прогресс здесь тоже считается в дереве. Повторы не идут отдельно: они сами входят в каждый урок на пути.',
  'الحالات النحوية في المستوى، كل واحدة مع نظريتها وتمارينها، للتدريب الحرّ؛ وما تتدرب عليه هنا يُحتسب أيضًا في الشجرة. المراجعات ليست منفصلة: تدخل تلقائيًا داخل كل درس في المسار.'
];
{ const words = s => s.split(/[^\p{L}]+/u).filter(Boolean), has = (w, re) => re.test(w);
  const CY = /\p{Script=Cyrillic}/u, AR = /\p{Script=Arabic}/u, LA = /\p{Script=Latin}/u;
  LIBSUB[2].split(/[^\p{L}]+/u).filter(Boolean).forEach(w => one(has(w, CY) && !has(w, LA) && !has(w, AR), 'RU: palabra con alfabetos mezclados: ' + w));
  LIBSUB[3].split(/[^\p{L}]+/u).filter(Boolean).forEach(w => one(has(w, AR) && !has(w, LA) && !has(w, CY), 'AR: palabra con alfabetos mezclados: ' + w));
  [0, 1].forEach(k => words(LIBSUB[k]).forEach(w => one(!has(w, CY) && !has(w, AR), 'ES/EN: palabra con cirílico o árabe: ' + w)));
  const r = idx(l => l.startsWith('libSub:['), 'libSub');
  if (r.length === 1) L[r[0]] = 'libSub:[' + LIBSUB.map(s => "'" + s + "'").join(',') + '],'; }

/* 3 · medidas CAF: las dos funciones */
{ const a = idx(l => l.startsWith('function cafG(v,SI){'), 'cafG'), b = idx(l => l.startsWith('    avgTime:'), 'final de calcCAF');
  if (a.length === 1 && b.length === 1) { one(b[0] === a[0] + 5, 'calcCAF no mide 6 líneas'); L.splice(a[0], 6); } }

/* 4 · portada */
{ const r = idx(l => l.includes('INICIO: ') && l.includes(' + plan'), 'comentario INICIO'); if (r.length === 1) L[r[0]] = L[r[0]].replace(' + plan', ''); }
{ const r = idx(l => l.includes(',g=cafG(v,SI),fresh='), 'cafG en la portada'); if (r.length === 1) L[r[0]] = L[r[0]].replace(',g=cafG(v,SI)', ''); }
drop(l => l.startsWith('  const weak=SI.map('), 'weak (portada)');
drop(l => l.startsWith('  const gc=(l,n)=>'), 'gc (portada)');
{ const a = idx(l => l.startsWith('  const plan=PL[v].map('), 'plan');
  if (a.length === 1) { const s = a[0]; let e = s; while (e < L.length && L[e].trim() !== '') e++;
    one(L[e - 1].includes("}).join('');"), 'el bloque del plan no termina donde se esperaba'); one(e - s === 9, 'plan: esperadas 9 líneas, hay ' + (e - s));
    L.splice(s, e - s + 1); } }
{ const h = idx(l => l.startsWith(`    +'<div class="hgrid">`), 'hgrid');
  if (h.length === 1) { const s = h[0];
    one(L[s + 1].includes(`U('weakT')`) && L[s + 2].includes(`U('how')`) && L[s + 3].includes(`U('plan')+'</h3>'+plan;`), 'el bloque hgrid no es el esperado');
    L.splice(s, 4); added.push(`    +'<details class="th" style="margin-bottom:18px"><summary style="cursor:pointer;font-weight:700">'+U('how')+'</summary><p style="margin-top:10px">'+U('howT')+'</p></details>';`);
    L.splice(s, 0, added[added.length - 1]); } }

/* 5 · atajos de etapa: llevar a la columna del árbol */
{ const r = idx(l => l.startsWith('function focusStage(k){'), 'focusStage');
  if (r.length === 1) { L.splice(r[0], 1); add(r[0], [
    '/* Los atajos de etapa llevan a su columna del \u00e1rbol y la iluminan un momento */',
    "function focusStage(k){ const el=document.getElementById('tree'),svg=el&&el.querySelector('svg'); if(!svg) return;",
    "  const fos=[...svg.querySelectorAll('foreignObject')].filter(f=>LES[S.lvl][+f.querySelector('.tn').dataset.n].s===k); if(!fos.length) return;",
    "  const sc=svg.getBoundingClientRect().width/svg.viewBox.baseVal.width,a=fos[0],z=fos[fos.length-1];",
    "  if(el.scrollWidth>el.clientWidth+4) el.scrollTo({left:Math.max(0,(a.x.baseVal.value+z.x.baseVal.value+z.width.baseVal.value)*sc/2-el.clientWidth/2),behavior:'smooth'});",
    "  const ns=fos.map(f=>f.querySelector('.tn')); ns.forEach(n=>n.classList.add('src')); setTimeout(()=>ns.forEach(n=>n.classList.remove('src')),1600); }"]); } }

/* 6 · resultado de la sesión: fuera la fila Complejidad · Precisión · Fluidez */
{ const r = idx(l => l.includes('caf=calcCAF(),'), 'calcCAF en el resultado');
  if (r.length === 1) { L[r[0]] = L[r[0]].replace('caf=calcCAF(),', '');
    add(r[0] + 1, ["  const okA=(S.qLog||[]).filter(x=>x.c),avgT=okA.length?Math.round(okA.reduce((s,x)=>s+x.t,0)/okA.length/100)/10:0;"]); } }
drop(l => l.startsWith(`    +'<div style="display:flex;gap:12px;justify-content:center;margin:20px 0">'+gc(t('caf_c')`), 'fila CAF del resultado');
drop(l => l.startsWith('  const col=n=>'), 'col (resultado)');
drop(l => l.startsWith('  const gc=(l,n,c)=>'), 'gc (resultado)');
{ const r = idx(l => l.includes('caf.avgTime'), 'tiempo medio del resultado');
  if (r.length === 1) L[r[0]] = L[r[0]].replace('caf.avgTime', 'avgT').replace('color:var(--tx2);margin-bottom:16px', 'color:var(--tx2);margin:10px 0 16px'); }

/* 7 · biblioteca y teoría: solo casos */
{ const r = idx(l => l.startsWith('function renderLib(){ const cs=DB[S.lvl].cases;'), 'renderLib');
  if (r.length === 1) add(r[0], ['/* La biblioteca y la teoría solo recogen casos: el repaso mixto no es un caso, vive en la copa del \u00e1rbol */', "const GRAM=ORDER.filter(c=>c!=='rev');"]); }
{ const r = idx(l => l.startsWith('  const cards=ORDER.filter(cid=>cs[cid]&&cs[cid].ex)'), 'tarjetas de la biblioteca'); if (r.length === 1) L[r[0]] = L[r[0]].replace('ORDER.filter(', 'GRAM.filter('); }
{ const r = idx(l => l.startsWith("function renderCase(){ const v=S.lvl,c=DB[v].cases[S.cid]; if(!c) return go('lib');"), 'renderCase');
  if (r.length === 1) L[r[0]] = L[r[0]].replace('if(!c) return', "if(!c||S.cid==='rev') return"); }
{ const r = idx(l => l.startsWith('function renderTheory(){ const cur=DB[S.lvl].cases[S.thTab]?S.thTab:ORDER[0];'), 'renderTheory');
  if (r.length === 1) L[r[0]] = L[r[0]].replace('const cur=DB[S.lvl].cases[S.thTab]?S.thTab:ORDER[0];', 'const cur=GRAM.indexOf(S.thTab)<0?GRAM[0]:DB[S.lvl].cases[S.thTab]?S.thTab:GRAM[0];'); }
{ const r = idx(l => l.includes(`'<div class="tabs">'+ORDER.map(c=>`), 'pestañas de teoría'); if (r.length === 1) L[r[0]] = L[r[0]].replace(`'<div class="tabs">'+ORDER.map(c=>`, `'<div class="tabs">'+GRAM.map(c=>`); }
{ const r = idx(l => l.includes(`+U('teoLink')+'</button></div></div>'`), 'enlace a la teoría en la lección');
  if (r.length === 1) L[r[0]] = L[r[0]].replace(`'<div style="margin-top:4px"><button class="btn" `, `'<div style="margin-top:4px">'+(GRAM.indexOf(l.cid)>=0?'<button class="btn" `).replace(`+U('teoLink')+'</button></div></div>'`, `+U('teoLink')+'</button>':'')+'</div></div>'`); }

const out = L.join(CRLF ? '\r\n' : '\n');
["cafG(", "calcCAF(", "U('cafT')", "U('weakT')", "U('noWeak')", "U('cx')", "U('acc')", "U('flu')", "U('plan')", "U('lessons')", "U('opens')", '"hgrid"', '"rrow"', '"roletag"', "caf.c", "caf.a", "caf.f", "const plan="]
  .forEach(s => one(!out.includes(s), 'queda una referencia: ' + s));

/* ── src/extra.css ── */
const C = 'src/extra.css';
let css = fs.readFileSync(C, 'utf8').split(/\r?\n/); let n = 0;
for (let i = css.length - 1; i >= 0; i--) { if (/^\.roletag\{|^\.exrow\[style\*="opacity"\]|^\.hgrid\{|^\.rrow\{|^\.rrow>div:first-child\{/.test(css[i])) { n++; css.splice(i, 1); if (i > 0 && css[i - 1].trim() === '' && css[i] !== undefined && css[i].trim() === '') css.splice(i, 1); } }
one(n === 5, 'css: esperadas 5 reglas, hay ' + n);

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync(F, out); fs.writeFileSync(C, css.join(CRLF ? '\r\n' : '\n'));
console.log('app.js: ' + L.length + ' líneas (antes ' + src.split(/\r?\n/).length + ') · líneas nuevas ' + added.length + ' · css: 5 reglas quitadas');
