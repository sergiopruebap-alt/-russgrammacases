// Comprueba que las formas rusas de cada título (en su versión española) salen de verdad en esa lección:
// cada palabra cirílica del título debe aparecer en los ejercicios de la lección (pregunta, respuesta, trampas o columnas).
// Uso: node build/ltForms.js
const fs = require('fs'), vm = require('vm');
const html = fs.readFileSync('Padeji_Trainer_v6.html', 'utf8');
const a = html.indexOf('<script>') + 8, b = html.indexOf('const ORDER=', a);
const data = html.slice(html.indexOf('/* ═══', a), html.indexOf(';', b) + 1);
const ctx = {}; vm.createContext(ctx);
vm.runInContext(data + '\nthis.DB=DB;', ctx);
const app = fs.readFileSync('src/app.js', 'utf8');
const p0 = app.indexOf('const PL='), p1 = app.indexOf('function layerOf', p0);
vm.runInContext(app.slice(p0, p1) + '\nthis.PL=PL;this.LTT=LTT;', ctx);   // el trozo lleva la tabla de títulos (va justo después del plan)
const DB = ctx.DB, PL = ctx.PL, LTT = ctx.LTT;
let i = 0, miss = 0;
const ALLOW = ['мужской', 'женский', 'средний', 'кто', 'что', 'где', 'когда', 'обо', 'кого'];   // términos gramaticales (géneros, preguntas) que no están en los ítems
for (const v of Object.keys(PL)) {
  let k = 0;
  PL[v].forEach(st => st[1].forEach(ls => {
    const cid = st[0]; let text = '';
    ls[1].split(',').map(Number).forEach(e => { const ex = DB[v].cases[cid].ex[e]; if (!ex) return; if (ex.cols) text += ' ' + ex.cols.join(' '); ex.items.forEach(it => { text += ' ' + it.prompt + ' ' + (Array.isArray(it.answer) ? it.answer.join(' ') : it.answer) + ' ' + (it.traps || []).join(' ') + ' ' + (it.why || ''); }); });
    const low = text.toLowerCase().replace(/ё/g, 'е');
    const toks = [...new Set((LTT[v + '.' + k][0].match(/[\u0400-\u04FF]+/g) || []).map(t => t.toLowerCase().replace(/ё/g, 'е')))].filter(t => !ALLOW.includes(t));
    const bad = toks.filter(t => !low.includes(t));
    if (bad.length) { miss += bad.length; console.log(v + '.' + k + ' «' + LTT[v + '.' + k][0] + '» → no aparece: ' + bad.join(', ')); }
    k++; i++;
  }));
}
console.log('lecciones: ' + i + ' · formas del título que no están en la lección: ' + miss);
