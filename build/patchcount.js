// Comprueba de una vez todas las claves de los parches de ítems contra el texto del v5 ya corregido.
// Uso: node build/patchcount.js [fragmento …]   (muestra además en qué líneas aparece cada fragmento)
const fs = require('fs'); const F = require('../tools/fixdata');
const raw = fs.readFileSync('C:/Users/Sergio Grata/Downloads/Padeji_Trainer_Completo_v5.html', 'utf8');
const base = F.augment(F.dedupeTraps(F.fixTypos(raw), 'function P(', 'const ORDER='));
let txt = base; const bad = [];
for (const [a, b, n = 1] of F.ITEM_PATCHES) { const c = txt.split(a).length - 1; if (c !== n) bad.push('«' + a + '» esperado ' + n + ' encontrado ' + c); if (c >= 1) txt = txt.split(a).join(b); }
console.log(bad.length ? 'DESACUERDOS (' + bad.length + '):\n' + bad.join('\n') : 'todas las claves coinciden (' + F.ITEM_PATCHES.length + ' parches)');
for (const k of process.argv.slice(2)) { const lines = base.split('\n').filter(l => l.includes(k)); console.log('--- ' + k + ' ×' + lines.length); lines.forEach(l => console.log('    ' + l.slice(0, 170))); }
