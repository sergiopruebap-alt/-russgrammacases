// Genera la lista maestra de textos en español (SRC) y los paquetes de trabajo para traducir.
// Uso: node tools/packets.js <build/data.json> <build/i18n> [tamaño de paquete] [corte]
// SRC va en orden fijo: las traducciones de cada idioma son arrays alineados por posición.
const fs = require('fs'), path = require('path');
const [, , dataFile, outDir, sizeArg] = process.argv;
// [tamaño] [corte]: "corte" = nº de textos que ya estaban empaquetados antes. Esos conservan su
// posición (los paquetes ya traducidos no cambian) y los nuevos forman paquetes aparte al final.
// Sin "corte" se usa el que quedó guardado en packets.meta.json.
const SIZE = +(sizeArg || 290);
let CUT = process.argv[5] || 'auto';
const d = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const lat = /[a-záéíóúñA-ZÁÉÍÓÚÑ]/;
const SRC = [], seen = new Set(), groups = {};
const add = s => { s = (s || '').trim(); if (!s || seen.has(s)) return; seen.add(s); SRC.push(s); };
const grp = (name, fn) => { const from = SRC.length; fn(); groups[name] = [from, SRC.length]; };

grp('Ej', () => { for (const n in d.arrays) d.arrays[n].forEach(e => add(e.title)); });
grp('Cols', () => { for (const n in d.arrays) d.arrays[n].forEach(e => (e.cols || []).forEach(c => lat.test(c) && add(c))); });
grp('Les', () => ['a1', 'b1'].forEach(v => d.PL[v].forEach(st => st[1].forEach(ls => add(ls[0])))));
grp('Exam', () => d.exam.items.forEach(it => { [it.prompt, it.answer, ...it.traps].forEach(s => lat.test(s) && add(s)); add(it.why); }));
grp('Hint', () => {
  const hint = /\(([^()]*[^()\s][^()]*)\)\s*$/;
  for (const n in d.arrays) d.arrays[n].forEach(e => e.items.forEach(it => {
    const m = it.prompt.match(hint);
    if (m && !/[\u0400-\u04FF]/.test(m[1]) && !/^\d+$/.test(m[1])) add(m[1]);
    if (e.kind !== 'sort') [it.answer, ...it.alts.slice(1), ...it.traps].forEach(s => lat.test(s) && add(s));
  }));
});
grp('Why', () => { for (const n in d.arrays) d.arrays[n].forEach(e => e.items.forEach(it => add(it.why))); });
const byGroup = {}; for (const g in groups) byGroup[g] = new Set(SRC.slice(groups[g][0], groups[g][1]));

