/* ══════════════════════════════════════════════════════════
   v6 · ÁRBOL DE CONOCIMIENTOS
   Un único motor de aprendizaje (sustituye a las tres capas de las versiones
   anteriores): árbol tronco → ramas (un caso cada una) → copa (repaso), con
   desbloqueos explícitos, cajas de memoria con fechas válidas y un progreso
   que no retrocede.
   ══════════════════════════════════════════════════════════ */

/* ── Traducción de contenido ──
   TXSRC es la lista maestra en español y TX[idioma] va alineada por posición.
   Lo que todavía no tenga traducción se muestra en español. */
const TXI=new Map(TXSRC.map((s,i)=>[s,i]));
function tr(s){ if(!s) return s; const i=TXI.get(s); if(i===undefined) return s; const d=TX[S.lang]; return (d&&d[i])||s; }
const HINT=/\(([^()]*[^()\s][^()]*)\)\s*$/;
/* Las preguntas «Construye la pregunta» llevan una pista en español entre paréntesis */
function trPrompt(p){ const m=String(p).match(HINT);
  if(!m||/[\u0400-\u04FF]/.test(m[1])||/^\d+$/.test(m[1])) return tr(p);
  return tr(p.slice(0,m.index))+'('+tr(m[1])+')'; }
function theoryHTML(cid){ const d=THTR[S.lang]; return (d&&d[cid])||THEORY[cid].html; }

