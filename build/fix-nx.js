// Sustituye el bloque «qué sigue» de renderHome por build/nx-new.txt (sin ternarios anidados).
// Uso: node build/fix-nx.js (una sola vez; si algo no cuadra exactamente, no escribe nada)
const fs = require('fs');
const L = fs.readFileSync('src/app.js', 'utf8').split(/\r?\n/);
const hits = L.map((l, i) => l.startsWith('  if(up>=0){ const l=A[up]') ? i : -1).filter(i => i >= 0);
if (hits.length !== 1) { console.log('ERROR · esperaba 1 inicio del bloque, hay ' + hits.length); process.exit(1); }
const a = hits[0], b = L.findIndex((l, i) => i >= a && l.includes("onclick=\"openLes('+up+')\""));
if (L[a - 1] !== '  let nx;' || b !== a + 4) { console.log('ERROR · el bloque no tiene la forma esperada (a=' + a + ', b=' + b + ')'); process.exit(1); }
const nw = fs.readFileSync('build/nx-new.txt', 'utf8').replace(/\n$/, '').split('\n');
L.splice(a - 1, 6, ...nw);
fs.writeFileSync('src/app.js', L.join('\n'));
console.log('ok: bloque «qué sigue» reescrito · ' + (b - a + 2) + ' líneas -> ' + nw.length + ' · app.js ' + L.length + ' líneas');
