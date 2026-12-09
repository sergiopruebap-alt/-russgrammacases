// Coherencia de vocabulario entre las 5 partes: para cada palabra rusa que aparece como entrada (palabra
// suelta de ordenar o lado izquierdo de una transformación) lista las traducciones distintas en español y en
// inglés, y marca las que no coinciden. Uso: node build/tx-cons.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'a1-tx', 'solved');
const rows = [];
for (let b = 1; b <= 5; b++) {
  const src = fs.readFileSync(path.join(dir, 'in', 'b' + b + '.tsv'), 'utf8').split('\n').filter(l => l.trim());
  const parts = fs.readdirSync(path.join(dir, 'out')).filter(f => f.startsWith('b' + b + '.p') && f.endsWith('.tsv')).sort();
  const lines = parts.reduce((a, f) => a.concat(fs.readFileSync(path.join(dir, 'out', f), 'utf8').split('\n').filter(l => l.trim())), []);
  src.forEach((s, i) => { const c = (lines[i] || '').split('\t'), a = s.split('\t'); rows.push({ b, id: a[0], ru: a[1], es: c[1] || '', en: c[2] || '' }); });
}
/* pistas entre paréntesis del prompt original (la forma básica de la palabra que se practica) con su traducción vieja */
const words = new Map();
const add = (ru, es, en, where) => { if (!ru) return; if (!words.has(ru)) words.set(ru, []); words.get(ru).push({ es, en, where }); };
rows.forEach(r => {
  const left = r.ru.split('\u2192')[0].replace(/\([^()]*\)\s*/, '').split(' + ')[0].trim();
  if (/^[\u0430-\u044f\u0451 -]+$/.test(left) && (r.ru.includes('\u2192') || !/\s/.test(r.ru))) add(left, r.es.split('\u2192')[0].trim(), r.en.split('\u2192')[0].trim(), 'b' + r.b + ' ' + r.id);
  const h = /\(([^()]+)\)\s*$/.exec(r.ref = r.ru);
});
const out = [];
for (const [ru, l] of words) {
  const es = [...new Set(l.map(x => x.es))], en = [...new Set(l.map(x => x.en))];
  if (es.length > 1 || en.length > 1) out.push(ru + '  ⇒  es: ' + es.join(' | ') + '   en: ' + en.join(' | ') + '   [' + l.map(x => x.where + '=' + x.es + '/' + x.en).join(' · ') + ']');
}
console.log('palabras de entrada: ' + words.size + ' · con más de una traducción: ' + out.length);
out.forEach(x => console.log('  ' + x));