/* ── Textos de interfaz [es, en, ru, ar] ── */
const LANGS=['es','en','ru','ar'];
const li=()=>Math.max(0,LANGS.indexOf(S.lang));
const U=(k,...a)=>{ const e=UI[k]||[k]; let s=e[li()]||e[0]; a.forEach((x,i)=>{ s=String(s).split('{'+i+'}').join(x); }); return String(s); };
const UI={
/* niveles: se abren en orden, no se eligen */
lvDone:['Nivel completado 🎉','Level completed 🎉','Уровень пройден 🎉','اكتمل المستوى 🎉'],
lvDoneD:['Se ha desbloqueado el siguiente nivel: {0}.','The next level is now unlocked: {0}.','Открылся следующий уровень: {0}.','فُتح المستوى التالي: {0}.'],
lvLocked:['Se abre al completar {0}: te quedan {1} lecciones.','It opens when you complete {0}: {1} lessons to go.','Откроется, когда вы пройдёте {0}: осталось уроков — {1}.','يُفتح عند إكمال {0}: الدروس المتبقية: {1}.'],
lvNote:['🎉 Nivel completado: se ha desbloqueado {0}.','🎉 Level completed: {0} is unlocked.','🎉 Уровень пройден: открыт {0}.','🎉 اكتمل المستوى: فُتح {0}.'],
lvNext:['Se abre al completar {0}.','Opens when you complete {0}.','Откроется после прохождения {0}.','يُفتح عند إكمال {0}.'],
/* descanso de tomate */
brkT:['Descanso de tomate','Tomato break','Перерыв Помодоро','استراحة بومودورو'],
brkSub:['Lo que acabas de acertar vuelve dentro de {0} para afianzarlo.','What you just got right comes back in {0} to make it stick.','То, что вы только что ответили верно, вернётся через {0}, для закрепления.','ما أجبت عنه صحيحًا للتو يعود خلال {0} ليترسّخ.'],
brkReady:['¡Toca repasar! Ya puedes continuar.','Time to review! You can go on now.','Пора повторять! Можно продолжать.','حان وقت المراجعة! يمكنك المتابعة الآن.'],
brkGo:['Repasar ahora','Review now','Повторить сейчас','راجع الآن'],
brkOut:['Salir del descanso','Leave the break','Выйти из перерыва','الخروج من الاستراحة'],
brkErrT:['Errores de tu última sesión','Mistakes from your last session','Ошибки прошлой сессии','أخطاء جلستك الأخيرة'],
brkErrH:['Léelos con calma: en el próximo repaso te toca acertarlos.','Read them calmly: in the next review they are yours to get right.','Прочитайте их не спеша: в следующем повторе отвечайте на них верно.','اقرأها على مهل: في المراجعة القادمة عليك الإجابة عنها صحيحًا.'],
brkNoErr:['Sin errores en la última sesión.','No mistakes in your last session.','В прошлой сессии ошибок нет.','لا أخطاء في جلستك الأخيرة.'],
brkMore:['+{0} más','+{0} more','ещё {0}','+{0} أخرى'],
brkNoAns:['(sin respuesta)','(no answer)','(без ответа)','(بلا إجابة)'],
brkHowT:['Cómo vas','How you are doing','Как идёт прогресс','كيف يسير تقدّمك'],
brkLessons:['{0} de {1} lecciones superadas','{0} of {1} lessons passed','Пройдено уроков: {0} из {1}','الدروس المجتازة {0} من {1}'],
brkAcc:['Aciertos','Accuracy','Верных ответов','الدقة'],
brkFast:['Rápidas','Fast','Быстрых','إجابات سريعة'],
tomato:['Los aciertos de esta sesión vuelven en {1} (son {0}): descansa y pásalos a «{2}».','The correct answers from this session come back in {1} ({0} of them): take a break and move them to «{2}».','Верные ответы этой сессии вернутся через {1} (их {0}): отдохните и переведите их в «{2}».','إجاباتك الصحيحة في هذه الجلسة تعود خلال {1} (عددها {0}): استرح لتنقلها إلى «{2}».'],
tomatoGo:['Empezar descanso','Start the break','Начать перерыв','ابدأ الاستراحة'],
motA:['¡Finísimo! Aciertas y además con soltura: así se consolida un caso.','Sharp! You get it right and fast: that is how a case gets consolidated.','Отлично! Верно и быстро — именно так закрепляется падеж.','ممتاز! تُجيب صحيحًا وبسرعة: هكذا تترسّخ الحالة.'],
motB:['Muy bien: vas seguro. Repasa los errores de abajo y este caso es tuyo.','Well done: you are on solid ground. Look at the mistakes below and this case is yours.','Очень хорошо: вы уверенно идёте. Посмотрите на ошибки ниже — и этот падеж ваш.','أحسنت: تمضي بثقة. ألقِ نظرة على الأخطاء أدناه وستملك هذه الحالة.'],
motC:['Vas por buen camino. Mira los errores de abajo: ahí está justo lo que te falta.','You are on the right track. Look at the mistakes below: that is exactly what is missing.','Вы на верном пути. Посмотрите на ошибки ниже: там как раз то, чего не хватает.','أنت على الطريق الصحيح. انظر إلى الأخطاء أدناه: هناك ما ينقصك بالضبط.'],
motD:['Hoy ha costado, y es normal. Lee los errores con calma: el siguiente repaso sale mejor.','It was hard today, and that is normal. Read the mistakes calmly: the next review goes better.','Сегодня было трудно, и это нормально. Прочитайте ошибки спокойно: в следующий раз получится лучше.','كان اليوم صعبًا، وهذا طبيعي. اقرأ الأخطاء على مهل: في المراجعة القادمة سيكون أداؤك أفضل.'],
mot0:['Descansa: en {0} te esperan tus primeros repasos.','Rest: your first reviews are waiting in {0}.','Отдохните: через {0} вас ждут первые повторы.','استرح: أول مراجعاتك تنتظرك خلال {0}.'],
nav_home:['Ruta','Path','Путь','المسار'],nav_lib:['Biblioteca','Library','Библиотека','المكتبة'],
nav_theory:['Teoría','Theory','Теория','النظرية'],nav_exam:['Examen','Exam','Экзамен','اختبار'],
set:['Ajustes','Settings','Настройки','الإعدادات'],setMode:['Modo de práctica','Practice mode','Режим практики','وضع التدريب'],
setLang:['Idioma','Language','Язык','اللغة'],setTheme:['Tema','Theme','Тема','المظهر'],
modeOpt:['Opciones: eliges entre respuestas. Llega solo hasta la caja 2.','Choices: pick an answer. Reaches box 2 only.','Варианты: выбор ответа. Только до ящика 2.','اختيار: تختار من إجابات. يصل حتى الصندوق 2 فقط.'],
modeTyp:['Escribir: produces la forma tú mismo. Necesario para consolidar.','Typing: you produce the form yourself. Needed to consolidate.','Ввод: вы пишете форму сами. Нужно для закрепления.','كتابة: تكتب الصيغة بنفسك. ضرورية للتثبيت.'],
level:['Nivel','Level','Уровень','المستوى'],basic:['Básico','Basic','Базовый','مبتدئ'],inter:['Intermedio','Intermediate','Средний','متوسط'],
hTitle:['Árbol de conocimientos','Knowledge tree','Дерево знаний','شجرة المعرفة'],
hSub:['Cada punto es una lección. Se abren al superar las anteriores y la franja de color indica su capa; lo aprendido vuelve en tus repasos.','Each dot is a lesson. They open as you pass the previous ones; the colour strip marks its layer, and what you learn comes back in your reviews.','Каждая точка — урок. Уроки открываются после прохождения предыдущих; цветная полоса — слой; выученное возвращается в повторениях.','كل نقطة درس. تُفتح الدروس بعد اجتياز السابقة، والشريط الملون يبيّن طبقتها، وما تعلّمته يعود في مراجعاتك.'],
cont:['Continuar','Continue','Продолжить','تابع'],startHere:['Empieza aquí','Start here','Начните здесь','ابدأ من هنا'],
allDone:['Nivel completado','Level completed','Уровень пройден','اكتمل المستوى'],
allDoneD:['Has superado todas las lecciones. Sigue con los repasos para consolidarlas.','You have passed every lesson. Keep reviewing to consolidate them.','Вы прошли все уроки. Продолжайте повторять, чтобы закрепить.','اجتزت كل الدروس. واصل المراجعة لتثبيتها.'],
ofTrunk:['Tronco · Lección {0}/{1}','Trunk · Lesson {0}/{1}','Ствол · Урок {0}/{1}','الجذع · الدرس {0}/{1}'],
ofBranch:['Rama {0} de {1} · Lección {2}/{3}','Branch {0} of {1} · Lesson {2}/{3}','Ветвь {0} из {1} · Урок {2}/{3}','الفرع {0} من {1} · الدرس {2}/{3}'],
ofCrown:['Copa · Lección {0}/{1}','Crown · Lesson {0}/{1}','Крона · Урок {0}/{1}','التاج · الدرس {0}/{1}'],
revDay:['Repaso del día ({0})','Daily review ({0})','Повтор дня ({0})','مراجعة اليوم ({0})'],
allUp:['Repasos al día ✓','Reviews up to date ✓','Повторов нет ✓','المراجعات محدّثة ✓'],
ses:['Sesión','Session','Сессия','الجلسة'],sesRev:['repaso','review','повтор','مراجعة'],sesNew:['nuevo','new','новое','جديد'],sesFail:['fallos','misses','ошибки','أخطاء'],sesOf:['de','of','из','من'],
s1:['1 · Lee la teoría puntual','1 · Read the focused theory','1 · Прочитайте теорию','١ · اقرأ النظرية الموجزة'],
s1d:['Cada lección explica solo lo que vas a usar.','Each lesson explains only what you will use.','Каждый урок объясняет только нужное.','كل درس يشرح ما ستستخدمه فقط.'],
s2:['2 · Practica la lección','2 · Practice the lesson','2 · Потренируйтесь','٢ · تدرّب على الدرس'],
s2d:['Cada acierto hace avanzar la lección; responder rápido suma fluidez.','Every correct answer moves the lesson forward; answering fast adds fluency.','Каждый верный ответ двигает урок вперёд; быстрый ответ добавляет беглость.','كل إجابة صحيحة تقدّم الدرس، والسرعة تزيد الطلاقة.'],
s3:['3 · Avanza y repasa','3 · Move on and review','3 · Идите дальше и повторяйте','٣ · تقدّم وراجع'],
s3d:['Al superar una lección se abren las siguientes; lo anterior vuelve en tus sesiones.','Passing a lesson opens the next ones; earlier material comes back in your sessions.','Пройденный урок открывает следующие; пройденное возвращается в сессиях.','اجتياز درس يفتح التالي، وما سبق يعود في جلساتك.'],
trunk:['Tronco','Trunk','Ствол','الجذع'],branch:['Rama','Branch','Ветвь','الفرع'],
crown:['Copa · Repaso mixto','Crown · Mixed review','Крона · Смешанное повторение','التاج · مراجعة مختلطة'],
Lform:['Formas','Forms','Формы','الصيغ'],Luse:['Usos','Uses','Значения','الوظائف'],Ladj:['Adjetivos','Adjectives','Прилагательные','الصفات'],
Lpro:['Pron. y posesivos','Pronouns & poss.','Местоимения','الضمائر والملكية'],Lprod:['Preguntas y errores','Questions & errors','Вопросы и ошибки','أسئلة وأخطاء'],
Lrev:['Repaso','Review','Повторение','مراجعة'],
done:['hecha','done','пройдено','مكتمل'],prog:['en curso','in progress','в процессе','قيد التقدم'],weak:['débil','weak','слабо','ضعيف'],locked:['bloqueada','locked','закрыто','مقفل'],
treeHint:['Pasa el cursor por una lección para ver de dónde viene; pulsa una bloqueada para saber qué necesita.','Hover over a lesson to see where it comes from; tap a locked one to see what it needs.','Наведите на урок, чтобы увидеть, от чего он зависит; нажмите на закрытый, чтобы узнать, что нужно.','مرّر فوق درس لترى مصدره، واضغط على درس مقفل لمعرفة ما يحتاجه.'],
toReinf:['por reforzar','to reinforce','повторить','للتقوية'],
learned:['Aprendido','Learned','Выучено','متعلَّم'],solid:['Firme','Solid','Прочно','راسخ'],consol:['Consolidado','Consolidated','Закреплено','مثبَّت'],dueT:['Repasos hoy','Reviews due','Повторов','مراجعات اليوم'],
how:['¿Cómo funciona?','How it works','Как это работает','كيف يعمل؟'],
howT:['El árbol tiene tronco (fundamentos), ramas (un caso cada una) y copa (repaso mixto). Para superar una lección: ≥80 % de los ítems aprendidos y ≥80 % de aciertos; un ítem queda aprendido en cuanto lo aciertas una vez. Un ítem sube de caja cuando lo aciertas después de dejar pasar tiempo (7 min → 1 día → 3 días → 7 días); un fallo lo baja. La caja 4 (consolidado) exige escribir. Las capas de color se repiten en todas las ramas: esa es la espiral. Al completar un nivel se desbloquea el siguiente: no hace falta elegirlo.','The tree has a trunk (fundamentals), branches (one case each) and a crown (mixed review). To pass a lesson: ≥80 % of its items learned and ≥80 % accuracy; an item counts as learned as soon as you get it right once. An item moves up a box when you get it right after letting time pass (7 min → 1 day → 3 days → 7 days); a miss moves it down. Box 4 (consolidated) requires typing. The colour layers repeat in every branch: that is the spiral. Completing a level unlocks the next one; there is nothing to choose.','У дерева есть ствол (основы), ветви (по одному падежу) и крона (смешанное повторение). Чтобы пройти урок: ≥80 % заданий выучено и ≥80 % верных; задание считается выученным после первого верного ответа. Задание поднимается на ящик выше, если ответ верен после паузы (7 мин → 1 день → 3 дня → 7 дней); ошибка опускает его. Ящик 4 (закреплено) требует ввода. Цветные слои повторяются в каждой ветви — это и есть спираль. Пройдя уровень, вы открываете следующий: выбирать ничего не нужно.','للشجرة جذع (الأساسات) وفروع (حالة في كل فرع) وتاج (مراجعة مختلطة). لاجتياز درس: ≥80 % من عناصره متعلَّمة و≥80 % دقة؛ ويُعدّ العنصر متعلَّمًا من أول إجابة صحيحة. يرتقي العنصر صندوقًا إذا أجبت صحيحًا بعد مرور الوقت (7 دقائق ← يوم ← 3 أيام ← 7 أيام)، والخطأ ينزله. الصندوق 4 (مثبَّت) يتطلب الكتابة. الطبقات الملونة تتكرر في كل فرع: هذه هي اللولبية. بإكمال المستوى يُفتح الذي يليه؛ لا حاجة لاختياره.'],
requires:['Requiere: {0}','Requires: {0}','Требуется: {0}','يتطلب: {0}'],
lockedT:['Todavía bloqueada','Still locked','Пока закрыт','ما زال مقفلًا'],
trunkDone:['tronco completo','the whole trunk','весь ствол','الجذع كاملًا'],
branchesDone:['las {0} ramas completas','all {0} branches','все {0} ветви','الفروع الـ{0} كاملة'],
unlockN:['🔓 Lecciones abiertas: {0}','🔓 Lessons opened: {0}','🔓 Открыты уроки: {0}','🔓 دروس فُتحت: {0}'],
lessonPass:['✓ Lección superada: {0}','✓ Lesson passed: {0}','✓ Урок пройден: {0}','✓ اجتزت الدرس: {0}'],
star1:['Superada','Passed','Пройден','مجتاز'],star2:['Firme','Solid','Прочно','راسخ'],star3:['Consolidada','Consolidated','Закреплён','مثبَّت'],
lesson:['Lección','Lesson','Урок','الدرس'],
back:['← Árbol','← Tree','← Дерево','→ الشجرة'],prev:['‹ Anterior','‹ Previous','‹ Назад','› السابق'],next:['Siguiente ›','Next ›','Далее ›','‹ التالي'],
th1:['1 · Teoría puntual de esta lección','1 · Focused theory for this lesson','1 · Теория к уроку','١ · نظرية موجزة لهذا الدرس'],
keyI:['Idea clave','Key idea','Главное','الفكرة الأساسية'],teoLink:['Teoría completa','Full theory','Полная теория','النظرية الكاملة'],
pr2:['2 · Práctica','2 · Practice','2 · Практика','٢ · التدريب'],howPr:['Cómo practicar','How to practice','Как тренироваться','طريقة التدرّب'],
firstL:['Es tu primera lección: aquí solo practicas lo nuevo. Desde la siguiente, lo anterior volverá a aparecer.','This is your first lesson: new material only. From the next one, earlier lessons come back.','Это первый урок: только новое. Дальше пройденное будет возвращаться.','هذا درسك الأول: تتدرب على الجديد فقط. من الدرس التالي سيعود إليك ما سبق.'],
mixL:['Cada sesión empieza con repaso de lecciones anteriores ({0} pendientes ahora) y sigue con lo nuevo.','Each session starts with a review of earlier lessons ({0} due now), then new material.','Сессия начинается с повторения прошлых уроков ({0} сейчас), затем новое.','تبدأ كل جلسة بمراجعة دروس سابقة ({0} مستحقة الآن) ثم الجديد.'],
practice:['Practicar','Practice','Практика','تدرّب'],weakBtn:['Reforzar puntos débiles ({0})','Reinforce weak points ({0})','Слабые места ({0})','تقوية نقاط الضعف ({0})'],
multiBlank:['Dos huecos: escribe las dos formas separadas por un espacio.','Two gaps: type both forms separated by a space.','Два пропуска: напишите обе формы через пробел.','فراغان: اكتب الصيغتين مفصولتين بمسافة.'],
docTitle:['Падежи · Trainer de Casos Rusos','Падежи · Russian Cases Trainer','Падежи · Тренажёр падежей','Падежи · مدرّب الحالات الروسية'],
pass3:['3 · Para superar la lección','3 · To pass the lesson','3 · Чтобы пройти урок','٣ · لاجتياز الدرس'],
c1:['Aprendido ≥80 % (ahora {0} %)','Learned ≥80 % (now {0} %)','Выучено ≥80 % (сейчас {0} %)','متعلَّم ≥80 % (الآن {0} %)'],
c2:['Precisión ≥80 en tus últimas respuestas (ahora {0}; mínimo {1})','Accuracy ≥80 on your recent answers (now {0}; minimum {1})','Точность ≥80 по последним ответам (сейчас {0}; минимум {1})','الدقة ≥80 في آخر إجاباتك (الآن {0}؛ الحد الأدنى {1})'],
c3:['Un ítem cuenta como aprendido en cuanto lo aciertas una vez; los fallos vuelven en los repasos hasta que los aciertes.','An item counts as learned as soon as you get it right once; misses come back in reviews until you get them right.','Задание считается выученным после первого верного ответа; ошибки возвращаются в повторениях, пока не ответите верно.','يُعدّ العنصر متعلَّمًا من أول إجابة صحيحة؛ والأخطاء تعود في المراجعات حتى تجيبها صحيحًا.'],
starsHow:['★ superada · ★★ 80 % de los ítems firmes · ★★★ 60 % consolidados (escribiendo) y ningún fallo pendiente','★ passed · ★★ 80 % of the items solid · ★★★ 60 % consolidated (by typing) and no pending miss','★ пройден · ★★ 80 % заданий прочно · ★★★ 60 % закреплено (вводом) и нет ошибок','★ مجتاز · ★★ 80 % من العناصر راسخة · ★★★ 60 % مثبَّتة (بالكتابة) بلا أخطاء معلّقة'],
nextIs:['Se abre después: ','Opens next: ','Дальше откроется: ','يُفتح بعده: '],nextsIs:['Se abren después: ','Open next: ','Дальше откроются: ','يُفتح بعده: '],
lastL:['Es la última lección de este nivel.','This is the last lesson of this level.','Это последний урок уровня.','هذا آخر درس في هذا المستوى.'],
free:['Ejercicios de esta lección (práctica libre)','Exercises in this lesson (free practice)','Упражнения урока (свободная практика)','تمارين هذا الدرس (تدريب حر)'],
noneDue:['Nada pendiente ahora. Próximo repaso en {0}.','Nothing due now. Next review in {0}.','Сейчас повторять нечего. Следующее через {0}.','لا شيء مستحق الآن. المراجعة التالية بعد {0}.'],
noWeakL:['Sin puntos débiles en esta lección','No weak points in this lesson','В этом уроке нет слабых мест','لا نقاط ضعف في هذا الدرس'],
itemUp:['↑ Suben de caja: {0} · ↓ Bajan: {1}','↑ Moved up: {0} · ↓ Dropped: {1}','↑ Поднялись: {0} · ↓ Опустились: {1}','↑ ارتقى: {0} · ↓ تراجع: {1}'],
again:['Otra sesión','Another session','Ещё сессия','جلسة أخرى'],nextLes:['Siguiente lección','Next lesson','Следующий урок','الدرس التالي'],
toTree:['Volver al árbol','Back to the tree','К дереву','العودة إلى الشجرة'],toLesson:['Volver a la lección','Back to the lesson','К уроку','العودة إلى الدرس'],
fbUp:['↑ Caja {0} de 4 · vuelve en {1}','↑ Box {0} of 4 · due in {1}','↑ Ящик {0} из 4 · повтор через {1}','↑ الصندوق {0} من 4 · يعود بعد {1}'],
fbStay:['Aún no sube de caja: vuelve a repasarlo en {0}','Not moving up yet: review it again in {0}','Ящик пока не растёт: повторите через {0}','لم يرتقِ بعد: راجعه مجددًا بعد {0}'],
fbTop:['Consolidado · próximo repaso en {0}','Consolidated · next review in {0}','Закреплено · следующий повтор через {0}','مثبَّت · المراجعة التالية بعد {0}'],
fbDown:['↓ Baja de caja: volverá a salir en los repasos','↓ Moves down a New: it will come back in reviews','↓ Опускается в «Новое»: вернётся в повторениях','↓ ينزل إلى «جديد»: سيعود في المراجعات'],
fbNew:['Es nuevo: se repite en los repasos hasta que lo aciertes','New item: it will repeat in reviews until you get it right','Новое задание: повторится, пока не ответите верно','عنصر جديد: سيتكرر في المراجعات حتى تجيبه صحيحًا'],
fbCap:['Correcto en modo Opciones: aquí no sube de la caja 2. Escribe para consolidar','Correct in Choices mode: it stays at box 2 here. Switch to Typing to consolidate','Верно в режиме вариантов: выше ящика 2 здесь не поднимается. Перейдите на ввод, чтобы закрепить','صحيح في وضع الاختيار: لا يرتفع هنا فوق الصندوق 2. انتقل إلى الكتابة للتثبيت'],
fast:['rápido','fast','быстро','سريع'],slow:['lento ({0} s)','slow ({0} s)','медленно ({0} с)','بطيء ({0} ث)'],
dontKnow:['No lo sé','I don\u2019t know','Не знаю','لا أعرف'],
libTitle:['Biblioteca de ejercicios','Exercise library','Библиотека упражнений','مكتبة التمارين'],
libSub:['Los casos gramaticales del nivel, cada uno con su teoría y sus ejercicios, para práctica libre; lo que practiques aquí también cuenta para el árbol. Los repasos no van aparte: entran solos dentro de cada lección de la ruta.','The grammar cases of the level, each with its theory and exercises, for free practice; what you practise here also counts towards the tree. Reviews are not kept apart: they come up on their own inside each lesson of the path.','Грамматические падежи уровня, каждый со своей теорией и упражнениями, для свободной практики; прогресс здесь тоже считается в дереве. Отдельных повторов нет: они сами входят в каждый урок на пути.','الحالات النحوية في المستوى، كل واحدة مع نظريتها وتمارينها، للتدريب الحرّ؛ وما تتدرب عليه هنا يُحتسب أيضًا في الشجرة. المراجعات ليست منفصلة: تدخل تلقائيًا داخل كل درس في المسار.'],
reset:['Restablecer progreso…','Reset progress…','Сбросить прогресс…','إعادة ضبط التقدم…'],
resetQ:['Se borrarán las cajas de memoria, el progreso del árbol y los desbloqueos de los dos niveles. ¿Continuar?','This deletes the memory boxes, tree progress and unlocks in both levels. Continue?','Будут удалены ящики памяти, прогресс дерева и открытые уроки обоих уровней. Продолжить?','سيُحذف الصناديق وتقدم الشجرة والدروس المفتوحة في المستويين. هل تريد المتابعة؟']
};
/* Idea clave y ejemplo de cada caso */
const KEY={
nom:['Es el sujeto: quién hace la acción, y la forma del diccionario. Preguntas: Кто? Что?','The subject: who does the action; the dictionary form. Questions: Кто? Что?','Подлежащее и словарная форма. Кто? Что?','الفاعل: من يقوم بالفعل، وهو الصيغة الموجودة في القاموس. الأسئلة: Кто? Что?'],
prep:['Dónde está algo (в/на) y de qué se habla (о). Siempre lleva preposición. Preguntas: Где? О чём?','Where something is (в/на) and what you talk about (о). Always with a preposition. Где? О чём?','Где (в/на) и о чём говорят (о). Всегда с предлогом.','أين يوجد الشيء (в/на) وعمّ نتحدث (о). يأتي دائمًا مع حرف جر. الأسئلة: Где? О чём?'],
acc:['El objeto directo (lo que ves, lees, compras) y la dirección. Preguntas: Кого? Что? Куда?','The direct object (what you see, read, buy) and direction. Кого? Что? Куда?','Прямое дополнение и направление. Кого? Что? Куда?','المفعول به المباشر (ما تراه أو تقرؤه أو تشتريه) والاتجاه. الأسئلة: Кого? Что? Куда?'],
dat:['A quién le das algo o le pasa algo: destinatario, edad, gustos. Pregunta: Кому?','To whom you give something or it happens: recipient, age, likes. Кому?','Адресат, возраст, вкусы. Кому?','لمن تعطي شيئًا أو يحدث له شيء: المتلقّي والعمر والإعجاب. السؤال: Кому?'],
ins:['Con qué haces algo (sin preposición), con quién (с) y la profesión. Preguntas: Чем? С кем? Кем?','What you do it with (no preposition), with whom (с), and profession. Чем? С кем? Кем?','Чем (без предлога), с кем (с), профессия.','بماذا تفعل شيئًا (بدون حرف جر) ومع من (с) والمهنة. الأسئلة: Чем? С кем? Кем?'],
gen:['De quién es algo, lo que falta y las cantidades. Preguntas: Чей? Кого/Чего нет? Сколько?','Whose it is, what is missing, quantities. Чей? Кого/Чего нет? Сколько?','Принадлежность, отсутствие, количество.','لمن الشيء (الملكية) وما هو مفقود والكميات. الأسئلة: Чей? Кого/Чего нет? Сколько?'],
rev:['Todos los casos mezclados: deduce el caso a partir del contexto.','All cases mixed: deduce the case from context.','Все падежи вместе: определяйте по контексту.','كل الحالات مختلطة: استنتج الحالة من السياق.']};
const EX={nom:'Это мой дом.',prep:'Я живу в Москве.',acc:'Я вижу брата.',dat:'Я дарю брату книгу.',ins:'Я пишу ручкой.',gen:'У меня нет брата.'};

