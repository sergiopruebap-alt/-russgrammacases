// Retoques tras la segunda prueba: texto de memoria sin jerga, ✓ en las reglas conseguidas.
// Uso: node build/flow-text3.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [];
const setKey = (k, es, en, ru, ar) => { const re = new RegExp('\\b' + k + ':\\[[^\\]]*\\],?'), n = (s.match(re) || []).length;
  if (n !== 1) errs.push('clave ' + k + ': esperada 1, hay ' + n); else s = s.replace(re, k + ':[' + [es, en, ru, ar].map(x => "'" + x + "'").join(',') + '],'); };
setKey('itemUp', 'Memoria: suben de nivel {0} · bajan {1}', 'Memory: {0} moved up a level · {1} moved down', 'Память: поднялись на уровень {0} · опустились {1}', 'الذاكرة: ارتقى {0} درجة · انزل {1}');
if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', s);
let c = fs.readFileSync('src/extra.css', 'utf8');
const from = '.rule.on{opacity:.72}';
if (c.split(from).length - 1 !== 1) { console.log('ERROR · css: no encuentro .rule.on'); process.exit(1); }
c = c.split(from).join('.rule.on{opacity:.78}\n.rule.on b::after{content:"\\2713";color:var(--ok);margin-inline-start:auto}');
fs.writeFileSync('src/extra.css', c);
console.log('ok: retoques de texto y estilos');
