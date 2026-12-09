// Junta las traducciones de las frases ya resueltas de A1 (build/a1-tx/solved/out/bN.pNN.tsv), las valida contra
// el ruso original y genera build/a1tx.js (const A1TX={es:{…},en:{…}}), que tools/build.js mete en el HTML.
// Uso: node tools/a1tx-merge.js              → revisa las 5 partes y escribe (no escribe nada si hay problemas)
//      node tools/a1tx-merge.js --check 2    → solo revisa la parte 2 (lo usa el traductor mientras trabaja)
// Cada parte del traductor lleva las líneas en el mismo orden que su entrada (in/bN.tsv), repartidas en
// out/bN.p01.tsv, out/bN.p02.tsv… con 3 columnas: id · español · inglés.
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'build', 'a1-tx', 'solved');
const only = process.argv[2] === '--check' ? +process.argv[3] : 0;
const CY = /[\u0400-\u04FF]/;
const errs = [], rows = [];
const num = s => (String(s).match(/\d+/g) || []);
const end = s => { const m = String(s).trim().match(/[.!?…]$/); return m ? m[0] : ''; };
function checkBatch(b) {
  const inFile = path.join(dir, 'in', 'b' + b + '.tsv');
  const src = fs.readFileSync(inFile, 'utf8').split('\n').filter(l => l.trim()).map(l => l.split('\t'));
  const outDir = path.join(dir, 'out');
  const parts = fs.existsSync(outDir) ? fs.readdirSync(outDir).filter(f => f.startsWith('b' + b + '.p') && f.endsWith('.tsv')).sort() : [];
  const at = f => 'b' + b + '/' + f;
  if (!parts.length) { errs.push(at('?') + ': todavía no hay ningún archivo b' + b + '.p01.tsv, b' + b + '.p02.tsv…'); return { n: 0, want: src.length }; }
  let lines = [], badCols = 0;
  for (const f of parts) {
    if (!new RegExp('^b' + b + '\\.p\\d{2}\\.tsv$').test(f)) errs.push(at(f) + ': el nombre debe ser b' + b + '.pNN.tsv (NN = 01, 02, …)');
    for (const l of fs.readFileSync(path.join(outDir, f), 'utf8').split('\n')) {
      if (!l.trim()) continue;
      const c = l.split('\t');
      if (c.length !== 3) { errs.push(at(f) + ': una línea no tiene 3 columnas separadas por tabulador (tiene ' + c.length + '): ' + l.slice(0, 60)); badCols++; continue; }
      lines.push({ f, id: c[0].trim(), es: c[1].trim(), en: c[2].trim() });
    }
  }
  if (lines.length !== src.length) errs.push(at('*') + ': se esperaban ' + src.length + ' líneas (como en in/b' + b + '.tsv) y hay ' + lines.length);
  const seen = new Set();
  lines.forEach((l, i) => {
    const s = src[i], tag = at(l.f) + ' línea ' + (i + 1) + ' (' + l.id + ')';
    if (!s) return;
    if (l.id !== s[0]) { errs.push(tag + ': el id no coincide con el de la entrada en esa posición (' + s[0] + ')'); return; }
    if (seen.has(l.id)) errs.push(tag + ': id repetido'); seen.add(l.id);
    const ru = s[1];
    if (!l.es || !l.en) { errs.push(tag + ': falta la traducción (columna vacía)'); return; }
    for (const [k, v] of [['es', l.es], ['en', l.en]]) {
      if (CY.test(v)) errs.push(tag + ': la traducción al ' + k + ' tiene letras cirílicas');
      if (v.includes('___')) errs.push(tag + ': la traducción al ' + k + ' todavía tiene el hueco ___');
      if (/[|\u23ce«»]/.test(v)) errs.push(tag + ': la traducción al ' + k + ' lleva «|», un salto o comillas');
      if ((v.match(/\u2192/g) || []).length !== (ru.match(/\u2192/g) || []).length) errs.push(tag + ': el número de flechas → no coincide con el ruso');
      if ((v.match(/\(/g) || []).length !== (ru.match(/\(/g) || []).length || (v.match(/\)/g) || []).length !== (ru.match(/\)/g) || []).length) errs.push(tag + ': el número de paréntesis no coincide con el ruso');
      const er = end(ru), ev = end(v);
      if (er === '?') { if (!/\?\s*$/.test(v) || (v.match(/\?/g) || []).length !== (ru.match(/\?/g) || []).length) errs.push(tag + ': el ruso es una pregunta y la traducción al ' + k + ' no termina en «?»');
        else if (k === 'es' && (v.match(/¿/g) || []).length !== (v.match(/\?/g) || []).length) errs.push(tag + ': a la pregunta en español le falta el «¿» de apertura'); }
      else if (er && er !== ev) errs.push(tag + ': el ruso termina en «' + er + '» y la traducción al ' + k + ' en «' + (ev || 'nada') + '»');
      else if (!er && ev) errs.push(tag + ': el ruso no termina en signo y la traducción al ' + k + ' termina en «' + ev + '» (palabras sueltas y transformaciones van sin punto)');
      for (const n of num(ru)) if (!num(v).includes(n)) errs.push(tag + ': falta el número ' + n + ' en la traducción al ' + k);
    }
    /* mayúscula inicial: igual que el ruso (las transformaciones empiezan en minúscula) */
    const up = s2 => /^[\u0410-\u042f\u0401]/.test(s2), low = s2 => /^[\u0430-\u044f\u0451]/.test(s2);
    for (const [k, v] of [['es', l.es], ['en', l.en]]) {
      const v0 = v.replace(/^[¿¡]\s*/, '');
      if (up(ru) && !/^[A-ZÁÉÍÓÚÜÑ¿¡«(]/.test(v)) errs.push(tag + ': el ruso empieza con mayúscula y la traducción al ' + k + ' no');
      /* en inglés el pronombre «I» va siempre con mayúscula, aunque el ruso empiece en minúscula */
      if (low(ru) && /^[A-ZÁÉÍÓÚÜÑ¿¡]/.test(v0) && !(k === 'en' && /^I(?:\s|$)/.test(v0))) errs.push(tag + ': el ruso empieza con minúscula y la traducción al ' + k + ' con mayúscula');
    }
    /* listas de palabras (sin verbo y sin punto): mismo número de elementos */
    if (!ru.includes('\u2192') && !end(ru) && ru.includes(',') && !ru.includes(' + ')) {
      const n = ru.split(',').length;
      if (l.es.split(',').length !== n) errs.push(tag + ': la lista tiene ' + n + ' elementos y la traducción al español ' + l.es.split(',').length);
      if (l.en.split(',').length !== n) errs.push(tag + ': la lista tiene ' + n + ' elementos y la traducción al inglés ' + l.en.split(',').length);
    }
    rows.push([ru, l.es, l.en]);
  });
  return { n: lines.length, want: src.length };
}
const N = 5; let done = 0, want = 0;
for (let b = 1; b <= N; b++) {
  if (only && b !== only) continue;
  const r = checkBatch(b); done += r.n; want += r.want;
}
if (only) {
  if (errs.length) { errs.slice(0, 40).forEach(e => console.log('ERROR · ' + e)); if (errs.length > 40) console.log('… y ' + (errs.length - 40) + ' más'); console.log('La parte ' + only + ' tiene ' + errs.length + ' problema(s). Corrígelos y vuelve a comprobar.'); process.exit(1); }
  console.log('ok: la parte ' + only + ' está completa y pasa todas las comprobaciones (' + done + ' líneas).');
  process.exit(0);
}
if (done !== want) errs.push('traducidas ' + done + ' frases de ' + want);
if (done && !errs.length) {
  const seen = new Set();
  rows.forEach(([ru]) => { if (seen.has(ru)) errs.push('frase repetida: ' + ru.slice(0, 40)); seen.add(ru); });
}
if (errs.length) { errs.slice(0, 40).forEach(e => console.log('ERROR · ' + e)); if (errs.length > 40) console.log('… y ' + (errs.length - 40) + ' más'); console.log('No se escribió nada.'); process.exit(1); }
const es = {}, en = {};
rows.forEach(([ru, e, n]) => { es[ru] = e; en[ru] = n; });
const js = 'const A1TX=' + JSON.stringify({ es, en }) + ';';
fs.writeFileSync(path.join(__dirname, '..', 'build', 'a1tx.js'), js);
console.log('ok: ' + rows.length + ' frases traducidas (es y en) · build/a1tx.js ' + Math.round(js.length / 1024) + ' KB');