/* ── Utilidades ── */
const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const T=s=>esc(String(s));
const pct=(a,b)=>b?Math.round(a/b*100):0;
const fmt=ms=>{ if(!isFinite(ms)) return '—'; const m=Math.ceil(ms/6e4);
  return m<60?m+' min':m<1440?Math.round(m/60)+' h':m<7200?Math.round(m/144)/10+' d':Math.round(m/1440)+' d'; };
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; }
let toastT,brkT=0;
function toast(msg,ms){ let el=$('#toast'); if(!el){ el=document.createElement('div'); el.id='toast';
    el.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);max-width:min(92vw,560px);text-align:center;background:var(--bg3);border:1px solid var(--line);padding:12px 20px;border-radius:12px;z-index:99;font-size:14px;box-shadow:var(--sh);transition:opacity .3s';
    document.body.appendChild(el); }
  el.textContent=msg; el.style.opacity=1; clearTimeout(toastT); toastT=setTimeout(()=>{ el.style.opacity=0; },ms||2400); }

/* ══════════════════════════════════════════════════════════
   PLAN DE ESTUDIOS
   Plan: [caso, [[título, ejercicios, teoría puntual]]]
   (teoría: i=intro, h1/h2/h3=secciones, f0..=funciones, n=notas)
   ══════════════════════════════════════════════════════════ */
const PL={a1:[
 ['nom',[['Género: masculino, femenino y neutro','0','i,h1'],['Plural de los sustantivos','1,3','h1'],['Animado e inanimado','2','n'],['Pronombres personales','4','h3'],['Este / esta / esto / estos','6,7','h3'],['Posesivos (mi, tu, nuestro…)','5','h3'],['Adjetivos y concordancia','10,11','h2'],['Preguntas: Кто? Что? Какой?','8','i'],['Caza el error','9','n']]],
 ['prep',[['Sustantivos masculinos en -е','0','i,h1'],['Femeninos y neutros (-ия → -ии)','1','h1'],['Lugar: в o на (Где?)','2','f0'],['Meses y tiempo (Когда?)','3','f1'],['Tema: о / об / обо (О чём?)','4,11','f2'],['Excepciones en -у (в лесу / о лесе)','5','h1'],['Transporte, instrumentos y ropa','6','f3,f4,f5'],['Plural preposicional','8,9,10','h1'],['Pronombres personales','7,12','h2'],['Posesivo + sustantivo','13,14,15','h2']]],
 ['acc',[['Objeto directo (Кого? Что?)','0','i,h1'],['Animado vs inanimado','1','h1'],['Dirección: в/на + acusativo (Куда?)','2','f1'],['Días de la semana y deportes','3','f2,f4'],['Plural animado y formas especiales','6,7,8','h1'],['Pronombres personales','5','h2'],['Preguntas y «зовут»','4','f0'],['Posesivo + sustantivo','9,10,11,12,13','h2'],['Caza el error','14','n']]],
 ['dat',[['Objeto indirecto (Кому?)','0','i,h1,f0'],['Preposiciones по / к','1,8','f5'],['Gustos con нравиться','2,7','f2'],['Necesidad: нужен / нужна / нужно / нужны','3','f3'],['Plural dativo','4,5','h1'],['Pronombres personales','6,9','h2'],['Posesivo + sustantivo','10,11,12,13','h2'],['Edad, estados y errores','14,15','f1,f4']]],
 ['ins',[['Compañía: с + instrumental','0,1','i,h1'],['Instrumento y tiempo (Чем? Когда?)','2','f0,f1'],['Profesiones y verbos con instrumental','3','f3'],['Preposiciones de lugar (под, над, перед…)','4','f4'],['¿Lleva с o no?','8','f0'],['Plural instrumental','5,6','h1'],['Pronombres personales','7','h2'],['Preguntas','9','f2'],['Posesivo + sustantivo','10,11,12,13,14','h2']]],
 ['gen',[['Posesión (Чей?)','0','i,h1'],['Ausencia: нет / не было / не будет','1','f1'],['Cantidad: много, мало, сколько…','2,9','f2'],['Después de números','3,4','f3'],['У + pronombre / sustantivo','5,7','h2'],['Preposiciones (без, для, из, до…)','6','f4'],['Posesivo + sustantivo','10','h2'],['Preguntas y errores','8,11,12','n']]],
 ['rev',[['Repaso: pronombres en todos los casos','0','i,n'],['Repaso: sustantivos en todos los casos','1','i'],['Repaso: plurales en todos los casos','2','i'],['Repaso: posesivo + sustantivo','3','i']]]],
b1:[
 ['prep',[['Formas, lugar y excepciones','0,1,2','i,h1'],['Funciones: tema, transporte, ropa, meses','3,4,5','f0,f1,f2,f3,f4,f5'],['Pronombres personales','6','h2'],['Plural y clasificación','7,8','h1'],['Posesivos y «этот»','9,10,11','h2'],['Adjetivos','12','h1'],['Frases y texto','13,14','n']]],
 ['acc',[['Objeto directo y preposiciones','0,1,3,4','i,h1,f0,f1,f2,f3,f4,f5'],['Pronombres personales','2','h2'],['Irregulares y plural animado','5,6,7','h1'],['Posesivos y «этот»','8,9,10','h2'],['Adjetivos','11,12','h1'],['Frases y texto','13,14','n']]],
 ['dat',[['Objeto indirecto, estados y к/по','0,1,2,5','i,h1,f0,f1,f2,f3,f4,f5'],['Plural dativo','3,4','h1'],['Pronombres personales','6','h2'],['Posesivos y «этот»','7,8,11','h2'],['Adjetivos','9,10,12','h1'],['Frases y texto','13,14','n']]],
 ['ins',[['Instrumento, tiempo y preposiciones','0,1,2,5','i,h1,f0,f1,f4'],['с + sustantivo y verbos','3,4','f2,f3'],['Pronombres y preguntas','6,7','h2'],['Posesivos y «этот»','8,11','h2'],['Adjetivos y tiempo','9,10,12','h1'],['Frases y texto','13,14','n']]],
 ['gen',[['Ausencia y cantidad','0,1','i,h1,f1,f2'],['Números','2','f3'],['Posesión y У + sustantivo','3,4','f0,h2'],['Pronombres','5','h2'],['Preposiciones y preguntas','6,7,8,9','f4'],['Plural con adjetivos','10','h1'],['Frases y texto','11,12','n']]],
 ['rev',[['Repaso mixto 1','0','i,n'],['Repaso mixto 2','1','i'],['Repaso mixto 3','2','i'],['Repaso mixto 4','3','i']]]]};

/* Capas de la espiral: cada capa vuelve a aparecer en todas las ramas */
function layerOf(t){
  if(/^(Preguntas|Caza el error|Frases y texto|Responde con las palabras|Completa pregunta)/.test(t)||/errores$/.test(t)) return 'prod';
  if(/^(Pronombres|Posesiv|Este \/)/.test(t)) return 'pro';
  if(/^(Adjetiv|Plural con adjetivos|Tiempo con adjetivos|Posesión con adjetivo)/.test(t)) return 'adj';
  if(/^(Plural|Género|Animado|Sustantivos|Femeninos y neutros|Excepciones|Formas|Irregulares|Números|Después de números)/.test(t)) return 'form';
  return 'use';
}
const LES={},OF={};
['a1','b1'].forEach(v=>{ LES[v]=[]; PL[v].forEach((st,s)=>{ st[1].forEach((ls,j)=>{ const cid=st[0],i=LES[v].length,items=[],
    refs=ls[1].split(',').map(Number).filter(e=>DB[v].cases[cid]&&DB[v].cases[cid].ex[e]);
    refs.forEach(e=>{ OF[v+'.'+cid+'.'+e]={v,i}; DB[v].cases[cid].ex[e].items.forEach((it,k)=>items.push({it,id:v+'.'+cid+'.'+e+'.'+k,v,i})); });
    LES[v].push({v,i,s,j,m:st[1].length,cid,title:ls[0],th:ls[2],refs,items,layer:layerOf(ls[0])}); }); }); });

/* ── Forma del árbol ──
   A1: tronco (nominativo) → 5 ramas (un caso cada una) → copa (repaso).
   B1: no hay tronco; las 5 ramas nacen abiertas.
   Cada lección pide la anterior de su columna. Además:
   · las ramas nacen de «Género»;
   · pronombres / posesivos / plurales / animado de una rama piden su base del tronco;
   · la copa pide el tronco y todas las ramas completos. */
const TREE={a1:{trunk:0,branches:[1,2,3,4,5],crown:6},b1:{trunk:-1,branches:[0,1,2,3,4],crown:5}};
/* Niveles: no se eligen, se abren en orden. El siguiente se desbloquea al completar el actual
   (o si la versión 5 ya lo tenía abierto). */
const LVS=[{k:'a1',n:'A1\u2013A2',u:'basic'},{k:'b1',n:'B1\u2013B2',u:'inter'}];
const lvName=k=>{ const o=LVS.find(x=>x.k===k); return o.n+' \u00b7 '+U(o.u); };
const levelDone=v=>nextLesson(v,allInfo(v),LES[v].map((_,i)=>isOpen(v,i)))<0;
const lvUnlocked=k=>{ const p=LVS.findIndex(o=>o.k===k); return p<=0||S.legacy[k]>=0||levelDone(LVS[p-1].k); };
const FIRST='Género: masculino, femenino y neutro';
const BASES=[[/^Pronombres/,'Pronombres personales'],[/^Posesiv/,'Posesivos (mi, tu, nuestro…)'],[/^Plural/,'Plural de los sustantivos'],
  [/^Animado/,'Animado e inanimado'],[/^Adjetiv/,'Adjetivos y concordancia']];
const trunkLesson=(v,title)=>LES[v].findIndex(x=>x.s===TREE[v].trunk&&x.title===title);
function lastOf(v,s){ let k=-1; LES[v].forEach((x,i)=>{ if(x.s===s) k=i; }); return k; }
function reqs(v,i){
  const l=LES[v][i],t=TREE[v],out=[];
  if(l.s===t.trunk){ if(l.j>0) out.push(i-1); return out; }
  if(t.branches.indexOf(l.s)>=0){
    if(l.j===0){ if(t.trunk>=0) out.push(trunkLesson(v,FIRST)); return out; }
    out.push(i-1);
    const b=BASES.find(x=>x[0].test(l.title));
    if(b&&t.trunk>=0){ const k=trunkLesson(v,b[1]); if(k>=0) out.push(k); }
    return out;
  }
  if(l.j>0) out.push(i-1);
  else { if(t.trunk>=0) LES[v].forEach((x,k)=>{ if(x.s===t.trunk) out.push(k); }); t.branches.forEach(s=>out.push(lastOf(v,s))); }
  return out;
}

/* ══════════════════════════════════════════════════════════
   ESTADO
   ══════════════════════════════════════════════════════════ */
const STORE6='padezi6',STORE5='padezi',MIN=6e4,DAY=864e5;
let S={view:'home',lvl:'a1',mode:'easy',lang:'es',theme:'dark',cid:null,ei:0,lesI:0,q:[],qi:0,ok:0,answered:false,
  mem:{},rec:{},log:[],streak:0,best:0,cur:null,mix:false,free:null,exam:false,thTab:'nom',last:{a1:-1,b1:-1},legacy:{a1:-1,b1:-1},fails:[],res:null,brk:null,b1:0,b1at:0};

function save(){ try{ localStorage.setItem(STORE6,JSON.stringify({lvl:S.lvl,mode:S.mode,lang:S.lang,theme:S.theme,mem:S.mem,rec:S.rec,
  log:S.log.slice(-100),best:S.best,last:S.last,legacy:S.legacy,fails:S.fails||[],res:S.res||null,brk:S.brk||null})); }catch(e){} }
