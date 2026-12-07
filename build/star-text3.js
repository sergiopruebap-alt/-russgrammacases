// En modo Escribir, la etiqueta de tipo de pregunta salía con el punto duplicado («Rellenar hueco · · Escritura»):
// los cuatro idiomas ya traen el «· » delante en easy_mode.
// Uso: node build/star-text3.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const from = "(S.mode==='hard'&&isInput?' \\u00b7 '+t('easy_mode'):'')", to = "(S.mode==='hard'&&isInput?t('easy_mode'):'')";
const n = s.split(from).length - 1;
if (n !== 1) { console.log('ERROR: esperado 1, hay ' + n); process.exit(1); }
fs.writeFileSync('src/app.js', s.split(from).join(to));
console.log('ok: punto duplicado quitado');
