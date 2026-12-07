// Textos de la portada nueva: la guía habla del camino (ya no hay árbol ni capas de color) y el bloque
// de nivel completo pone como título el nivel que sigue. Uso: node build/text-home.js (una sola vez)
const fs = require('fs');
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };
let L = fs.readFileSync('src/app.js', 'utf8').split(/\r?\n/);
const setKey = (k, es, en, ru, ar) => { const s = L.join('\n'), re = new RegExp('\\b' + k + ':\\[[^\\]]*\\],?'), n = (s.match(re) || []).length;
  one(n === 1, 'clave ' + k + ': esperada 1, hay ' + n); if (!errs.length) L = s.replace(re, k + ':[' + [es, en, ru, ar].map(x => "'" + x + "'").join(',') + '],').split('\n'); };
setKey('howT',
  'El camino tiene tronco (fundamentos), ramas (un caso cada una) y copa (repaso mixto). Para superar una lección: ≥80 % de los ítems aprendidos y ≥80 % de aciertos; un ítem queda aprendido en cuanto lo aciertas una vez. Un ítem sube de caja cuando lo aciertas después de dejar pasar tiempo (7 min → 1 día → 3 días → 7 días); un fallo lo baja. La caja 4 (consolidado) exige escribir. El icono de cada lección indica el tipo de ejercicio; los mismos tipos se repiten en todos los casos: esa es la espiral. Los repasos entran solos en tus sesiones. Al completar un nivel se desbloquea el siguiente: no hace falta elegirlo.',
  'The path has a trunk (fundamentals), branches (one case each) and a crown (mixed review). To pass a lesson: ≥80 % of its items learned and ≥80 % accuracy; an item counts as learned as soon as you get it right once. An item moves up a box when you get it right after letting time pass (7 min → 1 day → 3 days → 7 days); a miss moves it down. Box 4 (consolidated) requires typing. Each lesson’s icon shows the exercise type; the same types repeat in every case: that is the spiral. Reviews join your sessions on their own. Completing a level unlocks the next one; there is nothing to choose.',
  'У пути есть ствол (основы), ветви (по одному падежу) и крона (смешанное повторение). Чтобы пройти урок: ≥80 % заданий выучено и ≥80 % верных; задание считается выученным после первого верного ответа. Задание поднимается на ящик выше, если ответ верен после паузы (7 мин → 1 день → 3 дня → 7 дней); ошибка опускает его. Ящик 4 (закреплено) требует ввода. Значок урока показывает тип задания; одни и те же типы повторяются в каждом падеже — это и есть спираль. Повторения сами входят в ваши занятия. Пройдя уровень, вы открываете следующий: выбирать ничего не нужно.',
  'للمسار جذع (الأساسات) وفروع (حالة في كل فرع) وتاج (مراجعة مختلطة). لاجتياز درس: ≥80 % من عناصره متعلَّمة و≥80 % دقة؛ ويُعدّ العنصر متعلَّمًا من أول إجابة صحيحة. يرتقي العنصر صندوقًا إذا أجبت صحيحًا بعد مرور الوقت (7 دقائق ← يوم ← 3 أيام ← 7 أيام)، والخطأ ينزله. الصندوق 4 (مثبَّت) يتطلب الكتابة. يبيّن رمز كل درس نوع التدريب؛ وتتكرر الأنواع نفسها في كل حالة: هذه هي اللولبية. تدخل المراجعات تلقائيًا في جلساتك. بإكمال المستوى يُفتح الذي يليه؛ لا حاجة لاختياره.');
setKey('hTitle', 'Camino del nivel', 'Level path', 'Путь уровня', 'مسار المستوى');
{ const s = L.join('\n'), re = /\blvDoneD:\[[^\]]*\],?/; one(re.test(s), 'no encuentro lvDoneD'); if (!errs.length) L = s.replace(re, '').split('\n'); }
{ const a = L.findIndex(l => l.startsWith("  else nx='<div class=\"kick\">")), b = L.findIndex((l, i) => i > a && l.includes("'<button class=\"btn pri big\" onclick=\"setLevel("));
  one(a >= 0 && b === a + 1, 'el bloque de nivel completo no tiene la forma esperada (a=' + a + ', b=' + b + ')');
  if (!errs.length) L = L.slice(0, a).concat(fs.readFileSync('build/done.txt', 'utf8').replace(/\n$/, '').split('\n'), L.slice(b + 1)); }
{ const s = L.join('\n'), from = "+nxt.n+' \\u203a</button>':d.due?", to = "+U('cont')+' \\u203a</button>':d.due?", n = s.split(from).length - 1;
  one(n === 1, 'botón del nivel siguiente en la barra fina: esperado 1, hay ' + n); if (!errs.length) L = s.split(from).join(to).split('\n'); }
if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', L.join('\n'));
console.log('ok: textos de la portada actualizados');