function load(){
  let raw=null,mig=false;
  try{ raw=localStorage.getItem(STORE6); }catch(e){}
  if(!raw){ mig=true; try{ raw=localStorage.getItem(STORE5); }catch(e){} }
  if(raw){ try{ const d=JSON.parse(raw);
    ['lvl','mode','lang','theme','best'].forEach(k=>{ if(d[k]!==undefined) S[k]=d[k]; });
    S.mem=d.mem||{}; S.log=(d.log||[]).map(x=>({c:x.c?1:0,f:x.f?1:0})); S.rec=d.rec||{};
    S.last=Object.assign({a1:-1,b1:-1},d.last||{}); S.legacy=Object.assign({a1:-1,b1:-1},d.legacy||{});
    S.fails=Array.isArray(d.fails)?d.fails:[]; S.res=d.res&&d.res.tot?d.res:null; S.brk=d.brk&&isFinite(d.brk.until)?d.brk:null;
    if(mig){ /* primera vez en v6: se hereda el progreso de la versión anterior */
      const up=d.up||{};
      if(up.a1!==undefined) S.legacy.a1=Math.max(0,+up.a1||0);
      if(up.b1!==undefined) S.legacy.b1=Math.max(0,+up.b1||0);
      (d.log||[]).forEach(x=>{ if(x.v===undefined||x.s===undefined) return; const k=x.v+'.'+x.s,a=S.rec[k]||(S.rec[k]=[]); a.push({c:x.c?1:0,f:x.f?1:0}); if(a.length>30) a.shift(); });
    }
  }catch(e){} }
  /* Cajas heredadas con fecha inválida (la v5 calculaba NaN al superar la caja 4) */
  const now=Date.now();
  Object.keys(S.mem).forEach(id=>{ const m=S.mem[id];
    if(m.d===null||m.d===undefined||!isFinite(m.d)){ m.d=now+7*DAY; if(m.b>4) m.b=4; }
    m.b=+m.b||0; m.x=+m.x||0; m.r=+m.r||0; });
  Object.keys(S.rec).forEach(k=>{ if(S.rec[k].length>30) S.rec[k]=S.rec[k].slice(-30); });
  if(!DB[S.lvl]||!lvUnlocked(S.lvl)) S.lvl='a1';
  if(LANGS.indexOf(S.lang)<0) S.lang='es';
  if(S.mode!=='hard') S.mode='easy';
  if(S.theme!=='light') S.theme='dark';
}

/* ══════════════════════════════════════════════════════════
   MEDIDAS POR LECCIÓN
   Aprendido = acertado al menos una vez · Firme = caja ≥2 · Consolidado = caja 4.
   Se supera la lección con ≥80 % aprendido y ≥80 % de aciertos en las últimas
   respuestas. El historial se guarda por lección: el progreso no retrocede.
   ══════════════════════════════════════════════════════════ */
function info(v,i){
  const its=LES[v][i].items,now=Date.now(); let lrn=0,fir=0,con=0,du=0,fail=0,seen=0,nx=Infinity;
  its.forEach(o=>{ const m=S.mem[o.id]; if(!m) return; seen++;
    if(m.b>=1) lrn++; if(m.b>=2) fir++; if(m.b>=4) con++; if(m.x) fail++; if(m.d<=now) du++; else nx=Math.min(nx,m.d-now); });
  const r=(S.rec[v+'.'+i]||[]).slice(-30),n=r.length,ok=r.filter(x=>x.c).length,tot=its.length||1,lp=Math.round(lrn/tot*100),A=pct(ok,n);
  const pass=lp>=80&&n>=Math.min(8,tot)&&A>=80;
  const stars=!pass?0:(fail===0&&con/tot>=.6)?3:fir/tot>=.8?2:1;
  return {tot,seen,du,fail,nx,n,A,F:pct(r.filter(x=>x.c&&x.f).length,ok),lp,fp:Math.round(fir/tot*100),cp:Math.round(con/tot*100),pass,stars,
    weak:fail>=2||(n>=10&&A<70)};
}
const allInfo=v=>LES[v].map((_,i)=>info(v,i));
/* Una lección está abierta si sus requisitos están superados (o ya lo estaba en la v5) */
const isOpenSI=(v,i,SI)=>i<=S.legacy[v]||reqs(v,i).every(k=>SI[k].pass);
const isOpen=(v,i)=>isOpenSI(v,i,allInfo(v));
const openSet=v=>{ const SI=allInfo(v); return LES[v].map((_,i)=>i).filter(i=>isOpenSI(v,i,SI)); };
const passedSet=v=>allInfo(v).map((x,i)=>x.pass?i:-1).filter(i=>i>=0);
function nextLesson(v,SI,open){
  const A=LES[v],L=S.last[v],st=L>=0&&A[L]?A[L].s:0,tr=TREE[v].trunk,order=[];
  A.forEach((x,i)=>{ if(x.s===st&&i>L) order.push(i); });   // sigue por la rama actual
  A.forEach((x,i)=>{ if(x.s===tr) order.push(i); });        // luego el tronco
  A.forEach((x,i)=>{ if(x.s!==st&&x.s!==tr) order.push(i); });
  for(const i of order) if(open[i]&&!SI[i].pass) return i;
  return -1;
}
/* Lecciones que se abren gracias a esta */
function nextAfter(v,i,SI,open){ const k=LES[v].map((_,j)=>j).filter(j=>j!==i&&reqs(v,j).indexOf(i)>=0&&open[j]&&!SI[j].pass); return k.length?k[0]:-1; }

/* ══════════════════════════════════════════════════════════
   CAJAS DE MEMORIA (repaso espaciado)
   Caja 0 nuevo · 1 aprendido · 2 firme · 3 afianzado · 4 consolidado.
   Sube con un acierto cuando ya tocaba repasar; baja con un fallo. En modo
   Opciones, lo que no es elección/classificación no pasa de la caja 2.
   ══════════════════════════════════════════════════════════ */
const IV=[0,7*MIN,1*DAY,3*DAY,7*DAY],TOP=[7*DAY,14*DAY,30*DAY,60*DAY],BRK=IV[1];   // BRK: primer repaso = descanso de tomate
const THR={fill:12000,pick:8000,sort:8000,ask:25000,fix:18000};   // segundos-límite para contar la fluidez
function grade(q,good,dt){
  const id=q.id; if(id.indexOf('exam.')===0) return null;
  const m=S.mem[id]||(S.mem[id]={b:0,d:0,n:0,x:0,r:0}),now=Date.now(),o=ofId(id),from=m.b,fast=good&&dt<=(THR[q.k]||1e4);
  if(o){ const k=o.v+'.'+o.i,a=S.rec[k]||(S.rec[k]=[]); a.push({c:good?1:0,f:fast?1:0}); if(a.length>30) a.shift();
    S.log.push({c:good?1:0,f:fast?1:0}); if(S.log.length>100) S.log.shift(); }
  m.n++;
  const g={fast,from,to:m.b,promoted:false,demoted:false,capped:false,top:false,next:m.d};
  if(good){ m.x=0;
    if(m.b===0||now>=m.d){                                   // tocaba repasar: sube de caja
      const cap=S.mode==='easy'&&q.k!=='pick'&&q.k!=='sort'?2:4;
      if(m.b<cap){ m.b++; m.d=now+IV[m.b]; g.promoted=true; }
      else if(m.b<4){ m.d=now+IV[3]; g.capped=true; }        // en Opciones no pasa de la caja 2
      else { m.r=Math.min(3,m.r+1); m.d=now+TOP[m.r]; g.top=true; }
    }
  } else { m.x=1; g.demoted=m.b>0; m.b=m.b>=3?m.b-2:0; m.d=now; m.r=0; }
  g.to=m.b; g.next=m.d-now; return g;
}

/* ══════════════════════════════════════════════════════════
   SESIONES
   Cada sesión mezcla: repasos pendientes de lecciones anteriores, repasos de
   la propia lección y material nuevo.
   ══════════════════════════════════════════════════════════ */
const ofId=id=>{ const p=id.split('.'); return OF[p[0]+'.'+p[1]+'.'+p[2]]; };
const isDue=id=>{ const m=S.mem[id]; return !m||m.d<=Date.now(); };
const lName=(v,i)=>tn(LES[v][i].cid)+' · '+tr(LES[v][i].title);
function dueOf(v,j){ return LES[v][j].items.filter(o=>S.mem[o.id]&&isDue(o.id))
  .sort((a,b)=>(S.mem[b.id].x-S.mem[a.id].x)||(S.mem[a.id].b-S.mem[b.id].b)); }
/* «Anteriores» = las lecciones de los niveles previos (así la espiral sigue al cambiar de nivel) y las que
   preceden a esta en el suyo. last<0 = todas las del nivel. */
function before(v,last){ const out=[]; LVS.slice(0,LVS.findIndex(o=>o.k===v)).forEach(o=>LES[o.k].forEach((_,j)=>out.push([o.k,j])));
  for(let j=0;j<(last<0?LES[v].length:last);j++) out.push([v,j]); return out; }
/* Repasos pendientes y próximo vencimiento en todo lo abierto hasta una lección (ella incluida) o hasta el final del nivel */
function dueIn(v,last){ const list=before(v,last); if(last>=0) list.push([v,last]); let due=0,nx=Infinity;
  list.forEach(p=>{ if(!isOpen(p[0],p[1])) return; const x=info(p[0],p[1]); due+=x.du; nx=Math.min(nx,x.nx); }); return {due,nx}; }
function prior(v,upto,max){ const by=[]; before(v,upto).forEach(p=>{ const a=dueOf(p[0],p[1]); if(a.length) by.push(a); });
  by.sort((a,b)=>(S.mem[b[0].id].x-S.mem[a[0].id].x)||(S.mem[a[0].id].b-S.mem[b[0].id].b));
  const out=[]; for(let k=0;out.length<max&&by.some(a=>a[k]);k++) by.forEach(a=>{ if(a[k]&&out.length<max) out.push(a[k]); }); return out; }
/* El título de cada pregunta se calcula al dibujar (así cambia con el idioma):
   exam = examen · ft = título del ejercicio en práctica libre · lv/li = lección de origen */
/* Nunca dos opciones que se lean igual: la clave compara como el corrector y, además, sin distinguir
   ё/е («нем» junto a «нём» es la respuesta repetida). Los datos ya vienen limpios; esto es la red. */
const optKey=s=>norm(String(s)).replace(/\u0308/g,'');
/* Respuesta con varias partes («а;б»): el ítem tiene dos huecos y sus trampas son partes sueltas,
   así que no se ofrecen como opciones: siempre se escribe. */
const multi=s=>String(s||'').includes(';');
function mkQ(arr,v,cur){ return arr.map(o=>{ const it=o.it; let opts=null,cols=null;
  if(it.k==='sort'){ const p=o.id.split('.'),e=DB[p[0]].cases[p[1]].ex[+p[2]]; cols=(e&&e.cols)||[]; opts=cols.map((c,i)=>({txt:c,val:i})); }
  else if(!multi(it.answer)&&(it.k==='pick'||S.mode==='easy')){ const seen=new Set([optKey(it.answer)]);
    opts=shuffle([it.answer,...it.traps.filter(x=>{ const k=optKey(x); if(seen.has(k)) return false; seen.add(k); return true; })]);
    opts=opts.length>1?opts.map(x=>({txt:x,val:x})):null; }   // sin ningún distractor → se escribe
  return Object.assign({},it,{id:o.id,opts,cols,exam:o.id.indexOf('exam.')===0,lv:o.v||v,li:o.i===undefined?-1:o.i,curLes:o.i===cur,ft:o.ft||''}); }); }
function begin(arr,v,cur,mix){
  S.q=mkQ(arr,v,cur); if(!S.q.length) return toast(U('noneDue','—'));
  S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.fails=[]; S.b1=0; S.b1at=0; S.sessUp=0; S.sessDn=0; S.mix=!!mix; S.exam=false; S.free=null;
  S.cur=cur>=0?{v,i:cur}:null; S.pass0=passedSet(v); S.open0=openSet(v);
  if(cur>=0){ S.last[v]=cur; S.lesI=cur; } go('practice'); }
/* Nada pendiente: si lo próximo vence enseguida (como mucho, un descanso) se abre el descanso con cuenta atrás */
const none=(x,kind,i)=>x<=BRK&&isFinite(x)?startBreak(Date.now()+Math.max(0,x),kind,i):toast(U('noneDue',fmt(x)));
function startLes(i,rf){ const v=S.lvl,A=LES[v]; if(!A||!A[i]) return;
  if(i>S.legacy[v]&&!isOpen(v,i)) return lockInfo(i);
  const its=A[i].items,seen=o=>S.mem[o.id];
  if(rf){ const w=its.filter(o=>seen(o)&&(seen(o).x||seen(o).b===0)).slice(0,15),all=[...w,...prior(v,i,5)];
    if(!all.length) return toast(U('noWeakL')); return begin(shuffle(all),v,i); }
  const p=planLes(v,i),all=shuffle([...p.pr,...p.rev,...p.nw]);
  if(!all.length) return none(dueIn(v,i).nx,'les',i); begin(all,v,i); }
/* Qué lleva la sesión de una lección: repasos pendientes de lecciones anteriores (los fallos primero),
   los de la propia lección y material nuevo (12 ítems: una lección típica de 10 se estrena en una sesión; menos si
   toca mucho repaso). Con mucho repaso atrasado la sesión se dedica a él: hasta 30 repasos y nada nuevo. */
