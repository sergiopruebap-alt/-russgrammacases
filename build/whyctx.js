// Contexto de los textos señalados: en qué ítems se usa cada explicación, y fragmentos de teoría.
const fs = require('fs');
const d = JSON.parse(fs.readFileSync('build/data.json', 'utf8'));
const S = JSON.parse(fs.readFileSync('build/i18n/src.json', 'utf8'));
const ids = process.argv.slice(2).map(Number);
const want = new Map(ids.map(i => [S[i - 1], i]));
for (const n in d.arrays) d.arrays[n].forEach((e, ei) => e.items.forEach((it, ii) => {
  if (want.has(it.why)) console.log(want.get(it.why) + '  ' + n + '[' + ei + '].' + ii + ' «' + e.title + '» (' + e.kind + ')\n     ' + it.prompt + '\n     ⇒ ' + it.answer + '   trampas ' + JSON.stringify(it.traps) + '\n     why: ' + it.why);
}));
d.exam.items.forEach(it => { if (want.has(it.why)) console.log(want.get(it.why) + '  EXAM\n     ' + it.prompt + '\n     ⇒ ' + it.answer + '   trampas ' + JSON.stringify(it.traps) + '\n     why: ' + it.why); });
const th = [['acc', /reglas críticas|тёть|тёт\b/g], ['gen', /apesar/g], ['ins', /за \+ Acus|за \+ Instr/g]];
for (const [cid, re] of th) {
  const h = d.theory[cid].html; let m;
  while ((m = re.exec(h))) console.log('TEORÍA ' + cid + ' @' + m.index + ': …' + h.slice(Math.max(0, m.index - 260), m.index + 330).replace(/\s+/g, ' ') + '…');
}
// ítems concretos por texto de prompt
for (const needle of ['Мне нравиться', 'зовут Иван и Дмитрий', 'тётей']) for (const n in d.arrays) d.arrays[n].forEach((e, ei) => e.items.forEach((it, ii) => { if (String(it.prompt).includes(needle)) console.log('ITEM ' + n + '[' + ei + '].' + ii + ' «' + e.title + '» (' + e.kind + ') cols ' + JSON.stringify(e.cols) + '\n     ' + it.prompt + '\n     ⇒ ' + it.answer + '  alts ' + JSON.stringify(it.alts) + '  trampas ' + JSON.stringify(it.traps) + '\n     why: ' + it.why); }));
