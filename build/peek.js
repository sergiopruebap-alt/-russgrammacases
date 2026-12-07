// Muestra trozos de un archivo de texto alrededor de anclas. Cada ancla se imprime con su contexto.
// Uso: node build/peek.js <archivo> <antes> <longitud> <ancla1> [ancla2 …]
//   Las anclas "\n" se sustituyen por saltos de línea; "\u0041" y similares se decoden.
const fs = require('fs');
const [, , file, bStr, nStr, ...anchors] = process.argv;
const before = +(bStr || 0), len = +(nStr || 600);
const dec = a => a.replace(/\\n/g, '\n').replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
const s = fs.readFileSync(file, 'utf8');
for (const raw of anchors) {
  const a = dec(raw), i = s.indexOf(a);
  if (i < 0) { console.log('=== (no encuentro) ' + a + ' ==='); continue; }
  const line = s.slice(0, i).split('\n').length;
  console.log('=== ' + a + '  [línea ' + line + '] ===');
  console.log(s.slice(Math.max(0, i - before), i + len));
}
