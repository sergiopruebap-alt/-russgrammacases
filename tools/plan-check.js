// Comprueba el plan de lecciones contra las reglas del árbol (capas, requisitos, tamaños).
// Uso: node tools/plan-check.js <build/data.json>
const fs = require('fs');
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const PL = d.PL;
const TREE = { a1: { trunk: 0, branches: [1, 2, 3, 4, 5], crown: 6 }, b1: { trunk: -1, branches: [0, 1, 2, 3, 4], crown: 5 } };
const layerOf = t => {
  if (/^(Preguntas|Caza el error|Frases y texto|Responde con las palabras|Completa pregunta)/.test(t) || /errores$/.test(t)) return 'prod';
  if (/^(Pronombres|Posesiv|Este \/)/.test(t)) return 'pro';
  if (/^(Adjetiv|Plural con adjetivos|Tiempo con adjetivos|Posesión con adjetivo)/.test(t)) return 'adj';
  if (/^(Plural|Género|Animado|Sustantivos|Femeninos y neutros|Excepciones|Formas|Irregulares|Números|Después de números)/.test(t)) return 'form';
  return 'use';
};
const DBm = { a1: { nom: 'A1NOM', prep: 'A1PREP', acc: 'A1ACC', dat: 'A1DAT', ins: 'A1INS', gen: 'A1GEN', rev: 'A1REVIEW' }, b1: { prep: 'B1PREP', acc: 'B1ACC', dat: 'B1DAT', ins: 'B1INS', gen: 'B1GEN', rev: 'B1REV' } };
const out = [];
for (const v of ['a1', 'b1']) {
  out.push('===== ' + v + ' =====');
  PL[v].forEach((st, s) => {
    out.push('-- stage ' + s + ' ' + st[0] + (s === TREE[v].trunk ? ' [TRONCO]' : TREE[v].branches.includes(s) ? ' [RAMA]' : s === TREE[v].crown ? ' [COPA]' : ' [??]'));
    st[1].forEach((ls, j) => {
      const refs = ls[1].split(',').map(Number);
      const n = refs.reduce((a, e) => a + d.arrays[DBm[v][st[0]]][e].items.length, 0);
      out.push('  ' + j + ' [' + layerOf(ls[0]).padEnd(4) + '] ' + ls[0] + '  (' + n + ' ítems; teoría ' + ls[2] + ')');
    });
  });
}
fs.writeFileSync('build/plan-check.txt', out.join('\n'));
console.log('ok');
