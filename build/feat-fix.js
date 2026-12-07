// Correcciones de la revisión de traducción de los textos nuevos (niveles + descanso de tomate), 2026-12-06.
// Cada sustitución debe encontrarse una sola vez; si no, no se escribe nada. Uso: node build/feat-fix.js
const fs = require('fs');
const F = 'src/app.js';
let src = fs.readFileSync(F, 'utf8');
const R = [
  ['чтобы закрепиться.', 'для закрепления.'],                                                    // brkSub · ru
  ['Повторы не идут отдельно: они сами входят', 'Отдельных повторов нет: они сами входят'],       // libSub · ru
  ['الدروس المتبقية {1}.', 'الدروس المتبقية: {1}.'],                                              // lvLocked · ar
  ["brkFast:['Rápidas','Fast','Быстрых','سريعة']", "brkFast:['Rápidas','Fast','Быстрых','إجابات سريعة']"]   // brkFast · ar
];
const errs = R.filter(([a]) => src.split(a).length - 1 !== 1).map(([a]) => 'esperado 1, hay ' + (src.split(a).length - 1) + ': ' + a);
if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
R.forEach(([a, b]) => { src = src.split(a).join(b); });
fs.writeFileSync(F, src);
console.log('ok: ' + R.length + ' correcciones aplicadas');
