// Correcciones de la revisión de los textos nuevos (barra y tercera estrella).
// Uso: node build/star-text4.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [];
const names = ['es', 'en', 'ru', 'ar'];
/* cambia solo el texto de un idioma de una clave (los otros tres se quedan tal cual) */
const set1 = (k, i, text) => {
  const re = new RegExp('\\b' + k + ':\\[([^\\]]*)\\],?'), m = s.match(re);
  if (!m) { errs.push('clave ' + k + ': no existe'); return; }
  if (/'/.test(text)) { errs.push(k + ': el texto lleva comilla simple'); return; }
  const parts = m[1].replace(/^\[/, '').split("','").map((x, j, a) => x.replace(/^'|'$/g, ''));
  if (parts.length !== 4) { errs.push(k + ': esperaba 4 textos, hay ' + parts.length); return; }
  parts[i] = text;
  s = s.replace(re, k + ':[' + parts.map(x => "'" + x + "'").join(',') + '],');
};
const K = k => { const m = s.match(new RegExp('\\b' + k + ':\\[([^\\]]*)\\],?')); return m[1].split("','").map(x => x.replace(/^\[?'|'$/g, '')); };

/* inglés */
set1('fbL3', 1, 'Written solid: it comes back in {0}');
{ const t = K('s4d'); set1('s4d', 1, t[1].replace('and the lesson becomes mastered', 'and the lesson is mastered')); }
{ const t = K('howT'); set1('howT', 1, t[1].replace('there is nothing to choose', 'you don’t need to choose')); }
/* ruso: la técnica se llama como el modo («Ввод»), no «письмом» */
set1('wrBtn', 2, 'Укрепить вводом');
set1('missWr', 2, 'укрепить слова ({0}) в режиме «Ввод»');
set1('missWr1', 2, 'укрепить 1 слово в режиме «Ввод»');
set1('rule3', 2, 'все слова укреплены в режиме «Ввод» и ничего не ждёт усиления');
set1('modeTyp', 2, 'Ввод: вы пишете ответ сами. Это последний приём: укрепляет то, что прочно, и открывает ★★★.');
set1('missWait', 2, '{0} ждут своего повтора или ещё не прочны');
{ const t = K('howT'); set1('howT', 2, t[2].replace('все его слова укреплены письмом, в режиме «Ввод»', 'все его слова укреплены в режиме «Ввод»')); }
/* árabe: cifras occidentales en la guía (como en el resto de la app), «lo marca» (no «lo enseña») y el nombre del nivel */
set1('s1', 3, '1 · اقرأ النظرية الموجزة');
set1('s2', 3, '2 · تدرّب في جلسة');
set1('s3', 3, '3 · صحِّح حتى يرسخ');
set1('s4', 3, '4 · اكتب لنيل النجمة الثالثة');
set1('fbL1', 3, 'متعلَّمة: تعود بعد {0}');
set1('fbNew', 3, 'هي جديدة: تُؤشَّر للتعزيز.');
set1('modeOpt', 3, 'اختيار: تختار الإجابة من بين خيارات. يوصلك إلى ★★؛ أما ★★★ فتُنال بالكتابة.');
{ const t = K('howT'); set1('howT', 3, t[3].replace('ويعلّمه للتعزيز', 'ويعلّم عليه للتعزيز')); }

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', s);
const chk = ['fbL3', 's4d', 'howT', 'wrBtn', 'missWr', 'missWr1', 'rule3', 'modeTyp', 'missWait', 's1', 's2', 's3', 's4', 'fbL1', 'fbNew', 'modeOpt'];
chk.forEach(k => { const t = K(k); console.log(k.padEnd(8) + 'en ' + t[1].slice(0, 60) + (t[1].length > 60 ? '…' : '') + '\n         ru ' + t[2].slice(0, 70) + '\n         ar ' + t[3].slice(0, 60)); });
console.log('ok: correcciones de la revisión aplicadas');
