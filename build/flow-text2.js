// Retoques de texto del sistema de aprendizaje. Uso: node build/flow-text2.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [];
const setKey = (k, es, en, ru, ar) => { const re = new RegExp('\\b' + k + ':\\[[^\\]]*\\],?'), n = (s.match(re) || []).length;
  if (n !== 1) errs.push('clave ' + k + ': esperada 1, hay ' + n); else s = s.replace(re, k + ':[' + [es, en, ru, ar].map(x => "'" + x + "'").join(',') + '],'); };
setKey('fbDown', '↓ La conocías, pero se te ha escapado: baja de nivel.', '↓ You knew it, but it slipped: it moves down a level.', '↓ Вы это знали, но забылось: слово понижается.', '↓ كنت تعرفها لكنها أفلتت: تنزل درجة.');
{ const n = s.split('const UI={').length - 1; if (n !== 1) errs.push('const UI={ no aparece una sola vez');
  else s = s.split('const UI={').join("const UI={\nreviewW:['Repasar','Review','Повторить','راجع'],"); }
if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', s);
console.log('ok: retoques de texto');
