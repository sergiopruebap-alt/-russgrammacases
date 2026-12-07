// Saca el contenido real de cada lección de la ruta (ejercicios, preguntas, respuestas y trampas)
// para poder titularlas según lo que se estudia. Uso: node build/dump-lessons.js <salida.txt> [muestras=6]
const fs = require('fs'), vm = require('vm');
const [, , outFile, nStr] = process.argv, NS = +(nStr || 6);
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
for (const v of Object.keys(PL)) {
  PL[v].forEach((st, s) => {
    out.push('\n' + '='.repeat(70) + '\nNIVEL ' + v + ' · ETAPA ' + s + ' · caso ' + st[0] + '\n' + '='.repeat(70));
    st[1].forEach(ls => {
      const cid = st[0], refs = ls[1].split(',').map(Number);
      out.push('\n#' + i + ' «' + ls[0] + '»  [' + cid + ' · ej ' + ls[1] + ' · teoría ' + ls[2] + ']');
      refs.forEach(e => {
        const ex = DB[v].cases[cid] && DB[v].cases[cid].ex[e];
        if (!ex) { out.push('   (falta el ejercicio ' + e + ')'); return; }
        const its = ex.items;
        out.push('   · ej ' + e + ' «' + ex.t + '» — ' + its.length + ' ítems' + (ex.cols ? ' · columnas: ' + ex.cols.join(' | ') : ''));
        const step = Math.max(1, Math.floor(its.length / NS));
        its.forEach((it, k) => {
          if (k % step || k / step >= NS) return;
          const p = String(it.prompt).replace(/\s+/g, ' '), an = Array.isArray(it.answer) ? it.answer.join(';') : String(it.answer);
          const tr = it.traps && it.traps.length ? '   ✗ ' + it.traps.slice(0, 3).join(' / ') : '';
          out.push('       ' + (it.k || '?') + ' · ' + p + '  →  ' + an + tr);
        });
      });
      i++;
    });
  });
}
fs.writeFileSync(outFile, out.join('\n'), 'utf8');
console.log('lecciones: ' + i + ' (a1 ' + PL.a1.reduce((n, x) => n + x[1].length, 0) + ' + b1 ' + PL.b1.reduce((n, x) => n + x[1].length, 0) + ') · líneas: ' + out.length + ' · ' + outFile);
