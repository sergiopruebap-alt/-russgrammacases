// Retoques tras la primera prueba del sistema de aprendizaje: etiqueta «otra vez» sin heredar el margen
// del aviso, memoria explicada sin jerga de cajas, recuentos por último intento, encabezados y cuántas
// palabras nuevas quedan. Uso: node build/flow-fix.js (una sola vez)
const fs = require('fs');
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };
let s = fs.readFileSync('src/app.js', 'utf8');
const sub = (from, to) => { const n = s.split(from).length - 1; one(n === 1, 'esperado 1, hay ' + n + ': ' + from.slice(0, 70)); if (!errs.length) s = s.split(from).join(to); };
const setKey = (k, es, en, ru, ar) => { const re = new RegExp('\\b' + k + ':\\[[^\\]]*\\],?'), n = (s.match(re) || []).length;
  one(n === 1, 'clave ' + k + ': esperada 1, hay ' + n); if (!errs.length) s = s.replace(re, k + ':[' + [es, en, ru, ar].map(x => "'" + x + "'").join(',') + '],'); };
const addKeys = txt => { const n = s.split('const UI={').length - 1; one(n === 1, 'const UI={ no aparece una sola vez'); if (!errs.length) s = s.split('const UI={').join('const UI={\n' + txt.replace(/\n$/, '')); };

sub('\'<span class="qt rt">\'', '\'<span class="qt ag">\'');
sub("else if(g.promoted) m=U('fbUp',g.to,fmt(IV[g.to]));", "else if(g.promoted) m=U('fbL'+Math.min(4,g.to),fmt(IV[g.to]));");
sub("nwAll=ids(S.qLog.filter(x=>x.sg==='nw')),nwOk=ids(S.qLog.filter(x=>x.sg==='nw'&&x.c)),rv=S.qLog.filter(x=>x.sg==='rv'||x.sg==='sp'),",
    "nwAll=ids(S.qLog.filter(x=>x.sg==='nw')),last={},S.qLog.forEach(x=>{ last[x.id]=x; }),nwOk=nwAll.filter(id=>last[id].c),\n    rvIds=ids(S.qLog.filter(x=>x.sg==='rv'||x.sg==='sp')),rvOk=rvIds.filter(id=>last[id].c),");
sub("(rv.length?row(U('rRv'),rv.filter(x=>x.c).length+' / '+rv.length):'')", "(rvIds.length?row(U('rRv'),rvOk.length+' / '+rvIds.length):'')");
sub("'<div class=\"rsec\"><h4>'+U('errT')+'</h4>'", "'<div class=\"rsec\"><h4>'+U(S.fails.length?'errT':'errFixT')+'</h4>'");
sub("(fixed.length?'<h4 class=\"fxh\">'", "(fixed.length&&S.fails.length?'<h4 class=\"fxh\">'");
const left = "(!x.pass&&x.tot-x.seen>0?' '+(x.tot-x.seen===1?U('moreNw1'):U('moreNw',x.tot-x.seen)):'')";
sub("'<div class=\"lc-miss\">'+missTxt(x)+'</div></div>'", "'<div class=\"lc-miss\">'+missTxt(x)+" + left + "+'</div></div>'");
const left2 = "(!cx.pass&&cx.tot-cx.seen>0?' '+(cx.tot-cx.seen===1?U('moreNw1'):U('moreNw',cx.tot-cx.seen)):'')";
sub("'<p class=\"hint\">'+missTxt(cx)+'</p></div>':'')", "'<p class=\"hint\">'+missTxt(cx)+" + left2 + "+'</p></div>':'')");
/* la memoria, sin cajas */
{ const re = /\bfbUp:\[[^\]]*\],?/; one(re.test(s), 'no encuentro fbUp'); if (!errs.length) s = s.replace(re, ''); }
setKey('fbTop', 'Consolidada: vuelve en {0}', 'Consolidated: it comes back in {0}', 'Закреплена: вернётся через {0}', 'مثبَّتة: تعود بعد {0}');
setKey('fbCap', 'Ya está firme. Para que dure más, practícala escribiendo', 'It is solid now. To make it last longer, practise it by typing', 'Теперь она прочно. Чтобы помнилась дольше, тренируйте её вводом', 'أصبحت راسخة. لتبقى أطول، تدرّب عليها بالكتابة');
addKeys([
  "fbL1:['Aprendida: vuelve en {0}','Learned: it comes back in {0}','Выучена: вернётся через {0}','تعلَّمتها: تعود بعد {0}'],",
  "fbL2:['¡Firme! La acertaste dos veces: vuelve en {0}','Solid! You got it right twice: it comes back in {0}','Прочно! Дважды верно: вернётся через {0}','راسخة! أجبتها صحيحًا مرتين: تعود بعد {0}'],",
  "fbL3:['Afianzada: vuelve en {0}','Well established: it comes back in {0}','Укрепляется: вернётся через {0}','متنقّرة: تعود بعد {0}'],",
  "fbL4:['Consolidada: vuelve en {0}','Consolidated: it comes back in {0}','Закреплена: вернётся через {0}','مثبَّتة: تعود بعد {0}'],",
  "moreNw:['Quedan {0} palabras nuevas por estrenar en esta lección.','{0} new words are still to be introduced in this lesson.','В этом уроке ещё {0} новых слов ждут первого показа.','ما زال في هذا الدرس {0} كلمات جديدة لم تُعرض بعد.'],",
  "moreNw1:['Queda 1 palabra nueva por estrenar en esta lección.','1 new word is still to be introduced in this lesson.','В этом уроке ждёт первого показа ещё 1 новое слово.','ما زالت في هذا الدرس كلمة جديدة واحدة لم تُعرض بعد.'],"
].join('\n'));

/* ── src/extra.css ── */
let c = fs.readFileSync('src/extra.css', 'utf8');
{ const n = c.split('.qt.rt{').length - 1; one(n === 1, 'css: .qt.rt esperado 1, hay ' + n); if (!errs.length) c = c.split('.qt.rt{').join('.qt.ag{'); }

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', s); fs.writeFileSync('src/extra.css', c);
console.log('ok: retoques tras la primera prueba');
