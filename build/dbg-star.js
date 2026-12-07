// Depuración: compara, carácter a carácter, patrones con el trozo correspondiente de src/app.js.
// Uso: node build/dbg-star.js
const fs = require('fs');
const s = fs.readFileSync('src/app.js', 'utf8');
const cases = [
  ["(x.pass?U('reviewW')", "'\\u25b6 '+(x.pass?U('reviewW'):x.seen?U('cont'):U('begin'))+'</button>';"],
  ["step(U('s3'),U('s3d'))", "step(U('s3'),U('s3d'))+'</div><p>'+U('howT')+'</p></div></div>'"],
];
for (const [short, pat] of cases) {
  const i = s.indexOf(short), seg = s.slice(i - (short.indexOf('x.pass') === 0 ? 8 : 0), i + pat.length + 2);
  const here = s.indexOf(short), seg2 = s.slice(here, here + pat.length + 2);
  let k = 0; while (k < pat.length && seg2[k] === pat[k]) k++;
  console.log('patrón:', JSON.stringify(pat));
  console.log('fuente:', JSON.stringify(seg2));
  console.log('cuentas:', s.split(pat).length - 1, '· primer carácter distinto en', k, JSON.stringify([pat[k], seg2[k]]), k < pat.length ? [pat.charCodeAt(k), seg2.charCodeAt(k)] : '');
}