const BACKLOG=16;
function planLes(v,i){ const rev=dueOf(v,i).slice(0,8),pend=prior(v,i,999),late=pend.length>BACKLOG,first=v===LVS[0].k&&i===0;
  const pr=pend.slice(0,late?Math.max(0,30-rev.length):first?0:8),nw=late?[]:LES[v][i].items.filter(o=>!S.mem[o.id]).slice(0,rev.length>=8?6:pr.length>=6?10:12);
  return {rev,pr,nw,pend:rev.length+pend.length}; }
function startMix(){ const v=S.lvl,A=LES[v],a=prior(v,A.length,30);
  if(!a.length) return none(dueIn(v,-1).nx,'mix');
  begin(shuffle(a),v,-1,true); }
/* Práctica libre de un ejercicio entero (desde la lección o la biblioteca) */
function startEx(ei){ const v=S.lvl,cid=S.cid,e=DB[v].cases[cid]&&DB[v].cases[cid].ex[ei]; if(!e) return go('lib');
  const items=e.items.map((it,k)=>({it,id:v+'.'+cid+'.'+ei+'.'+k}));
  S.q=mkQ(items,v,-1); S.q.forEach(q=>{ q.ft=e.t; }); S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.fails=[]; S.b1=0; S.b1at=0; S.sessUp=0; S.sessDn=0; S.mix=true; S.exam=false;
  S.cur=null; S.free={v,cid,ei}; S.pass0=passedSet(v); S.open0=openSet(v); go('practice'); }
function startExam(){ S.q=shuffle(mkQ(EXAM.items.map((it,k)=>({it,id:'exam.'+k})),S.lvl,-1)).slice(0,25);
  S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.fails=[]; S.b1=0; S.b1at=0; S.sessUp=0; S.sessDn=0; S.mix=true; S.exam=true; S.cur=null; S.free=null; go('practice'); }

/* ══════════════════════════════════════════════════════════
   NAVEGACIÓN Y CABECERA
   ══════════════════════════════════════════════════════════ */
function go(w,arg){ clearInterval(brkT); S.view=w; if(arg!==undefined) S.cid=arg; render(); window.scrollTo(0,0); }
function setLevel(l){ if(!lvUnlocked(l)){ const p=LVS[LVS.findIndex(o=>o.k===l)-1];
    return toast(U('lvLocked',lvName(p.k),LES[p.k].filter((_,i)=>!info(p.k,i).pass).length),4200); }
  S.lvl=l; save(); go('home'); }
function setMode(m){ S.mode=m; save(); render(); }
function toggleTheme(){ S.theme=S.theme==='dark'?'light':'dark'; save(); render(); }
function openLes(i){ const v=S.lvl; if(i<0||!LES[v][i]) return;
  if(i>S.legacy[v]&&!isOpen(v,i)) return lockInfo(i); S.lesI=i; S.last[v]=i; go('lesson'); }
let hlT;
function hl(i,on){ document.querySelectorAll('.rq-i-'+i).forEach(p=>p.classList.toggle('on',!!on));
  document.querySelectorAll('.rq-i-'+i).forEach(p=>{ const n=document.querySelector('.tn[data-n="'+p.dataset.f+'"]'); if(n) n.classList.toggle('src',!!on); }); }
function nodeClick(i){ const v=S.lvl; if(i>S.legacy[v]&&!isOpen(v,i)) lockInfo(i); else openLes(i); }
function lockInfo(i){ const v=S.lvl,A=LES[v],SI=allInfo(v),l=A[i]; if(!l) return;
  const t=TREE[v],need=reqs(v,i).filter(k=>!SI[k].pass);
  const msg=(l.s===t.crown&&l.j===0)
    ?U('requires',(t.trunk>=0?U('trunkDone')+' · ':'')+U('branchesDone',t.branches.length))
    :U('requires',need.slice(0,3).map(k=>lName(v,k)).join(' · ')+(need.length>3?' +'+(need.length-3):''));
  toast(U('lockedT')+' · '+msg,4200); hl(i,true); clearTimeout(hlT); hlT=setTimeout(()=>hl(i,false),3200); }
function syncTop(){
  document.body.dataset.theme=S.theme;
  document.documentElement.dir=S.lang==='ar'?'rtl':'ltr'; document.documentElement.lang=S.lang; document.title=U('docTitle');
  const on={home:'home',lesson:'home',practice:'home',result:'home',lib:'lib',case:'lib',theory:'theory',exam:'exam'}[S.view]||'home';
  document.querySelectorAll('#nav button').forEach(b=>{ b.classList.toggle('on',b.dataset.n===on); b.textContent=U('nav_'+b.dataset.n); });
  document.querySelectorAll('#modeSeg button').forEach(b=>{ b.classList.toggle('on',b.dataset.m===S.mode); b.textContent=t(b.dataset.m==='easy'?'mode_easy':'mode_hard'); });
  document.querySelectorAll('#langSeg button').forEach(b=>b.classList.toggle('on',b.dataset.lg===S.lang));
  $('#themeBtn').textContent=S.theme==='dark'?'🌙':'☀️';
  $('#themeBtn').title=U('setTheme'); $('#gear').title=U('set');
  $('#lbM').textContent=U('setMode'); $('#lbL').textContent=U('setLang'); $('#lbT').textContent=U('setTheme');
  $('#tipM').textContent=U(S.mode==='easy'?'modeOpt':'modeTyp'); $('#resetBtn').textContent=U('reset');
}
function render(){
  syncTop();
  if(S.view==='home') return renderHome();
  if(S.view==='lesson') return renderLesson();
  if(S.view==='practice') return renderPractice();
  if(S.view==='result') return renderResult();
  if(S.view==='break') return renderBreak();
  if(S.view==='lib') return renderLib();
  if(S.view==='case') return renderCase();
  if(S.view==='theory') return renderTheory();
  if(S.view==='exam') return renderExam();
  return renderHome();
}

/* ══════════════════════════════════════════════════════════
   ÁRBOL (SVG)
   ══════════════════════════════════════════════════════════ */
function treeSVG(v,SI,open,up){
  const A=LES[v],t=TREE[v],cols=t.trunk>=0?[t.trunk].concat(t.branches):t.branches.slice(),crow=t.crown;
  const CW=158,NW=140,NH=60,P=78,X0=10,Y0=t.trunk>=0?76:50,busY=Y0-22,f=n=>Math.round(n*10)/10;
  const inCol=c=>A.map((l,i)=>l.s===c?i:-1).filter(i=>i>=0),cx=c=>X0+c*CW+CW/2,yOf=j=>Y0+j*P;
  const rows=Math.max.apply(null,cols.map(c=>inCol(c).length)),cl=inCol(crow),cbY=Y0+rows*P+16,cy0=cbY+54;
  const W=X0+cols.length*CW+10,H=cy0+NH+16,cwTot=cl.length*NW+(cl.length-1)*16,cx0=(W-cwTot)/2,cX=k=>cx0+k*(NW+16)+NW/2;
  /* posición de cada lección: en su columna (tronco y ramas) o en la fila de la copa */
  const colOf=i=>cols.indexOf(A[i].s),ofCrow=i=>A[i].s===crow,bx=i=>(ofCrow(i)?cX(cl.indexOf(i)):cx(colOf(i)))-NW/2,by=i=>ofCrow(i)?cy0:yOf(A[i].j);
  const stOf=i=>!open[i]?'lock':SI[i].pass?'ok':'now',stroke=st=>st==='lock'?'Line':st==='ok'?'Ok':'Ac';
  const line=(d,st,arrow)=>'<path d="'+d+'" class="ln ln-'+(st==='lock'?'lock':'on')+'"'+(arrow?' marker-end="url(#m'+stroke(st)+')"':'')+'/>';
  let g='<defs>'+['Line','Ac','Ok'].map(k=>'<marker id="m'+k+'" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--'+(k==='Line'?'tx3':k==='Ac'?'ac':'ok')+')"/></marker>').join('')+'</defs>';
  const rootOpen=t.branches.some(c=>open[A.findIndex(l=>l.s===c)]),rootSt=rootOpen?'now':'lock',crowSt=stOf(cl[0]);

  /* raíz: el tronco abre las ramas */
  if(t.trunk>=0){ g+=line('M'+f(cx(0))+' '+Y0+' V'+busY+' H'+f(cx(cols.length-1)),rootSt,false);
    t.branches.forEach((c,k)=>{ g+=line('M'+f(cx(k+1))+' '+busY+' V'+Y0,rootSt,true); }); }
  /* columnas: cada lección nace de la anterior */
  cols.forEach(c=>{ const ids=inCol(c); ids.forEach((i,k)=>{ if(k) g+=line('M'+f(cx(cols.indexOf(c)))+' '+f(yOf(k-1)+NH)+' V'+yOf(k),stOf(i),true); }); });
  /* copa: recoge todas las columnas */
  cols.forEach((c,k)=>{ const last=inCol(c).slice(-1)[0]; if(last===undefined) return;
    g+=line('M'+f(cx(k))+' '+f(yOf(A[last].j)+NH)+' V'+cbY,crowSt,false); });
  g+=line('M'+f(cx(0))+' '+cbY+' H'+f(cx(cols.length-1)),crowSt,false);
  g+=line('M'+f(W/2)+' '+cbY+' V'+(cbY+24),crowSt,false);
  g+=line('M'+f(cX(0))+' '+(cbY+24)+' H'+f(cX(cl.length-1)),crowSt,false);
  cl.forEach((i,k)=>{ g+=line('M'+f(cX(k))+' '+(cbY+24)+' V'+cy0,crowSt,true); if(k) g+=line('M'+f(cX(k-1)+NW/2)+' '+(cy0+NH/2)+' H'+f(cX(k)-NW/2),stOf(i),true); });

  /* títulos de columna */
  cols.forEach(c=>{ const ids=inCol(c),dn=ids.filter(i=>SI[i].pass).length,lock=!open[ids[0]];
    g+='<text x="'+f(cx(cols.indexOf(c)))+'" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="'+(lock?'var(--tx3)':'var(--tx)')+'">'+T(tn(A[ids[0]].cid))+' <tspan font-size="10" font-weight="600" fill="var(--tx3)">'+dn+'/'+ids.length+'</tspan></text>'
     +'<text x="'+f(cx(cols.indexOf(c)))+'" y="39" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing=".7" fill="var(--ac2)">'+T(U(c===t.trunk?'trunk':'branch').toUpperCase())+'</text>'; });
  g+='<text x="'+X0+'" y="'+(cy0-9)+'" font-size="12.5" font-weight="700" fill="'+(crowSt==='lock'?'var(--tx3)':'var(--tx)')+'">'+T(U('crown'))+' <tspan font-size="10" font-weight="600" fill="var(--tx3)">'+cl.filter(i=>SI[i].pass).length+'/'+cl.length+'</tspan></text>';

  /* enlaces curvos: base del tronco → lección de rama (se ven al pasar el cursor) */
  let cur='';
  A.forEach((l,i)=>{ if(l.j>0&&t.branches.indexOf(l.s)>=0&&t.trunk>=0) reqs(v,i).forEach(k=>{ if(k===i-1) return;
    const x1=bx(k)+NW,y1=by(k)+NH/2,x2=bx(i),y2=by(i)+NH/2;
    cur+='<path class="rq rq-i-'+i+'" data-f="'+k+'" d="M'+f(x1)+' '+f(y1)+' C'+f(x1+34)+' '+f(y1)+' '+f(x2-34)+' '+f(y2)+' '+f(x2)+' '+f(y2)+'" marker-end="url(#mAc)"/>'; }); });

  /* nodos */
  let nodes='';
  A.forEach((l,i)=>{ const st=!open[i]?'lock':SI[i].pass?(SI[i].stars>=3?'gold':'ok'):(i===up?'now':'mid'),wk=open[i]&&SI[i].weak;
    const badge=st==='lock'?'🔒':st==='gold'?'★':st==='ok'?'✓':wk?'!':l.j+1;
    const right=st==='lock'?'🔒':SI[i].pass?'★'.repeat(SI[i].stars)+'☆'.repeat(3-SI[i].stars):SI[i].lp+'%';
    const lay=l.s===crow?'rev':l.layer;
    nodes+='<g><title>'+T(lName(v,i)+' · '+U('learned')+' '+SI[i].lp+'% · '+U('solid')+' '+SI[i].fp+'%'+(SI[i].du?' · '+U('dueT')+' '+SI[i].du:''))+'</title>'
      +'<foreignObject x="'+f(bx(i))+'" y="'+f(by(i))+'" width="'+NW+'" height="'+NH+'"><div class="tn st-'+st+(wk?' wk':'')+' lay-'+lay+'" data-n="'+i+'" onclick="nodeClick('+i+')" onmouseenter="hl('+i+',1)" onmouseleave="hl('+i+',0)">'
      +'<div class="tn-t">'+T(tr(l.title))+'</div><div class="tn-m"><span class="tn-n">'+badge+'</span><span class="tn-l">'+T(U('L'+lay))+'</span><span class="tn-p">'+right+'</span></div></div></foreignObject></g>'; });

  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+T(U('hTitle'))+'">'+g+cur+nodes+'</svg>';
}
const LAYC={form:'#5aa9ff',use:'#a99cff',adj:'#3ecf8e',pro:'#f5b544',prod:'#ff9f6b',rev:'#93a0b8'};
function where(v,l){ const t=TREE[v];
  return l.s===t.trunk?U('ofTrunk',l.j+1,l.m):l.s===t.crown?U('ofCrown',l.j+1,l.m):U('ofBranch',t.branches.indexOf(l.s)+1,t.branches.length,l.j+1,l.m); }

