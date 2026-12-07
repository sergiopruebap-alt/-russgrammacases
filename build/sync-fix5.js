// El administrador entra también desde el menú de su propio perfil (hasta ahora solo desde la pantalla de
// perfiles, así que para renovar un PIN tenía que salir antes del suyo). Con un perfil activo, al salir del
// panel se cierra la ventana en vez de pasar al selector, y si el administrador borra su propio perfil el
// dispositivo queda como después de salir de un perfil. Uso: node build/sync-fix5.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [];
const crlf = (s.match(/\r\n/g) || []).length, lf = (s.match(/\n/g) || []).length;
const once = (from, to) => { const n = s.split(from).length - 1; if (n !== 1) { errs.push('esperado 1, hay ' + n + ' → ' + from.slice(0, 60)); return; } s = s.split(from).join(to); };
const onceRe = (re, fn, what) => { const n = (s.match(new RegExp(re.source, 'g')) || []).length; if (n !== 1) { errs.push('esperado 1, hay ' + n + ' → ' + what); return; } s = s.replace(re, fn); };

/* 1. fila «Administrador» en el menú del perfil activo (admOpen cierra el menú solo), detrás de «Cambiar de perfil» */
onceRe(/([ \t]*)(h\+='<button class="lrow" onclick="profOut\(\)"><span class="nm">[^\n]*<\/button>';)(\r?\n)/,
  (m, ind, line, nl) => ind + line + nl + ind + "if(SY.admin) h+='<button class=\"lrow\" onclick=\"admOpen()\"><span class=\"nm\">\\ud83d\\udee1 '+U('pfAdmin')+'</span></button>';" + nl,
  'la fila «Cambiar de perfil» del menú');

/* 2. «Volver» y «Salir del administrador»: con un perfil activo, cerrar */
const backRe = /pfModeSet\(\\'pick\\'\)/g;
{ const n = (s.match(backRe) || []).length;
  if (n !== 2) errs.push('esperaba 2 enlaces hacia el selector, hay ' + n); else s = s.replace(backRe, 'admBack()'); }

/* 3. funciones nuevas */
onceRe(/(\r?\n)function admOpen\(\)\{/, (m, nl) => [
  '/* desde un perfil activo el panel se abre desde su menú: al salir se cierra la ventana, no se pasa al selector */',
  "function admBack(){ if(SY.name) profClose(); else pfModeSet('pick'); }",
  '/* el administrador borró el perfil con el que está en este dispositivo: la sesión ya no vale y el dispositivo',
  '   queda como después de salir de un perfil (el avance local se retira a .bak, como al cambiar de perfil) */',
  'async function syGone(){',
  "  try{ await api('logout'); }catch(e){}",
  "  try{ const raw=localStorage.getItem(STORE6); if(raw) localStorage.setItem(STORE6+'.bak',raw); localStorage.removeItem(STORE6); }catch(e){}",
  '  syMeta({name:null,ver:0,dirty:false}); location.reload();',
  '}',
  'function admOpen(){'].join(nl), 'function admOpen');

/* 4. borrar el propio perfil */
once("if(r&&r.s===200){ admMsg(U('adDeleted',p.name)); pfForget(p.name); await admLoad(); }",
     "if(r&&r.s===200){ admMsg(U('adDeleted',p.name)); pfForget(p.name); if(p.name===SY.name){ await syGone(); return; } await admLoad(); }");

console.log('fines de línea: CRLF ' + crlf + ' · LF ' + (lf - crlf));
if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
try { new (require('vm').Script)(s); } catch (e) { console.log('ERROR de sintaxis (no se escribe): ' + e.message); process.exit(1); }
fs.writeFileSync('src/app.js', s);
console.log('ok: «Administrador» en el menú del perfil activo; salir cierra la ventana; borrar el propio perfil deja el dispositivo limpio');
