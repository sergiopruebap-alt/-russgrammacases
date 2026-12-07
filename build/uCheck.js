// Reconciliación del diccionario de interfaz de src/app.js: cada U('clave') usada debe estar definida, cada
// clave definida debe usarse (las dinámicas —U('L'+n), U('star'+n), ternarios— salen como «sin uso estático»)
// y cada entrada debe tener cuatro textos. Uso: node build/uCheck.js
const fs = require('fs');
const src = fs.readFileSync('src/app.js', 'utf8');
const a = src.indexOf('const UI={'), b = src.indexOf('\n};', a);
if (a < 0 || b < 0) { console.log('no encuentro el diccionario UI'); process.exit(1); }
const dict = eval('(' + src.slice(a + 'const UI='.length, b) + '\n})');
const defined = Object.keys(dict);
const used = new Set([...src.matchAll(/U\('([A-Za-z0-9_]+)'/g)].map(m => m[1]));
console.log('claves definidas: ' + defined.length + ' · usadas (estáticas): ' + used.size);
console.log('usadas sin definir: ' + ([...used].filter(k => !(k in dict)).join(', ') || 'ninguna'));
console.log('definidas sin uso estático (' + defined.filter(k => !used.has(k)).length + '): ' + defined.filter(k => !used.has(k)).join(', '));
const bad = defined.filter(k => { const v = dict[k]; return !Array.isArray(v) || v.length !== 4 || v.some(s => typeof s !== 'string' || !s.trim()); });
console.log('entradas que no tienen 4 textos: ' + (bad.join(', ') || 'ninguna'));
/* ninguna palabra con letras de dos alfabetos (una cirílica colada en árabe o latín, p. ej.) */
const scriptsOf = w => ['Cyrillic', 'Arabic', 'Latin', 'Greek', 'Hebrew'].filter(s => new RegExp('\\p{Script=' + s + '}', 'u').test(w));
const mixed = [];
defined.forEach(k => dict[k].forEach((s, i) => { if (typeof s !== 'string') return; (s.match(/\p{L}+/gu) || []).forEach(w => { const sc = scriptsOf(w); if (sc.length > 1) mixed.push(k + '[' + i + '] «' + w + '» (' + sc.join('+') + ')'); }); }));
console.log('palabras con alfabetos mezclados (' + mixed.length + '): ' + (mixed.join(' · ') || 'ninguna'));
