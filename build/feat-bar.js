// Barra superior: el idioma y el tema pasan a la barra, junto al engranaje.
//   · botón de idioma (🌐 ES) con un menú de los cuatro idiomas por su nombre nativo;
//   · botón de tema que muestra a qué tema se cambia (☀️ en oscuro, 🌙 en claro);
//   · en Ajustes quedan el modo de práctica, el tema (Oscuro · Claro) y reiniciar el progreso.
// Uso: node build/feat-bar.js (una sola vez; si algo no cuadra exactamente, no escribe nada)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const L = s.split('\n');
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };
/* sustituye la única línea que empieza así por otras (o la quita si no se dan nuevas) */
const line = (prefix, ...repl) => { const hits = L.map((l, i) => l.trim().startsWith(prefix) ? i : -1).filter(i => i >= 0);
  one(hits.length === 1, 'línea «' + prefix.slice(0, 50) + '»: esperada 1, hay ' + hits.length);
  if (hits.length === 1) L.splice(hits[0], 1, ...repl); };
const sub = (from, to) => { const n = L.join('\n').split(from).length - 1; one(n === 1, 'esperado 1, hay ' + n + ': ' + from.slice(0, 70)); if (!errs.length) s = L.join('\n').split(from).join(to); L.length = 0; L.push(...s.split('\n')); };

line("const LANGS=['es','en','ru','ar'];", String.raw`const LANGS=['es','en','ru','ar'];
const LANGN={es:'Español',en:'English',ru:'Русский',ar:'العربية'};   // el nombre nativo de cada idioma, igual en todos`);
line('function toggleTheme(){', String.raw`function setTheme(th){ S.theme=th; save(); render(); }
function toggleTheme(){ setTheme(S.theme==='dark'?'light':'dark'); }`);
/* teclado: Escape cierra primero los menús abiertos */
sub("if(e.key==='Escape'&&g&&g.classList.contains('open')) return guide(0);", String.raw`if(e.key==='Escape'&&g&&g.classList.contains('open')) return guide(0);
  if(e.key==='Escape'&&document.querySelector('.pop.open')) return closePop();`);
/* cada redibujado */
line("document.querySelectorAll('#langSeg button')");
line("$('#themeBtn').textContent=S.theme==='dark'?", String.raw`  /* idioma y tema viven en la barra: el botón de idioma abre su menú y el de tema muestra a cuál se cambia */
  $('#langBtn').innerHTML='<span class="ic">\ud83c\udf10</span><span class="cd">'+S.lang.toUpperCase()+'</span>'; $('#langBtn').title=U('setLang');
  langRows('#langPop');
  $('#themeBtn').textContent=S.theme==='dark'?'\u2600\ufe0f':'\ud83c\udf19'; $('#themeBtn').title=U(S.theme==='dark'?'toLight':'toDark');`);
line("$('#themeBtn').title=U('setTheme'); $('#gear').title=U('set');", "  $('#gear').title=U('set');");
line("$('#lbM').textContent=U('setMode'); $('#lbL').textContent=U('setLang');", String.raw`  document.querySelectorAll('#themeSeg button').forEach(b=>{ b.classList.toggle('on',b.dataset.th===S.theme); b.textContent=(b.dataset.th==='dark'?'\ud83c\udf19 ':'\u2600\ufe0f ')+U(b.dataset.th==='dark'?'themeDark':'themeLight'); });
  $('#lbM').textContent=U('setMode'); $('#lbT').textContent=U('setTheme');`);
/* arranque */
line('/* cabecera: logo · navegación · ajustes (modo, idioma, tema) */', '/* cabecera: logo · navegación · idioma · tema · ajustes (modo de práctica, tema, reiniciar).',
  '   El idioma lleva su menú junto al botón; el tema se cambia de un toque y también desde Ajustes. */');
