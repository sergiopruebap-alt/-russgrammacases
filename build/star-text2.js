// Falta un espacio tras el separador en la pista de la tercera estrella («…(objetivo 100 %) ·afianza…»).
// Uso: node build/star-text2.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const from = ".filter(Boolean).join(' \\u00b7')); }", to = ".filter(Boolean).join(' \\u00b7 ')); }";
const n = s.split(from).length - 1;
if (n !== 1) { console.log('ERROR: esperado 1, hay ' + n); process.exit(1); }
fs.writeFileSync('src/app.js', s.split(from).join(to));
console.log('ok: separador con sus espacios');
