// Imprime las líneas del DSL (texto v5 ya corregido) de los ítems que quiero parchear a mano.
const fs = require('fs');
const F = require('../tools/fixdata');
const raw = fs.readFileSync('C:/Users/Sergio Grata/Downloads/Padeji_Trainer_Completo_v5.html', 'utf8');
const txt = F.augment(F.dedupeTraps(F.fixTypos(raw), 'function P(', 'const ORDER='));
const want = process.argv.slice(2);
for (const w of want) {
  const re = new RegExp('^\\|?' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'm');
  const lines = txt.split('\n').filter(l => l.startsWith(w));
  console.log('### ' + w + '  → ' + lines.length + ' línea(s)');
  lines.forEach(l => console.log('   ' + l));
}
