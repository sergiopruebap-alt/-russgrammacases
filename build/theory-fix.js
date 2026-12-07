// Lleva a las teorías traducidas las correcciones hechas en la original española (tools/fixdata.js TYPOS).
// Uso: node build/theory-fix.js
const fs = require('fs'), path = require('path');
const dir = 'build/i18n/theory';
const edit = (file, pairs) => {
  let h = fs.readFileSync(file, 'utf8');
  for (const [a, b] of pairs) { const c = h.split(a).length - 1; if (c !== 1) throw new Error(path.basename(path.dirname(file)) + '/' + path.basename(file) + ': «' + a.slice(0, 50) + '…» esperado 1, encontrado ' + c); h = h.replace(a, b); }
  fs.writeFileSync(file, h);
};
const COMMON = {
  acc: [['а→∅ · я→ь', 'а→∅'], ['гостей · подруг · тёть', 'гостей · подруг · тётей']],
  gen: [['а→∅ · я→ь<br>ь→ей', 'а→∅<br>я→ей · ь→ей'], ['дорогих тёть', 'дорогих тётей']]
};
for (const lang of ['en', 'ru', 'ar']) for (const f in COMMON) edit(path.join(dir, lang, f + '.html'), COMMON[f]);
edit(path.join(dir, 'en', 'acc.html'), [['<b>3 critical rules</b>', '<b>4 critical rules</b>']]);
edit(path.join(dir, 'ru', 'acc.html'), [['<b>3 критических правила</b>', '<b>4 критических правила</b>']]);
edit(path.join(dir, 'ar', 'acc.html'), [['<b>3 قواعد أساسية</b>', '<b>4 قواعد أساسية</b>']]);
const EX = '<span class="ru">Я иду в магазин за свежим хлебом</span>';
edit(path.join(dir, 'en', 'ins.html'), [['= behind (static). <b>за + Acc</b> = "to go get / to fetch": ' + EX + ' → Instr.',
  '= behind (static) and also "to go get / to fetch": ' + EX + ' → Instr. <b>за + Acc</b> = movement to behind something: <span class="ru">Я иду за угол</span>.']]);
edit(path.join(dir, 'ru', 'ins.html'), [['= "позади" (статично). <b>за + В. п.</b> = "за чем-то / за кем-то": ' + EX + ' → Т. п.',
  '= "позади" (статично), а также "за чем-то / за кем-то": ' + EX + ' → Т. п. <b>за + В. п.</b> = движение за что-либо: <span class="ru">Я иду за угол</span>.']]);
edit(path.join(dir, 'ar', 'ins.html'), [['= خلف (ساكن). <b>за + المفعولي</b> = "لأجل / لجلب": ' + EX + ' → الأدواتي.',
  '= خلف (ساكن) وكذلك "لأجل / لجلب": ' + EX + ' → الأدواتي. <b>за + المفعولي</b> = حركة إلى خلف شيء: <span class="ru">Я иду за угол</span>.']]);
console.log('teorías traducidas actualizadas');
