// Depuración: puntos de código de los caracteres de un título y fuentes con que se dibuja.
// Uso: node build/dbg-title.js <clave>
const fs = require('fs'), vm = require('vm');
const key = process.argv[2] || 'a1.3';
const src = fs.readFileSync('src/app.js', 'utf8');
const a = src.indexOf('const LTT={'), b = src.indexOf('\n};', a);
const ctx = {}; vm.createContext(ctx);
vm.runInContext(src.slice(a, b + 3) + '\nthis.LTT=LTT;', ctx);
const t = ctx.LTT[key];
t.forEach((s, i) => {
  const odd = [...s].map((ch, k) => [k, ch, ch.codePointAt(0)]).filter(x => { const c = x[2]; return !(c < 0x2000 || (c >= 0x400 && c <= 0x4FF) || (c >= 0x600 && c <= 0x6FF)); });
  console.log(['es', 'en', 'ru', 'ar'][i], JSON.stringify(s), 'raros:', odd.map(x => x[0] + ':' + x[1] + '=U+' + x[2].toString(16).toUpperCase()).join(' ') || 'ninguno');
});
/* todo el alfabeto cirílico usado en la tabla debe ser de U+0400–U+04FF */
const all = Object.keys(ctx.LTT).flatMap(k => [...ctx.LTT[k][0]]);
const greek = all.filter(ch => /[\u0370-\u03FF]/.test(ch));
const homoglyphLatin = all.filter(ch => /[aeopcxuyABEKMHOPECTX]/.test(ch));
console.log('griego en los títulos españoles:', greek.length, '· letras latinas sueltas sospechosas:', homoglyphLatin.join('') || 'ninguna');
