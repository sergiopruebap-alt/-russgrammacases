// Segunda parte de la limpieza (2026-12-06): la ruta queda con un solo botón principal. Los repasos y los
// fallos no tienen botones propios: entran en la sesión de la lección y la portada muestra la composición.
// Uso: node build/tidy-cta.js  (se ejecuta una sola vez; si algo no cuadra, no escribe nada)
const fs = require('fs');
let errs = [];
const one = (cond, msg) => { if (!cond) errs.push(msg); };
const ASCII = /^[\x20-\x7e]*$/;

const F = 'src/app.js';
const src = fs.readFileSync(F, 'utf8'); const CRLF = src.includes('\r\n');
let L = src.split(/\r?\n/);
const added = [];
const idx = (pred, what) => { const r = L.map((l, i) => pred(l) ? i : -1).filter(i => i >= 0); one(r.length === 1, what + ': esperado 1, hay ' + r.length); return r; };
/* código nuevo = ASCII puro salvo los símbolos previstos (así no se cuela una cirílica parecida a una latina);
   las líneas de comentario van marcadas con cm() y se libran de la comprobación */
const cm = s => '\u0000' + s;
const put = (lines) => { const out = lines.map(s => { const c = s[0] === '\u0000', t = c ? s.slice(1) : s; if (!c) one(ASCII.test(t.replace(/\u25b6|\ud83d\udd01|\u00b7/g, '')), 'línea nueva con caracteres no ASCII: ' + t); added.push(t); return t; }); return out; };
function dropLine(pred, what) { const r = idx(pred, what); if (r.length === 1) L.splice(r[0], 1); }

/* 1 · textos de interfaz: salen los de «Reforzar», entran los de la composición de la sesión */
dropLine(l => l.startsWith('reinf:['), 'reinf');
dropLine(l => l.startsWith('noFails:['), 'noFails');
const SES = { ses: ['Sesión', 'Session', 'Сессия', 'الجلسة'], sesRev: ['repaso', 'review', 'повтор', 'مراجعة'], sesNew: ['nuevo', 'new', 'новое', 'جديد'], sesFail: ['fallos', 'misses', 'ошибки', 'أخطاء'], sesOf: ['de', 'of', 'из', 'من'] };
{ const scriptsIn = w => ['Cyrillic', 'Arabic', 'Latin'].filter(s => new RegExp('\\p{Script=' + s + '}', 'u').test(w)), want = ['Latin', 'Latin', 'Cyrillic', 'Arabic'];
  Object.keys(SES).forEach(k => SES[k].forEach((s, li) => s.split(/[^\p{L}]+/u).filter(Boolean)
    .forEach(w => { const sc = scriptsIn(w); one(sc.length === 1 && sc[0] === want[li], k + '[' + li + ']: alfabeto inesperado en «' + w + '»'); }))); }
{ const r = idx(l => l.startsWith('allUp:['), 'allUp');
  if (r.length === 1) L.splice(r[0] + 1, 0, Object.keys(SES).map(k => k + ':[' + SES[k].map(s => "'" + s + "'").join(',') + ']').join(',') + ','); }

/* 2 · composición de la sesión: planLes (con repaso atrasado la sesión se dedica a él) */
{ const s = idx(l => l.startsWith('  const rev=dueOf(v,i).slice(0,8),pr=prior(v,i,i?8:0)'), 'rev/pr/nw de startLes');
  if (s.length === 1) { const a = s[0];
    one(L[a - 1].startsWith('  /* material nuevo') && L[a + 1].startsWith('  if(!all.length) return none(info(v,i).nx); begin(all,v,i); }'), 'startLes no es el esperado');
    L.splice(a - 1, 3); L.splice.apply(L, [a - 1, 0].concat(put([
      '  const p=planLes(v,i),all=shuffle([...p.pr,...p.rev,...p.nw]);',
      '  if(!all.length) return none(info(v,i).nx); begin(all,v,i); }',
      cm('/* Qué lleva la sesión de una lección: repasos pendientes de lecciones anteriores (los fallos primero),'),
      cm('   los de la propia lección y material nuevo (12 \u00edtems: una lecci\u00f3n t\u00edpica de 10 se estrena en una sesi\u00f3n; menos si'),
      cm('   toca mucho repaso). Con mucho repaso atrasado la sesi\u00f3n se dedica a \u00e9l: hasta 30 repasos y nada nuevo. */'),
      'const BACKLOG=16;',
      'function planLes(v,i){ const rev=dueOf(v,i).slice(0,8),pend=prior(v,i,999),late=pend.length>BACKLOG;',
      "  const pr=pend.slice(0,late?Math.max(0,30-rev.length):i?8:0),nw=late?[]:LES[v][i].items.filter(o=>!S.mem[o.id]).slice(0,rev.length>=8?6:pr.length>=6?10:12);",
      '  return {rev,pr,nw,pend:rev.length+pend.length}; }']))); } }
{ const s = idx(l => l.startsWith('function startWeak(){'), 'startWeak');
  if (s.length === 1) { one(L[s[0] + 2].includes("U('noFails')"), 'startWeak no mide 3 líneas'); L.splice(s[0], 3); } }

