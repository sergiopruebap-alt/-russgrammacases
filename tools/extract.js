// Extrae los datos del trainer (ejercicios, examen, teoría, plan de lecciones) sin ejecutar la app.
// Uso: node tools/extract.js <Padeji_Trainer_Completo_v5.html> <dir de salida>
const fs = require('fs'), vm = require('vm');
const [, , srcFile, outDir] = process.argv;
if (!srcFile || !outDir) { console.error('uso: node extract.js <html> <outDir>'); process.exit(1); }
const { prepare, norm } = require('./fixdata');
const txt = prepare(fs.readFileSync(srcFile, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });
const lineOf = pos => txt.slice(0, pos).split('\n').length;

const NAMES = ['A1NOM', 'A1PREP', 'A1ACC', 'A1DAT', 'A1INS', 'A1GEN', 'A1REVIEW', 'B1PREP', 'B1ACC', 'B1DAT', 'B1INS', 'B1GEN', 'B1REV'];
const problems = [];

// Misma lectura que hace P() en la app, más controles de calidad
function parseItems(kind, body, where) {
  return body.split('\n').filter(l => l.trim()).map(l => {
    const p = l.split('|').map(s => s.trim());
    const want = kind === 'sort' ? 3 : 4;
    if (p.length > want) problems.push('campo extra ignorado por P(): ' + where + ' :: ' + l.slice(0, 70));
    if (kind === 'sort') {
      if (p.length < 3 || p[1] === '' || isNaN(+p[1])) problems.push('sort incompleto: ' + where + ' :: ' + l.slice(0, 70));
      return { prompt: p[0], answer: +p[1], why: p[2] || '' };
    }
    const alts = (p[1] || '').split('~').map(s => s.trim());
    return { prompt: p[0], alts, answer: alts[0], traps: (p[2] || '').split(';').map(s => s.trim()).filter(Boolean), why: p[3] || '' };
  });
}

const arrays = {};
for (const n of NAMES) {
  const s = txt.indexOf('const ' + n + '=[');
  if (s < 0) throw new Error('no existe ' + n);
  const e = txt.indexOf('\n];', s);
  const body = txt.slice(s, e);
  const re = /\{t:'((?:[^'\\]|\\.)*)',k:'(\w+)'(?:,cols:\[([^\]]*)\])?,items:P\('(\w+)',`([^`]*)`\)\.items\}/g;
  const exs = []; let m, last = 0;
  while ((m = re.exec(body))) {
    const gap = body.slice(last, m.index).replace(/^const \w+=\[/, '').replace(/[\s,]/g, '');
    if (gap) problems.push('texto sin analizar en ' + n + ': ' + gap.slice(0, 60));
    last = re.lastIndex;
    if (m[2] !== m[4]) problems.push('kind distinto del P(): ' + n + '[' + exs.length + ']');
    const cols = m[3] ? m[3].split(',').map(c => c.trim().replace(/^'|'$/g, '')) : null;
    const items = parseItems(m[2], m[5], n + '[' + exs.length + ']');
    if (m[2] === 'sort' && !cols) problems.push('sort sin cols: ' + n + '[' + exs.length + ']');
    items.forEach((it, k) => {
      if (m[2] === 'sort' && cols && (it.answer < 0 || it.answer >= cols.length)) problems.push('col fuera de rango: ' + n + '[' + exs.length + '].' + k);
      if (m[2] !== 'sort' && !it.answer) problems.push('sin respuesta: ' + n + '[' + exs.length + '].' + k);
      if (m[2] !== 'sort') { const seen = new Set(it.alts.map(norm)); it.traps.forEach(t => { if (seen.has(norm(t))) problems.push('opción repetida: ' + n + '[' + exs.length + '].' + k + ' :: ' + t); seen.add(norm(t)); }); }
      if (!it.why) problems.push('sin explicación: ' + n + '[' + exs.length + '].' + k + ' :: ' + it.prompt);
    });
    exs.push({ title: m[1], kind: m[2], cols, items, line: lineOf(s + m.index) });
  }
  arrays[n] = exs;
}

const eKey = 'const EXAM=P(\'fill\',`';
const es = txt.indexOf(eKey), ee = txt.indexOf('`);', es);
const exam = { items: parseItems('fill', txt.slice(es + eKey.length, ee), 'EXAM') };

const theory = {};
const tre = /\b(nom|prep|acc|dat|ins|gen|rev):\{n:'([^']*)',ru:'([^']*)',em:'([^']*)',html:`([^`]*)`\}/g;
let tm; while ((tm = tre.exec(txt))) theory[tm[1]] = { n: tm[2], ru: tm[3], em: tm[4], html: tm[5] };

