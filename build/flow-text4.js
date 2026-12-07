// Correcciones tras la revisión de las traducciones nuevas (en/ru/ar) y, en árabe, el plural
// de las duraciones (1 día · يومين · 3 أيام · 11 يوم). Uso: node build/flow-text4.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };
const setKey = (k, es, en, ru, ar) => { const re = new RegExp('\\b' + k + ':\\[[^\\]]*\\],?'), n = (s.match(re) || []).length;
  one(n === 1, 'clave ' + k + ': esperada 1, hay ' + n);
  if (!errs.length) s = s.replace(re, k + ':[' + [es, en, ru, ar].map(x => "'" + x + "'").join(',') + '],'); };
const sub = (from, to) => { const n = s.split(from).length - 1; one(n === 1, 'esperado 1, hay ' + n + ': ' + from.slice(0, 70)); if (!errs.length) s = s.split(from).join(to); };

/* ── inglés ── */
setKey('tagFx', '🎯 Refuerzo', '🎯 Reinforcement', '🎯 Усиление', '🎯 تعزيز');
/* ── ruso: «слово» es neutro; etiquetas claras ── */
setKey('fbL1', 'Aprendida: vuelve en {0}', 'Learned: it comes back in {0}', 'Выучено: вернётся через {0}', 'تعلَّمتها: تعود بعد {0}');
setKey('fbL3', 'Afianzada: vuelve en {0}', 'Well established: it comes back in {0}', 'Укреплено: вернётся через {0}', 'مُرسَّخة: تعود بعد {0}');
setKey('fbL4', 'Consolidada: vuelve en {0}', 'Consolidated: it comes back in {0}', 'Закреплено: вернётся через {0}', 'مثبَّتة: تعود بعد {0}');
setKey('fbTop', 'Consolidada: vuelve en {0}', 'Consolidated: it comes back in {0}', 'Закреплено: вернётся через {0}', 'مثبَّتة: تعود بعد {0}');
setKey('fbNew', 'Es nueva: queda marcada para reforzar.', 'It is new: it stays marked for reinforcement.', 'Оно новое: остаётся отмеченным для усиления.', 'هي جديدة: تُعلَّم للتعزيز.');
setKey('fbCap', 'Ya está firme. Para que dure más, practícala escribiendo', 'It is solid now. To make it last longer, practise it by typing', 'Теперь оно прочно. Чтобы оно помнилось дольше, тренируйте его вводом', 'أصبحت راسخة. لتبقى أطول، تدرّب عليها بالكتابة');
setKey('rRv', 'Repasos acertados', 'Reviews answered right', 'Верные повторы', 'مراجعات صحيحة');
setKey('itemUp', 'Memoria: suben de nivel {0} · bajan {1}', 'Memory: {0} moved up a level · {1} moved down', 'Память: на уровень выше — {0} · на уровень ниже — {1}', 'الذاكرة: ارتقى {0} درجة · انخفض {1}');
setKey('wasS', 'la última vez te costó', 'last time it took you a while', 'в прошлый раз давалось труднее', 'في المرة السابقة استغرق الأمر وقتًا');
setKey('fxL', 'Por reforzar', 'To reinforce', 'Для усиления', 'للتعزيز');
setKey('s2', '2 · Practica con una sesión', '2 · Practice with a session', '2 · Пройдите одну сессию', '٢ · تدرّب في جلسة');
setKey('s2d', 'Cada sesión mezcla tres cosas: las palabras nuevas, el repaso de lo ya visto y el refuerzo de lo que fallaste o te costó. Lo anterior vuelve aunque no le toque: es la espiral.', 'Each session mixes three things: new words, reviews of what you have already seen and reinforcement of what you missed or found hard. Earlier material comes back even when it is not due: that is the spiral.', 'Каждая сессия смешивает три вещи: новые слова, повтор уже виденного и усиление того, в чём вы ошибались или что давалось с трудом. Пройденное возвращается, даже если ещё не пора: это и есть спираль.', 'كل جلسة تمزج ثلاثة أشياء: الكلمات الجديدة، ومراجعة ما رأيته، وتعزيز ما أخطأت فيه أو وجدته صعبًا. ويعود ما سبق حتى لو لم يحن موعده: هذه هي اللولبية.');
setKey('rtX', 'la fallaste en esta sesión', 'you missed it in this session', 'вы ошиблись в нём в этой сессии', 'أخطأت فيها في هذه الجلسة');
/* ── árabe: أجاب عن، السؤال، concordancias ── */
setKey('fbL2', '¡Firme! La acertaste dos veces: vuelve en {0}', 'Solid! You got it right twice: it comes back in {0}', 'Прочно! Дважды верно: вернётся через {0}', 'راسخة! أجبت عنها صحيحًا مرتين: تعود بعد {0}');
setKey('moreNw', 'Quedan {0} palabras nuevas por estrenar en esta lección.', '{0} new words are still to be introduced in this lesson.', 'В этом уроке ещё {0} новых слов ждут первого показа.', 'ما زالت في هذا الدرس {0} كلمات جديدة لم تُعرض بعد.');
setKey('s3d', 'Si fallas o tardas, esa pregunta vuelve en la misma sesión hasta acertarla; si sigue costando, te espera al inicio de la siguiente.', 'If you miss one or answer slowly, it comes back in the same session until you get it right; if it still resists, it waits at the start of the next one.', 'Если вы ошиблись или ответили медленно, вопрос вернётся в той же сессии, пока не ответите верно; если всё ещё трудно — ждёт в начале следующей.', 'إن أخطأت أو أبطأت، يعود ذلك السؤال في الجلسة نفسها حتى تجيب عنه صحيحًا؛ وإن بقي صعبًا فسينتظرك في بداية الجلسة التالية.');
setKey('rtWill', 'Vuelve en unos ejercicios, hasta que la aciertes.', 'It comes back in a few questions, until you get it right.', 'Вернётся через несколько вопросов, пока не ответите верно.', 'ستعود بعد بضع أسئلة حتى تجيب عنها صحيحًا.');

