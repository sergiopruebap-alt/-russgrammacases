// Administrador permanente y «Cómo van» (2026-12-09). Monta la pieza build/sync-client3.js en src/app.js
// (sustituye funciones enteras por su nombre y añade las nuevas detrás de otra), aplica unos parches sueltos,
// añade los estilos de build/sync3.css y después llama a build/sync-keys3.js para los textos.
// Uso: node build/feat-admin2.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [];
if (s.includes('function syRep(')) { console.log('ERROR · ya está montado'); process.exit(1); }
const once = (from, to) => { const n = s.split(from).length - 1; if (n !== 1) { errs.push('esperado 1, hay ' + n + ' → ' + from.slice(0, 70)); return; } s = s.split(from).join(to); };
/* una función de primer nivel: a = su línea · b = tras su llave de cierre · c = dónde empieza el comentario que
   la acompaña, pegado encima. La llave de cierre está sola en la primera columna o cierra la única línea */
function fnSpan(t, name) {
  const m = new RegExp('(?:^|\\n)((?:async )?function ' + name + '\\()').exec(t); if (!m) return null;
  const a = m.index + (t[m.index] === '\n' ? 1 : 0), lines = t.slice(a).split('\n'), closes = L => /\}\s*(?:\/\*.*?\*\/)?$/.test(L);
  let b = -1, off = a;
  for (let i = 0; i < lines.length; i++, off += lines[i - 1].length + 1) {
    const L = lines[i];
    if (closes(L) && (i === 0 ? /^(?:async )?function /.test(L) : !/^\s/.test(L))) { b = off + L.length; break; }
  }
  if (b < 0) return null;
  let c = a;
  for (;;) { const p = t.lastIndexOf('\n', c - 2), line = t.slice(p + 1, c - 1); if (p >= 0 && /^(\/\*|   |\/\/)/.test(line)) c = p + 1; else break; }
  return { a, b, c };
}

