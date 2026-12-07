// Monta el sistema de aprendizaje visible: motor (cajas + sesiones con refuerzo y espiral), página de lección
// con un solo botón, sesión etiquetada por grupos, resultado, textos y estilos.
// Uso: node build/swap-flow.js (una sola vez; si algo no cuadra exactamente, no escribe nada)
const fs = require('fs');
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };
const lines = f => fs.readFileSync(f, 'utf8').replace(/\n$/, '').split(/\r?\n/);
let L = fs.readFileSync('src/app.js', 'utf8').split(/\r?\n/);
/* principio de una sección: la línea de ═ que precede al título */
const hdr = name => { const i = L.findIndex(l => l.trim() === name); one(i >= 1 && L[i - 1].startsWith('/*'), 'no encuentro la sección ' + name); return i - 1; };

/* ── 1. práctica + resultado ── */
{ const a = hdr('PRÁCTICA'), b = hdr('BIBLIOTECA (práctica libre) · TEORÍA · EXAMEN');
  one(b > a, 'práctica: orden raro (' + a + ', ' + b + ')');
  if (!errs.length) L.splice(a, b - a, ...lines('build/flow-practice.js')); }
/* ── 2. lección ── */
{ const a = L.findIndex(l => l.startsWith('function renderLesson(){')), b = hdr('PRÁCTICA');
  one(a >= 0 && a < b, 'no encuentro renderLesson');
  const h = L.findIndex(l => l.trim().startsWith('LECCIÓN: 1 teor'));
  one(h >= 0, 'no encuentro el título de la sección LECCIÓN');
  if (!errs.length) { L.splice(a, b - a, ...lines('build/flow-lesson.js'), ''); L[h] = '   LECCIÓN: estado, un solo botón, teoría y ejercicios'; } }
/* ── 3. motor ── */
{ const a = hdr('CAJAS DE MEMORIA (repaso espaciado)'), b = hdr('NAVEGACIÓN Y CABECERA');
  one(b > a, 'motor: orden raro (' + a + ', ' + b + ')');
  if (!errs.length) L.splice(a, b - a, ...lines('build/flow-engine.js')); }
/* ── 4. la lista de errores del descanso usa la misma fila que el resultado ── */
{ const r = L.findIndex(l => l.startsWith('  const rows=all.slice(0,8).map(f=>{'));
  const e = r >= 0 ? L.slice(r, r + 6).findIndex(l => l.includes("}).join('');") && l.includes('class="why"')) : -1;
  one(r >= 0 && e >= 1, 'no encuentro las filas de errores del descanso');
  if (!errs.length) L.splice(r, e + 1, '  const rows=errRows(all.slice(0,8),true);'); }
/* ── 5. portada: composición de la sesión, botón, refuerzo y globo ── */
{ const a = L.findIndex(l => l.startsWith('  if(up>=0){ const l=A[up],p=planLes(v,up),'));
  one(a >= 0 && L[a + 1].startsWith('    if(!nr&&!nn) ses=') && L[a + 2].startsWith('    else ses=U(') && L[a + 3].startsWith('    nx=\'<div class="kick">'), 'no encuentro el bloque «qué sigue» de la portada');
  if (!errs.length) L.splice(a, 4, ...lines('build/flow-home.txt')); }
let s = L.join('\n');
const sub = (from, to) => { const n = s.split(from).length - 1; one(n === 1, 'esperado 1, hay ' + n + ': ' + from.slice(0, 70)); if (!errs.length) s = s.split(from).join(to); };
sub('fails=SI.reduce((a,x,i)=>a+(open[i]?x.fail:0),0);', 'fails=SI.reduce((a,x,i)=>a+(open[i]?x.fx:0),0);');
sub("'<div class=\"bub\">'+U('goOn')+'</div>'", "'<div class=\"bub\">'+U(x.seen?'goOn':'startGo')+'</div>'");
sub("<span>'+U('failsL')+'</span>", "<span>'+U('fxL')+'</span>");

