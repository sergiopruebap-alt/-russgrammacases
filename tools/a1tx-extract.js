// Saca las frases rusas tal como quedan al resolver cada ejercicio de a1 (el hueco ya relleno, sin la pista),
// para que los traductores traduzcan exactamente lo que luego verá el alumno. Usa la propia función del motor
// (solvedRu, entre las marcas @@SOLVED de src/app.js), así que no hay dos versiones de la regla. Uso:
//   node tools/a1tx-extract.js "<v5.html>"
// Escribe build/a1-tx/solved/a1-solved.tsv (id · frase · traducción anterior al español · al inglés, estas dos
// solo como guía de vocabulario) y las 5 partes para los traductores: build/a1-tx/solved/in/b1.tsv … b5.tsv.
const fs = require('fs'), path = require('path');
const { prepare } = require(path.join(__dirname, 'fixdata'));
const root = path.join(__dirname, '..');
const v5 = process.argv[2];
if (!v5) { console.error('uso: node tools/a1tx-extract.js <v5.html>'); process.exit(2); }
const app = fs.readFileSync(path.join(root, 'src', 'app.js'), 'utf8');
const A = app.indexOf('/* @@SOLVED */'), B = app.indexOf('/* @@SOLVED-END */');
if (A < 0 || B < A) { console.error('no encuentro el bloque @@SOLVED en src/app.js'); process.exit(1); }
const solvedRu = new Function(app.slice(A, B) + '\nreturn solvedRu;')();

const txt = prepare(fs.readFileSync(v5, 'utf8'));
const NAMES = ['A1NOM', 'A1PREP', 'A1ACC', 'A1DAT', 'A1INS', 'A1GEN', 'A1REVIEW', 'B1PREP', 'B1ACC', 'B1DAT', 'B1INS', 'B1GEN', 'B1REV'];
const CASE = { A1NOM: 'nom', A1PREP: 'prep', A1ACC: 'acc', A1DAT: 'dat', A1INS: 'ins', A1GEN: 'gen', A1REVIEW: 'rev', B1PREP: 'prep', B1ACC: 'acc', B1DAT: 'dat', B1INS: 'ins', B1GEN: 'gen', B1REV: 'rev' };
const items = [];
for (const n of NAMES) {
  const v = n.startsWith('A1') ? 'a1' : 'b1', cid = CASE[n];
  const s = txt.indexOf('const ' + n + '=['), e = txt.indexOf('\n];', s), body = txt.slice(s, e);
  const re = /\{t:'((?:[^'\\]|\\.)*)',k:'(\w+)'(?:,cols:\[([^\]]*)\])?,items:P\('(\w+)',`([^`]*)`\)\.items\}/g;
  let m, ei = 0;
  while ((m = re.exec(body))) {
    const k = m[2];
    m[5].split('\n').filter(l => l.trim()).forEach((l, i) => {
      const p = l.split('|').map(x => x.trim()), id = v + '.' + cid + '.' + ei + '.' + i;
      if (k === 'sort') items.push({ id, k, prompt: p[0], answer: +p[1] });
      else items.push({ id, k, prompt: p[0], answer: (p[1] || '').split('~')[0].trim(), alts: (p[1] || '').split('~').map(x => x.trim()), traps: (p[2] || '').split(';').map(x => x.trim()).filter(Boolean) });
    });
    ei++;
  }
}
/* traducción anterior (con hueco), por texto del ejercicio, solo como guía de vocabulario */
const oldDir = path.join(root, 'build', 'a1-tx'), ref = new Map();
try {
  const pid = new Map(fs.readFileSync(path.join(oldDir, 'a1-prompts.tsv'), 'utf8').split('\n').filter(l => l.trim()).map(l => { const c = l.split('\t'); return [c[0], c[2]]; }));
  for (const f of fs.readdirSync(path.join(oldDir, 'out')).filter(f => /^b\d\.tsv$/.test(f)))
    fs.readFileSync(path.join(oldDir, 'out', f), 'utf8').split('\n').filter(l => l.trim()).forEach(l => { const c = l.split('\t'); if (pid.has(c[0])) ref.set(pid.get(c[0]), c.slice(1, 3)); });
} catch (e) { console.log('aviso: sin traducción anterior de referencia (' + e.message + ')'); }

const phrases = new Map();   // frase → {id, t, ref}
let nulls = [], b1null = 0, b1n = 0; const b1show = [];
for (const it of items) {
  const ph = solvedRu(it), a1 = it.id.indexOf('a1.') === 0;
  if (!a1) { b1n++; if (!ph) b1null++; else if (b1show.length < 14 && it.k !== 'sort' && Math.random() < .08) b1show.push(it.id + ' [' + it.k + '] ' + it.prompt + '  ⇒ ' + ph.map(x => x.t).join(' ⏎ ')); }
  if (!a1) continue;
  if (!ph) { nulls.push(it.id + ' [' + it.k + '] ' + it.prompt + ' ⇒ ' + it.answer); continue; }
  ph.forEach((x, j) => {
    const id = it.k === 'ask' && j === 0 ? it.id + 's' : it.id;
    if (!phrases.has(x.t)) phrases.set(x.t, { id, t: x.t, ref: ref.get(it.prompt) || [] });
  });
}
const rows = [...phrases.values()].sort((a, b) => a.id.localeCompare(b.id, 'en'));
const dir = path.join(root, 'build', 'a1-tx', 'solved');
fs.mkdirSync(path.join(dir, 'in'), { recursive: true });
fs.mkdirSync(path.join(dir, 'out'), { recursive: true });
const line = r => [r.id, r.t, r.ref[0] || '', r.ref[1] || ''].join('\t');
fs.writeFileSync(path.join(dir, 'a1-solved.tsv'), rows.map(line).join('\n') + '\n');
const N = 5, per = Math.ceil(rows.length / N);
for (let b = 0; b < N; b++) {
  const part = rows.slice(b * per, (b + 1) * per);
  fs.writeFileSync(path.join(dir, 'in', 'b' + (b + 1) + '.tsv'), part.map(line).join('\n') + '\n');
}
const kinds = {}; items.forEach(it => { if (it.id.indexOf('a1.') === 0) kinds[it.k] = (kinds[it.k] || 0) + 1; });
console.log('ítems de a1: ' + Object.values(kinds).reduce((a, b) => a + b, 0) + ' ' + JSON.stringify(kinds) + ' · sin forma resuelta: ' + nulls.length + ' · frases distintas para traducir: ' + rows.length
  + ' · con referencia anterior: ' + rows.filter(r => r.ref.length).length + ' · partes de ' + per);
nulls.forEach(x => console.log('  SIN RESOLVER · ' + x));
console.log('b1 (solo comprobación de la regla): ' + b1n + ' ítems, sin forma resuelta ' + b1null);
b1show.forEach(x => console.log('  ' + x));
const odd = rows.filter(r => /___|\(|\)|\u2192|\/|\d/.test(r.t));
console.log('frases con paréntesis, flecha, barra o cifras (para revisar): ' + odd.length);
fs.writeFileSync(path.join(dir, 'a1-solved-odd.txt'), odd.map(r => r.id + '\t' + r.t + '\t' + (r.ref[0] || '')).join('\n') + '\n');
