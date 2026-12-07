// Pulido: en «Cambiar PIN», un PIN actual equivocado decía «Nombre o PIN incorrecto» (ahí no hay nombre).
// Añade la clave cpEBad al diccionario UI y la usa cpSend. Uso: node build/sync-fix4.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [];
const key = 'cpEBad', t = ['PIN actual incorrecto. Intentos que te quedan: {0}.', 'Wrong current PIN. Attempts left: {0}.', 'Неверный текущий PIN-код. Осталось попыток: {0}.', 'الرقم السري الحالي غير صحيح. المحاولات المتبقية: {0}.'];
if (new RegExp('\\n' + key + ':\\[').test(s)) errs.push('la clave ' + key + ' ya existe');
const a = s.indexOf('\nconst UI={'), b = s.indexOf('\n};', a);
if (a < 0 || b < 0) errs.push('no encuentro el diccionario UI');
else s = s.slice(0, b) + (/\n[^\n]*[^,\s]\s*$/.test(s.slice(a, b)) ? ',' : '') + '\n' + key + ':[' + t.map(x => "'" + x + "'").join(',') + '],' + s.slice(b);
const from = "if(r.s===401) return err.textContent=U('pfEBad',r.j.left||0);\n  if(r.s===429) return err.textContent=U('pfELock',r.j.wait||10);\n  if(r.s!==200) return err.textContent=U('pfESrv');\n  profClose(); toast(U('cpDone'),3000);";
const to = "if(r.s===401) return err.textContent=U('cpEBad',r.j.left||0);\n  if(r.s===429) return err.textContent=U('pfELock',r.j.wait||10);\n  if(r.s!==200) return err.textContent=U('pfESrv');\n  profClose(); toast(U('cpDone'),3000);";
if (s.split(from).length - 1 !== 1) errs.push('no encuentro la línea de cpSend (' + (s.split(from).length - 1) + ')'); else s = s.split(from).join(to);
if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
try { new (require('vm').Script)(s); } catch (e) { console.log('ERROR de sintaxis (no se escribe): ' + e.message); process.exit(1); }
fs.writeFileSync('src/app.js', s);
console.log('ok: mensaje propio para el PIN actual equivocado');
