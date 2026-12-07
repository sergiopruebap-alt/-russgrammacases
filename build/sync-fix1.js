// Arreglo puntual: la última clave del diccionario UI (resetQ) no llevaba coma y los textos del perfil se
// añadieron detrás. Uso: node build/sync-fix1.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const from = /\n(resetQ:\[[^\]\n]*\])\npfT:\[/, n = (s.match(new RegExp(from.source, 'g')) || []).length;
if (n !== 1) { console.log('ERROR: esperado 1, hay ' + n); process.exit(1); }
s = s.replace(from, '\n$1,\npfT:[');
try { new (require('vm').Script)(s); } catch (e) { console.log('ERROR de sintaxis tras el arreglo: ' + e.message); process.exit(1); }
fs.writeFileSync('src/app.js', s);
console.log('ok: coma añadida tras resetQ');
