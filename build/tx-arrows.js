// Repaso de las líneas con flecha y de otras formas delicadas en las traducciones ya hechas: sirve para
// ver si todas las partes siguen la misma convención (palabra sola a la izquierda, sin artículo).
// Uso: node build/tx-arrows.js [flechas|comillas|iguales|todas]
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'a1-tx', 'solved');
const what = process.argv[2] || 'flechas';
const rows = [];
for (let b = 1; b <= 5; b++) {
  const src = fs.readFileSync(path.join(dir, 'in', 'b' + b + '.tsv'), 'utf8').split('\n').filter(l => l.trim());
  const parts = fs.existsSync(path.join(dir, 'out')) ? fs.readdirSync(path.join(dir, 'out')).filter(f => f.startsWith('b' + b + '.p') && f.endsWith('.tsv')).sort() : [];
  const lines = parts.reduce((a, f) => a.concat(fs.readFileSync(path.join(dir, 'out', f), 'utf8').split('\n').filter(l => l.trim())), []);
  src.forEach((s, i) => { const c = (lines[i] || '').split('\t'), a = s.split('\t'); rows.push({ b, id: a[0], ru: a[1], es: c[1] || '', en: c[2] || '' }); });
}
const art = s => /^(el|la|los|las|un|una|unos|unas)\s/i.test(s);
let n = 0, withArt = 0, noArt = 0;
for (const r of rows) {
  const left = r.es.split('\u2192')[0].trim();
  const arrow = r.ru.includes('\u2192');
  const show = what === 'todas' || (what === 'flechas' && arrow) || (what === 'comillas' && /["«»„“”]/.test(r.es + r.en)) || (what === 'iguales' && r.es === r.en);
  if (arrow) { n++; if (art(left)) withArt++; else noArt++; }
  if (show) console.log('b' + r.b + '\t' + r.id + '\t' + r.ru + '\t' + r.es + '\t' + r.en + (arrow && art(left) ? '\t<<ARTÍCULO' : ''));
}
console.log('---');
console.log('líneas con flecha: ' + n + ' · con artículo a la izquierda (es): ' + withArt + ' · sin artículo: ' + noArt);
