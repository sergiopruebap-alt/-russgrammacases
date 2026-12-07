// Genera build/i18n/src-patches.tsv: textos cuyo original español cambió (correcciones de contenido)
// y que por tanto deben conservar su id. Uso: node build/mksrcpatch.js
const fs = require('fs');
const prev = JSON.parse(fs.readFileSync('build/i18n/src.json', 'utf8'));
const MAP = [
  ['-а → -е con acento desplazado.', '-а → -е (Москве: acento en la última sílaba).'],
  ['⚠️ г→з en la raíz: друге.', '⚠️ La г se conserva: друге.'],
  ['⚠️ г→з: книге.', '⚠️ -а → -е, la г se conserva: книге.'],
  ['⚠️ Acento fijo: поезде (no поезде).', '⚠️ Acento fijo: по́езде (no поезде́).'],
  ['-я → -ях, acento al final.', '-я → -ях, acento en la raíz.'],
  ['Femenino → -е (сумке, г→з).', 'Femenino → -е (сумке).'],
  ['Masc. animado: cons.+а. ⚠️ г→з en la raíz.', 'Masc. animado: cons.+а. ⚠️ La г se conserva: друга.'],
  ['⚠️ во + vocal. Ac = Nom.', '⚠️ во + grupo de consonantes. Ac = Nom.'],
  ['Fem. animado: quita -а → inserta -о-.', 'Fem. animado: quita -а → inserta -о- (o -е- tras ш/ж/ч/щ).'],
  ['Fem. -я → -ям, acento final.', 'Fem. -я → -ям, acento en la raíz.'],
  ['Masc.: cons.+у. ⚠️ г→з en la raíz.', 'Masc.: cons.+у. ⚠️ La г se conserva: другу.'],
  ['"про" + prep.: она → её → неё.', 'Tras "про": она → её → неё.'],
  ['"за" + prep.: он → его → него.', 'Tras "за": он → его → него.'],
  ['"на" + prep. (movimiento): она → её → неё.', 'Tras "на" (movimiento): она → её → неё.'],
  ['"в" + prep.: она → её → неё.', 'Tras "в": она → её → неё.'],
  ['"на" + prep.: он → его → него.', 'Tras "на": он → его → него.'],
  ['"про" + prep.: он → его → него.', 'Tras "про": он → его → него.'],
  ['Acus. plural inanimado... ⚠️ NO: animado pero irregular. Tras 3 → gen. sing: ые→их + сёстры.', 'Numeral 3 → adjetivo en gen. plural + sustantivo en gen. singular: ые→их + сестры.'],
  ['Masc.-like fem. -я: plural -ь (no -ей).', 'Fem. en -я → -ей: тётей (como ь → -ей).'],
  // auditoría de ejercicios
  ['Ausencia (animado plural masculino) → Чего?', 'Ausencia (tiempo) → Чего?'],
  ['Gen. plural: ые→ых + уток.', 'Tras 3 → gen. sing: ые→их + утки.']
];
const lines = [];
for (const [a, b] of MAP) {
  const i = prev.indexOf(a);
  if (i < 0) { const j = prev.indexOf(b); if (j < 0) throw new Error('no encuentro el texto antiguo ni el nuevo: ' + a); lines.push(String(j + 1).padStart(4, '0') + '\t' + b); continue; }
  lines.push(String(i + 1).padStart(4, '0') + '\t' + b);
}
fs.writeFileSync('build/i18n/src-patches.tsv', lines.join('\n') + '\n');
console.log('src-patches.tsv: ' + lines.length + ' textos corregidos en su sitio → ids ' + lines.map(l => l.slice(0, 4)).join(', '));