// El plan de lecciones es un literal puro de strings: se evalúa aislado
const ps = txt.indexOf('const PL='), pe = txt.indexOf(';\nconst LES={}', ps);
const PL = vm.runInNewContext('(' + txt.slice(ps + 9, pe) + ')', Object.create(null), { timeout: 1000 });

fs.writeFileSync(outDir + '/data.json', JSON.stringify({ arrays, exam, theory, PL }, null, 1));

// ── Estadísticas ──
const DBm = { a1: { nom: 'A1NOM', prep: 'A1PREP', acc: 'A1ACC', dat: 'A1DAT', ins: 'A1INS', gen: 'A1GEN', rev: 'A1REVIEW' },
              b1: { prep: 'B1PREP', acc: 'B1ACC', dat: 'B1DAT', ins: 'B1INS', gen: 'B1GEN', rev: 'B1REV' } };
let totItems = 0, totEx = 0, latinPrompts = 0;
for (const v of ['a1', 'b1']) for (const c in DBm[v]) {
  const exs = arrays[DBm[v][c]]; totEx += exs.length;
  const n = exs.reduce((s, e) => s + e.items.length, 0); totItems += n;
  latinPrompts += exs.reduce((s, e) => s + e.items.filter(i => /[a-záéíóúñA-ZÁÉÍÓÚÑ]/.test(i.prompt)).length, 0);
  console.log(v + '.' + c + ': ' + exs.length + ' ejercicios, ' + n + ' ítems');
}
console.log('TOTAL: ' + totEx + ' ejercicios, ' + totItems + ' ítems | examen: ' + exam.items.length + ' preguntas');
console.log('Prompts con texto latino (español mezclado): ' + latinPrompts);

// Cobertura del plan: cada ejercicio debe estar en exactamente una lección de su nivel
for (const v of ['a1', 'b1']) {
  const seen = {}; let les = 0;
  PL[v].forEach(st => st[1].forEach(ls => { les++; ls[1].split(',').map(Number).forEach(e => { const k = st[0] + '.' + e; seen[k] = (seen[k] || 0) + 1; }); }));
  const orphans = [];
  for (const c in DBm[v]) arrays[DBm[v][c]].forEach((_, i) => { const k = c + '.' + i; if (!seen[k]) orphans.push(k); if (seen[k] > 1) problems.push('ejercicio en 2 lecciones: ' + v + '.' + k); });
  Object.keys(seen).forEach(k => { const [c, i] = k.split('.'); if (!DBm[v][c] || i >= arrays[DBm[v][c]].length) problems.push('refs inexistente: ' + v + '.' + k); });
  console.log(v + ': ' + les + ' lecciones; ejercicios fuera del plan: ' + (orphans.join(', ') || 'ninguno'));
}
const u = a => [...new Set(a)];
const whys = [], titles = [], exOpts = [];
for (const n of NAMES) arrays[n].forEach(e => { titles.push(e.title); e.items.forEach(i => { whys.push(i.why); if (e.kind !== 'sort') exOpts.push(i.answer, ...i.alts.slice(1), ...i.traps); }); });
const chars = a => a.reduce((s, x) => s + x.length, 0);
console.log('Títulos de ejercicio únicos: ' + u(titles).length + ' | why únicos: ' + u(whys).length + ' (' + chars(u(whys)) + ' car.)');
const exSt = u(exOpts).filter(s => /[a-záéíóúñA-ZÁÉÍÓÚÑ]/.test(s));
console.log('Respuestas/trampas de ejercicio con texto latino: ' + exSt.length + (exSt.length ? ' p. ej.: ' + exSt.slice(0, 12).join(' ¦ ') : ''));
const thChars = Object.values(theory).reduce((s, t) => s + t.html.length, 0);
console.log('Teoría: ' + Object.keys(theory).length + ' bloques, ' + thChars + ' car.');
// Cuántas opciones erróneas le quedan a cada ítem de escritura después de limpiar
const dist = {};
for (const n of NAMES) arrays[n].forEach(e => e.items.forEach(it => { if (e.kind !== 'sort') { const k = it.traps.length; dist[k] = (dist[k] || 0) + 1; } }));
console.log('Opciones erróneas por ítem de escritura: ' + JSON.stringify(dist));
console.log(problems.length ? 'PROBLEMAS (' + problems.length + '):\n' + problems.join('\n') : 'Sin problemas de datos.');
