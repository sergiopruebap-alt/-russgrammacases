// Hojas de auditoría de ejercicios: cada ítem con su respuesta y sus opciones erróneas, para comprobar
// que ninguna opción errónea sea también correcta (y que la respuesta oficial lo sea).
// Uso: node tools/audit-sheets.js <build/data.json> <build/audit> [nº de hojas]
const fs = require('fs'), path = require('path');
const [, , dataFile, outDir, nArg] = process.argv;
const d = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const N = +(nArg || 8);
const esc = s => String(s || '').replace(/\s+/g, ' ').trim();
const lines = [];
for (const n in d.arrays) d.arrays[n].forEach((e, ei) => {
  const head = n + '[' + ei + ']';
  if (e.kind === 'sort') e.items.forEach((it, ii) => lines.push({ ex: head + ' «' + e.title + '»', id: head + '.' + ii, k: 'CLASIFICAR en: ' + e.cols.join(' / '), q: it.prompt, a: e.cols[it.answer], w: '', why: it.why }));
  else e.items.forEach((it, ii) => lines.push({ ex: head + ' «' + e.title + '»', id: head + '.' + ii, k: e.kind, q: it.prompt, a: it.answer, w: (it.traps || []).join('  ✗  '), why: it.why }));
});
d.exam.items.forEach((it, i) => lines.push({ ex: 'EXAM «Examen de teoría»', id: 'EXAM.' + i, k: 'examen', q: it.prompt, a: it.answer, w: (it.traps || []).join('  ✗  '), why: it.why }));
// Hojas por bloques contiguos (no se parte un ejercicio entre dos hojas)
const per = Math.ceil(lines.length / N), files = []; let cur = [], lastEx = '';
const flush = () => { if (cur.length) { files.push(cur); cur = []; } };
lines.forEach(l => {
  if (cur.length >= per && l.ex !== lastEx) flush();
  cur.push(l); lastEx = l.ex;
});
flush();
fs.mkdirSync(outDir, { recursive: true });
const KIND = { fill: 'ESCRIBIR', pick: 'OPCIONES', ask: 'CONSTRUIR PREGUNTA', fix: 'CAZAR EL ERROR', examen: 'EXAMEN' };
files.forEach((f, i) => {
  const tsv = f.map(l => [l.id, KIND[l.k] || l.k, l.q, l.a, l.w, l.why, l.ex].join('\t')).join('\n') + '\n';
  fs.writeFileSync(path.join(outDir, 'items-' + (i + 1) + '.tsv'), tsv);
  console.log('items-' + (i + 1) + '.tsv: ' + f.length + ' ítems, ' + tsv.length + ' car., de ' + f[0].id + ' a ' + f[f.length - 1].id);
});
console.log('TOTAL ítems: ' + lines.length);