/* ── 1. la pieza ── */
const piece = fs.readFileSync('build/sync-client3.js', 'utf8');
const chunks = piece.split(/\n\/\/# /).slice(1).map(t => { const m = /^(\w+)(?::(\w+))?\n/.exec(t); return m ? { mode: m[1], target: m[2], text: t.slice(m[0].length) } : null; }).filter(Boolean);
let nSwap = 0, nNew = 0;
for (const ch of chunks) {
  if (ch.mode === 'after') {
    const at = fnSpan(s, ch.target); if (!at) { errs.push('after: no encuentro ' + ch.target); continue; }
    const text = '\n' + ch.text.replace(/^\n+/, '').replace(/\s+$/, '');
    s = s.slice(0, at.b) + text + s.slice(at.b); nNew++;
  } else {
    const re = /(?:^|\n)((?:async )?function (\w+)\()/g; let m, prevEnd = null;
    while ((m = re.exec(ch.text))) {
      const name = m[2], src = fnSpan(ch.text, name), old = src ? fnSpan(s, name) : null;
      if (!src) { errs.push('la pieza no cierra ' + name); continue; }
      if (old) { s = s.slice(0, old.a) + ch.text.slice(src.a, src.b) + s.slice(old.b); prevEnd = old.a + (src.b - src.a); nSwap++; }
      else { if (prevEnd === null) { errs.push(name + ': nueva sin función previa en su trozo'); continue; }
        s = s.slice(0, prevEnd) + '\n' + ch.text.slice(src.c, src.b) + s.slice(prevEnd); prevEnd += 1 + src.b - src.c; nNew++; }
    }
  }
}

/* ── 2. parches sueltos ── */
once('   decide si al entrar se ofrecen todos o solo los usados en ese dispositivo.\n', `   decide si al entrar se ofrecen todos o solo los usados en ese dispositivo. Si entra con la clave desde
   su propio perfil, ese perfil pasa a ser administrador para siempre (SY.meAdm) y entra con la sesión.
   Además la app mide su uso (SY.use: tiempo con la app a la vista; SY.ans y SY.ok: respuestas y aciertos) y
   lo sube con el avance: en el panel, «Cómo van» enseña por perfil cómo va, cuánto ha practicado (14 días)
   y si mejora (sus últimos 7 días frente a los 7 anteriores).
`);
once('cloud:null,admin:false,all:[]}', 'cloud:null,admin:false,meAdm:false,all:[],chg:false,use:0,ans:0,ok:0,sent:0}');
once("pfLang=null,ADMK='';", "pfLang=null,ADMK='',ADMS=false,syAct=0;");
once('sg:q.sg,ret:q.ret||0});\n  if(good){ S.ok++;', 'sg:q.sg,ret:q.ret||0});\n  syAnswer(!!good);   /* cuenta la respuesta para el administrador */\n  if(good){ S.ok++;');
once(`(SY.admin?'<button class="pflater" onclick="admOpen()">`, `(syAdm()?'<button class="pflater" onclick="admOpen()">`);
once(`if(SY.admin) h+='<button class="lrow" onclick="admOpen()">`, `if(syAdm()) h+='<button class="lrow" onclick="admOpen()">`);
once('  SY.name=r.j.name; SY.ver=r.j.ver||0; SY.at=r.j.at||0; SY.cloud=null; syN=0; pfRemember(SY.name);', '  if(syMeta().name!==r.j.name){ SY.use=0; SY.ans=0; SY.ok=0; }   /* lo medido que quedara era de otro perfil */\n  SY.name=r.j.name; SY.meAdm=!!r.j.adm; SY.ver=r.j.ver||0; SY.at=r.j.at||0; SY.cloud=null; syN=0; pfRemember(SY.name);');
once('syApply(r.j.state,r.j.name); SY.dirty=false;', 'syApply(r.j.state,r.j.name); SY.dirty=false; SY.chg=false;');
once("if(cloud){ syApply(c.state,SY.name); SY.dirty=false; syBadge('ok'); }", "if(cloud){ syApply(c.state,SY.name); SY.dirty=false; SY.chg=false; syBadge('ok'); }");
once(`addEventListener('pagehide',()=>{ if(SY.on&&SY.name&&SY.dirty&&navigator.sendBeacon) navigator.sendBeacon('api/prof',new Blob([JSON.stringify({a:'save',ver:SY.ver,state:snap()})],{type:'application/json'})); });
addEventListener('online',()=>{ if(SY.dirty) syFlush(true); });`, `addEventListener('pagehide',()=>{ if(!SY.on||!SY.name||!SY.dirty||!navigator.sendBeacon) return; let rep=null; try{ rep=syRep(); }catch(e){}
  if(navigator.sendBeacon('api/prof',new Blob([JSON.stringify(Object.assign({a:'save',ver:SY.ver,state:snap()},rep))],{type:'application/json'}))) syGot(rep); });
/* uso: cualquier toque marca la actividad; cada 15 s se cuenta el tiempo (syTick) */
['pointerdown','keydown','touchstart','wheel','scroll','input'].forEach(ev=>addEventListener(ev,()=>{ syAct=Date.now(); },{passive:true,capture:true}));
setInterval(syTick,15e3);
addEventListener('online',()=>{ if(SY.dirty||SY.use||SY.ans) syFlush(true); });`);

/* ── 3. estilos ── */
const css = fs.readFileSync('build/sync3.css', 'utf8').replace(/\s+$/, '');
let e = fs.readFileSync('src/extra.css', 'utf8');
if (e.includes('v6: administrador permanente')) errs.push('los estilos ya están montados'); else e = e.replace(/\s+$/, '\n\n') + css + '\n';

if (errs.length) { errs.forEach(x => console.log('ERROR · ' + x)); process.exit(1); }
try { new (require('vm').Script)(s); } catch (x) { console.log('ERROR de sintaxis (no se escribe): ' + x.message); process.exit(1); }
fs.writeFileSync('src/app.js', s);
fs.writeFileSync('src/extra.css', e);
console.log('ok: ' + nSwap + ' funciones cambiadas · ' + nNew + ' trozos nuevos · estilos añadidos');
require('./sync-keys3.js');