/* ══════════════════════════════════════════════════════════
   INICIO: árbol + continuar
   ══════════════════════════════════════════════════════════ */
function renderHome(){
  const v=S.lvl,A=LES[v]; if(!A) return;
  const SI=allInfo(v),open=A.map((_,i)=>isOpenSI(v,i,SI)),up=nextLesson(v,SI,open);
  const doneN=SI.filter(x=>x.pass).length,fresh=SI.every(x=>!x.seen),nxt=LVS[LVS.findIndex(o=>o.k===v)+1];

  let cta='<div class="cta">';
  if(up>=0){ const l=A[up],p=planLes(v,up),nr=p.rev.length+p.pr.length,nf=p.pr.concat(p.rev).filter(o=>S.mem[o.id].x).length,nn=p.nw.length,nx=dueIn(v,up).nx;
    cta+='<div class="kick">'+U(fresh?'startHere':'cont')+'</div><h2>'+T(tr(l.title))+'</h2><p>'+T(tn(l.cid)+' · '+where(v,l))+'</p><div class="bar"><i style="width:'+SI[up].lp+'%"></i></div><div class="btns"><button class="btn pri big" onclick="openLes('+up+')">▶ '+U('cont')+'</button></div>'
      +'<div class="sess">'+(nr||nn?U('ses')+(nr?' · '+U('sesRev')+': '+nr+(p.pend>nr?' '+U('sesOf')+' '+p.pend:'')+(nf?' ('+nf+' '+U('sesFail')+')':''):'')+(nn?' · '+U('sesNew')+': '+nn:''):(nx<=BRK?'<button class="btn" onclick="startBreak(Date.now()+'+nx+',\'les\','+up+')">\ud83c\udf45 '+U('brkT')+' \u00b7 '+mmss(nx)+'</button>':U('noneDue',fmt(nx))))+'</div>'; }
  else{ const d=dueIn(v,-1);
    cta+='<div class="kick">'+U('cont')+'</div><h2>'+U(nxt?'lvDone':'allDone')+'</h2><p>'+(nxt?U('lvDoneD',lvName(nxt.k)):U('allDoneD'))+'</p><div class="btns">'
      +(nxt?'<button class="btn pri big" onclick="setLevel(\''+nxt.k+'\')">'+nxt.n+' \u00b7 '+U(nxt.u)+' \u203a</button>':'')
      +(d.due?'<button class="btn big'+(nxt?'':' pri')+'" onclick="startMix()">🔁 '+U('revDay',d.due)+'</button>':'<button class="btn big" disabled>'+U('allUp')+'</button>')+'</div>'
      +(d.due?'':'<div class="sess">'+U('noneDue',fmt(d.nx))+'</div>'); }
  cta+='</div>';

  const lg=k=>'<span class="lgi"><i style="background:'+LAYC[k]+'"></i>'+U('L'+k)+'</span>';
  const st=k=>'<span class="lgi"><i style="background:var(--'+k+')"></i>'+U(k==='ok'?'done':k==='ac'?'prog':k==='no'?'weak':'locked')+'</span>';
  const legend=Object.keys(LAYC).map(lg).join('')+st('ok')+st('ac')+st('no')+st('tx3');
  /* los niveles no se eligen: se abren en orden al completar el anterior */
  const lvSteps=LVS.map((o,k)=>{ const un=lvUnlocked(o.k),done=levelDone(o.k),here=o.k===v;
    return '<button class="lvst '+(here?'on':done?'done':un?'open':'lock')+'" onclick="setLevel(\''+o.k+'\')"><b>'+(k+1)+'</b>'+o.n+' \u00b7 '+U(o.u)+'<i>'+(done?'\u2713':here?'\u25cf':un?'\u25cb':'\ud83d\udd12')+'</i></button>'; }).join('<span class="lvsep">\u203a</span>');
  const chips=PL[v].map((s,k)=>'<span class="chipst" onclick="focusStage('+k+')"><b style="color:'+(open[A.findIndex(l=>l.s===k)]?'var(--ac2)':'var(--tx3)')+'">'+(k+1)+'</b>'+T(tn(s[0]))+'</span>').join('');

  app.innerHTML='<div class="hero"><h1>'+U('hTitle')+'</h1><p>'+U('hSub')+'</p></div>'
    +'<div class="lvls">'+lvSteps+'</div>'
    +cta
    +(fresh?'<div class="steps"><div class="step"><b>'+U('s1')+'</b><span>'+U('s1d')+'</span></div><div class="step"><b>'+U('s2')+'</b><span>'+U('s2d')+'</span></div><div class="step"><b>'+U('s3')+'</b><span>'+U('s3d')+'</span></div></div>':'')
    +'<div class="th tree-card" style="margin-bottom:18px"><div class="tcap">'+U('hTitle')+' <span>'+pct(doneN,A.length)+'% · '+doneN+'/'+A.length+'</span></div><div class="tree" id="tree">'+treeSVG(v,SI,open,up)+'</div><div class="legend">'+legend+'</div><div style="font-size:12px;color:var(--tx3);margin-top:6px">'+chips+'<br>'+U('treeHint')+'</div></div>'
    +'<details class="th" style="margin-bottom:18px"><summary style="cursor:pointer;font-weight:700">'+U('how')+'</summary><p style="margin-top:10px">'+U('howT')+'</p></details>';

  /* en pantallas estrechas el árbol se desplaza solo hasta la lección actual */
  const el=$('#tree'),nd=up>=0&&el&&el.querySelector('.tn[data-n="'+up+'"]');
  if(el&&nd&&el.scrollWidth>el.clientWidth+4){ const r=nd.getBoundingClientRect(),er=el.getBoundingClientRect();
    el.scrollLeft+=r.left-er.left-el.clientWidth/2+r.width/2; }
}
/* Los atajos de etapa llevan a su columna del árbol y la iluminan un momento */
function focusStage(k){ const el=document.getElementById('tree'),svg=el&&el.querySelector('svg'); if(!svg) return;
  const fos=[...svg.querySelectorAll('foreignObject')].filter(f=>LES[S.lvl][+f.querySelector('.tn').dataset.n].s===k); if(!fos.length) return;
  const sc=svg.getBoundingClientRect().width/svg.viewBox.baseVal.width,a=fos[0],z=fos[fos.length-1];
  if(el.scrollWidth>el.clientWidth+4) el.scrollTo({left:Math.max(0,(a.x.baseVal.value+z.x.baseVal.value+z.width.baseVal.value)*sc/2-el.clientWidth/2),behavior:'smooth'});
  const ns=fos.map(f=>f.querySelector('.tn')); ns.forEach(n=>n.classList.add('src')); setTimeout(()=>ns.forEach(n=>n.classList.remove('src')),1600); }

/* ══════════════════════════════════════════════════════════
   LECCIÓN: 1 teoría puntual · 2 práctica · 3 criterios · ejercicios
   ══════════════════════════════════════════════════════════ */
/* Recorta de la teoría completa solo lo que toca en la lección */
function thHTML(cid,spec){ const d=document.createElement('div'); d.innerHTML=theoryHTML(cid); const secs=[[]];
  [...d.children].forEach(k=>{ if(k.tagName==='H3') secs.push([k]); else secs[secs.length-1].push(k); });
  const fns=[...d.querySelectorAll('.fn')],nts=[...d.querySelectorAll('.note,.exc')],o=[];
  spec.split(',').forEach(p=>{ if(p==='i') o.push(secs[0].map(e=>e.outerHTML).join(''));
    else if(p[0]==='h') o.push((secs[+p[1]]||[]).map(e=>e.outerHTML).join(''));
    else if(p[0]==='f'&&fns[+p[1]]) o.push(fns[+p[1]].outerHTML);
    else if(p==='n') o.push(nts.map(e=>e.outerHTML).join('')); });
  return o.join(''); }
const KINDS={fill:()=>t('type_fill'),pick:()=>t('type_pick'),sort:()=>t('type_sort'),ask:()=>t('type_ask'),fix:()=>t('type_fix')};
function renderLesson(){
  const v=S.lvl,i=S.lesI,A=LES[v],l=A&&A[i]; if(!l) return go('home');
  const SI=allInfo(v),open=A.map((_,k)=>isOpenSI(v,k,SI)),x=SI[i],pr=prior(v,i,99).length;
  const nx=nextAfter(v,i,SI,open),dep=A.map((_,k)=>k).filter(k=>k!==i&&reqs(v,k).indexOf(i)>=0&&!open[k]),need=Math.min(8,x.tot);
  const ck=(ok,s)=>'<div style="display:flex;gap:8px;margin:4px 0"><span style="color:'+(ok?'var(--ok)':'var(--tx3)')+';font-weight:800">'+(ok?'✓':'○')+'</span><span>'+s+'</span></div>';
  const sg=(a,b)=>'<div class="stat"><div class="v">'+a+'</div><div class="l">'+T(b)+'</div></div>';
  const nb=(k,j)=>'<button class="btn" '+(j<0||j>=A.length||!open[j]?'disabled':'onclick="openLes('+j+')"')+'>'+U(k)+'</button>';
  const rows=l.refs.map(e=>{ const ex=DB[v].cases[l.cid].ex[e],n=ex.items.length; let a=0,f=0,w=0;
    ex.items.forEach((_,k)=>{ const m=S.mem[v+'.'+l.cid+'.'+e+'.'+k]; if(m){ if(m.b>=1) a++; if(m.b>=2) f++; if(m.x) w++; } });
    return '<div class="exrow '+(a===n?'done':'')+'" onclick="S.cid=\''+l.cid+'\';startEx('+e+')"><div class="exnum">'+(a===n?'✓':e+1)+'</div><div class="t"><b>'+T(tr(ex.t))+'</b><span>'+U('learned')+' '+a+'/'+n+' · '+U('solid')+' '+f+(w?' · <span style="color:var(--no)">'+w+' '+U('toReinf')+'</span>':'')+'</span></div><div class="pill">'+pct(a,n)+'%</div></div>'; }).join('');
  const star=x.stars?'<div class="note" style="text-align:center"><b><span class="stars">'+'★'.repeat(x.stars)+'☆'.repeat(3-x.stars)+'</span> '+U('star'+x.stars)+'</b></div>':'';
  const after=dep.length
    ?U(dep.length>1?'nextsIs':'nextIs')+'<b>'+dep.slice(0,3).map(k=>T(tr(A[k].title))).join('</b>, <b>')+'</b>'+(dep.length>3?' +'+(dep.length-3):'')
    :(nx>=0?U('nextIs')+'<b>'+T(tr(A[nx].title))+'</b>':U('lastL'));
  app.innerHTML='<button class="back" onclick="go(\'home\')">'+U('back')+'</button>'
    +'<div class="hero"><h1>'+T(tr(l.title))+'</h1><p>'+T(tn(l.cid)+' · '+where(v,l))+'</p></div>'+star
    +'<div class="lhead">'+nb('prev',i-1)+nb('next',i+1)+'<div class="sp"></div><button class="btn pri" style="flex:0 1 auto" onclick="startLes('+i+')">▶ '+U('practice')+'</button></div>'
    +'<div class="th"><h3 style="margin-top:0">'+U('th1')+'</h3><div class="note" style="margin-top:0"><b>'+U('keyI')+'</b><br>'+KEY[l.cid][li()]+(EX[l.cid]?'<br><span class="ru">'+EX[l.cid]+'</span>':'')+'</div>'+thHTML(l.cid,l.th)
    +'<div style="margin-top:4px">'+(GRAM.indexOf(l.cid)>=0?'<button class="btn" onclick="S.thTab=\''+l.cid+'\';go(\'theory\')">📖 '+U('teoLink')+'</button>':'')+'</div></div>'
    +'<div class="th"><h3 style="margin-top:0">'+U('pr2')+'</h3><div class="stats" style="margin-top:0">'+sg(x.lp+'%',U('learned'))+sg(x.fp+'%',U('solid'))+sg(x.cp+'%',U('consol'))+sg(x.du,U('dueT'))+'</div>'
    +'<p>'+(i?U('mixL',pr):U('firstL'))+'</p>'
    +'<div class="mrow"><b>'+U('howPr')+'</b><div class="seg"><button class="'+(S.mode==='easy'?'on':'')+'" onclick="setMode(\'easy\')">'+t('mode_easy')+'</button><button class="'+(S.mode==='hard'?'on':'')+'" onclick="setMode(\'hard\')">'+t('mode_hard')+'</button></div></div>'
    +'<div style="font-size:13px;color:var(--tx2);margin-bottom:6px">'+U(S.mode==='easy'?'modeOpt':'modeTyp')+'</div>'
    +'<div class="btns"><button class="btn pri big" onclick="startLes('+i+')">▶ '+U('practice')+'</button>'+(x.fail?'<button class="btn big" onclick="startLes('+i+',1)">🎯 '+U('weakBtn',x.fail)+'</button>':'')+'</div></div>'
    +'<div class="th"><h3 style="margin-top:0">'+U('pass3')+'</h3>'+ck(x.lp>=80,U('c1',x.lp))+ck(x.n>=need&&x.A>=80,U('c2',x.A,need))
    +'<p style="margin:6px 0 4px">'+U('c3')+'</p><p style="font-size:13px;color:var(--tx2);margin-bottom:8px">'+U('starsHow')+'</p><p style="margin-top:8px">'+after+'</p></div>'
    +'<h3 style="margin:18px 0 8px">'+U('free')+'</h3><div class="exlist">'+rows+'</div>';
}