/* ── duraciones: en árabe la unidad cambia con el número ── */
sub("const fmt=ms=>{ if(!isFinite(ms)) return '—'; const m=Math.ceil(ms/6e4);\n  return m<60?m+' '+U('tMin'):m<1440?Math.round(m/60)+' '+U('tHr'):m<7200?Math.round(m/144)/10+' '+U('tDay'):Math.round(m/1440)+' '+U('tDay'); };",
    "/* En árabe la unidad concuerda con el número: 1 → singular (…1), 2 → dual (…2), 3–10 → plural, 11 o más → singular */\n"
  + "const uT=(n,k)=>S.lang!=='ar'?U(k):U(n%1||n===1||n>=11?k+'1':n===2?k+'2':k);\n"
  + "const fmt=ms=>{ if(!isFinite(ms)) return '—'; const m=Math.ceil(ms/6e4);\n"
  + "  return m<60?m+' '+uT(m,'tMin'):m<1440?Math.round(m/60)+' '+uT(Math.round(m/60),'tHr'):m<7200?Math.round(m/144)/10+' '+uT(Math.round(m/144)/10,'tDay'):Math.round(m/1440)+' '+uT(Math.round(m/1440),'tDay'); };");
{ const n = s.split('const UI={').length - 1; one(n === 1, 'const UI={ no aparece una sola vez');
  if (!errs.length) s = s.split('const UI={').join("const UI={\n"
    + "tMin1:['min','min','мин','دقيقة'],tMin2:['min','min','мин','دقيقتين'],"
    + "tHr1:['h','h','ч','ساعة'],tHr2:['h','h','ч','ساعتين'],"
    + "tDay1:['d','d','д','يوم'],tDay2:['d','d','д','يومين'],"); }

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', s);
console.log('ok: correcciones de traducción y plurales de duración');