// Lista anterior: lo que ya estaba empaquetado no cambia de sitio
const srcFile = path.join(outDir, 'src.json'), metaFile = path.join(outDir, 'packets.meta.json');
// Textos cuyo original español se corrigió con la traducción ya hecha: src-patches.tsv (id<TAB>texto
// nuevo). El texto nuevo ocupa la posición del viejo y su traducción se actualiza en overrides/.
const patched = new Map();
const patchFile = path.join(outDir, 'src-patches.tsv');
if (fs.existsSync(patchFile)) fs.readFileSync(patchFile, 'utf8').split(/\r?\n/).forEach(l => { const x = l.match(/^\s*(\d{4})[ \t]+(.+)$/); if (x) patched.set(+x[1], x[2]); });
if (fs.existsSync(srcFile)) {
  const prev = JSON.parse(fs.readFileSync(srcFile, 'utf8')), cur = new Set(SRC);
  const old = prev.map((s, i) => {
    const p = patched.get(i + 1); if (p === undefined) return s;
    if (!cur.has(p)) throw new Error('src-patches: el id ' + (i + 1) + ' debería ser «' + p + '», pero ya no está en los datos');
    return p;
  });
  const gone = prev.filter((s, i) => !patched.has(i + 1) && !cur.has(s));
  if (gone.length) throw new Error('textos que ya no existen en los datos (regístralos en src-patches.tsv): ' + gone.slice(0, 4).join(' | '));
  const oldSet = new Set(old), fresh = SRC.filter(s => !oldSet.has(s));
  const reused = patched.size && old.filter((s, i) => patched.has(i + 1) && old.indexOf(s) !== i);
  if (reused.length) throw new Error('src-patches: texto corregido ya existente en otra posición: ' + reused.join(' | '));
  SRC.length = 0; SRC.push(...old, ...fresh);
  console.log('Lista anterior: ' + prev.length + ' textos → se conservan ' + old.length + ' (' + patched.size + ' corregidos en su sitio), nuevos: ' + fresh.length);
}
// "corte": nº de textos ya congelados en paquetes anteriores. Sin indicar se usa el que quedó guardado;
// si no hay memoria, el inicio del último paquete anterior (que es justo donde empieza la cola).
const pdir = path.join(outDir, 'packets');
const oldFiles = fs.existsSync(pdir) ? fs.readdirSync(pdir).filter(f => f.endsWith('.tsv')).sort() : [];
const lastStart = oldFiles.length ? +(fs.readFileSync(path.join(pdir, oldFiles[oldFiles.length - 1]), 'utf8').match(/^\s*(\d{4})/)[1]) - 1 : NaN;
let meta = {}; try { meta = JSON.parse(fs.readFileSync(metaFile, 'utf8')); } catch (e) {}
if (CUT === 'auto') CUT = Number.isFinite(meta.cut) ? meta.cut : Number.isFinite(lastStart) ? lastStart : SRC.length;
CUT = +CUT || SRC.length;
while (SRC.length - CUT >= SIZE) CUT += SIZE;   // la cola que ya alcanza el tamaño de paquete se congela
fs.writeFileSync(metaFile, JSON.stringify({ cut: CUT }));

// Solo se regeneran los paquetes y la teoría original en español. La carpeta out/ (traducciones
// hechas o en curso) y theory/<idioma> nunca se tocan.
const rm = p => { try { fs.rmSync(p, { recursive: true, force: true }); } catch (e) {} };
rm(pdir);
rm(path.join(outDir, 'theory', 'es'));
const mk = p => (fs.mkdirSync(p, { recursive: true }), p);
mk(path.join(outDir, 'packets'));
mk(path.join(outDir, 'theory', 'es'));

fs.writeFileSync(srcFile, JSON.stringify(SRC, null, 1));
const groupsOut = {}; for (const g in byGroup) groupsOut[g] = SRC.map((s, i) => byGroup[g].has(s) ? i : -1).filter(i => i >= 0);
fs.writeFileSync(path.join(outDir, 'groups.json'), JSON.stringify(groupsOut));
const packets = [];
const bounds = []; for (let i = 0; i < Math.min(SRC.length, CUT); i += SIZE) bounds.push([i, Math.min(i + SIZE, CUT)]);
if (SRC.length > CUT) bounds.push([CUT, SRC.length]);
let n = 0;
for (const [f, t] of bounds) {
  n++;
  const name = 'p' + String(n).padStart(2, '0') + '.tsv';
  const lines = SRC.slice(f, t).map((s, k) => String(f + k + 1).padStart(4, '0') + '\t' + s);
  fs.writeFileSync(path.join(outDir, 'packets', name), lines.join('\n') + '\n');
  packets.push({ name, n: lines.length, chars: lines.join('').length });
}
for (const cid in d.theory) fs.writeFileSync(path.join(outDir, 'theory', 'es', cid + '.html'), d.theory[cid].html);

console.log('SRC: ' + SRC.length + ' textos (' + SRC.reduce((s, x) => s + x.length, 0) + ' car.)');
for (const g in byGroup) console.log('  ' + g + ': ' + byGroup[g].size);
console.log('Paquetes: ' + packets.map(p => p.name + '=' + p.n + ' (' + p.chars + ')').join('  '));
console.log('Teoría: ' + Object.keys(d.theory).map(c => c + '=' + d.theory[c].html.length).join('  '));