/* ══════════════════════════════════════════════════════════
   PRÁCTICA
   ══════════════════════════════════════════════════════════ */
function renderPractice(){
  const q=S.q[S.qi]; if(!q) return go('result');
  const key=S.qi+':'+q.id; if(S.pk!==key){ S.qStartTime=Date.now(); S.pk=key; }
  const isInput=!q.opts,types={fill:t('type_fill'),pick:t('type_pick'),sort:t('type_sort'),ask:t('type_ask'),fix:t('type_fix')},
    hints={fill:t('hint_fill'),pick:t('hint_pick'),ask:t('hint_ask'),fix:t('hint_fix'),sort:t('hint_sort')};
  const promptHtml=q.k==='sort'?'<div class="qtext ru">'+T(q.prompt)+'</div><div class="qhint">'+t('hint_sort')+'</div>'
    :'<div class="qtext ru">'+T(trPrompt(q.prompt)).replace(/___/g,'<span class="gap">&nbsp;</span>')+'</div>';
  app.innerHTML='<div class="pr"><button class="back" onclick="quit()">'+t('exit')+'</button>'
    +'<div class="pr-head"><div class="t"><b>'+T(q.exam?t('exam_title'):q.ft?tr(q.ft):q.li>=0?(q.curLes?'':'↺ ')+lName(q.lv,q.li):'')+'</b><span>'+t('item_of',{i:S.qi+1,n:S.q.length,ok:S.ok})+'</span></div>'
    +'<div class="pill" style="'+(S.streak>=5?'background:var(--ac);color:#fff':'')+'">🔥 '+S.streak+'</div></div>'
    +'<div class="pr-bar"><i style="width:'+Math.round(S.qi/S.q.length*100)+'%"></i></div>'
    +'<div class="qcard" id="qc"><div class="qtag">'+types[q.k]+(S.mode==='hard'&&isInput?t('easy_mode'):'')+'</div>'+promptHtml
    +(isInput?'<div class="inp-wrap"><input class="inp" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+hints[q.k]+'…"></div>'+(multi(q.answer)&&!q.exam?'<div class="qhint" id="multi">'+U('multiBlank')+'</div>':'')
      :'<div class="opts" id="opts">'+q.opts.map((o,i)=>'<button class="opt" data-i="'+i+'" onclick="answer('+i+')"><span class="k">'+(i+1)+'</span><span class="'+(q.k==='sort'||q.exam?'':'ru')+'">'+T(q.k==='sort'?tc(String(o.txt)):tr(String(o.txt)))+'</span></button>').join('')+'</div>')
    +'<div id="fb"></div></div>'
    +'<div class="pr-foot" id="foot"><button class="btn" onclick="skip()">'+U('dontKnow')+'</button>'
    +(isInput?'<button class="btn pri" onclick="answerInput()">'+t('check')+'</button>':'<div style="flex:1"></div>')
    +'<div class="kbd">'+(isInput?t('kbd_enter'):t('kbd_nums'))+' · '+t('kbd_esc')+'</div></div></div>';
  const inp=$('#inp'); if(isInput&&inp) inp.focus();
  /* al re-dibujar (p. ej. cambiar de idioma) se conserva la respuesta y el cronómetro */
  if(S.answered&&S.ans&&S.ans.key===key){ S.qStartTime=Date.now()-S.ans.dt; paintAnswer(q); showFeedback(q); }
}
const solutionOf=q=>q.k==='sort'?tc(String((q.cols||[])[q.answer]||'')):(q.exam?tr(q.answer):String(q.answer).replace(/;/g,', '));
/* En las respuestas de varias partes («а;б») el separador da igual: espacio, coma o punto y coma. */
const sep=s=>String(s).replace(/[;,]+/g,' ');
function judge(q,val){ if(q.k==='sort') return val===q.answer;
  const cands=[q.answer,...(q.alts||[]).slice(1)], v=String(val);
  return cands.some(a=>norm(sep(a))===norm(sep(v))||(q.exam&&norm(tr(a))===norm(v))); }
function answer(i){ const q=S.q[S.qi]; if(S.answered||!q||!q.opts||!q.opts[i]) return;
  resolve(q,judge(q,q.opts[i].val),q.opts[i].val,!judge(q,q.opts[i].val)?q.opts[i].txt:null); }
function answerInput(){ const q=S.q[S.qi],inp=$('#inp'); if(S.answered||!q||!inp) return; const v=inp.value.trim(); if(!v) return inp.focus();
  resolve(q,judge(q,v),v,null); }
/* «No lo sé» muestra la solución y cuenta como fallo: el ítem vuelve en los repasos */
function skip(){ const q=S.q[S.qi],inp=$('#inp'); if(S.answered||!q) return; resolve(q,false,inp?inp.value.trim():'',null); }
function resolve(q,good,given,trapTxt){
  const dt=Date.now()-S.qStartTime;
  S.answered=true; S.qLog.push({t:dt,c:!!good,f:!!good&&dt<=(THR[q.k]||1e4)});
  if(good){ S.ok++; S.streak++; S.best=Math.max(S.best,S.streak); } else S.streak=0;
  const g=grade(q,good,dt); if(g){ if(g.promoted){ S.sessUp++; if(g.to===1){ S.b1++; if(!S.b1at) S.b1at=Date.now(); } } if(g.demoted) S.sessDn++; }
  /* lo fallado se guarda para el descanso: es lo que toca mirar antes del siguiente repaso */
  if(!good&&g) S.fails=S.fails.filter(f=>f.id!==q.id).concat([{id:q.id,wrong:trapTxt||String(given||'')}]); else if(good&&g) S.fails=S.fails.filter(f=>f.id!==q.id);
  S.ans={key:S.qi+':'+q.id,good:!!good,given:String(given||''),trapTxt:trapTxt||null,g,dt};
  save(); paintAnswer(q); showFeedback(q); }
function paintAnswer(q){ const a=S.ans;
  if(q.opts) document.querySelectorAll('.opt').forEach((b,j)=>{ const o=q.opts[j],v=String(o.val); b.disabled=true;
    if(q.k==='sort'?o.val===q.answer:norm(v)===norm(q.answer)) b.classList.add('good');
    else if(v===a.given) b.classList.add('bad'); else b.classList.add('dim'); });
  else { const inp=$('#inp'); if(inp){ inp.value=a.given; inp.disabled=true; inp.classList.add(a.good?'good':'bad'); } }
  if(!a.good) $('#qc').classList.add('shake'); }
/* Lo que le pasa a la caja de memoria del ítem: se dice siempre, en el idioma activo */
function srsLine(a){ const g=a.g; if(!g) return ''; const sec=(a.dt/1000).toFixed(1); let m;
  if(!a.good) m=g.demoted?U('fbDown'):U('fbNew');
  else if(g.capped) m=U('fbCap');
  else if(g.promoted) m=U('fbUp',g.to,fmt(IV[g.to]));
  else if(g.top) m=U('fbTop',fmt(g.next));
  else m=U('fbStay',fmt(g.next));
  const spd=a.good?(g.fast?'<span class="spd f">⚡ '+U('fast')+'</span>':'<span class="spd s">'+U('slow',sec)+'</span>'):'';
  return '<div class="srs"><span>'+m+'</span>'+spd+'</div>'; }
function showFeedback(q){ const a=S.ans,good=a.good;
  let h='<div class="fb '+(good?'ok':'no')+'"><b>'+(good?t('correct'):t('incorrect'))+'</b>';
  if(!good) h+='<div class="sol">'+T(solutionOf(q))+'</div>';
  if(q.why) h+='<div class="why">'+tr(q.why)+'</div>';
  /* la palabra elegida va en línea y con su grafía original (el <b> del título la ponía en mayúsculas) */
  if(!good&&a.trapTxt) h+='<div class="trap">'+t('trap_warn',{w:T(q.k==='sort'?tc(a.trapTxt):q.exam?tr(a.trapTxt):a.trapTxt)}).replace('<b>','<span class="tw">').replace('</b>','</span>')+'</div>';
  h+=srsLine(a)+'</div>';
  $('#fb').innerHTML=h;
  $('#foot').innerHTML='<button class="btn" onclick="quit()">'+t('exit')+'</button><button class="btn pri" onclick="next()">'+(S.qi+1<S.q.length?t('next'):t('see_results'))+'</button><div class="kbd">'+t('kbd_cont')+'</div>';
  const inp=$('#inp'); if(inp) inp.blur(); }
function next(){ S.qi++; S.answered=false; S.ans=null;
  if(S.qi>=S.q.length){ S.res={tot:S.qLog.length,nOk:S.qLog.filter(x=>x.c).length,fast:S.qLog.filter(x=>x.c&&x.f).length,v:S.lvl,i:S.cur?S.cur.i:-1}; save(); go('result'); } else renderPractice(); }
function quit(){ const to=S.exam?'exam':S.free?'case':S.cur?'lesson':'home'; S.exam=false; go(to); }

/* ══════════════════════════════════════════════════════════
   RESULTADO
   ══════════════════════════════════════════════════════════ */
function renderResult(){
  const cnt=S.q.length,p=pct(S.ok,cnt),em=p===100?'🏆':p>=80?'🎉':p>=50?'💪':'📚';
  const okA=(S.qLog||[]).filter(x=>x.c),avgT=okA.length?Math.round(okA.reduce((s,x)=>s+x.t,0)/okA.length/100)/10:0;
  const msg=p===100?t('res_perfect'):p>=80?t('res_great'):p>=50?t('res_ok'):t('res_bad');
  const v=S.lvl,A=LES[v],SI=allInfo(v),openNow=openSet(v),op=A.map((_,i)=>openNow.indexOf(i)>=0);
  const opened=S.open0?openNow.filter(i=>S.open0.indexOf(i)<0):[],passedNow=S.pass0?passedSet(v).filter(i=>S.pass0.indexOf(i)<0):[];
  const cur=S.cur,cx=cur?SI[cur.i]:null,na=cur&&cx.pass?nextAfter(v,cur.i,SI,op):-1,nl=cur&&cx.pass?nextLesson(v,SI,op):-1,nx=na>=0?na:nl;
  const dueN=dueIn(v,-1).due,nxt=LVS[LVS.findIndex(o=>o.k===v)+1],just=!!nxt&&levelDone(v)&&!!S.pass0&&A.some((_,i)=>S.pass0.indexOf(i)<0),tom=S.b1&&S.b1at&&!S.exam&&!S.free;
  let notes='';
  passedNow.forEach(i=>{ notes+='<div class="note" style="text-align:center"><b>'+U('lessonPass',lName(v,i))+'</b></div>'; });
  if(opened.length) notes+='<div class="note" style="text-align:center"><b>'+U('unlockN',opened.slice(0,4).map(i=>lName(v,i)).join(' · ')+(opened.length>4?' +'+(opened.length-4):''))+'</b></div>';
  if(just) notes+='<div class="note" style="text-align:center"><b>'+U('lvNote',lvName(nxt.k))+'</b></div>';
  let btns='';
  if(cur){ if(nx>=0) btns+='<button class="btn pri" onclick="openLes('+nx+')">'+U('nextLes')+' ›</button>';
    btns+='<button class="btn'+(nx>=0?'':' pri')+'" onclick="startLes('+cur.i+')">▶ '+U('again')+'</button>'; }
  else if(dueN&&!S.exam&&!S.free) btns+='<button class="btn pri" onclick="startMix()">🔁 '+U('revDay',dueN)+'</button>';
  if(S.exam) btns+='<button class="btn" onclick="startExam()">↻ '+t('repeat')+'</button>';
  if(cur||S.free) btns+='<button class="btn" onclick="quit()">'+(S.free?t('back_to'):U('toLesson'))+'</button>';
  if(just) btns+='<button class="btn pri" onclick="setLevel(\''+nxt.k+'\')">'+nxt.n+' \u00b7 '+U(nxt.u)+' \u203a</button>';
  btns+='<button class="btn" onclick="go(\'home\')">'+U('toTree')+'</button>';
  app.innerHTML='<div class="pr"><div class="qcard res"><div class="ring">'+em+'</div>'
    +'<div class="big" style="color:'+(p>=80?'var(--ok)':p>=50?'var(--warn)':'var(--no)')+'">'+p+'%</div>'
    +'<div class="lbl">'+t('of_correct',{ok:S.ok,t:cnt,msg})+'</div>'
    +'<div style="text-align:center;font-size:13px;color:var(--tx2);margin:10px 0 16px">'+t('caf_avg')+': '+avgT+'s</div>'
    +(cx?'<div style="text-align:center;font-size:14px;margin-bottom:6px">'+U('learned')+' <b>'+cx.lp+'%</b> · '+U('solid')+' <b>'+cx.fp+'%</b>'+(cx.pass?' · <span class="stars">'+'★'.repeat(cx.stars)+'☆'.repeat(3-cx.stars)+'</span>':'')+'</div>':'')
    +(S.sessUp||S.sessDn?'<div style="text-align:center;font-size:13px;color:var(--tx2);margin-bottom:8px">'+U('itemUp',S.sessUp,S.sessDn)+'</div>':'')
    /* los aciertos de la sesión vuelven a los BRK minutos: se ofrece el descanso para afianzarlos */
    +(tom?'<div class="tomato"><div>\ud83c\udf45 '+U('tomato',S.b1,fmt(S.b1at+BRK-Date.now()),U('solid'))+'</div><button class="btn" onclick="startBreak(S.b1at+BRK,'+(cur?"'les',"+cur.i:"'mix'")+')">'+U('tomatoGo')+'</button></div>':'')
    +notes+'<div class="res-btns">'+btns+'</div></div></div>';
  S.exam=false;
}