/* ── 6. medidas por lección: dudas, refuerzo pendiente y la regla nueva de estrellas ── */
sub('now=Date.now(); let lrn=0,fir=0,con=0,du=0,fail=0,seen=0,nx=Infinity;', 'now=Date.now(); let lrn=0,fir=0,con=0,du=0,fail=0,slow=0,seen=0,nx=Infinity;');
sub('if(m.x) fail++; if(m.d<=now) du++;', 'if(m.x) fail++; if(m.s) slow++; if(m.d<=now) du++;');
sub('  const stars=!pass?0:(fail===0&&con/tot>=.6)?3:fir/tot>=.8?2:1;', '  const fx=fail+slow,firm=fir/tot;\n  const stars=!pass?0:firm>=1&&fx===0?3:firm>=.8?2:1;   // superada · 80 % firme · todo firme y nada por reforzar');
sub('return {tot,seen,du,fail,nx,n,A,', 'return {tot,seen,du,fail,slow,fx,nx,n,A,');
sub('pass,stars,\n    weak:fail>=2||(n>=10&&A<70)};', 'pass,stars,firm,\n    weak:fx>0};');
sub('Aprendido = acertado al menos una vez · Firme = caja ≥2 · Consolidado = caja 4.', 'Aprendido = acertado al menos una vez · Firme = caja ≥2 · Consolidado = caja 4.\n   «Por reforzar» = con un fallo o una respuesta con dudas sin resolver. Estrellas: ★ superada · ★★ 80 % firme ·\n   ★★★ todo firme y nada por reforzar.');
/* ── 7. cajas heredadas: dudas y última vez vista ── */
sub('m.b=+m.b||0; m.x=+m.x||0; m.r=+m.r||0; });', 'm.b=+m.b||0; m.x=+m.x||0; m.r=+m.r||0; m.s=+m.s||0; m.t=+m.t||0; });');
/* ── 8. duraciones en el idioma activo ── */
L = s.split('\n');
{ const a = L.findIndex(l => l.startsWith('const fmt=ms=>{'));
  one(a >= 0 && L[a + 1].trim().startsWith('return m<60?m+\' min\''), 'no encuentro fmt');
  if (!errs.length) L.splice(a + 1, 1, "  return m<60?m+' '+U('tMin'):m<1440?Math.round(m/60)+' '+U('tHr'):m<7200?Math.round(m/144)/10+' '+U('tDay'):Math.round(m/1440)+' '+U('tDay'); };"); }
/* ── 9. cabecera del archivo ── */
{ const a = L.findIndex(l => l.startsWith('   v6 · '));
  one(a === 1 && L[a + 4].trim() === 'que no retrocede.', 'no encuentro la cabecera del archivo');
  if (!errs.length) L.splice(a, 5,
    '   v6 · RUTA DE APRENDIZAJE',
    '   Un único motor de aprendizaje (sustituye a las tres capas de las versiones',
    '   anteriores): ruta de lecciones que se abren en orden, cajas de memoria con',
    '   refuerzo de lo fallado, espiral con lo visto antes y un progreso que no',
    '   retrocede.'); }
s = L.join('\n');

/* ── 10. textos de interfaz: entran los nuevos y cambian los que hablaban del árbol ── */
const setKey = (k, es, en, ru, ar) => { const re = new RegExp('\\b' + k + ':\\[[^\\]]*\\],?'), n = (s.match(re) || []).length;
  one(n === 1, 'clave ' + k + ': esperada 1, hay ' + n); if (!errs.length) s = s.replace(re, k + ':[' + [es, en, ru, ar].map(x => "'" + x + "'").join(',') + '],'); };
