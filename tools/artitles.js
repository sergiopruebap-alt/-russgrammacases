// Saca del v5 los títulos de lección que ya tenían traducción al árabe (objeto TAR),
// para reutilizarlos tal cual en la guía de árabe.
// Uso: node tools/artitles.js <Padeji_Trainer_Completo_v5.html> <salida.tsv>
const fs = require('fs');
const [, , srcFile, outFile] = process.argv;
const t = fs.readFileSync(srcFile, 'utf8');
const a = t.indexOf('const TAR={'), b = t.indexOf('};', a);
const re = /'((?:[^'\\]|\\.)*)':'((?:[^'\\]|\\.)*)'/g;
const out = []; let m;
while ((m = re.exec(t.slice(a + 11, b)))) out.push(m[1] + '\t' + m[2]);
fs.writeFileSync(outFile, out.join('\n') + '\n');
console.log('títulos con árabe existente: ' + out.length);