/* 3 · portada: un solo botón principal + composición de la sesión */
{ const a = idx(l => l.startsWith('  const doneN=SI.filter(x=>x.pass).length,fresh='), 'inicio del bloque CTA'),
      b = idx(l => l.startsWith("  cta+=(failN?"), 'final del bloque CTA');
  if (a.length === 1 && b.length === 1) { one(b[0] === a[0] + 8, 'el bloque CTA no mide 9 líneas');
    L.splice(a[0], 9); L.splice.apply(L, [a[0], 0].concat(put([
      '  const doneN=SI.filter(x=>x.pass).length,fresh=SI.every(x=>!x.seen);',
      '  const dueN=SI.reduce((a,x,i)=>a+(open[i]?x.du:0),0);',
      '',
      "  let cta='<div class=\"cta\">';",
      '  if(up>=0){ const l=A[up],p=planLes(v,up),nr=p.rev.length+p.pr.length,nf=p.pr.concat(p.rev).filter(o=>S.mem[o.id].x).length,nn=p.nw.length;',
      "    cta+='<div class=\"kick\">'+U(fresh?'startHere':'cont')+'</div><h2>'+T(tr(l.title))+'</h2><p>'+T(tn(l.cid)+' \u00b7 '+where(v,l))+'</p><div class=\"bar\"><i style=\"width:'+SI[up].lp+'%\"></i></div><div class=\"btns\"><button class=\"btn pri big\" onclick=\"openLes('+up+')\">\u25b6 '+U('cont')+'</button></div>'",
      "      +'<div class=\"sess\">'+(nr||nn?U('ses')+' \u00b7 '+U('sesRev')+': '+nr+(p.pend>nr?' '+U('sesOf')+' '+p.pend:'')+(nf?' ('+nf+' '+U('sesFail')+')':'')+(nn?' \u00b7 '+U('sesNew')+': '+nn:''):U('noneDue',fmt(SI[up].nx)))+'</div>'; }",
      '  else{ const nx=Math.min.apply(null,SI.filter((x,i)=>open[i]).map(x=>x.nx));',
      "    cta+='<div class=\"kick\">'+U('cont')+'</div><h2>'+U('allDone')+'</h2><p>'+U('allDoneD')+'</p><div class=\"btns\">'",
      "      +(dueN?'<button class=\"btn pri big\" onclick=\"startMix()\">\ud83d\udd01 '+U('revDay',dueN)+'</button>':'<button class=\"btn big\" disabled>'+U('allUp')+'</button>')+'</div>'",
      "      +(dueN?'':'<div class=\"sess\">'+U('noneDue',fmt(nx))+'</div>'); }",
      "  cta+='</div>';"]))); } }

/* 4 · resultado: el repaso solo se ofrece como botón cuando el nivel ya está completado */
{ const r = idx(l => l.includes(',failN=SI.reduce((a,x,i)=>a+(op[i]?x.fail:0),0)'), 'failN del resultado');
  if (r.length === 1) L[r[0]] = L[r[0]].replace(',failN=SI.reduce((a,x,i)=>a+(op[i]?x.fail:0),0)', ''); }
{ const r = idx(l => l.startsWith(`  if(dueN) btns+='<button class="btn" onclick="startMix()">`), 'botón de repaso del resultado');
  if (r.length === 1) { one(L[r[0] + 1].includes("U('reinf',failN)"), 'la línea de Reforzar del resultado no está donde se esperaba');
    L.splice(r[0], 2, put(["  else if(dueN&&!S.exam&&!S.free) btns+='<button class=\"btn pri\" onclick=\"startMix()\">\ud83d\udd01 '+U('revDay',dueN)+'</button>';"])[0]); } }

const out = L.join(CRLF ? '\r\n' : '\n');
['startWeak', "U('reinf')", "U('noFails')", 'failN', 'slice(0,8),pr=prior'].forEach(s => one(!out.includes(s), 'queda una referencia: ' + s));
['ses', 'sesRev', 'sesNew', 'sesFail', 'sesOf'].forEach(k => one(out.includes(k + ":[") && out.includes("U('" + k + "')"), 'texto nuevo sin usar o sin definir: ' + k));
one(/if\(cur\)\{[^\n]*\n[^\n]*\}\n  else if\(dueN&&!S\.exam&&!S\.free\)/.test(out), 'el «else if» del resultado no sigue al bloque if(cur)');

/* ── src/extra.css ── */
const C = 'src/extra.css';
let css = fs.readFileSync(C, 'utf8').split(/\r?\n/);
{ const r = css.map((l, i) => l.startsWith('.btns{') ? i : -1).filter(i => i >= 0); one(r.length === 1, 'css .btns: esperado 1, hay ' + r.length);
  if (r.length === 1) css.splice(r[0] + 1, 0, '.cta .sess{margin-top:12px;font-size:13px;color:var(--tx2)}'); }

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync(F, out); fs.writeFileSync(C, css.join(CRLF ? '\r\n' : '\n'));
console.log('app.js: ' + L.length + ' líneas · líneas nuevas ' + added.length + ' · css: 1 regla añadida');
