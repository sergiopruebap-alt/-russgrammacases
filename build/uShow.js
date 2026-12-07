// Muestra entradas del diccionario de interfaz de src/app.js. Uso: node build/uShow.js clave1 clave2 …
const fs = require('fs');
const src = fs.readFileSync('src/app.js', 'utf8');
const a = src.indexOf('const UI={'), b = src.indexOf('\n};', a);
if (a < 0 || b < 0) { console.log('no encuentro el diccionario UI'); process.exit(1); }
const dict = eval('(' + src.slice(a + 'const UI='.length, b) + '\n})');
process.argv.slice(2).forEach(k => { console.log(k + ':'); (dict[k] || []).forEach((s, i) => console.log('  ' + ['es', 'en', 'ru', 'ar'][i] + ' · ' + s));
  console.log('  usos: ' + (src.match(new RegExp("U\\('" + k + "'", 'g')) || []).length); });
