// Comprueba la tabla de títulos de la ruta (LTT): una entrada por lección, cuatro textos, el ruso idéntico
// en los cuatro idiomas y ninguna palabra con letras de dos alfabetos.
// Uso: node build/ltCheck.js [--src] [--show]     (--src la lee de src/app.js; por defecto de build/lt-data.js)
const fs = require('fs'), vm = require('vm');
const show = process.argv.includes('--show');
const text = fs.readFileSync(process.argv.includes('--src') ? 'src/app.js' : 'build/lt-data.js', 'utf8');
const a = text.indexOf('const LTT={'), b = text.indexOf('\n};', a);
if (a < 0 || b < 0) { console.log('no encuentro la tabla LTT'); process.exit(1); }
const ctx = {}; vm.createContext(ctx);
vm.runInContext(text.slice(a, b + 3) + '\nthis.LTT=LTT;', ctx);
const LTT = ctx.LTT, errs = [], warns = [];
const N = { a1: 57, b1: 36 }, names = ['es', 'en', 'ru', 'ar'];
const scriptsOf = w => ['Cyrillic', 'Arabic', 'Latin'].filter(s => new RegExp('\\p{Script=' + s + '}', 'u').test(w));
const toks = s => (s.match(/[\u0400-\u04FF\d]+/g) || []).map(w => w.toLowerCase());
/* Las cifras sueltas no cuentan para el cotejo del ruso («los 6 casos» → «الحالات الست»); se listan aparte. */
const words = s => toks(s).filter(w => !/^\d+$/.test(w)), nums = s => toks(s).filter(w => /^\d+$/.test(w));
const subseq = (small, big) => { let p = -1; return small.every(t => { p = big.indexOf(t, p + 1); return p >= 0; }); };
Object.keys(N).forEach(v => { for (let i = 0; i < N[v]; i++) if (!LTT[v + '.' + i]) errs.push('falta ' + v + '.' + i); });
Object.keys(LTT).forEach(k => {
  const t = LTT[k];
  if (!Array.isArray(t) || t.length !== 4 || t.some(s => typeof s !== 'string' || !s.trim())) { errs.push(k + ': no tiene 4 textos'); return; }
  t.forEach((s, i) => {
    if (/['<>&"\t\\]/.test(s)) errs.push(k + '[' + names[i] + ']: contiene comilla simple, <, >, &, comillas, tabulador o barra invertida');
    (s.match(/\p{L}+/gu) || []).forEach(w => { const sc = scriptsOf(w); if (sc.length > 1) errs.push(k + '[' + names[i] + ']: palabra con dos alfabetos «' + w + '» (' + sc.join('+') + ')'); });
    if (i === 3 && /\p{Script=Latin}/u.test(s)) errs.push(k + '[ar]: contiene letras latinas');
    if (i === 2 && /[\p{Script=Latin}\p{Script=Arabic}]/u.test(s)) errs.push(k + '[ru]: contiene letras latinas o árabes');
    if (i < 2 && /\p{Script=Arabic}/u.test(s)) errs.push(k + '[' + names[i] + ']: contiene letras árabes');
  });
  const base = words(t[0]);
  if (JSON.stringify(words(t[1])) !== JSON.stringify(base)) errs.push(k + '[en]: el ruso no coincide con el español\n   es ' + JSON.stringify(base) + '\n   en ' + JSON.stringify(words(t[1])));
  if (JSON.stringify(words(t[3])) !== JSON.stringify(base)) errs.push(k + '[ar]: el ruso no coincide con el español\n   es ' + JSON.stringify(base) + '\n   ar ' + JSON.stringify(words(t[3])));
  if (!subseq(base, words(t[2]))) errs.push(k + '[ru]: falta ruso que sí está en español\n   es ' + JSON.stringify(base) + '\n   ru ' + JSON.stringify(words(t[2])));
  if (t[0].length > 58) errs.push(k + ': título demasiado largo (' + t[0].length + ' caracteres)');
  if (JSON.stringify(nums(t[0])) !== JSON.stringify(nums(t[3]))) warns.push(k + ': cifras es ' + JSON.stringify(nums(t[0])) + ' · ar ' + JSON.stringify(nums(t[3])) + ' · ' + t[3]);
});
/* letras sueltas latinas que se confunden con cirílicas: para revisarlas a ojo */
const look = [];
Object.keys(LTT).forEach(k => LTT[k].forEach((s, i) => { if (i === 2) return; (s.match(/[A-Za-zÀ-ÿ]+/g) || []).forEach(w => { if (/^[aeopcxuyAEHKMOPECTXY]$/.test(w)) look.push(k + '[' + names[i] + '] «' + w + '»'); }); }));
console.log('entradas: ' + Object.keys(LTT).length + ' (a1 ' + Object.keys(LTT).filter(k => k.indexOf('a1.') === 0).length + ' · b1 ' + Object.keys(LTT).filter(k => k.indexOf('b1.') === 0).length + ')');
console.log('letras latinas sueltas (revisar a ojo): ' + (look.join(' · ') || 'ninguna'));
console.log('títulos repetidos en español dentro de un nivel: ' + (Object.keys(LTT).filter(k => Object.keys(LTT).some(o => o !== k && o.split('.')[0] === k.split('.')[0] && LTT[o][0] === LTT[k][0])).join(', ') || 'ninguno'));
const lens = Object.keys(LTT).map(k => LTT[k][0].length);
console.log('longitud en español: mínimo ' + Math.min(...lens) + ' · máximo ' + Math.max(...lens) + ' · media ' + Math.round(lens.reduce((x, y) => x + y, 0) / lens.length));
if (warns.length) console.log('cifras distintas en árabe (revisar):\n   ' + warns.join('\n   '));
if (show) Object.keys(LTT).forEach(k => console.log(k.padEnd(6) + String(LTT[k][0].length).padStart(3) + '  ' + LTT[k].join('   |   ')));
console.log(errs.length ? 'ERRORES (' + errs.length + '):\n' + errs.join('\n') : 'Todo correcto');
process.exit(errs.length ? 1 : 0);
