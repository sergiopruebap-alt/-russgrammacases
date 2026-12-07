// Sustituye la portada vieja (árbol en rejilla) por la nueva (cabecera del nivel + mapa en zigzag).
// Toma el código de build/home-new.js y los estilos de build/home-new.css. Uso: node build/swap-home.js
// (una sola vez; si algo no cuadra exactamente, no escribe nada)
const fs = require('fs');
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };

/* ── src/app.js ── */
let L = fs.readFileSync('src/app.js', 'utf8').split(/\r?\n/);
{ const a = L.findIndex(l => l.includes('ÁRBOL (SVG)')) - 1, b = L.findIndex(l => l.includes('LECCIÓN: 1 teoría puntual')) - 1;
  one(a >= 0 && b > a, 'no encuentro el bloque del árbol y la portada vieja');
  if (a >= 0 && b > a) { one(L[a].startsWith('/*') && L[b].startsWith('/*'), 'los marcadores no son inicios de comentario');
    if (!errs.length) L = L.slice(0, a).concat(fs.readFileSync('build/home-new.js', 'utf8').replace(/\n$/, '').split('\n'), L.slice(b)); } }
const rep = (from, to) => { const s = L.join('\n'), n = s.split(from).length - 1; one(n === 1, 'esperado 1, hay ' + n + ': ' + from.slice(0, 60)); L = s.split(from).join(to).split('\n'); };
/* al llegar a la portada, el camino se coloca en la lección actual */
rep("S.view=w; if(arg!==undefined) S.cid=arg; render(); window.scrollTo(0,0); }", "S.view=w; S.jump=w==='home'; if(arg!==undefined) S.cid=arg; render(); window.scrollTo(0,0); }");
/* resaltar en el mapa las lecciones que exige una cerrada */
rep("function hl(i,on){ document.querySelectorAll('.rq-i-'+i).forEach(p=>p.classList.toggle('on',!!on));\n  document.querySelectorAll('.rq-i-'+i).forEach(p=>{ const n=document.querySelector('.tn[data-n=\"'+p.dataset.f+'\"]'); if(n) n.classList.toggle('src',!!on); }); }",
  "function hl(i,on){ reqs(S.lvl,i).forEach(k=>{ const n=document.querySelector('.nd[data-n=\"'+k+'\"]'); if(n) n.classList.toggle('src',!!on); }); }");
/* Escape cierra la guía; el mapa cambia de proporciones al pasar de móvil a escritorio */
rep("document.addEventListener('keydown',e=>{ if(S.view!=='practice') return;", "document.addEventListener('keydown',e=>{ const g=document.getElementById('guide'); if(e.key==='Escape'&&g&&g.classList.contains('open')) return guide(0);\n  if(S.view!=='practice') return;");
rep("document.addEventListener('click',e=>{ const p=$('#pop'); if(!p.contains(e.target)&&e.target!==$('#gear')) p.classList.remove('open'); });\nrender();",
  "document.addEventListener('click',e=>{ const p=$('#pop'); if(!p.contains(e.target)&&e.target!==$('#gear')) p.classList.remove('open'); });\nlet mapNarrow=window.innerWidth<700;\nwindow.addEventListener('resize',()=>{ const n=window.innerWidth<700; if(n!==mapNarrow){ mapNarrow=n; if(S.view==='home') render(); } });\nrender();");
/* textos de interfaz: entran los del mapa, salen los de la leyenda */
{ const s = L.join('\n'), keys = "/* mapa del nivel */\nguide:['Guía','Guide','Справка','الدليل'],\nlvlN:['Nivel {0}','Level {0}','Уровень {0}','المستوى {0}'],\nnextUp:['Siguiente','Next','Далее','التالي'],\ngoOn:['¡Continuar!','Continue!','Продолжить!','تابع!'],\nstarsL:['Estrellas','Stars','Звёзды','نجوم'],\nstreakL:['Racha','Streak','Серия','سلسلة'],\nfailsL:['Fallos por corregir','Misses to fix','Ошибки к исправлению','أخطاء للتصحيح'],\n";
  one(s.split('const UI={').length - 1 === 1, 'const UI={ no aparece una sola vez');
  let out = s.split('const UI={').join('const UI={\n' + keys);
  ['hSub', 'treeHint', 'Lform', 'Luse', 'Ladj', 'Lpro', 'Lprod', 'Lrev', 'prog', 'locked'].forEach(k => { const re = new RegExp(k + ':\\[[^\\]]*\\],?', 'g'), n = (out.match(re) || []).length; one(n === 1, 'clave ' + k + ': esperada 1, hay ' + n); out = out.replace(re, ''); });
  L = out.split('\n'); }
one(!L.join('\n').includes("U('L'"), 'queda un uso de la leyenda (U(\'L…))');

/* ── src/extra.css ── */
let C = fs.readFileSync('src/extra.css', 'utf8').split(/\r?\n/);
{ const cut = (fromMark, toText) => { const a = C.findIndex(l => l.trim() === fromMark), b = C.findIndex(l => l.trim() === toText); one(a >= 0 && b >= a, 'css: no encuentro de «' + fromMark + '» a «' + toText + '»'); if (a >= 0 && b >= a && !errs.length) C.splice(a, b - a + 1); };
  cut('/* niveles: se abren en orden, no se eligen */', '.lvsep{color:var(--tx3)}');          // luego se inserta el bloque nuevo en su sitio
  cut('/* ── v6: árbol de conocimientos ── */', '.chipst:hover{color:var(--tx)}');
  ['.cta{', '.cta .kick{', '.cta h2{', '.cta p{', '.cta .sess{'].forEach(k => { const a = C.findIndex(l => l.startsWith(k)); one(a >= 0, 'css: falta ' + k); if (a >= 0 && !errs.length) C.splice(a, 1); });
  if (!errs.length) { const at = C.findIndex(l => l.startsWith('.lhead{')); one(at >= 0, 'css: no encuentro .lhead'); if (at >= 0) C.splice.apply(C, [at, 0].concat(fs.readFileSync('build/home-new.css', 'utf8').replace(/\n$/, '').split('\n'), [''])); } }

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', L.join('\n')); fs.writeFileSync('src/extra.css', C.join('\n'));
console.log('ok: portada nueva (cabecera + mapa) · app.js ' + L.length + ' líneas · extra.css ' + C.length + ' líneas');