/* ══════════════════════════════════════════════════════════
   BIBLIOTECA (práctica libre) · TEORÍA · EXAMEN
   ══════════════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════════════
   DESCANSO DE TOMATE
   El primer repaso de cada ítem llega a los BRK minutos. Cuando no queda nada que
   practicar hasta entonces, en lugar de un aviso se abre este descanso: cuenta
   atrás hasta el repaso, cómo fue la última sesión (aciertos y fluidez), sus
   errores —que es lo que toca detectar— y cómo va el avance, nivel a nivel.
   ══════════════════════════════════════════════════════════ */
const mmss=ms=>{ const s=Math.max(0,Math.ceil(ms/1000)); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); };
function startBreak(until,kind,i){ S.brk={until:+until||Date.now(),kind:kind==='mix'?'mix':'les',i:+i||0}; save(); go('break'); }
function brkGo(){ const b=S.brk||{kind:'les',i:Math.max(0,S.last[S.lvl])}; S.brk=null; save(); return b.kind==='mix'?startMix():startLes(b.i); }
function brkTick(){ const left=(S.brk?S.brk.until:Date.now())-Date.now(),el=document.getElementById('brkTime');
  if(!el) return clearInterval(brkT); el.textContent=mmss(left); if(left<=0){ clearInterval(brkT); render(); } }
/* La última sesión, en dos números: aciertos y fluidez (aciertos por debajo del tiempo umbral) */
function sessInfo(){ const r=S.res; if(!r||!r.tot) return null; return {acc:pct(r.nOk,r.tot),flu:pct(r.fast,r.nOk),nOk:r.nOk,fast:r.fast}; }
/* Lo fallado en la última sesión: qué se respondió, qué era correcto y por qué (id = nivel.caso.ejercicio.ítem) */
function brkErrors(){ const of=f=>{ const p=f.id.split('.'),e=DB[p[0]].cases[p[1]]&&DB[p[0]].cases[p[1]].ex[+p[2]]; return e&&e.items[+p[3]]?{ex:e,it:e.items[+p[3]]}:null; };
  const all=(S.fails||[]).filter(f=>of(f));
  const rows=all.slice(0,8).map(f=>{ const {ex,it}=of(f),sol=it.k==='sort'?tc(String(((ex&&ex.cols)||[])[it.answer]||'')):String(it.answer).replace(/;/g,', ');
    return '<div class="be"><div class="be-q ru">'+(it.k==='sort'?T(it.prompt):T(trPrompt(it.prompt)).replace(/___/g,'<span class="gap">&nbsp;</span>'))+'</div>'
      +'<div class="be-a"><span class="w">\u2717 '+(f.wrong?T(tr(String(f.wrong))):U('brkNoAns'))+'</span><span class="r">\u2713 '+T(tr(sol))+'</span></div>'+(it.why?'<div class="why">'+tr(it.why)+'</div>':'')+'</div>'; }).join('');
  return {rows,more:Math.max(0,all.length-8)}; }
/* El avance, nivel a nivel; el que sigue bloqueado dice qué lo abre */
function brkLevels(){ return LVS.map((o,k)=>{ const un=lvUnlocked(o.k),SI=allInfo(o.k),n=SI.filter(x=>x.pass).length,tot=SI.reduce((a,x)=>a+x.tot,0)||1;
    return '<div class="bl"><div class="bl-t"><b>'+(k+1)+' \u00b7 '+o.n+' \u00b7 '+U(o.u)+'</b><span>'+(n>=SI.length?'\u2713 '+U('done'):un?U('brkLessons',n,SI.length):'\ud83d\udd12 '+U('lvNext',lvName(LVS[k-1].k)))+'</span></div>'
      +'<div class="bar"><i style="width:'+pct(n,SI.length)+'%"></i></div>'+(un?'<div class="bl-s">'+U('learned')+' '+Math.round(SI.reduce((a,x)=>a+x.lp*x.tot,0)/tot)+' % \u00b7 '+U('solid')+' '+Math.round(SI.reduce((a,x)=>a+x.fp*x.tot,0)/tot)+' %</div>':'')+'</div>'; }).join(''); }
function renderBreak(){ clearInterval(brkT);
  const left=(S.brk?S.brk.until:Date.now())-Date.now(),ready=left<=0,r=sessInfo(),e=r?brkErrors():{rows:'',more:0};
  /* el mensaje según cómo fue la sesión: ≥90 % con soltura · ≥80 % · ≥50 % · menos */
  const tier=!r?['mot0',fmt(left),'mid']:r.acc>=90&&r.flu>=60?['motA','','ok']:r.acc>=80?['motB','','ok']:r.acc>=50?['motC','','mid']:['motD','','low'];
  app.innerHTML='<div class="pr"><div class="qcard brk"><div class="qtag">\ud83c\udf45 '+U('brkT')+'</div>'
    +'<div class="brk-time'+(ready?' ok':'')+'" id="brkTime">'+mmss(left)+'</div>'
    +'<p class="brk-sub">'+(ready?U('brkReady'):U('brkSub',fmt(left)))+'</p>'
    +(r?'<div class="brk-kpi">'+U('brkAcc')+' <b>'+r.acc+' %</b> \u00b7 '+U('brkFast')+' <b>'+r.fast+' / '+r.nOk+'</b></div>':'')
    +'<div class="brk-mot '+tier[2]+'">'+U(tier[0],tier[1])+'</div>'
    +(r?'<div class="brk-sec"><h3>'+U('brkErrT')+'</h3>'+(e.rows?'<p class="hint">'+U('brkErrH')+'</p>'+e.rows+(e.more?'<div class="more">'+U('brkMore',e.more)+'</div>':''):'<p class="hint">'+U('brkNoErr')+'</p>')+'</div>':'')
    +'<div class="brk-sec"><h3>'+U('brkHowT')+'</h3>'+brkLevels()+'</div>'
    +'<div class="res-btns"><button class="btn pri" onclick="brkGo()"'+(ready?'':' disabled')+'>\u25b6 '+U('brkGo')+'</button><button class="btn" onclick="S.brk=null;go(\'home\')">'+U('brkOut')+'</button></div></div></div>';
  if(!ready) brkT=setInterval(brkTick,1000); }

const caseItems=(v,cid)=>{ let a=0,n=0; const c=DB[v].cases[cid];
  c.ex.forEach((e,i)=>e.items.forEach((_,k)=>{ n++; const m=S.mem[v+'.'+cid+'.'+i+'.'+k]; if(m&&m.b>=1) a++; })); return [a,n]; };
/* La biblioteca y la teoría solo recogen casos: el repaso mixto no es un caso, vive en la copa del árbol */
const GRAM=ORDER.filter(c=>c!=='rev');
function renderLib(){ const cs=DB[S.lvl].cases;
  const cards=GRAM.filter(cid=>cs[cid]&&cs[cid].ex).map(cid=>{ const [a,n]=caseItems(S.lvl,cid),p=pct(a,n);
    return '<div class="card" onclick="go(\'case\',\''+cid+'\')"><span class="em">'+THEORY[cid].em+'</span><h3>'+tn(cid)+'</h3><div class="sub ru">'+T(THEORY[cid].ru)+'</div>'
      +'<div class="meta"><span>'+t('ex_exercises',{n:cs[cid].ex.length,m:n})+'</span><span>'+p+'%</span></div><div class="bar"><i style="width:'+p+'%"></i></div></div>'; }).join('');
  app.innerHTML='<button class="back" onclick="go(\'home\')">'+U('back')+'</button><div class="hero"><h1>'+U('libTitle')+'</h1><p>'+U('libSub')+'</p></div><div class="grid">'+cards+'</div>'; }
function renderCase(){ const v=S.lvl,c=DB[v].cases[S.cid]; if(!c||S.cid==='rev') return go('lib');
  let learned=0,total=0;
  const rows=c.ex.map((e,i)=>{ const n=e.items.length; let a=0,f=0,w=0;
    e.items.forEach((_,k)=>{ const m=S.mem[v+'.'+S.cid+'.'+i+'.'+k]; if(m){ if(m.b>=1) a++; if(m.b>=2) f++; if(m.x) w++; } });
    learned+=a; total+=n;
    return '<div class="exrow '+(a===n?'done':'')+'" onclick="startEx('+i+')"><div class="exnum">'+(a===n?'✓':i+1)+'</div><div class="t"><b>'+T(tr(e.t))+'</b><span>'+KINDS[e.k]()+' · '+U('learned')+' '+a+'/'+n+' · '+U('solid')+' '+f+(w?' · <span style="color:var(--no)">'+w+' '+U('toReinf')+'</span>':'')+'</span></div><div class="pill">'+pct(a,n)+'%</div></div>'; }).join('');
  app.innerHTML='<button class="back" onclick="go(\'lib\')">'+t('back_to')+'</button>'
    +'<div class="hero"><h1>'+THEORY[S.cid].em+' '+tn(S.cid)+' <span class="ru" style="font-size:16px;color:var(--ac2);font-weight:400">'+T(THEORY[S.cid].ru)+'</span></h1><p>'+U('learned')+' '+learned+'/'+total+'</p></div>'
    +'<div style="display:flex;gap:9px;margin-bottom:18px;flex-wrap:wrap"><button class="btn" onclick="S.thTab=\''+S.cid+'\';go(\'theory\')">'+t('view_theory')+'</button></div>'
    +'<div class="exlist">'+rows+'</div>'; }
function renderTheory(){ const cur=GRAM.indexOf(S.thTab)<0?GRAM[0]:DB[S.lvl].cases[S.thTab]?S.thTab:GRAM[0];
  app.innerHTML='<button class="back" onclick="go(\'home\')">'+t('back_home')+'</button><div class="hero"><h1>📖 '+t('theory_full')+'</h1><p>'+t('theory_full_sub')+'</p></div>'
    +'<div class="tabs">'+GRAM.map(c=>'<button class="'+(c===cur?'on':'')+'" onclick="S.thTab=\''+c+'\';render()">'+THEORY[c].em+' '+tn(c)+'</button>').join('')+'</div>'
    +'<div class="th"><h2>'+tn(cur)+'<small>'+T(THEORY[cur].ru)+'</small></h2>'+theoryHTML(cur)+'</div>'
    +'<div style="display:flex;gap:9px;flex-wrap:wrap">'+(DB[S.lvl].cases[cur]&&DB[S.lvl].cases[cur].ex?'<button class="btn pri" onclick="go(\'case\',\''+cur+'\')">▶ '+tn(cur)+'</button>':'')
    +'<button class="btn" onclick="go(\'exam\')">🧠 '+t('theory_exam')+'</button></div>'; }
function renderExam(){
  app.innerHTML='<button class="back" onclick="go(\'home\')">'+t('back_home')+'</button><div class="hero"><h1>'+t('exam_title')+'</h1><p>'+t('exam_sub')+'</p></div>'
    +'<div class="th"><h3>'+t('exam_how')+'</h3><p>'+t('exam_desc',{n:EXAM.items.length})+'</p><ul><li>'+t('exam_easy')+'</li><li>'+t('exam_hard')+'</li><li>'+t('exam_why')+'</li></ul>'
    +'<div class="note"><b>'+t('exam_rec')+'</b> '+t('exam_rec_txt')+'</div></div>'
    +'<button class="btn pri" style="width:100%" onclick="startExam()">'+t('exam_start')+'</button>'; }

/* ══════════════════════════════════════════════════════════
   ARRANQUE
   ══════════════════════════════════════════════════════════ */
/* Teclado: Enter comprueba (escritura) o continúa; 1-9 elige opción; Esc sale.
   Se gestiona todo aquí: el listener propio del campo hacía que Enter comprobara y
   avanzara a la vez, sin dejar ver la corrección. */
document.addEventListener('keydown',e=>{ if(S.view!=='practice') return;
  if(e.key==='Escape'){ quit(); return; }
  if(e.key==='Enter'){ if(e.target&&e.target.tagName==='BUTTON') return;     // el Enter de un botón enfocado es del botón
    e.preventDefault(); const q=S.q[S.qi]; S.answered?next():(q&&!q.opts&&answerInput()); return; }
  if(S.answered) return;
  const q=S.q[S.qi]; if(q&&q.opts&&/^[1-9]$/.test(e.key)){ const i=+e.key-1; if(i<q.opts.length){ e.preventDefault(); answer(i); } } });
function resetProgress(){ if(!confirm(U('resetQ'))) return; try{ localStorage.removeItem(STORE6); }catch(e){} location.reload(); }
load();
/* cabecera: logo · navegación · ajustes (modo, idioma, tema) */
$('#nav').innerHTML=['home','lib','theory','exam'].map(k=>'<button data-n="'+k+'" onclick="go(\''+k+'\')"></button>').join('');
$('#modeSeg').innerHTML='<button data-m="easy" onclick="setMode(\'easy\')"></button><button data-m="hard" onclick="setMode(\'hard\')"></button>';
$('#langSeg').innerHTML=LANGS.map(l=>'<button data-lg="'+l+'" onclick="setLang(\''+l+'\')">'+l.toUpperCase()+'</button>').join('');
$('#themeSeg').innerHTML='<button id="themeBtn" onclick="toggleTheme()"></button>';
$('#resetBtn').onclick=resetProgress;
$('#gear').onclick=e=>{ e.stopPropagation(); $('#pop').classList.toggle('open'); };
document.addEventListener('click',e=>{ const p=$('#pop'); if(!p.contains(e.target)&&e.target!==$('#gear')) p.classList.remove('open'); });
render();
