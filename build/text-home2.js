// Segunda ronda de textos: correcciones del revisor EN/RU/AR y los cuatro textos que aún decían «árbol».
// Uso: node build/text-home2.js (una sola vez; si algo no cuadra exactamente, no escribe nada)
const fs = require('fs');
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };
let s = fs.readFileSync('src/app.js', 'utf8');
const setKey = (k, es, en, ru, ar) => { const re = new RegExp('\\b' + k + ':\\[[^\\]]*\\],?'), n = (s.match(re) || []).length;
  one(n === 1, 'clave ' + k + ': esperada 1, hay ' + n); if (!errs.length) s = s.replace(re, k + ':[' + [es, en, ru, ar].map(x => "'" + x + "'").join(',') + '],'); };
const sub = (from, to) => { const n = s.split(from).length - 1; one(n === 1, 'esperado 1, hay ' + n + ': ' + from); if (!errs.length) s = s.split(from).join(to); };

/* correcciones del revisor */
setKey('failsL', 'Fallos por corregir', 'Mistakes to fix', 'Ошибки к исправлению', 'أخطاء للتصحيح');
setKey('goOn', '¡Continuar!', 'Continue!', 'Продолжаем!', 'تابع!');
setKey('dueT', 'Repasos hoy', 'Reviews due', 'Повторов сегодня', 'مراجعات اليوم');
sub('جذع (الأساسات) وفروع', 'جذع (الأساسيات) وفروع');

/* la portada ya no es un árbol: es la ruta */
setKey('back', '← Ruta', '← Path', '← Путь', '→ المسار');
setKey('toTree', 'Volver a la ruta', 'Back to the path', 'Назад к пути', 'العودة إلى المسار');
sub('también cuenta para el árbol.', 'también cuenta para la ruta.');
sub('also counts towards the tree.', 'also counts towards the path.');
sub('прогресс здесь тоже считается в дереве.', 'прогресс здесь тоже засчитывается на пути.');
sub('يُحتسب أيضًا في الشجرة.', 'يُحتسب أيضًا في المسار.');
sub('el progreso del árbol', 'el progreso de la ruta');
sub('tree progress', 'path progress');
sub('прогресс дерева', 'прогресс по пути');
sub('تقدم الشجرة', 'تقدم المسار');

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', s);
console.log('ok: correcciones de traducción y textos sin «árbol»');
