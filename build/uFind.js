// Busca en el diccionario de interfaz de src/app.js. Uso: node build/uFind.js <regex> [es|en|ru|ar]
const fs = require('fs');
const src = fs.readFileSync('src/app.js', 'utf8');
const a = src.indexOf('const UI={'), b = src.indexOf('\n};', a);
if (a < 0 || b < 0) { console.log('no encuentro el diccionario UI'); process.exit(1); }
const dict = eval('(' + src.slice(a + 'const UI='.length, b) + '\n})');
const re = new RegExp(process.argv[2], 'i'), lg = ['es', 'en', 'ru', 'ar'].indexOf(process.argv[3] || '');
let n = 0;
Object.keys(dict).forEach(k => { const hit = dict[k].some((s, i) => lg < 0 || i === lg ? re.test(s) : false); if (!hit) return; n++;
  console.log(k + ' · usos ' + (src.split("U('" + k + "'").length - 1)); dict[k].forEach((s, i) => console.log('   ' + ['es', 'en', 'ru', 'ar'][i] + ' · ' + s)); });
console.log('--- ' + n + ' claves');
