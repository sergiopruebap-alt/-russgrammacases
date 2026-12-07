// Para cada lección de la ruta, sus respuestas distintas (y lo que se pregunta), en una línea:
// sirve para titular cada lección con las formas que de verdad se estudian.
// Uso: node build/dump-forms.js <salida.txt>
const fs = require('fs'), vm = require('vm');
const [, , outFile] = process.argv;
const html = fs.readFileSync('Padeji_Trainer_v6.html', 'utf8');
const a = html.indexOf('<script>') + 8, b = html.indexOf('const ORDER=', a);
const data = html.slice(html.indexOf('/* ═══', a), html.indexOf(';', b) + 1);
const ctx = {}; vm.createContext(ctx);
vm.runInContext(data + '\nthis.DB=DB;', ctx);
const app = fs.readFileSync('src/app.js', 'utf8');
const p0 = app.indexOf('const PL='), p1 = app.indexOf('function layerOf', p0);
vm.runInContext(app.slice(p0, p1) + '\nthis.PL=PL;', ctx);
const DB = ctx.DB, PL = ctx.PL;
const out = [];
let i = 0;
for (const v of Object.keys(PL)) PL[v].forEach(st => st[1].forEach(ls => {
  const cid = st[0];
  out.push('\n#' + i + ' [' + v + '·' + cid + '] «' + ls[0] + '»');
  ls[1].split(',').map(Number).forEach(e => {
    const ex = DB[v].cases[cid].ex[e], its = ex.items;
    const ans = [...new Set(its.map(it => Array.isArray(it.answer) ? it.answer.join('+') : String(it.answer)))];
    const ks = [...new Set(its.map(it => it.k))].join('/');
    out.push('   ej ' + e + ' (' + ks + ', ' + its.length + '): ' + ans.join(' · '));
  });
  i++;
}));
fs.writeFileSync(outFile, out.join('\n'), 'utf8');
console.log('lecciones: ' + i + ' · líneas: ' + out.length);