setKey('nav_lib', 'Ejercicios', 'Exercises', 'Упражнения', 'تمارين');
setKey('libTitle', 'Ejercicios', 'Exercises', 'Упражнения', 'التمارين');
setKey('libSub', 'Los casos gramaticales del nivel, cada uno con su teoría y sus ejercicios, para practicar libremente; lo que practiques aquí también cuenta para la ruta.', 'The grammar cases of the level, each with its theory and exercises, for free practice; what you practise here also counts towards the path.', 'Грамматические падежи уровня, каждый со своей теорией и упражнениями, для свободной практики; прогресс здесь тоже засчитывается на пути.', 'الحالات النحوية في المستوى، كل واحدة مع نظريتها وتمارينها، للتدريب الحرّ؛ وما تتدرب عليه هنا يُحتسب أيضًا في المسار.');
setKey('star3', 'Dominada', 'Mastered', 'Освоен', 'متقَن');
setKey('s2', '2 · Practica con una sesión', '2 · Practice with a session', '2 · Тренируйтесь в сессии', '٢ · تدرّب في جلسة');
setKey('s2d', 'Cada sesión mezcla tres cosas: las palabras nuevas, el repaso de lo ya visto y el refuerzo de lo que fallaste o te costó. Lo anterior vuelve aunque no le toque: es la espiral.', 'Each session mixes three things: new words, reviews of what you have already seen and reinforcement of what you missed or found hard. Earlier material comes back even when it is not due: that is the spiral.', 'Каждая сессия смешивает три вещи: новые слова, повтор уже виденного и усиление того, где вы ошибались или мешкали. Пройденное возвращается, даже если ещё не пора: это и есть спираль.', 'كل جلسة تمزج ثلاثة أشياء: الكلمات الجديدة، ومراجعة ما رأيته، وتعزيز ما أخطأت فيه أو وجدته صعبًا. ويعود ما سبق حتى لو لم يحن موعده: هذه هي اللولبية.');
setKey('s3', '3 · Corrige hasta que quede claro', '3 · Fix it until it sticks', '3 · Исправляйте, пока не закрепится', '٣ · صحِّح حتى يرسخ');
setKey('s3d', 'Si fallas o tardas, esa pregunta vuelve en la misma sesión hasta acertarla; si sigue costando, te espera al inicio de la siguiente.', 'If you miss one or answer slowly, it comes back in the same session until you get it right; if it still resists, it waits at the start of the next one.', 'Если вы ошиблись или ответили медленно, вопрос вернётся в той же сессии, пока не ответите верно; если всё ещё трудно — ждёт в начале следующей.', 'إن أخطأت أو أبطأت، تعود تلك المسألة في الجلسة نفسها حتى تجيبها صحيحًا؛ وإن بقيت صعبة فستنتظرك في بداية الجلسة التالية.');
setKey('howT', 'La ruta se recorre de arriba abajo: cada nodo es una lección y se abre al superar la anterior. Una lección queda superada con 80 % aprendido y 80 % de aciertos (★), firme cuando el 80 % de sus palabras están aprendidas dos veces (★★) y dominada cuando todo está firme y no queda nada por reforzar (★★★). Lo que aprendes vuelve a los 7 min, al día siguiente, a los 3 días y a los 7 días: cada acierto a tiempo lo hace durar más; un fallo lo baja y lo marca para reforzar. Y todas las sesiones traen un poco de las lecciones anteriores, aunque todavía no les toque: por eso lo visto no se olvida. Esa vuelta constante es el aprendizaje espiralado. Al completar un nivel se desbloquea el siguiente: no hace falta elegirlo.', 'The path runs from top to bottom: each node is a lesson and opens when you pass the one before. A lesson is passed with 80 % learned and 80 % correct (★), solid when 80 % of its words have been right twice (★★) and mastered when everything is solid and nothing is left to reinforce (★★★). What you learn comes back after 7 min, the next day, after 3 days and after 7 days: each correct answer on time makes it last longer; a miss moves it down and marks it for reinforcement. And every session brings a little from earlier lessons, even when it is not due yet: that is why nothing you have seen is forgotten. That constant return is spiral learning. Completing a level unlocks the next one; there is nothing to choose.', 'Путь проходится сверху вниз: каждый узел — это урок, который открывается после предыдущего. Урок пройден, когда 80 % выучено и 80 % верных ответов (★); прочно — когда 80 % его слов дважды отвечены верно (★★); освоен — когда всё прочно и ничего не ждёт усиления (★★★). Выученное возвращается через 7 мин, на следующий день, через 3 дня и через 7 дней: каждый верный ответ вовремя продлевает память; ошибка понижает слово и отмечает его для усиления. И каждая сессия приносит немного из прошлых уроков, даже если ещё не пора: поэтому пройденное не забывается. Это постоянное возвращение и есть спиральное обучение. Пройдя уровень, вы открываете следующий: выбирать ничего не нужно.', 'يُقطع المسار من الأعلى إلى الأسفل: كل عقدة درس يُفتح باجتياز الذي قبله. يُجتاز الدرس بـ80 % متعلَّمًا و80 % إجابات صحيحة (★)، ويصبح راسخًا عندما تُجاب 80 % من كلماته صحيحًا مرتين (★★)، ومتقَنًا عندما يكون كل شيء راسخًا ولا يبقى ما ينتظر التعزيز (★★★). يعود ما تتعلمه بعد 7 دقائق، ثم في اليوم التالي، ثم بعد 3 أيام، ثم بعد 7 أيام: كل إجابة صحيحة في وقتها تجعله يبقى أطول؛ والخطأ ينزله ويعلّمه للتعزيز. وكل جلسة تجلب قليلًا من الدروس السابقة حتى لو لم يحن موعده: لذلك لا يُنسى ما رأيته. هذا العود الدائم هو التعلّم اللولبي. بإكمال المستوى يُفتح الذي يليه؛ لا حاجة لاختياره.');
setKey('fbNew', 'Es nueva: queda marcada para reforzar.', 'It is new: it stays marked for reinforcement.', 'Она новая: остаётся отмеченной для усиления.', 'هي جديدة: تُعلَّم للتعزيز.');
setKey('fbStay', 'Todavía no tocaba repasarla: queda como está y vuelve en {0}', 'Not due yet: it stays as it is and comes back in {0}', 'Повторять пока не пора: остаётся как есть и вернётся через {0}', 'لم يحن موعدها بعد: تبقى كما هي وتعود بعد {0}');
setKey('modeOpt', 'Opciones: eliges la respuesta entre varias.', 'Choices: you pick the answer from options.', 'Варианты: вы выбираете ответ из предложенных.', 'اختيار: تختار الإجابة من خيارات.');
setKey('modeTyp', 'Escribir: escribes la respuesta. Lo aprendido dura más.', 'Typing: you write the answer. What you learn lasts longer.', 'Ввод: вы пишете ответ сами. Выученное держится дольше.', 'كتابة: تكتب الإجابة بنفسك. ما تتعلمه يبقى أطول.');
{ const n = s.split('const UI={').length - 1; one(n === 1, 'const UI={ no aparece una sola vez'); if (!errs.length) s = s.split('const UI={').join('const UI={\n' + fs.readFileSync('build/flow-ui.js', 'utf8').replace(/\n$/, '')); }
L = s.split('\n');

/* ── src/extra.css ── */
let C = fs.readFileSync('src/extra.css', 'utf8').split(/\r?\n/);
{ const i = C.findIndex(l => l.trim() === '/* ── Árabe (RTL) ── */'); one(i >= 0, 'css: no encuentro la sección de árabe');
  if (!errs.length) C.splice(i, 0, ...lines('build/flow.css'), ''); }

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', L.join('\n')); fs.writeFileSync('src/extra.css', C.join('\n'));
console.log('ok: sistema de aprendizaje visible · app.js ' + L.length + ' líneas · extra.css ' + C.length + ' líneas');
