// Barrido semántico de las traducciones: cosas que el QA por ítems no puede ver.
//   · tautologías «X = X» (notas del tipo «под = debajo de» mal llevadas a otro idioma)
//   · letras latinas en idiomas que no las usan (ru, ar), dígitos no occidentales
// Uso: node tools/i18n-lint.js <build/i18n> [idioma]
const fs = require('fs'), path = require('path');
const dir = process.argv[2], only = process.argv[3];
const SRC = JSON.parse(fs.readFileSync(path.join(dir, 'src.json'), 'utf8'));
const readTsv = f => { const m = new Map(); if (!fs.existsSync(f)) return m; fs.readFileSync(f, 'utf8').split(/\r?\n/).forEach(l => { const x = l.match(/^\s*(\d{4})[ \t]+(.*)$/); if (x) m.set(+x[1], x[2]); }); return m; };
const plain = s => s.replace(/[\u0400-\u04FF]+/g, ' ');
for (const lang of ['en', 'ru', 'ar']) {
  if (only && lang !== only) continue;
  const tr = new Map();
  for (const f of fs.readdirSync(path.join(dir, 'packets'))) for (const [id, t] of readTsv(path.join(dir, 'out', lang, f))) tr.set(id, t);
  const ovrFile = path.join(dir, 'overrides', lang + '.tsv');
  if (fs.existsSync(ovrFile)) fs.readFileSync(ovrFile, 'utf8').split(/\r?\n/).forEach(l => { const x = l.match(/^\s*(\d{4})[ \t]+([^\t]+?)[ \t]*(?:\t.*)?$/); if (x) tr.set(+x[1], x[2]); });
  const taut = [], latin = [], digits = [];
  tr.forEach((t, id) => {
    const s = SRC[id - 1];
    const m = t.match(/([^\s=«»"()„“]+)(?:\s+с)?\s*=\s*\1(?=$|[\s.,;:)])/);
    if (m && /[A-Za-z\u0400-\u04FF\u0600-\u06FF]/.test(m[1])) taut.push(id + ' | ' + s + '  ⇒  ' + t);
    if (lang !== 'en') { const w = [...new Set((plain(t).match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]{2,}/g) || []))].filter(x => x.toLowerCase() !== 'vs'); if (w.length) latin.push(id + ' | ' + t + '   {' + w.join(',') + '}'); }
    if (/[\u0660-\u0669\u06F0-\u06F9]/.test(t)) digits.push(id + ' | ' + t);
  });
  console.log('== ' + lang + ': ' + tr.size + ' textos · tautologías ' + taut.length + ' · latín ' + latin.length + ' · dígitos orientales ' + digits.length);
  [...taut, ...latin, ...digits].forEach(l => console.log('   ' + l));
}
