// Desglose de paréntesis por línea (fuera de cadenas) para un rango de src/app.js. Uso: node build/pdelta.js <desde> <hasta>
const fs = require('fs');
const L = fs.readFileSync('src/app.js', 'utf8').split(/\r?\n/);
const a = +process.argv[2], b = +process.argv[3];
for (let n = a; n <= b; n++) {
  const l = L[n - 1] || ''; let q = null, d = 0; const ev = [];
  for (let k = 0; k < l.length; k++) { const c = l[k];
    if (q) { if (c === '\\') { k++; continue; } if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; }
    if ('([{'.includes(c)) { d++; ev.push(c); } else if (')]}'.includes(c)) { d--; ev.push(c); } }
  console.log(n + ' delta=' + d + (q ? '  CADENA ABIERTA ' + q : '') + '  ' + ev.join(''));
}
