// Pulido tras las pruebas (2026-12-06): «↑ 1 ítems subieron de caja» → redacción que no depende del plural.
// Uso: node build/feat-fix2.js  (una sola vez; si no encuentra la línea exactamente una vez, no escribe)
const fs = require('fs');
const F = 'src/app.js';
let L = fs.readFileSync(F, 'utf8').split(/\r?\n/);
const at = L.map((l, i) => l.startsWith('itemUp:[') ? i : -1).filter(i => i >= 0);
if (at.length !== 1) { console.log('ERROR · itemUp: esperado 1, hay ' + at.length); process.exit(1); }
L[at[0]] = "itemUp:['\u2191 Suben de caja: {0} \u00b7 \u2193 Bajan: {1}','\u2191 Moved up: {0} \u00b7 \u2193 Dropped: {1}','\u2191 Поднялись: {0} \u00b7 \u2193 Опустились: {1}','\u2191 ارتقى: {0} \u00b7 \u2193 تراجع: {1}'],";
fs.writeFileSync(F, L.join('\n'));
console.log('ok: itemUp reescrito sin plural');
