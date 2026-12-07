// Inspección: formas de los ítems según tipo, examen y teoría (para construir las hojas de revisión).
const fs = require('fs');
const d = JSON.parse(fs.readFileSync('build/data.json', 'utf8'));
const kinds = {};
for (const n in d.arrays) d.arrays[n].forEach(e => { kinds[e.kind] = kinds[e.kind] || []; if (kinds[e.kind].length < 2) kinds[e.kind].push({ lesson: n, title: e.title, keys: Object.keys(e), item: e.items[0] }); });
for (const k in kinds) { console.log('== kind ' + k); kinds[k].forEach(x => console.log('   ' + JSON.stringify(x).slice(0, 600))); }
console.log('== exam keys', Object.keys(d.exam), 'items', d.exam.items.length);
[0, 1, 2].forEach(i => console.log('   ' + JSON.stringify(d.exam.items[i]).slice(0, 500)));
console.log('== PL', Object.keys(d.PL), 'a1 stages', d.PL.a1.length, JSON.stringify(d.PL.a1[0][0]).slice(0, 200));
console.log('== theory', Object.keys(d.theory).map(c => c + '=' + d.theory[c].html.length + ' (' + Object.keys(d.theory[c]).join(',') + ')').join('  '));
const ex = d.arrays[Object.keys(d.arrays)[0]][0];
console.log('== exercise keys sample', JSON.stringify(Object.fromEntries(Object.entries(ex).filter(([k]) => k !== 'items'))));
