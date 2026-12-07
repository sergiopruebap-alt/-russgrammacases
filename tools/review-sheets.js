// Hojas de revisión: cada texto en español con su traducción y el contexto del ejercicio donde aparece
// (pregunta → respuesta), para que un revisor compruebe el sentido y no solo la forma.
// Uso: node tools/review-sheets.js <build/data.json> <build/i18n>
// Salida: build/i18n/review/<idioma>-<bloque><n>.tsv, trozos de ~150 líneas
//        (bloques A=p01+p02, B=p03+p04, C=p05+p06, D=p07+p08). Columnas: id · tipo · contexto · español · traducción
const fs = require('fs'), path = require('path');
const [, , dataFile, dir] = process.argv;
const d = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const SRC = JSON.parse(fs.readFileSync(path.join(dir, 'src.json'), 'utf8'));
const idx = new Map(SRC.map((s, i) => [s, i]));
const ctx = SRC.map(() => []);
const addC = (s, tipo, txt) => { const i = idx.get(String(s || '').trim()); if (i === undefined) return; const c = ctx[i]; if (c.length < 2 && !c.some(x => x.tipo === tipo && x.txt === txt)) c.push({ tipo, txt }); };
const cut = (s, n) => { s = String(s || '').replace(/\s+/g, ' '); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
const KIND = { fill: 'escribir la forma', pick: 'elegir opción', sort: 'clasificar en columnas', ask: 'construir la pregunta', fix: 'encontrar el error' };
const hint = /\(([^()]*[^()\s][^()]*)\)\s*$/;
const lat = /[a-záéíóúñA-ZÁÉÍÓÚÑ]/;
const noCtx = [];
for (const n in d.arrays) d.arrays[n].forEach(e => {
  const it0 = e.items[0] || {};
  addC(e.title, 'TÍTULO DE EJERCICIO (' + (KIND[e.kind] || e.kind) + ')', it0.prompt ? 'Primer ítem: ' + cut(it0.prompt, 110) + ' → ' + cut(e.kind === 'sort' ? e.cols[it0.answer] : it0.answer, 60) : '');
  (e.cols || []).forEach(c => { if (lat.test(c)) addC(c, 'CABECERA DE COLUMNA (clasificar)', 'Ejercicio: ' + e.title); });
  e.items.forEach(it => {
    const sol = e.kind === 'sort' ? e.cols[it.answer] : it.answer;
    const m = String(it.prompt || '').match(hint);
    if (m && lat.test(m[1]) && !/^[\d\s,]+$/.test(m[1])) addC(m[1], 'PISTA entre paréntesis al final de la pregunta', cut(it.prompt, 140) + '  →  ' + cut(sol, 60));
    [it.answer, ...(it.alts || []).slice(1), ...(it.traps || [])].forEach(s => { if (lat.test(String(s))) addC(s, 'OPCIÓN DE RESPUESTA (' + (s === it.answer ? 'correcta' : 'distractor') + ')', cut(it.prompt, 140)); });
    addC(it.why, 'EXPLICACIÓN tras responder', cut(it.prompt, 150) + '  →  ' + cut(sol, 70));
  });
});
['a1', 'b1'].forEach(v => d.PL[v].forEach(st => st[1].forEach(ls => addC(ls[0], 'TÍTULO DE LECCIÓN (nodo del árbol)', ''))));
d.exam.items.forEach(it => {
  addC(it.prompt, 'PREGUNTA DEL EXAMEN DE TEORÍA', 'Correcta: ' + cut(it.answer, 60));
  [it.answer, ...(it.traps || [])].forEach(s => { if (lat.test(String(s))) addC(s, 'OPCIÓN DEL EXAMEN (' + (s === it.answer ? 'correcta' : 'distractor') + ')', 'Pregunta: ' + cut(it.prompt, 120)); });
  addC(it.why, 'EXPLICACIÓN DEL EXAMEN', 'Pregunta: ' + cut(it.prompt, 110) + '  ·  Correcta: ' + cut(it.answer, 60));
});
const readTsv = f => { const m = new Map(); if (!fs.existsSync(f)) return m; fs.readFileSync(f, 'utf8').split(/\r?\n/).forEach(l => { const x = l.match(/^\s*(\d{4})[ \t]+(.*)$/); if (x) m.set(+x[1], x[2]); }); return m; };
const outDir = path.join(dir, 'review'); fs.mkdirSync(outDir, { recursive: true });
const BLOCKS = { A: ['p01', 'p02'], B: ['p03', 'p04'], C: ['p05', 'p06'], D: ['p07', 'p08'] };
for (const lang of ['en', 'ru', 'ar']) {
  const tr = new Map(); for (const f of fs.readdirSync(path.join(dir, 'packets'))) for (const [id, t] of readTsv(path.join(dir, 'out', lang, f))) tr.set(id, t);
  for (const b in BLOCKS) {
    const lines = [];
    for (const p of BLOCKS[b]) readTsv(path.join(dir, 'packets', p + '.tsv')).forEach((_, id) => {
      const c = ctx[id - 1];
      lines.push([String(id).padStart(4, '0'), c.length ? c[0].tipo : 'TEXTO', c.map(x => x.txt).filter(Boolean).join('  ‖  ').slice(0, 300), SRC[id - 1], tr.get(id) || '⚠ SIN TRADUCIR'].join('\t'));
    });
    const pieces = []; for (let k = 0; k < lines.length; k += 150) pieces.push(lines.slice(k, k + 150));
    pieces.forEach((pc, k) => fs.writeFileSync(path.join(outDir, lang + '-' + b + (k + 1) + '.tsv'), pc.join('\n') + '\n'));
    console.log(lang + '-' + b + ': ' + lines.length + ' líneas en ' + pieces.length + ' trozos · sin traducir ' + lines.filter(l => l.includes('⚠ SIN TRADUCIR')).length);
  }
}
console.log('Textos sin contexto: ' + ctx.filter(c => !c.length).length);
