// Verificación final de los datos: cada parche está aplicado, no hay opciones repetidas, y lista de
// ítems con varias respuestas aceptadas. Uso: node build/finalcheck.js
const fs = require('fs'); const F = require('../tools/fixdata');
const d = JSON.parse(fs.readFileSync('build/data.json', 'utf8'));
const line = it => [it.prompt, (it.alts || [it.answer]).join('~'), (it.traps || []).join(';'), it.why].join('|');
const lines = [];
for (const n in d.arrays) d.arrays[n].forEach((e, ei) => e.items.forEach((it, ii) => lines.push({ n: n + '[' + ei + '].' + ii, kind: e.kind, it, l: line(it) })));
d.exam.items.forEach((it, i) => lines.push({ n: 'EXAM.' + i, kind: 'exam', it, l: line(it) }));
let miss = 0;
/* Un parche puede retocar la salida de otro anterior (p. ej. añadir una pista a una línea ya parcheada): se
   comprueba cada salida con los parches posteriores aplicados en cadena, no tal cual fue escrita. */
const later = (t, from) => F.ITEM_PATCHES.slice(from + 1).reduce((s, [x, y]) => s.includes(x) ? s.split(x).join(y) : s, t);
F.ITEM_PATCHES.forEach(([a, b], k) => { const parts = later(b, k).split('|'); if (!lines.some(x => parts.every(p => x.l.includes(p)))) { miss++; console.log('PARCHE SIN APLICAR: ' + a); } });
console.log('parches: ' + F.ITEM_PATCHES.length + ' · sin aplicar: ' + miss);
// opciones repetidas (con ё plegada) y respondidas por varias formas
let dup = 0, few = 0; const multi = [];
const all = Object.assign({}, d.arrays);
for (const n in all) all[n].forEach((e, ei) => e.items.forEach((it, ii) => {
  if (e.kind === 'sort') return;
  const alts = it.alts || [it.answer];
  if (alts.length > 1) multi.push(n + '[' + ei + '].' + ii + '  ' + it.prompt + '  ⇒ ' + alts.join(' ~ ') + '   trampas ' + JSON.stringify(it.traps));
  if (String(it.answer).includes(';')) return;
  const seen = new Set(alts.map(F.norm)); it.traps.forEach(t => { if (seen.has(F.norm(t))) { dup++; console.log('OPCIÓN REPETIDA: ' + n + '[' + ei + '].' + ii + ' ' + t); } seen.add(F.norm(t)); });
  if (it.traps.length < 1) few++;
}));
d.exam.items.forEach(it => { const seen = new Set(it.alts.map(F.norm)); it.traps.forEach(t => { if (seen.has(F.norm(t))) { dup++; console.log('OPCIÓN REPETIDA (examen): ' + t); } seen.add(F.norm(t)); }); });
console.log('opciones repetidas: ' + dup + ' · ítems sin ninguna opción errónea: ' + few);
console.log('ítems con varias respuestas aceptadas (' + multi.length + '):'); multi.forEach(m => console.log('   ' + m));
const dist = {}; lines.forEach(x => { if (x.kind !== 'sort' && !String(x.it.answer).includes(';')) { const k = x.it.traps.length + 1; dist[k] = (dist[k] || 0) + 1; } });
console.log('opciones por ítem: ' + JSON.stringify(dist) + ' · ítems de dos huecos (se escriben): ' + lines.filter(x => String(x.it.answer).includes(';')).length);

/* Traducción de lo que se practica (A1): cada frase resuelta que puede pintar el motor debe estar en el mapa,
   en español y en inglés. Se usa la propia regla del motor (solvedRu, entre las marcas @@SOLVED). */
{
  const app = fs.readFileSync('src/app.js', 'utf8'), A = app.indexOf('/* @@SOLVED */'), B = app.indexOf('/* @@SOLVED-END */');
  const solvedRu = new Function(app.slice(A, B) + '\nreturn solvedRu;')();
  const map = new Function(fs.readFileSync('build/a1tx.js', 'utf8') + '\nreturn A1TX;')();
  const CASE = { A1NOM: 'nom', A1PREP: 'prep', A1ACC: 'acc', A1DAT: 'dat', A1INS: 'ins', A1GEN: 'gen', A1REVIEW: 'rev' };
  let miss = 0, noSol = 0, phrases = new Set();
  for (const nm in d.arrays) { if (!CASE[nm]) continue; d.arrays[nm].forEach((e, ei) => e.items.forEach((it, ii) => {
    const ph = solvedRu(Object.assign({ id: 'a1.' + CASE[nm] + '.' + ei + '.' + ii, k: e.kind }, it));
    if (!ph) { noSol++; return; }
    ph.forEach(x => { phrases.add(x.t); for (const l of ['es', 'en']) if (!(map[l] || {})[x.t]) { miss++; console.log('SIN TRADUCCIÓN (' + l + ') · ' + x.t); } });
  })); }
  console.log('traducción de A1: ' + phrases.size + ' frases resueltas · sin traducir: ' + miss + ' · ítems sin forma resuelta: ' + noSol);
}
