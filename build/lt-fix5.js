// Quinta pasada de los títulos: correcciones del revisor (en/ru/ar) y alineación con los glosarios.
// Uso: node build/lt-fix5.js (una sola vez)
const fs = require('fs');
const L = fs.readFileSync('build/lt-data.js', 'utf8').split('\n');
const errs = [];
const set = (key, es, en, ru, ar) => { const i = L.findIndex(l => l.startsWith("'" + key + "':")); if (i < 0) { errs.push('no encuentro ' + key); return; }
  L[i] = "'" + key + "':['" + es + "','" + en + "','" + ru + "','" + ar + "'],"; };
/* glosario inglés: «Caza el error» → Spot the error */
set('a1.8', 'Caza el error: мой словарь · наша кухня', 'Spot the error: мой словарь · наша кухня', 'Найди ошибку: мой словарь · наша кухня', 'اكتشف الخطأ: мой словарь · наша кухня');
set('a1.27', 'Caza el error: дедушку · внучек · твоего', 'Spot the error: дедушку · внучек · твоего', 'Найди ошибку: дедушку · внучек · твоего', 'اكتشف الخطأ: дедушку · внучек · твоего');
/* «+ errores» decía el nombre del segundo ejercicio en todos los idiomas */
set('a1.35', 'Preguntas: Кому? Сколько лет? + caza el error', 'Questions: Кому? Сколько лет? + spot the error', 'Вопросы: Кому? Сколько лет? + найди ошибку', 'الأسئلة: Кому? Сколько лет? + اكتشف الخطأ');
set('a1.52', 'Preguntas: Чей? Чего? Сколько? + caza el error', 'Questions: Чей? Чего? Сколько? + spot the error', 'Вопросы: Чей? Чего? Сколько? + найди ошибку', 'الأسئلة: Чей? Чего? Сколько? + اكتشف الخطأ');
/* comas árabes coladas dentro de la lista rusa */
set('a1.3', 'Pronombres personales: я, ты, он…', 'Personal pronouns: я, ты, он…', 'Личные местоимения: я, ты, он…', 'الضمائر الشخصية: я, ты, он…');
/* etiqueta que faltaba en ruso */
set('a1.31', 'Necesidad: нужен / нужна / нужно / нужны', 'Necessity: нужен / нужна / нужно / нужны', 'Необходимость: нужен / нужна / нужно / нужны', 'الحاجة: нужен / нужна / нужно / нужны');
/* glosario: «Después de números» → بعد الأعداد / После числительных */
set('a1.48', 'Después de números: 2 стола · 35 минут · 7 газет', 'After numbers: 2 стола · 35 минут · 7 газет', 'После числительных: 2 стола · 35 минут · 7 газет', 'بعد الأعداد: 2 стола · 35 минут · 7 газет');
set('b1.26', 'Números: 62 рубля · 34 страницы · 13 ручек', 'Numbers: 62 рубля · 34 страницы · 13 ручек', 'После числительных: 62 рубля · 34 страницы · 13 ручек', 'الأعداد: 62 рубля · 34 страницы · 13 ручек');
/* glosario ruso: en títulos, «Множественное число»; la abreviatura es «мн. ч.» */
set('a1.1', 'Plural: -ы · -и · -а · -ья', 'Plural: -ы · -и · -а · -ья', 'Множественное число: -ы · -и · -а · -ья', 'الجمع: -ы · -и · -а · -ья');
set('a1.16', 'Plural: -ах / -ях (в городах · о друзьях)', 'Plural: -ах / -ях (в городах · о друзьях)', 'Множественное число: -ах / -ях (в городах · о друзьях)', 'الجمع: -ах / -ях (в городах · о друзьях)');
set('a1.32', 'Plural: -ам / -ям (к друзьям)', 'Plural: -ам / -ям (к друзьям)', 'Множественное число: -ам / -ям (к друзьям)', 'الجمع: -ам / -ям (к друзьям)');
set('a1.41', 'Plural: -ами / -ями (с друзьями)', 'Plural: -ами / -ями (с друзьями)', 'Множественное число: -ами / -ями (с друзьями)', 'الجمع: -ами / -ями (с друзьями)');
set('b1.3', 'Plural: -ах / -ях · Где? Когда? О чём?', 'Plural: -ах / -ях · Где? Когда? О чём?', 'Множественное число: -ах / -ях · Где? Когда? О чём?', 'الجمع: -ах / -ях · Где? Когда? О чём?');
set('b1.14', 'Plural: -ам / -ям (по улицам)', 'Plural: -ам / -ям (по улицам)', 'Множественное число: -ам / -ям (по улицам)', 'الجمع: -ам / -ям (по улицам)');
set('b1.30', 'Plural con adjetivos: -ых / -их', 'Plural with adjectives: -ых / -их', 'Множественное число с прилагательными: -ых / -их', 'الجمع مع الصفات: -ых / -их');
set('a1.23', 'Plural animado: друзей · детей · кошек', 'Animate plural: друзей · детей · кошек', 'Одушевлённые во мн. ч.: друзей · детей · кошек', 'جمع الحيّ: друзей · детей · кошек');
set('b1.9', 'Plural animado: врачей · гостей · дочерей', 'Animate plural: врачей · гостей · дочерей', 'Одушевлённые во мн. ч.: врачей · гостей · дочерей', 'جمع الحيّ: врачей · гостей · дочерей');
set('a1.55', 'Repaso: plurales en los 6 casos', 'Review: plurals in all 6 cases', 'Повторение: мн. ч. во всех 6 падежах', 'مراجعة: الجمع في الحالات الست');
if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('build/lt-data.js', L.join('\n'));
console.log('ok: correcciones del revisor y del glosario aplicadas a los títulos');
