// Vuelve a copiar la tabla de títulos (build/lt-data.js) dentro de src/app.js, sustituyendo la que haya.
// Uso: node build/ltSet.js
const fs = require('fs');
const src = fs.readFileSync('src/app.js', 'utf8');
const data = fs.readFileSync('build/lt-data.js', 'utf8').replace(/\n$/, '');
const a = src.indexOf('/* ── Títulos de la ruta ──'), b = src.indexOf('\n};', src.indexOf('const LTT={', a));
if (a < 0 || b < 0) { console.log('ERROR: no encuentro la tabla LTT en src/app.js'); process.exit(1); }
fs.writeFileSync('src/app.js', src.slice(0, a) + data + src.slice(b + 2));
console.log('ok: tabla de títulos sincronizada (' + (data.match(/^'[ab]1\.\d+':\[/gm) || []).length + ' títulos)');
