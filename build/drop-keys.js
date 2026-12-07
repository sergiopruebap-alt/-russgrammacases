// Quita claves del diccionario de interfaz que ya no se usan. Uso: node build/drop-keys.js clave1 clave2 …
// (escribe solo si cada clave aparece exactamente una vez y no se usa en el código)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [];
process.argv.slice(2).forEach(k => {
  const re = new RegExp('\\b' + k + ':\\[[^\\]]*\\],?', 'g'), n = (s.match(re) || []).length, u = (s.match(new RegExp("U\\('" + k + "'")) || []).length;
  if (n !== 1) errs.push('clave ' + k + ': esperada 1, hay ' + n);
  if (u) errs.push('clave ' + k + ': aún se usa ' + u + ' vez/veces');
  if (!errs.length) s = s.replace(re, '');
});
if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', s);
console.log('ok: quitadas ' + process.argv.slice(2).join(', '));
