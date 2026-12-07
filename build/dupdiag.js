// Diagnóstico: opciones duplicadas en ítems con trampas (la correcta aparece dos veces).
const fs = require('fs');
const d = JSON.parse(fs.readFileSync('build/data.json', 'utf8'));
const norm = s => String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '');
const rows = []; let withTraps = 0, dupA = 0, dupT = 0, byKind = {}, bySize = {};
for (const n in d.arrays) d.arrays[n].forEach((e, ei) => e.items.forEach((it, ii) => {
  if (!it.traps || !it.traps.length) return;
  withTraps++;
  const corr = [it.answer, ...(it.alts || []).slice(1)].map(norm);
  const seen = new Set(corr), traps = [], dupAns = [], dupSelf = [];
  it.traps.forEach(t => { const k = norm(t); if (corr.includes(k)) dupAns.push(t); else if (seen.has(k)) dupSelf.push(t); else { seen.add(k); traps.push(t); } });
  if (dupAns.length) dupA++; if (dupSelf.length) dupT++;
  if (dupAns.length || dupSelf.length) {
    byKind[e.kind] = (byKind[e.kind] || 0) + 1;
    bySize[traps.length + 1] = (bySize[traps.length + 1] || 0) + 1;
    rows.push({ n, t: e.title, k: e.kind, ei, ii, prompt: it.prompt, answer: it.answer, alts: it.alts, traps: it.traps, dupAns, dupSelf, left: traps });
  }
}));
const ex = d.exam.items.filter(it => it.traps || []).map(it => ({ n: 'EXAM', t: 'examen', k: 'exam', prompt: it.prompt, answer: it.answer, traps: it.traps, alts: it.alts }));
let examDup = 0;
ex.forEach(it => { const corr = [it.answer, ...(it.alts || []).slice(1)].map(norm); const seen = new Set(corr); it.d = []; (it.traps || []).forEach(t => { const k = norm(t); if (seen.has(k)) it.d.push(t); seen.add(k); }); if (it.d.length) examDup++; });
console.log('ítems con trampas: ' + withTraps + ' · con trampa = respuesta: ' + dupA + ' · con trampas repetidas entre sí: ' + dupT);
console.log('por tipo: ' + JSON.stringify(byKind));
console.log('opciones distintas que quedan tras quitar duplicados: ' + JSON.stringify(bySize));
console.log('examen con duplicados: ' + examDup + '/' + ex.length);
ex.filter(it => it.d.length).forEach(it => console.log('   EXAM', it.prompt, '|', it.answer, '|', it.traps.join(' / ')));
// ejemplos por ejercicio
const byEx = {}; rows.forEach(r => { byEx[r.n + ' · ' + r.t] = (byEx[r.n + ' · ' + r.t] || 0) + 1; });
console.log('ejercicios afectados: ' + Object.keys(byEx).length);
Object.entries(byEx).sort((a, b) => b[1] - a[1]).slice(0, 40).forEach(([k, v]) => console.log('   ×' + v + '  ' + k));
console.log('--- muestras');
const step = Math.max(1, Math.floor(rows.length / 45));
for (let i = 0; i < rows.length; i += step) { const r = rows[i]; console.log('   [' + r.n + '] ' + r.prompt + '  ⇒ ' + r.answer + '   trampas: ' + JSON.stringify(r.traps) + '   dup: ' + JSON.stringify(r.dupAns.concat(r.dupSelf))); }
// cuántas quedan con <=2 opciones
const few = rows.filter(r => r.left.length + 1 <= 2);
console.log('--- quedarían con 1–2 opciones: ' + few.length);
few.forEach(r => console.log('   [' + r.n + '] ' + r.prompt + '  ⇒ ' + r.answer + '   ' + JSON.stringify(r.traps) + ' alts ' + JSON.stringify(r.alts)));
fs.writeFileSync('build/dups.json', JSON.stringify(rows, null, 1));