line("$('#langSeg').innerHTML=");
line("$('#themeSeg').innerHTML=", String.raw`const langRows=id=>{ $(id).innerHTML=LANGS.map(l=>'<button class="lrow'+(S.lang===l?' on':'')+'" data-lg="'+l+'" onclick="pickLang(\''+l+'\')"><span class="cd">'+l.toUpperCase()+'</span><span class="nm">'+LANGN[l]+'</span>'+(S.lang===l?'<span class="ok">\u2713</span>':'')+'</button>').join(''); };
/* menús de la barra: solo uno abierto; se cierran al elegir, al tocar fuera o con Escape */
const closePop=()=>{ ['#langPop','#pop'].forEach(k=>$(k).classList.remove('open')); $('#langBtn').setAttribute('aria-expanded','false'); $('#gear').classList.remove('on'); };
const togglePop=id=>{ const was=$(id).classList.contains('open'); closePop(); if(!was){ $(id).classList.add('open'); if(id==='#langPop') $('#langBtn').setAttribute('aria-expanded','true'); else $('#gear').classList.add('on'); } };
function pickLang(l){ setLang(l); closePop(); }
$('#themeSeg').innerHTML='<button data-th="dark" onclick="setTheme(\'dark\')"></button><button data-th="light" onclick="setTheme(\'light\')"></button>';`);
line("$('#gear').onclick=e=>{", String.raw`$('#langBtn').onclick=e=>{ e.stopPropagation(); togglePop('#langPop'); };
$('#themeBtn').onclick=()=>toggleTheme();
$('#gear').onclick=e=>{ e.stopPropagation(); togglePop('#pop'); };`);
line("document.addEventListener('click',e=>{ const p=$('#pop');", String.raw`document.addEventListener('click',e=>{ const t=e.target; if(t.closest&&!t.closest('.pop,#langBtn,#gear')) closePop(); });`);

/* textos nuevos */
const setKey = (k, es, en, ru, ar) => { const re = new RegExp('\\b' + k + ':\\[[^\\]]*\\],?'), n = (s.match(re) || []).length; one(n === 1, 'clave ' + k + ': esperada 1, hay ' + n); if (!errs.length) s = s.replace(re, k + ':[' + [es, en, ru, ar].map(x => "'" + x + "'").join(',') + '],'); };
s = L.join('\n');
setKey('setTheme', 'Tema', 'Theme', 'Тема', 'المظهر');
{ const n = s.split('const UI={').length - 1; one(n === 1, 'const UI={ no aparece una sola vez');
  if (!errs.length) s = s.split('const UI={').join("const UI={\n"
    + "themeDark:['Oscuro','Dark','Тёмный','داكن'],themeLight:['Claro','Light','Светлый','فاتح'],"
    + "toLight:['Cambiar a tema claro','Switch to the light theme','Перейти на светлую тему','التبديل إلى المظهر الفاتح'],"
    + "toDark:['Cambiar a tema oscuro','Switch to the dark theme','Перейти на тёмную тему','التبديل إلى المظهر الداكن'],"); }
one((s.match(/#langSeg|#lbL/g) || []).length === 0, 'queda alguna referencia a #langSeg o #lbL');

/* ── src/extra.css ── */
let c = fs.readFileSync('src/extra.css', 'utf8');
const mark = '/* ── Árabe (RTL) ── */';
one(c.split(mark).length - 1 === 1 && c.indexOf('.tb{') < 0, 'css: no encuentro la sección de árabe o la barra ya está cambiada');
if (!errs.length) c = c.split(mark).join([
  '/* ── v6: barra superior: idioma, tema y ajustes ── */',
  '.top-in{position:relative}',
  '.tb{display:flex;align-items:center;gap:6px;flex:0 0 auto}',
  '.icon-btn.lang{width:auto;display:flex;align-items:center;gap:6px;padding:0 9px 0 8px;font-size:14px}',
  '.icon-btn.lang .cd{font-size:11px;font-weight:800;letter-spacing:.5px}',
  '.pop.menu{min-width:204px;padding:8px}',
  '.lrow{display:flex;align-items:center;gap:10px;width:100%;padding:8px 10px;border-radius:10px;background:none;border:0;color:var(--tx2);font:inherit;font-size:14px;font-weight:600;text-align:start;cursor:pointer;white-space:nowrap}',
  '.lrow:hover{background:var(--line);color:var(--tx)}',
  '.lrow.on{background:color-mix(in srgb,var(--ac) 16%,transparent);color:var(--tx)}',
  '.lrow .cd{font-size:10px;font-weight:800;letter-spacing:.5px;background:var(--bg3);color:var(--tx2);border-radius:6px;padding:2px 0;min-width:28px;text-align:center}',
  '.lrow.on .cd{background:var(--ac);color:#fff}',
  '.lrow .nm{unicode-bidi:isolate}',
  '.lrow .ok{margin-inline-start:auto;color:var(--ac2);font-weight:800}',
  '#langPop{inset-inline-end:100px}   /* alineado con su botón (engranaje 36 px + tema 36 px + huecos 6 px + margen 16 px) */',
  '.pop .seg button{white-space:nowrap}',
  '/* en móvil la barra ocupa dos filas: los menús cuelgan de la fila de los botones */',
  '@media(max-width:760px){.pop{top:52px;margin-top:4px}}',
  '', mark].join('\n'));

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', s); fs.writeFileSync('src/extra.css', c);
console.log('ok: barra superior con idioma y tema');
