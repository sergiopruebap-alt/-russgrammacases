/* ══════════════════════════════════════════════════════════
   v6 · RUTA DE APRENDIZAJE
   Un único motor de aprendizaje (sustituye a las tres capas de las versiones
   anteriores): ruta de lecciones, todas abiertas desde el principio y con un orden
   sugerido, cajas de memoria con refuerzo de lo fallado, espiral con lo visto
   antes y un progreso que no retrocede.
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
const LANGN={es:'Español',en:'English',ru:'Русский',ar:'العربية'};   // el nombre nativo de cada idioma, igual en todos
const li=()=>Math.max(0,LANGS.indexOf(S.lang));
const U=(k,...a)=>{ const e=UI[k]||[k]; let s=e[li()]||e[0]; a.forEach((x,i)=>{ s=String(s).split('{'+i+'}').join(x); }); return String(s); };
const UI={
deep:['Afianzado','Written solid','Укреплено','مُرسَّخ'],
wrBtn:['Afianzar escribiendo','Practise by typing','Укрепить вводом','رسِّخ بالكتابة'],
tagWr:['✍️ Afianzar','✍️ Written solid','✍️ Укрепление','✍️ ترسيخ'],
fbWr:['✍️ ¡Afianzada! La escribiste bien: vuelve en {0}','✍️ Written solid! You typed it right: it comes back in {0}','✍️ Укреплено! Вы написали его верно: вернётся через {0}','✍️ مُرسَّخة! كتبتها صحيحًا: تعود بعد {0}'],
missWr:['afianza escribiendo {0} palabras (pasa a Escribir)','type {0} words correctly to make them written solid (switch to Typing)','укрепить слова ({0}) в режиме «Ввод»','رسِّخ {0} كلمات بالكتابة (بدّل إلى وضع الكتابة)'],
missWr1:['afianza escribiendo 1 palabra (pasa a Escribir)','type 1 word correctly to make it written solid (switch to Typing)','укрепить 1 слово в режиме «Ввод»','رسِّخ كلمة واحدة بالكتابة (بدّل إلى وضع الكتابة)'],
missWait:['{0} esperan su repaso o aún no están firmes','{0} are waiting for their review or are not solid yet','{0} ждут своего повтора или ещё не прочны','{0} تنتظر مراجعتها أو لم ترسخ بعد'],
missWait1:['1 espera su repaso o aún no está firme','1 is waiting for its review or is not solid yet','1 ждёт своего повтора или ещё не прочно','واحدة تنتظر مراجعتها أو لم ترسخ بعد'],
s4:['4 · Escribe para la tercera estrella','4 · Type your way to the third star','4 · Пишите ради третьей звезды','4 · اكتب لنيل النجمة الثالثة'],
s4d:['Con Opciones llegas hasta la ★★. Para la ★★★ pasa a Escribir y responde cada palabra escribiéndola: lo que ya está firme queda afianzado y la lección se vuelve dominada.','With Choices you get as far as ★★. For ★★★ switch to Typing and answer each word by writing it: what is already solid becomes written solid and the lesson is mastered.','С «Вариантами» можно дойти до ★★. Для ★★★ перейдите в «Ввод» и отвечайте на каждое слово письменно: то, что уже прочно, укрепится, и урок будет освоен.','بوضع «اختيار» تصل إلى ★★. أما ★★★ فبدّل إلى وضع الكتابة وأجب عن كل كلمة بكتابتها: ما هو راسخ يُرسَّخ، ويصبح الدرس متقَنًا.'],
themeDark:['Oscuro','Dark','Тёмный','داكن'],themeLight:['Claro','Light','Светлый','فاتح'],toLight:['Cambiar a tema claro','Switch to the light theme','Перейти на светлую тему','التبديل إلى المظهر الفاتح'],toDark:['Cambiar a tema oscuro','Switch to the dark theme','Перейти на тёмную тему','التبديل إلى المظهر الداكن'],
tMin1:['min','min','мин','دقيقة'],tMin2:['min','min','мин','دقيقتين'],tHr1:['h','h','ч','ساعة'],tHr2:['h','h','ч','ساعتين'],tDay1:['d','d','д','يوم'],tDay2:['d','d','д','يومين'],
fbL1:['Aprendida: vuelve en {0}','Learned: it comes back in {0}','Выучено: вернётся через {0}','متعلَّمة: تعود بعد {0}'],
fbL2:['¡Firme! La acertaste dos veces: vuelve en {0}','Solid! You got it right twice: it comes back in {0}','Прочно! Дважды верно: вернётся через {0}','راسخة! أجبت عنها صحيحًا مرتين: تعود بعد {0}'],
fbL3:['Afianzada: vuelve en {0}','Written solid: it comes back in {0}','Укреплено: вернётся через {0}','مُرسَّخة: تعود بعد {0}'],
fbL4:['Consolidada: vuelve en {0}','Consolidated: it comes back in {0}','Закреплено: вернётся через {0}','مثبَّتة: تعود بعد {0}'],
moreNw:['Quedan {0} palabras nuevas por estrenar en esta lección.','{0} new words are still to be introduced in this lesson.','В этом уроке ещё {0} новых слов ждут первого показа.','ما زالت في هذا الدرس {0} كلمات جديدة لم تُعرض بعد.'],
moreNw1:['Queda 1 palabra nueva por estrenar en esta lección.','1 new word is still to be introduced in this lesson.','В этом уроке ждёт первого показа ещё 1 новое слово.','ما زالت في هذا الدرس كلمة جديدة واحدة لم تُعرض بعد.'],
reviewW:['Repasar','Review','Повторить','راجع'],
/* sesión: qué lleva, grupos, refuerzo y estrellas */
begin:['Empezar','Start','Начать','ابدأ'],
startGo:['¡Empieza aquí!','Start here!','Начните здесь!','ابدأ من هنا!'],
mixT:['Repaso del día','Daily review','Повтор дня','مراجعة اليوم'],
sesPlan:['Esta sesión:','This session:','Эта сессия:','هذه الجلسة:'],
tagNw:['\ud83c\udd95 Nuevo','\ud83c\udd95 New','\ud83c\udd95 Новое','\ud83c\udd95 جديد'],
tagRv:['\ud83d\udd04 Repaso','\ud83d\udd04 Review','\ud83d\udd04 Повтор','\ud83d\udd04 مراجعة'],
tagSp:['\ud83d\udd04 Repaso adelantado','\ud83d\udd04 Early review','\ud83d\udd04 Досрочный повтор','\ud83d\udd04 مراجعة مبكرة'],
tagFx:['🎯 Refuerzo','🎯 Reinforcement','🎯 Усиление','🎯 تعزيز'],
tagRt:['\ud83c\udfaf Otra vez','\ud83c\udfaf Again','\ud83c\udfaf Ещё раз','\ud83c\udfaf مرة أخرى'],
retPending:['vuelven más adelante: {0}','coming back later: {0}','вернутся позже: {0}','ستعود لاحقًا: {0}'],
wasX:['la fallaste antes','you missed it before','раньше была ошибка','أخطأت فيها سابقًا'],
wasS:['la última vez te costó','last time it took you a while','в прошлый раз давалось труднее','في المرة السابقة استغرق الأمر وقتًا'],
rtX:['la fallaste en esta sesión','you missed it in this session','вы ошиблись в нём в этой сессии','أخطأت فيها في هذه الجلسة'],
rtS:['salió con dudas: hazla con soltura','it was hesitant: do it fluently','ответ был неуверенным: ответьте бегло','خرجت مترددة: أجب عنها بطلاقة'],
justNow:['hace un momento','a moment ago','только что','قبل قليل'],
ago:['hace {0}','{0} ago','{0} назад','قبل {0}'],
fromLes:['De la lección','From lesson','Из урока','من الدرس'],
rtWill:['Vuelve en unos ejercicios, hasta que la aciertes.','It comes back in a few questions, until you get it right.','Вернётся через несколько вопросов, пока не ответите верно.','ستعود بعد بضع أسئلة حتى تجيب عنها صحيحًا.'],
rtNext:['Sigue costando: será de las primeras en tu próxima sesión.','Still tricky: it will be among the first in your next session.','Пока трудно: будет в начале следующей сессии.','ما زالت صعبة: ستكون من أول أسئلة جلستك القادمة.'],
rtSlow:['Correcta, pero con dudas ({0} s): vuelve más adelante.','Correct, but hesitant ({0} s): it comes back later.','Верно, но неуверенно ({0} с): вернётся позже.','صحيحة لكن مترددة ({0} ث): ستعود لاحقًا.'],
rtSlowN:['Correcta, pero con dudas ({0} s): queda para tu próxima sesión.','Correct, but hesitant ({0} s): it stays for your next session.','Верно, но неуверенно ({0} с): останется для следующей сессии.','صحيحة لكن مترددة ({0} ث): ستبقى لجلستك القادمة.'],
rtFixed:['\u2713 Corregida: ya no queda pendiente.','\u2713 Fixed: nothing pending now.','\u2713 Исправлено: больше не ждёт усиления.','\u2713 صُححت: لم تعد معلَّمة.'],
tMin:['min','min','мин','دقائق'],tHr:['h','h','ч','ساعات'],tDay:['d','d','д','أيام'],
fxL:['Por reforzar','To reinforce','Для усиления','للتعزيز'],
stNew:['Sin empezar','Not started','Не начат','لم يبدأ'],
stProg:['En curso','In progress','В процессе','قيد التقدم'],
ansMode:['Responder','Answer','Отвечать','الإجابة'],
rule1:['80 % aprendido y 80 % de aciertos','80 % learned and 80 % correct','80 % выучено и 80 % верных','80 % متعلَّمًا و80 % صحيحًا'],
rule2:['80 % de la lección firme: cada palabra acertada dos veces','80 % of the lesson solid: every word right twice','80 % урока прочно: каждое слово верно дважды','80 % من الدرس راسخ: كل كلمة صحيحة مرتين'],
rule3:['todas las palabras afianzadas escribiendo (modo Escribir) y nada por reforzar','every word typed correctly (Typing mode) and nothing left to reinforce','все слова укреплены в режиме «Ввод» и ничего не ждёт усиления','كل الكلمات مُرسَّخة بالكتابة (وضع الكتابة) ولا شيء ينتظر التعزيز'],
goal:['objetivo {0}','target {0}','цель {0}','الهدف {0}'],
acc:['aciertos','correct','верных','إجابات صحيحة'],
missN:['Para {0}: {1}.','For {0}: {1}.','Для {0}: {1}.','للحصول على {0}: {1}.'],
allStars:['Lección dominada: tienes las tres estrellas.','Lesson mastered: you have all three stars.','Урок освоен: у вас три звезды.','الدرس متقَن: لديك النجوم الثلاثة.'],
noStars:['Sin estrellas todavía','No stars yet','Звёзд пока нет','لا نجوم بعد'],
thT:['\ud83d\udcd6 Teoría de la lección','\ud83d\udcd6 Lesson theory','\ud83d\udcd6 Теория урока','\ud83d\udcd6 نظرية الدرس'],
sesDone:['Sesión completada','Session complete','Сессия завершена','اكتملت الجلسة'],
gNw:['Nuevas aprendidas','New words learned','Новые слова выучены','كلمات جديدة متعلَّمة'],
rRv:['Repasos acertados','Reviews answered right','Верные повторы','مراجعات صحيحة'],
rFixedL:['Corregidas ahora','Fixed now','Исправлено сейчас','صُححت الآن'],
rStillL:['Siguen pendientes','Still pending','Остались','ما زالت معلَّمة'],
rStill:['Las pendientes vuelven al inicio de tu próxima sesión.','Pending ones come back at the start of your next session.','Оставшиеся вернутся в начале следующей сессии.','المعلَّمة تعود في بداية جلستك القادمة.'],
errT:['Lo que hay que reforzar','What needs reinforcing','Что нужно усилить','ما يحتاج إلى تعزيز'],
errFixT:['Corregidas en esta sesión','Fixed during this session','Исправлено в этой сессии','صُححت خلال هذه الجلسة'],
/* mapa del nivel */
guide:['Guía','Guide','Справка','الدليل'],
lvlN:['Nivel {0}','Level {0}','Уровень {0}','المستوى {0}'],levels:['Niveles','Levels','Уровни','المستويات'],
nextUp:['Siguiente','Next','Далее','التالي'],
goOn:['¡Continuar!','Continue!','Продолжаем!','تابع!'],
starsL:['Estrellas','Stars','Звёзды','نجوم'],
streakL:['Racha','Streak','Серия','سلسلة'],


/* niveles: se abren en orden, no se eligen */
lvDone:['Nivel completado 🎉','Level completed 🎉','Уровень пройден 🎉','اكتمل المستوى 🎉'],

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
motA:['¡Finísimo! Aciertas y además con soltura: así se consolida un caso.','Sharp! You get it right and fast: that is how a case gets consolidated.','Отлично! Верно и быстро — именно так закрепляется падеж.','ممتاز! تُجيب صحيحًا وبسرعة: هكذا تترسّخ الحالة.'],
motB:['Muy bien: vas seguro. Repasa los errores de abajo y este caso es tuyo.','Well done: you are on solid ground. Look at the mistakes below and this case is yours.','Очень хорошо: вы уверенно идёте. Посмотрите на ошибки ниже — и этот падеж ваш.','أحسنت: تمضي بثقة. ألقِ نظرة على الأخطاء أدناه وستملك هذه الحالة.'],
motC:['Vas por buen camino. Mira los errores de abajo: ahí está justo lo que te falta.','You are on the right track. Look at the mistakes below: that is exactly what is missing.','Вы на верном пути. Посмотрите на ошибки ниже: там как раз то, чего не хватает.','أنت على الطريق الصحيح. انظر إلى الأخطاء أدناه: هناك ما ينقصك بالضبط.'],
motD:['Hoy ha costado, y es normal. Lee los errores con calma: el siguiente repaso sale mejor.','It was hard today, and that is normal. Read the mistakes calmly: the next review goes better.','Сегодня было трудно, и это нормально. Прочитайте ошибки спокойно: в следующий раз получится лучше.','كان اليوم صعبًا، وهذا طبيعي. اقرأ الأخطاء على مهل: في المراجعة القادمة سيكون أداؤك أفضل.'],
mot0:['Descansa: en {0} te esperan tus primeros repasos.','Rest: your first reviews are waiting in {0}.','Отдохните: через {0} вас ждут первые повторы.','استرح: أول مراجعاتك تنتظرك خلال {0}.'],
nav_home:['Ruta','Path','Путь','المسار'],nav_lib:['Ejercicios','Exercises','Упражнения','تمارين'],
nav_theory:['Teoría','Theory','Теория','النظرية'],nav_exam:['Examen','Exam','Экзамен','اختبار'],
set:['Ajustes','Settings','Настройки','الإعدادات'],setMode:['Modo de práctica','Practice mode','Режим практики','وضع التدريب'],
setLang:['Idioma','Language','Язык','اللغة'],setTheme:['Tema','Theme','Тема','المظهر'],
modeOpt:['Opciones: eliges la respuesta entre varias. Así se llega a la ★★; la ★★★ se gana escribiendo.','Choices: you pick the answer from options. This gets you to ★★; ★★★ is earned by typing.','Варианты: вы выбираете ответ из предложенных. Так можно дойти до ★★; ★★★ получают вводом.','اختيار: تختار الإجابة من بين خيارات. يوصلك إلى ★★؛ أما ★★★ فتُنال بالكتابة.'],
modeTyp:['Escribir: escribes la respuesta. Es la técnica final: afianza lo firme y abre la ★★★.','Typing: you write the answer. It is the final technique: it makes what is solid written solid and unlocks ★★★.','Ввод: вы пишете ответ сами. Это последний приём: укрепляет то, что прочно, и открывает ★★★.','كتابة: تكتب الإجابة بنفسك. هي التقنية الختامية: ترسِّخ ما هو راسخ وتفتح ★★★.'],
basic:['Básico','Basic','Базовый','مبتدئ'],inter:['Intermedio','Intermediate','Средний','متوسط'],
hTitle:['Camino del nivel','Level path','Путь уровня','مسار المستوى'],

cont:['Continuar','Continue','Продолжить','تابع'],startHere:['Empieza aquí','Start here','Начните здесь','ابدأ من هنا'],
allDone:['Nivel completado','Level completed','Уровень пройден','اكتمل المستوى'],
allDoneD:['Has superado todas las lecciones. Sigue con los repasos para consolidarlas.','You have passed every lesson. Keep reviewing to consolidate them.','Вы прошли все уроки. Продолжайте повторять, чтобы закрепить.','اجتزت كل الدروس. واصل المراجعة لتثبيتها.'],
ofTrunk:['Tronco · Lección {0}/{1}','Trunk · Lesson {0}/{1}','Ствол · Урок {0}/{1}','الجذع · الدرس {0}/{1}'],
ofBranch:['Rama {0} de {1} · Lección {2}/{3}','Branch {0} of {1} · Lesson {2}/{3}','Ветвь {0} из {1} · Урок {2}/{3}','الفرع {0} من {1} · الدرس {2}/{3}'],
ofCrown:['Copa · Lección {0}/{1}','Crown · Lesson {0}/{1}','Крона · Урок {0}/{1}','التاج · الدرس {0}/{1}'],
revDay:['Repaso del día ({0})','Daily review ({0})','Повтор дня ({0})','مراجعة اليوم ({0})'],
allUp:['Repasos al día ✓','Reviews up to date ✓','Повторов нет ✓','المراجعات محدّثة ✓'],

s1:['1 · Lee la teoría puntual','1 · Read the focused theory','1 · Прочитайте теорию','1 · اقرأ النظرية الموجزة'],
s1d:['Cada lección explica solo lo que vas a usar.','Each lesson explains only what you will use.','Каждый урок объясняет только нужное.','كل درس يشرح ما ستستخدمه فقط.'],
s2:['2 · Practica con una sesión','2 · Practice with a session','2 · Пройдите одну сессию','2 · تدرّب في جلسة'],
s2d:['Cada sesión mezcla tres cosas: las palabras nuevas, el repaso de lo ya visto y el refuerzo de lo que fallaste o te costó. Lo anterior vuelve aunque no le toque: es la espiral.','Each session mixes three things: new words, reviews of what you have already seen and reinforcement of what you missed or found hard. Earlier material comes back even when it is not due: that is the spiral.','Каждая сессия смешивает три вещи: новые слова, повтор уже виденного и усиление того, в чём вы ошибались или что давалось с трудом. Пройденное возвращается, даже если ещё не пора: это и есть спираль.','كل جلسة تمزج ثلاثة أشياء: الكلمات الجديدة، ومراجعة ما رأيته، وتعزيز ما أخطأت فيه أو وجدته صعبًا. ويعود ما سبق حتى لو لم يحن موعده: هذه هي اللولبية.'],
s3:['3 · Corrige hasta que quede claro','3 · Fix it until it sticks','3 · Исправляйте, пока не закрепится','3 · صحِّح حتى يرسخ'],
s3d:['Si fallas o tardas, esa pregunta vuelve en la misma sesión hasta acertarla; si sigue costando, te espera al inicio de la siguiente.','If you miss one or answer slowly, it comes back in the same session until you get it right; if it still resists, it waits at the start of the next one.','Если вы ошиблись или ответили медленно, вопрос вернётся в той же сессии, пока не ответите верно; если всё ещё трудно — ждёт в начале следующей.','إن أخطأت أو أبطأت، يعود ذلك السؤال في الجلسة نفسها حتى تجيب عنه صحيحًا؛ وإن بقي صعبًا فسينتظرك في بداية الجلسة التالية.'],
trunk:['Tronco','Trunk','Ствол','الجذع'],branch:['Rama','Branch','Ветвь','الفرع'],
crown:['Copa · Repaso mixto','Crown · Mixed review','Крона · Смешанное повторение','التاج · مراجعة مختلطة'],



done:['hecha','done','пройдено','مكتمل'],
toReinf:['por reforzar','to reinforce','повторить','للتقوية'],
learned:['Aprendido','Learned','Выучено','متعلَّم'],solid:['Firme','Solid','Прочно','راسخ'],consol:['Consolidado','Consolidated','Закреплено','مثبَّت'],dueT:['Repasos hoy','Reviews due','Повторов сегодня','مراجعات اليوم'],
how:['¿Cómo funciona?','How it works','Как это работает','كيف يعمل؟'],
howT:['La ruta se recorre de arriba abajo y todas sus lecciones están abiertas desde el principio: puedes entrar por la que quieras, y «¡Continuar!» señala la que sigue en ese orden. Una lección queda superada con 80 % aprendido y 80 % de aciertos (★), firme cuando el 80 % de sus palabras están aprendidas dos veces (★★) y dominada cuando todas sus palabras están afianzadas escribiendo, en el modo Escribir, y no queda nada por reforzar (★★★). Lo que aprendes vuelve a los 7 min, al día siguiente, a los 3 días y a los 7 días: cada acierto a tiempo lo hace durar más; un fallo lo baja y lo marca para reforzar. Y todas las sesiones traen un poco de las lecciones anteriores, aunque todavía no les toque: por eso lo visto no se olvida. Esa vuelta constante es el aprendizaje espiralado. Al completar un nivel se desbloquea el siguiente: no hace falta elegirlo.','The path runs from top to bottom and all its lessons are open from the start: you can begin with any of them, and “Continue!” marks the next one in that order. A lesson is passed with 80 % learned and 80 % correct (★), solid when 80 % of its words have been right twice (★★) and mastered when all its words have been typed correctly, in Typing mode, and nothing is left to reinforce (★★★). What you learn comes back after 7 min, the next day, after 3 days and after 7 days: each correct answer on time makes it last longer; a miss moves it down and marks it for reinforcement. And every session brings a little from earlier lessons, even when it is not due yet: that is why nothing you have seen is forgotten. That constant return is spiral learning. Completing a level unlocks the next one; you don’t need to choose.','Путь проходится сверху вниз, и все его уроки открыты с самого начала: вы можете начать с любого, а «Продолжаем!» отмечает следующий по порядку. Урок пройден, когда 80 % выучено и 80 % верных ответов (★); прочно — когда 80 % его слов дважды отвечены верно (★★); освоен — когда все его слова укреплены в режиме «Ввод», и ничего не ждёт усиления (★★★). Выученное возвращается через 7 мин, на следующий день, через 3 дня и через 7 дней: каждый верный ответ вовремя продлевает память; ошибка понижает слово и отмечает его для усиления. И каждая сессия приносит немного из прошлых уроков, даже если ещё не пора: поэтому пройденное не забывается. Это постоянное возвращение и есть спиральное обучение. Пройдя уровень, вы открываете следующий: выбирать ничего не нужно.','يُقطع المسار من الأعلى إلى الأسفل، وكل دروسه مفتوحة من البداية: يمكنك البدء بأي درس، و«تابع!» يشير إلى الدرس التالي في هذا الترتيب. يُجتاز الدرس بـ80 % متعلَّمًا و80 % إجابات صحيحة (★)، ويصبح راسخًا عندما تُجاب 80 % من كلماته صحيحًا مرتين (★★)، ومتقَنًا عندما تُكتب كل كلماته كتابة صحيحة، في وضع الكتابة، ولا يبقى ما ينتظر التعزيز (★★★). يعود ما تتعلمه بعد 7 دقائق، ثم في اليوم التالي، ثم بعد 3 أيام، ثم بعد 7 أيام: كل إجابة صحيحة في وقتها تجعله يبقى أطول؛ والخطأ ينزله ويعلّم عليه للتعزيز. وكل جلسة تجلب قليلًا من الدروس السابقة حتى لو لم يحن موعده: لذلك لا يُنسى ما رأيته. هذا العود الدائم هو التعلّم اللولبي. بإكمال المستوى يُفتح الذي يليه؛ لا حاجة لاختياره.'],
buildsOn:['Se apoya en: {0}','Builds on: {0}','Опирается на: {0}','يعتمد على: {0}'],
trunkDone:['tronco completo','the whole trunk','весь ствол','الجذع كاملًا'],
branchesDone:['las {0} ramas completas','all {0} branches','все {0} ветви','الفروع الـ{0} كاملة'],
lessonPass:['✓ Lección superada: {0}','✓ Lesson passed: {0}','✓ Урок пройден: {0}','✓ اجتزت الدرس: {0}'],
star1:['Superada','Passed','Пройден','مجتاز'],star2:['Firme','Solid','Прочно','راسخ'],star3:['Dominada','Mastered','Освоен','متقَن'],
lesson:['Lección','Lesson','Урок','الدرس'],
back:['← Ruta','← Path','← Путь','→ المسار'],prev:['‹ Anterior','‹ Previous','‹ Назад','› السابق'],next:['Siguiente ›','Next ›','Далее ›','‹ التالي'],

keyI:['Idea clave','Key idea','Главное','الفكرة الأساسية'],teoLink:['Teoría completa','Full theory','Полная теория','النظرية الكاملة'],




multiBlank:['Dos huecos: escribe las dos formas separadas por un espacio.','Two gaps: type both forms separated by a space.','Два пропуска: напишите обе формы через пробел.','فراغان: اكتب الصيغتين مفصولتين بمسافة.'],
docTitle:['Падежи · Trainer de Casos Rusos','Падежи · Russian Cases Trainer','Падежи · Тренажёр падежей','Падежи · مدرّب الحالات الروسية'],






free:['Ejercicios de esta lección (práctica libre)','Exercises in this lesson (free practice)','Упражнения урока (свободная практика)','تمارين هذا الدرس (تدريب حر)'],
noneDue:['Nada pendiente ahora. Próximo repaso en {0}.','Nothing due now. Next review in {0}.','Сейчас повторять нечего. Следующее через {0}.','لا شيء مستحق الآن. المراجعة التالية بعد {0}.'],

itemUp:['Memoria: suben de nivel {0} · bajan {1}','Memory: {0} moved up a level · {1} moved down','Память: на уровень выше — {0} · на уровень ниже — {1}','الذاكرة: ارتقى {0} درجة · انخفض {1}'],
nextLes:['Siguiente lección','Next lesson','Следующий урок','الدرس التالي'],
toTree:['Volver a la ruta','Back to the path','Назад к пути','العودة إلى المسار'],

fbStay:['Todavía no tocaba repasarla: queda como está y vuelve en {0}','Not due yet: it stays as it is and comes back in {0}','Повторять пока не пора: остаётся как есть и вернётся через {0}','لم يحن موعدها بعد: تبقى كما هي وتعود بعد {0}'],
fbTop:['Consolidada: vuelve en {0}','Consolidated: it comes back in {0}','Закреплено: вернётся через {0}','مثبَّتة: تعود بعد {0}'],
fbDown:['↓ La conocías, pero se te ha escapado: baja de nivel.','↓ You knew it, but it slipped: it moves down a level.','↓ Вы это знали, но забылось: слово понижается.','↓ كنت تعرفها لكنها أفلتت: تنزل درجة.'],
fbNew:['Es nueva: queda marcada para reforzar.','It is new: it stays marked for reinforcement.','Оно новое: остаётся отмеченным для усиления.','هي جديدة: تُؤشَّر للتعزيز.'],
fbCap:['Ya está firme. Para afianzarla y llegar a la ★★★, prácticala escribiendo','It is solid now. To make it written solid and reach ★★★, practise it by typing','Теперь оно прочно. Чтобы укрепить его и получить ★★★, тренируйте его вводом','أصبحت راسخة. لترسيخها والوصول إلى ★★★ تدرّب عليها بالكتابة'],
fast:['rápido','fast','быстро','سريع'],slow:['lento ({0} s)','slow ({0} s)','медленно ({0} с)','بطيء ({0} ث)'],
dontKnow:['No lo sé','I don\u2019t know','Не знаю','لا أعرف'],
libTitle:['Ejercicios','Exercises','Упражнения','التمارين'],
libSub:['Los casos gramaticales del nivel, cada uno con su teoría y sus ejercicios, para practicar libremente; lo que practiques aquí también cuenta para la ruta.','The grammar cases of the level, each with its theory and exercises, for free practice; what you practise here also counts towards the path.','Грамматические падежи уровня, каждый со своей теорией и упражнениями, для свободной практики; прогресс здесь тоже засчитывается на пути.','الحالات النحوية في المستوى، كل واحدة مع نظريتها وتمارينها، للتدريب الحرّ؛ وما تتدرب عليه هنا يُحتسب أيضًا في المسار.'],
reset:['Restablecer progreso…','Reset progress…','Сбросить прогресс…','إعادة ضبط التقدم…'],
resetQ:['Se borrarán las cajas de memoria, el progreso de la ruta y los desbloqueos de los dos niveles. ¿Continuar?','This deletes the memory boxes, path progress and unlocks in both levels. Continue?','Будут удалены ящики памяти, прогресс по пути и открытые уроки обоих уровней. Продолжить?','ستُحذف صناديق الذاكرة وتقدّم المسار والدروس المفتوحة في المستويين. هل تريد المتابعة؟'],
pfT:['¿Quién quiere practicar?','Who’s practising?','Кто занимается?','من يتدرّب؟'],
pfI:['Cada perfil guarda su propio avance en la nube y no se mezcla con el de nadie.','Each profile keeps its own progress in the cloud, and it never gets mixed with anyone else’s.','У каждого профиля свой прогресс в облаке: он не смешивается с чужим.','لكل ملف تقدّمه المحفوظ في السحابة، ولا يختلط بتقدّم أحد.'],
pfNew:['Añadir perfil','Add profile','Добавить профиль','إضافة ملف'],
pfHas:['Ya tengo perfil y no aparece aquí','I have a profile and it is not listed here','У меня уже есть профиль, но его нет здесь','لي ملف بالفعل ولا يظهر هنا'],
pfName:['Nombre','Name','Имя','الاسم'],
pfPin:['PIN de 4 números','4-digit PIN','PIN-код из 4 цифр','رقم سري من 4 أرقام'],
pfGo:['Crear perfil y guardar','Create profile and save','Создать профиль и сохранить','إنشاء الملف والحفظ'],
pfIn:['Entrar','Sign in','Войти','دخول'],
pfKeep:['El avance de este dispositivo pasa a tu perfil.','The progress on this device moves to your profile.','Прогресс на этом устройстве перейдёт в ваш профиль.','ينتقل تقدّم هذا الجهاز إلى ملفك.'],
pfPinNote:['¿Olvidaste tu PIN o tu perfil no entra? Pídeselo a quien te pasó la app: te pone uno nuevo.','Forgot your PIN or can’t open your profile? Ask whoever shared the app with you: they will give you a new one.','Забыли PIN-код или профиль не открывается? Попросите того, кто дал вам приложение: он задаст новый.','نسيت رقمك السري أو لا يُفتح ملفك؟ اطلب ممن أرسل لك التطبيق: سيضع لك رقمًا جديدًا.'],
pfLater:['Probar sin perfil','Try it without a profile','Попробовать без профиля','جرّب بلا ملف'],
pfBusy:['Un momento…','One moment…','Секунду…','لحظة…'],
pfEName:['Escribe un nombre de 2 a 24 letras o números.','Enter a name of 2 to 24 letters or numbers.','Введите имя из 2–24 букв или цифр.','اكتب اسمًا من 2 إلى 24 حرفًا أو رقمًا.'],
pfEPin:['El PIN tiene 4 números.','The PIN has 4 digits.','В PIN-коде 4 цифры.','الرقم السري مكوَّن من 4 أرقام.'],
pfETaken:['Ese nombre ya tiene perfil. Si es tuyo, entra con tu PIN en «Ya tengo perfil»; si no, elige otro nombre.','That name already has a profile. If it is yours, sign in with your PIN under “I have a profile”; if not, choose another name.','У этого имени уже есть профиль. Если это ваш, войдите с PIN-кодом в «У меня уже есть профиль»; если нет, выберите другое имя.','هذا الاسم له ملف بالفعل. إن كان ملفك فادخل برقمك السري من «لي ملف بالفعل»؛ وإن لم يكن فاختر اسمًا آخر.'],
pfEBad:['Nombre o PIN incorrecto. Intentos que te quedan: {0}.','Wrong name or PIN. Attempts left: {0}.','Неверное имя или PIN-код. Осталось попыток: {0}.','الاسم أو الرقم السري غير صحيح. المحاولات المتبقية: {0}.'],
pfELock:['Demasiados intentos. Espera {0} min y vuelve a probar.','Too many attempts. Wait {0} min and try again.','Слишком много попыток. Подождите {0} мин и попробуйте снова.','محاولات كثيرة جدًا. انتظر {0} من الدقائق ثم حاول مجددًا.'],
pfENet:['No se pudo conectar. Comprueba tu internet y vuelve a probar.','Could not connect. Check your internet and try again.','Не удалось подключиться. Проверьте интернет и попробуйте снова.','تعذّر الاتصال. تحقّق من الإنترنت وحاول مجددًا.'],
pfESrv:['El guardado en la nube no está disponible ahora mismo. Prueba más tarde.','Cloud saving is not available right now. Try again later.','Сохранение в облаке сейчас недоступно. Попробуйте позже.','الحفظ في السحابة غير متاح الآن. حاول لاحقًا.'],
pfEBig:['El avance es demasiado grande para guardarlo.','The progress is too large to save.','Прогресс слишком велик для сохранения.','التقدّم أكبر من أن يُحفظ.'],
pfEMany:['Hoy se han creado muchos perfiles desde esta conexión. Prueba más tarde.','Too many profiles were created from this connection today. Try again later.','Сегодня с этого подключения создано слишком много профилей. Попробуйте позже.','أُنشئت ملفات كثيرة من هذا الاتصال اليوم. حاول لاحقًا.'],
syAnon:['Sin perfil: elige o crea uno para guardar tu avance en la nube','No profile: choose or create one to save your progress in the cloud','Без профиля: выберите или создайте его, чтобы сохранять прогресс в облаке','بلا ملف: اختر ملفًا أو أنشئه لحفظ تقدّمك في السحابة'],
syNoProf:['Sin perfil','No profile','Без профиля','بلا ملف'],
syAnonPop:['Tu avance está solo en este dispositivo. Elige o crea un perfil para guardarlo en la nube.','Your progress is only on this device. Choose or create a profile to save it in the cloud.','Прогресс есть только на этом устройстве. Выберите или создайте профиль, чтобы сохранять его в облаке.','تقدّمك على هذا الجهاز فقط. اختر ملفًا أو أنشئه ليُحفظ في السحابة.'],
syJoin:['Elegir perfil','Choose a profile','Выбрать профиль','اختيار ملف'],
syOk:['Guardado en la nube','Saved in the cloud','Сохранено в облаке','محفوظ في السحابة'],
syAgo:['hace {0}','{0} ago','{0} назад','قبل {0}'],
syBusy:['Guardando…','Saving…','Сохранение…','يُحفظ…'],
syPend:['Cambios sin guardar todavía','Changes not saved yet','Изменения ещё не сохранены','تغييرات لم تُحفظ بعد'],
syErr:['Sin conexión: se guardará en cuanto haya internet','Offline: it will save as soon as you’re back online','Нет связи: сохранится, как только она появится','لا اتصال: يُحفظ فور عودته'],
syNow:['Guardar ahora','Save now','Сохранить сейчас','احفظ الآن'],
profOut:['Cambiar de perfil','Switch profile','Сменить профиль','تغيير الملف'],
outLose:['Los últimos cambios aún no se han guardado en la nube. ¿Cambiar de perfil de todos modos? Se perderán.','The latest changes are not saved in the cloud yet. Switch profile anyway? They will be lost.','Последние изменения ещё не сохранены в облаке. Всё равно сменить профиль? Они пропадут.','آخر التغييرات لم تُحفظ في السحابة بعد. هل تريد تغيير الملف على أي حال؟ ستضيع.'],
syLost:['Tu sesión se cerró. Vuelve a entrar con tu perfil para seguir guardando en la nube.','Your session ended. Sign in to your profile to keep saving in the cloud.','Сеанс закрыт. Войдите в профиль, чтобы продолжить сохранение в облаке.','أُغلقت جلستك. ادخل إلى ملفك لتتابع الحفظ في السحابة.'],
resetQ2:['Se borrarán las cajas de memoria, el progreso de la ruta y los desbloqueos de los dos niveles, aquí y en tu perfil. ¿Continuar?','This deletes the memory boxes, path progress and unlocks in both levels, here and in your profile. Continue?','Будут удалены ящики памяти, прогресс по пути и открытые уроки обоих уровней — здесь и в вашем профиле. Продолжить?','ستُحذف الصناديق وتقدم المسار والدروس المفتوحة في المستويين، هنا وفي ملفك. هل تريد المتابعة؟'],
pfPinOf:['PIN de {0}','{0}’s PIN','PIN-код: {0}','الرقم السري لـ {0}'],
pfBack:['Volver','Back','Назад','رجوع'],
pfAdmin:['Administrador','Administrator','Администратор','المسؤول'],
adKeyI:['Entra con la clave de administrador para ver los perfiles y renovar los PIN olvidados.','Sign in with the administrator key to see every profile and renew forgotten PINs.','Введите ключ администратора, чтобы видеть все профили и обновлять забытые PIN-коды.','ادخل بمفتاح المسؤول لترى كل الملفات وتجدّد الأرقام المنسية.'],
adKey:['Clave de administrador','Administrator key','Ключ администратора','مفتاح المسؤول'],
adEKey:['Clave incorrecta.','Wrong key.','Неверный ключ.','المفتاح غير صحيح.'],
adHow:['Estos son todos los perfiles. Si alguien olvida su PIN, renuévaselo y pásaselo por otro medio.','These are all the profiles. If someone forgets their PIN, renew it and share it with them another way.','Здесь все профили. Если кто-то забыл PIN-код, обновите его и передайте другим способом.','هذه كل الملفات. إن نسي أحد رقمه السري فجدّده له وأبلغه به بطريقة أخرى.'],
adOut:['Salir del administrador','Exit admin mode','Выйти из панели администратора','الخروج من لوحة المسؤول'],
adEmpty:['Todavía no hay perfiles.','There are no profiles yet.','Профилей пока нет.','لا توجد ملفات بعد.'],
adWords:['{0} palabras guardadas','{0} words saved','Сохранено слов: {0}','الكلمات المحفوظة: {0}'],
adRenew:['Renovar PIN','Renew PIN','Обновить PIN-код','تجديد الرقم السري'],
adDel:['Borrar','Delete','Удалить','حذف'],
adDelQ:['¿Borrar el perfil de {0} con todo su avance? No se puede deshacer.','Delete {0}’s profile with all their progress? This cannot be undone.','Удалить профиль {0} со всем прогрессом? Отменить будет нельзя.','هل تريد حذف ملف {0} بكل تقدّمه؟ لا يمكن التراجع عن ذلك.'],
adNewPin:['Nuevo PIN para {0}','New PIN for {0}','Новый PIN-код для {0}','رقم سري جديد لـ {0}'],
adSave:['Guardar','Save','Сохранить','حفظ'],
adCancel:['Cancelar','Cancel','Отмена','إلغاء'],
adDone:['PIN renovado. Dale a {0} su nuevo PIN: {1}','PIN renewed. Give {0} their new PIN: {1}','PIN-код обновлён. Новый PIN-код для {0}: {1}','تم تجديد الرقم السري. الرقم السري الجديد لـ {0}: {1}'],
adDeleted:['Perfil de {0} borrado.','Profile {0} deleted.','Профиль {0} удалён.','تم حذف ملف {0}.'],
adNoFile:['Ese perfil ya no existe.','That profile no longer exists.','Этого профиля больше нет.','هذا الملف لم يعد موجودًا.'],
adPublic:['Mostrar todos los perfiles al entrar','Show every profile at startup','Показывать все профили при входе','إظهار كل الملفات عند الدخول'],
adYes:['Sí','Yes','Да','نعم'],
adNo:['No','No','Нет','لا'],
adPublicD:['Con «Sí», quien abra la app ve los nombres de todos los perfiles y elige el suyo. Con «No», un perfil aparece solo en los dispositivos donde se haya usado, y para abrirlo en uno nuevo hay que escribir nombre y PIN.','With “Yes”, whoever opens the app sees every profile’s name and picks theirs. With “No”, a profile only appears on devices where it has been used, and to open it on a new one you must type name and PIN.','С «Да» каждый, кто откроет приложение, видит имена всех профилей и выбирает свой. С «Нет» профиль появляется только на устройствах, где им уже пользовались, а чтобы открыть его на новом, нужно ввести имя и PIN-код.','مع «نعم» يرى كل من يفتح التطبيق أسماء كل الملفات ويختار ملفه. ومع «لا» يظهر الملف فقط على الأجهزة التي استُعمل فيها، ولفتحه على جهاز جديد تكتب الاسم والرقم السري.'],
cpT:['Cambiar PIN','Change PIN','Сменить PIN-код','تغيير الرقم السري'],
cpOld:['PIN actual','Current PIN','Текущий PIN-код','الرقم السري الحالي'],
cpNew:['PIN nuevo (4 números)','New PIN (4 digits)','Новый PIN-код (4 цифры)','الرقم السري الجديد (4 أرقام)'],
cpSave:['Cambiar PIN','Change PIN','Сменить PIN-код','تغيير الرقم السري'],
cpDone:['PIN cambiado.','PIN changed.','PIN-код изменён.','تم تغيير الرقم السري.'],
cpEBad:['PIN actual incorrecto. Intentos que te quedan: {0}.','Wrong current PIN. Attempts left: {0}.','Неверный текущий PIN-код. Осталось попыток: {0}.','الرقم السري الحالي غير صحيح. المحاولات المتبقية: {0}.'],
adKeyNote:['Estás dentro de tu perfil: al entrar con la clave, este perfil se vuelve administrador para siempre y ya no te la volverá a pedir.','You are inside your profile: once you sign in with the key, this profile becomes administrator for good and will not ask you for it again.','Вы в своём профиле: после входа с ключом этот профиль навсегда становится администратором и больше не будет просить ключ.','أنت داخل ملفك: بعد الدخول بالمفتاح يصبح هذا الملف مسؤولًا بشكل دائم ولن يطلبه منك مرة أخرى.'],
adIsAdm:['{0} ya es administrador permanente: la próxima vez entras sin clave.','{0} is now a permanent administrator: next time you will sign in without the key.','{0} теперь постоянный администратор: в следующий раз входите без ключа.','تم منح {0} صلاحية المسؤول بشكل دائم: في المرة القادمة تدخل دون مفتاح.'],
adUnAdm:['Quitar administrador','Remove administrator','Снять права администратора','إزالة المسؤول'],
adUnQ:['¿Quitar el administrador a {0}? Su avance no cambia.','Remove administrator rights from {0}? Their progress stays the same.','Снять с {0} права администратора? Прогресс не изменится.','هل أزيل صلاحية المسؤول عن {0}؟ لن يتغيّر التقدّم.'],
adUnDone:['{0} ya no es administrador.','{0} is no longer an administrator.','{0} больше не администратор.','تمت إزالة صلاحية المسؤول عن {0}.'],
adHowGo:['Cómo van','How they are doing','Как они продвигаются','كيف يتقدّمون'],
adSum:['Perfiles: {0} · Con actividad esta semana: {1} · Tiempo de práctica en total: {2}','Profiles: {0} · Active this week: {1} · Total practice time: {2}','Профили: {0} · Активны на этой неделе: {1} · Всего времени на занятия: {2}','الملفات: {0} · نشطون هذا الأسبوع: {1} · إجمالي وقت التدريب: {2}'],
adRefresh:['Actualizar','Refresh','Обновить','تحديث'],
adNow:['Ahora mismo','Right now','Прямо сейчас','الآن'],
adNoSeen:['Sin datos de actividad','No activity data yet','Данных об активности пока нет','لا توجد بيانات نشاط بعد'],
adLes:['Lecciones','Lessons','Уроки','الدروس'],
adWrL:['Palabras','Words','Слова','الكلمات'],
adTmL:['Tiempo','Time','Время','الوقت'],
adAccL:['Aciertos','Correct','Правильные ответы','الإجابات الصحيحة'],
adDays:['Días de práctica: {0}','Days of practice: {0}','Дней с занятиями: {0}','أيام التدريب: {0}'],
adLast7:['Últimos 7 días de actividad ({0} – {1})','Last 7 active days ({0} – {1})','Последние 7 дней с занятиями ({0} – {1})','آخر 7 أيام نشاط ({0} – {1})'],
adLast1:['Último día de actividad ({0})','Last active day ({0})','Последний день с занятиями ({0})','آخر يوم نشاط ({0})'],
adAcc1:['{0} %','{0} %','{0} %','{0} %'],
adAccUp:['▲ {0} % (antes {1} %)','▲ {0} % (was {1} %)','▲ {0} % (ранее {1} %)','▲ {0} % (سابقًا {1} %)'],
adAccDn:['▼ {0} % (antes {1} %)','▼ {0} % (was {1} %)','▼ {0} % (ранее {1} %)','▼ {0} % (سابقًا {1} %)'],
adAccEq:['{0} % (antes {1} %)','{0} % (was {1} %)','{0} % (ранее {1} %)','{0} % (سابقًا {1} %)'],
adBarsT:['Minutos de práctica de cada uno de los últimos 14 días','Practice minutes on each of the last 14 days','Минуты занятий в каждый из последних 14 дней','دقائق التدريب في كل من آخر 14 يومًا'],
sySrv:['La nube no guarda ahora mismo: se seguirá intentando','The cloud is not saving right now: it will keep trying','Облако сейчас не сохраняет: попытки продолжатся','السحابة لا تحفظ الآن: ستستمر المحاولة'],
bkT:['Hay avance guardado solo en este dispositivo','There is progress saved only on this device','Есть прогресс, сохранённый только на этом устройстве','هناك تقدّم محفوظ على هذا الجهاز فقط'],
bkB:['Este dispositivo guardó un avance que después fue reemplazado por el de la nube. Tiene palabras más recientes ({0} en total) que las que hay ahora. ¿Las recuperamos?','This device saved progress that was later replaced by the cloud copy. It has more recent words ({0} in all) than the current ones. Recover them?','На этом устройстве был сохранён прогресс, который затем заменила облачная копия. В нём есть более новые слова (всего {0}), чем те, что есть сейчас. Восстановить их?','حفظ هذا الجهاز تقدّمًا استُبدل بعد ذلك بنسخة السحابة. فيه كلمات أحدث ({0} في المجموع) من الموجودة الآن. هل نستعيدها؟'],
bkYes:['Recuperarlas','Recover them','Восстановить','استعادتها'],
bkNo:['No, dejarlo así','No, leave it as is','Нет, оставить как есть','لا، اتركه كما هو'],
bkDone:['Avance recuperado. Se está guardando en la nube.','Progress recovered. It is being saved to the cloud.','Прогресс восстановлен. Он сохраняется в облаке.','تمت استعادة التقدّم. يجري حفظه في السحابة.'],
adBak:['Copias','Backups','Копии','النسخ الاحتياطية'],
adBakNone:['Todavía no hay copias de este perfil. Se guarda una al día, antes del primer guardado.','This profile has no backups yet. One is kept per day, before the first save.','У этого профиля пока нет копий. Одна копия делается в день, перед первым сохранением.','لا توجد نسخ لهذا الملف بعد. تُحفظ نسخة واحدة في اليوم، قبل أول حفظ.'],
adBakKeep:['Cada día se guarda cómo estaba el avance antes del primer guardado, y se conserva 30 días. Al restaurar, esas palabras se suman a las que ya tiene: no se quita nada, y su avance actual también queda en copias.','Each day, the progress as it was before the first save is kept for 30 days. Restoring adds those words to the current ones: nothing is removed, and the current progress is backed up too.','Каждый день копируется прогресс в том виде, в каком он был до первого сохранения, и хранится 30 дней. При восстановлении эти слова добавляются к текущим: ничего не удаляется, а текущий прогресс тоже попадает в копии.','كل يوم يُحفظ التقدّم كما كان قبل أول حفظ، ويبقى 30 يومًا. عند الاستعادة تُضاف تلك الكلمات إلى الموجودة الآن: لا يُحذف شيء، ويُحفظ التقدّم الحالي أيضًا في النسخ.'],
adBakRestore:['Restaurar','Restore','Восстановить','استعادة'],
adBakQ:['¿Sumar al avance de {0} las palabras de la copia del {1}? No se quita nada: de cada palabra se queda la versión más reciente.','Add the words of the {1} backup to {0}’s progress? Nothing is removed: for each word, the most recent version is kept.','Добавить к прогрессу {0} слова из копии от {1}? Ничего не удаляется: для каждого слова остаётся самая поздняя версия.','هل تُضاف كلمات نسخة {1} إلى تقدّم {0}؟ لا يُحذف شيء: لكل كلمة تُحفظ النسخة الأحدث.'],
adBakDone:['Restaurada la copia del {1} de {0}. Sus dispositivos la reciben al abrir la app.','The {1} backup of {0} was restored. Their devices receive it when they open the app.','Восстановлена копия от {1} для {0}. Устройства этого профиля получат её при открытии приложения.','تمت استعادة نسخة {1} للملف {0}. ستصل إلى أجهزة الملف عند فتح التطبيق.'],
adBakGone:['Esa copia ya caducó (se conservan 30 días).','That backup has expired (they are kept for 30 days).','Срок хранения этой копии истёк (копии хранятся 30 дней).','انتهت صلاحية تلك النسخة (تُحفظ النسخ 30 يومًا).'],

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
/* En árabe la unidad concuerda con el número: 1 → singular (…1), 2 → dual (…2), 3–10 → plural, 11 o más → singular */
const uT=(n,k)=>S.lang!=='ar'?U(k):U(n%1||n===1||n>=11?k+'1':n===2?k+'2':k);
const fmt=ms=>{ if(!isFinite(ms)) return '—'; const m=Math.ceil(ms/6e4);
  return m<60?m+' '+uT(m,'tMin'):m<1440?Math.round(m/60)+' '+uT(Math.round(m/60),'tHr'):m<7200?Math.round(m/144)/10+' '+uT(Math.round(m/144)/10,'tDay'):Math.round(m/1440)+' '+uT(Math.round(m/1440),'tDay'); };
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

/* ── Títulos de la ruta ──
   Cada lección se titula según lo que en ella se estudia, con las formas rusas tal cual en los
   cuatro idiomas: «Preguntas: Кто? Что? Какой?». `title` (en PL) sigue siendo la clave interna
   que miran los requisitos, las capas de la espiral y la teoría. */
const LTT={
/* A1 · tronco: nominativo */
'a1.0':['Género: мужской · женский · средний','Gender: мужской · женский · средний','Род: мужской · женский · средний','الجنس: мужской · женский · средний'],
'a1.1':['Plural: -ы · -и · -а · -ья','Plural: -ы · -и · -а · -ья','Множественное число: -ы · -и · -а · -ья','الجمع: -ы · -и · -а · -ья'],
'a1.2':['Animado e inanimado: кто? · что?','Animate and inanimate: кто? · что?','Одушевлённое и неодушевлённое: кто? · что?','الحيّ وغير الحيّ: кто? · что?'],
'a1.3':['Pronombres personales: я, ты, он…','Personal pronouns: я, ты, он…','Личные местоимения: я, ты, он…','الضمائر الشخصية: я, ты, он…'],
'a1.4':['Demostrativos: этот · эта · это · эти','Demonstratives: этот · эта · это · эти','Указательные: этот · эта · это · эти','أسماء الإشارة: этот · эта · это · эти'],
'a1.5':['Posesivos: мой · моя · моё · мои','Possessives: мой · моя · моё · мои','Притяжательные: мой · моя · моё · мои','ضمائر الملكية: мой · моя · моё · мои'],
'a1.6':['Adjetivos: -ый · -ая · -ое · -ые','Adjectives: -ый · -ая · -ое · -ые','Прилагательные: -ый · -ая · -ое · -ые','الصفات: -ый · -ая · -ое · -ые'],
'a1.7':['Preguntas: Кто? Что? Какой?','Questions: Кто? Что? Какой?','Вопросы: Кто? Что? Какой?','الأسئلة: Кто? Что? Какой?'],
'a1.8':['Caza el error: мой словарь · наша кухня','Spot the error: мой словарь · наша кухня','Найди ошибку: мой словарь · наша кухня','اكتشف الخطأ: мой словарь · наша кухня'],
/* A1 · rama 1: preposicional */
'a1.9':['Masculinos en -е: в городе · на пляже','Masculine nouns in -е: в городе · на пляже','Мужской род на -е: в городе · на пляже','المذكر المنتهي بـ -е: в городе · на пляже'],
'a1.10':['Femeninos y neutros: -а → -е · -ия → -ии','Feminine and neuter: -а → -е · -ия → -ии','Женский и средний род: -а → -е · -ия → -ии','المؤنث والمحايد: -а → -е · -ия → -ии'],
'a1.11':['Lugar: в o на (Где?)','Place: в or на (Где?)','Место: в или на (Где?)','المكان: в أو на (Где?)'],
'a1.12':['Meses: в апреле · в январе (Когда?)','Months: в апреле · в январе (Когда?)','Месяцы: в апреле · в январе (Когда?)','الشهور: в апреле · в январе (Когда?)'],
'a1.13':['Tema: о / об / обо (О чём?)','Topic: о / об / обо (О чём?)','Тема: о / об / обо (О чём?)','الموضوع: о / об / обо (О чём?)'],
'a1.14':['Excepciones en -у (в лесу / о лесе)','Exceptions in -у (в лесу / о лесе)','Исключения на -у (в лесу / о лесе)','الاستثناءات في -у (в лесу / о лесе)'],
'a1.15':['Transporte e instrumentos: на машине · на гитаре','Transport and instruments: на машине · на гитаре','Транспорт и инструменты: на машине · на гитаре','وسائل النقل والأدوات: на машине · на гитаре'],
'a1.16':['Plural: -ах / -ях (в городах · о друзьях)','Plural: -ах / -ях (в городах · о друзьях)','Множественное число: -ах / -ях (в городах · о друзьях)','الجمع: -ах / -ях (в городах · о друзьях)'],
'a1.17':['Pronombres: мне · тебе · нём · ней','Pronouns: мне · тебе · нём · ней','Местоимения: мне · тебе · нём · ней','الضمائر: мне · тебе · нём · ней'],
'a1.18':['Posesivos: моём · моей · моих','Possessives: моём · моей · моих','Притяжательные: моём · моей · моих','ضمائر الملكية: моём · моей · моих'],
/* A1 · rama 2: acusativo */
'a1.19':['Objeto directo: газету · книгу (Что?)','Direct object: газету · книгу (Что?)','Прямое дополнение: газету · книгу (Что?)','المفعول به المباشر: газету · книгу (Что?)'],
'a1.20':['Animado: брата · друга (Кого?)','Animate: брата · друга (Кого?)','Одушевлённые: брата · друга (Кого?)','الحيّ: брата · друга (Кого?)'],
'a1.21':['Dirección: в/на + acusativo (Куда?)','Direction: в/на + accusative (Куда?)','Направление: в/на + винительный (Куда?)','الاتجاه: в/на + المفعولي (Куда?)'],
'a1.22':['Días y deportes: в пятницу · в футбол','Days and sports: в пятницу · в футбол','Дни недели и спорт: в пятницу · в футбол','الأيام والرياضة: в пятницу · в футбол'],
'a1.23':['Plural animado: друзей · детей · кошек','Animate plural: друзей · детей · кошек','Одушевлённые во мн. ч.: друзей · детей · кошек','جمع الحيّ: друзей · детей · кошек'],
'a1.24':['Pronombres: меня · тебя · его · её','Pronouns: меня · тебя · его · её','Местоимения: меня · тебя · его · её','الضمائر: меня · тебя · его · её'],
'a1.25':['Preguntas: Куда? Что? Кого? · зовут','Questions: Куда? Что? Кого? · зовут','Вопросы: Куда? Что? Кого? · зовут','الأسئلة: Куда? Что? Кого? · зовут'],
'a1.26':['Posesivos: моего · мою · моих','Possessives: моего · мою · моих','Притяжательные: моего · мою · моих','ضمائر الملكية: моего · мою · моих'],
'a1.27':['Caza el error: дедушку · внучек · твоего','Spot the error: дедушку · внучек · твоего','Найди ошибку: дедушку · внучек · твоего','اكتشف الخطأ: дедушку · внучек · твоего'],
/* A1 · rama 3: dativo */
'a1.28':['Objeto indirecto: -у / -е (Кому?)','Indirect object: -у / -е (Кому?)','Косвенное дополнение: -у / -е (Кому?)','المفعول به غير المباشر: -у / -е (Кому?)'],
'a1.29':['Preposiciones: по парку · к врачу','Prepositions: по парку · к врачу','Предлоги: по парку · к врачу','حروف الجر: по парку · к врачу'],
'a1.30':['Gustos: нравится · нравятся','Likes: нравится · нравятся','Что нравится: нравится · нравятся','الإعجاب: нравится · нравятся'],
'a1.31':['Necesidad: нужен / нужна / нужно / нужны','Necessity: нужен / нужна / нужно / нужны','Необходимость: нужен / нужна / нужно / нужны','الحاجة: нужен / нужна / нужно / нужны'],
'a1.32':['Plural: -ам / -ям (к друзьям)','Plural: -ам / -ям (к друзьям)','Множественное число: -ам / -ям (к друзьям)','الجمع: -ам / -ям (к друзьям)'],
'a1.33':['Pronombres: мне · тебе · ему · ей','Pronouns: мне · тебе · ему · ей','Местоимения: мне · тебе · ему · ей','الضمائر: мне · тебе · ему · ей'],
'a1.34':['Posesivos: моему · моей · моим','Possessives: моему · моей · моим','Притяжательные: моему · моей · моим','ضمائر الملكية: моему · моей · моим'],
'a1.35':['Preguntas: Кому? Сколько лет? + caza el error','Questions: Кому? Сколько лет? + spot the error','Вопросы: Кому? Сколько лет? + найди ошибку','الأسئلة: Кому? Сколько лет? + اكتشف الخطأ'],
/* A1 · rama 4: instrumental */
'a1.36':['Compañía: с другом · с подругой','Company: с другом · с подругой','Компания: с другом · с подругой','المرافقة: с другом · с подругой'],
'a1.37':['Instrumento y tiempo: ручкой · утром · зимой','Instrument and time: ручкой · утром · зимой','Инструмент и время: ручкой · утром · зимой','الأداة والزمن: ручкой · утром · зимой'],
'a1.38':['Profesiones: быть инженером · стать врачом','Professions: быть инженером · стать врачом','Профессии: быть инженером · стать врачом','المهن: быть инженером · стать врачом'],
'a1.39':['Lugar: под · перед · за · рядом с','Place: под · перед · за · рядом с','Место: под · перед · за · рядом с','المكان: под · перед · за · рядом с'],
'a1.40':['¿Lleva с? рисует карандашом · играет с сыном','With or without с? рисует карандашом · играет с сыном','Есть с или нет? рисует карандашом · играет с сыном','مع с أم بدونها؟ рисует карандашом · играет с сыном'],
'a1.41':['Plural: -ами / -ями (с друзьями)','Plural: -ами / -ями (с друзьями)','Множественное число: -ами / -ями (с друзьями)','الجمع: -ами / -ями (с друзьями)'],
'a1.42':['Pronombres: мной · тобой · им · ей','Pronouns: мной · тобой · им · ей','Местоимения: мной · тобой · им · ей','الضمائر: мной · тобой · им · ей'],
'a1.43':['Preguntas: Чем? Кем? С кем?','Questions: Чем? Кем? С кем?','Вопросы: Чем? Кем? С кем?','الأسئلة: Чем? Кем? С кем?'],
'a1.44':['Posesivos: моим · моей · моими','Possessives: моим · моей · моими','Притяжательные: моим · моей · моими','ضمائر الملكية: моим · моей · моими'],
/* A1 · rama 5: genitivo */
'a1.45':['Posesión: Чей? Чья? Чьё? Чьи?','Possession: Чей? Чья? Чьё? Чьи?','Принадлежность: Чей? Чья? Чьё? Чьи?','الملكية: Чей? Чья? Чьё? Чьи?'],
'a1.46':['Ausencia: нет / не было / не будет','Absence: нет / не было / не будет','Отсутствие: нет / не было / не будет','الغياب: нет / не было / не будет'],
'a1.47':['Cantidad: много · мало · сколько','Quantity: много · мало · сколько','Количество: много · мало · сколько','الكمية: много · мало · сколько'],
'a1.48':['Después de números: 2 стола · 35 минут · 7 газет','After numbers: 2 стола · 35 минут · 7 газет','После числительных: 2 стола · 35 минут · 7 газет','بعد الأعداد: 2 стола · 35 минут · 7 газет'],
'a1.49':['Genitivo con у: у меня есть · у него нет','Genitive with у: у меня есть · у него нет','У + родительный: у меня есть · у него нет','الإضافي مع у: у меня есть · у него нет'],
'a1.50':['Preposiciones: без · для · из · после','Prepositions: без · для · из · после','Предлоги: без · для · из · после','حروف الجر: без · для · из · после'],
'a1.51':['Posesivos: моего · моей · моих','Possessives: моего · моей · моих','Притяжательные: моего · моей · моих','ضمائر الملكية: моего · моей · моих'],
'a1.52':['Preguntas: Чей? Чего? Сколько? + caza el error','Questions: Чей? Чего? Сколько? + spot the error','Вопросы: Чей? Чего? Сколько? + найди ошибку','الأسئلة: Чей? Чего? Сколько? + اكتشف الخطأ'],
/* A1 · copa: repaso */
'a1.53':['Repaso: pronombres (мне · меня · мной)','Review: pronouns (мне · меня · мной)','Повторение: местоимения (мне · меня · мной)','مراجعة: الضمائر (мне · меня · мной)'],
'a1.54':['Repaso: sustantivos en los 6 casos','Review: nouns in all 6 cases','Повторение: существительные во всех 6 падежах','مراجعة: الأسماء في الحالات الست'],
'a1.55':['Repaso: plurales en los 6 casos','Review: plurals in all 6 cases','Повторение: мн. ч. во всех 6 падежах','مراجعة: الجمع في الحالات الست'],
'a1.56':['Repaso: posesivos en los 6 casos','Review: possessives in all 6 cases','Повторение: притяжательные во всех 6 падежах','مراجعة: ضمائر الملكية في الحالات الست'],
/* B1 · rama 1: preposicional */
'b1.0':['Formas y excepciones: -е · -и · в лесу','Forms and exceptions: -е · -и · в лесу','Формы и исключения: -е · -и · в лесу','الصيغ والاستثناءات: -е · -и · в лесу'],
'b1.1':['Funciones: О чём? На чём? В чём? Когда?','Functions: О чём? На чём? В чём? Когда?','Значения: О чём? На чём? В чём? Когда?','الوظائف: О чём? На чём? В чём? Когда?'],
'b1.2':['Pronombres: мне · тебе · нём · ней','Pronouns: мне · тебе · нём · ней','Местоимения: мне · тебе · нём · ней','الضمائر: мне · тебе · нём · ней'],
'b1.3':['Plural: -ах / -ях · Где? Когда? О чём?','Plural: -ах / -ях · Где? Когда? О чём?','Множественное число: -ах / -ях · Где? Когда? О чём?','الجمع: -ах / -ях · Где? Когда? О чём?'],
'b1.4':['Posesivos y этот: моём · моей · этом','Possessives and этот: моём · моей · этом','Притяжательные и этот: моём · моей · этом','ضمائر الملكية و этот: моём · моей · этом'],
'b1.5':['Adjetivos: -ом · -ой · -ых','Adjectives: -ом · -ой · -ых','Прилагательные: -ом · -ой · -ых','الصفات: -ом · -ой · -ых'],
'b1.6':['Frases y texto: в прошлом году · на новой машине','Sentences and text: в прошлом году · на новой машине','Фразы и текст: в прошлом году · на новой машине','جمل ونص: в прошлом году · на новой машине'],
/* B1 · rama 2: acusativo */
'b1.7':['Objeto directo: про · за · во · на','Direct object: про · за · во · на','Прямое дополнение: про · за · во · на','المفعول به المباشر: про · за · во · на'],
'b1.8':['Pronombres: меня · тебя · него · неё','Pronouns: меня · тебя · него · неё','Местоимения: меня · тебя · него · неё','الضمائر: меня · тебя · него · неё'],
'b1.9':['Plural animado: врачей · гостей · дочерей','Animate plural: врачей · гостей · дочерей','Одушевлённые во мн. ч.: врачей · гостей · дочерей','جمع الحيّ: врачей · гостей · дочерей'],
'b1.10':['Posesivos y этот: моего · нашу · этого','Possessives and этот: моего · нашу · этого','Притяжательные и этот: моего · нашу · этого','ضمائر الملكية و этот: моего · нашу · этого'],
'b1.11':['Adjetivos: -ого · -ую · -ых','Adjectives: -ого · -ую · -ых','Прилагательные: -ого · -ую · -ых','الصفات: -ого · -ую · -ых'],
'b1.12':['Frases y texto: каждую пятницу · про известного поэта','Sentences and text: каждую пятницу · про известного поэта','Фразы и текст: каждую пятницу · про известного поэта','جمل ونص: каждую пятницу · про известного поэта'],
/* B1 · rama 3: dativo */
'b1.13':['Objeto indirecto: кому? · нельзя · скучно','Indirect object: кому? · нельзя · скучно','Косвенное дополнение: кому? · нельзя · скучно','المفعول به غير المباشر: кому? · нельзя · скучно'],
'b1.14':['Plural: -ам / -ям (по улицам)','Plural: -ам / -ям (по улицам)','Множественное число: -ам / -ям (по улицам)','الجمع: -ам / -ям (по улицам)'],
'b1.15':['Pronombres: мне · тебе · ему · ней','Pronouns: мне · тебе · ему · ней','Местоимения: мне · тебе · ему · ней','الضمائر: мне · тебе · ему · ней'],
'b1.16':['Posesivos y этот: моему · моей · этому','Possessives and этот: моему · моей · этому','Притяжательные и этот: моему · моей · этому','ضمائر الملكية و этот: моему · моей · этому'],
'b1.17':['Adjetivos: -ому · -ой · -ым','Adjectives: -ому · -ой · -ым','Прилагательные: -ому · -ой · -ым','الصفات: -ому · -ой · -ым'],
'b1.18':['Frases y texto: мне нужно идти · этим людям','Sentences and text: мне нужно идти · этим людям','Фразы и текст: мне нужно идти · этим людям','جمل ونص: мне нужно идти · этим людям'],
/* B1 · rama 4: instrumental */
'b1.19':['Instrumento y tiempo: ручкой · осенью · под столом','Instrument and time: ручкой · осенью · под столом','Инструмент и время: ручкой · осенью · под столом','الأداة والزمن: ручкой · осенью · под столом'],
'b1.20':['Con с y verbos: с радостью · гордится · занимается','With с and verbs: с радостью · гордится · занимается','с и глаголы: с радостью · гордится · занимается','مع с والأفعال: с радостью · гордится · занимается'],
'b1.21':['Pronombres: мной · тобой · ними · Кем? С кем?','Pronouns: мной · тобой · ними · Кем? С кем?','Местоимения: мной · тобой · ними · Кем? С кем?','الضمائر: мной · тобой · ними · Кем? С кем?'],
'b1.22':['Posesivos y этот: моим · этой · этими','Possessives and этот: моим · этой · этими','Притяжательные и этот: моим · этой · этими','ضمائر الملكية و этот: моим · этой · этими'],
'b1.23':['Adjetivos y tiempo: -ым · -ой · -ыми','Adjectives and time: -ым · -ой · -ыми','Прилагательные и время: -ым · -ой · -ыми','الصفات والزمن: -ым · -ой · -ыми'],
'b1.24':['Frases y texto: гордишься · интересуется · занимаюсь','Sentences and text: гордишься · интересуется · занимаюсь','Фразы и текст: гордишься · интересуется · занимаюсь','جمل ونص: гордишься · интересуется · занимаюсь'],
/* B1 · rama 5: genitivo */
'b1.25':['Ausencia y cantidad: нет · много · мало','Absence and quantity: нет · много · мало','Отсутствие и количество: нет · много · мало','الغياب والكمية: нет · много · мало'],
'b1.26':['Números: 62 рубля · 34 страницы · 13 ручек','Numbers: 62 рубля · 34 страницы · 13 ручек','После числительных: 62 рубля · 34 страницы · 13 ручек','الأعداد: 62 рубля · 34 страницы · 13 ручек'],
'b1.27':['Posesión con у: у отца нет братьев','Possession with у: у отца нет братьев','У + родительный: у отца нет братьев','الملكية مع у: у отца нет братьев'],
'b1.28':['Pronombres: у меня · для неё · без вас','Pronouns: у меня · для неё · без вас','Местоимения: у меня · для неё · без вас','الضمائر: у меня · для неё · без вас'],
'b1.29':['Preguntas: Чей? От кого? Без чего?','Questions: Чей? От кого? Без чего?','Вопросы: Чей? От кого? Без чего?','الأسئلة: Чей? От кого? Без чего?'],
'b1.30':['Plural con adjetivos: -ых / -их','Plural with adjectives: -ых / -их','Множественное число с прилагательными: -ых / -их','الجمع مع الصفات: -ых / -их'],
'b1.31':['Frases y texto: нет новых ролей · сколько чашек','Sentences and text: нет новых ролей · сколько чашек','Фразы и текст: нет новых ролей · сколько чашек','جمل ونص: нет новых ролей · сколько чашек'],
/* B1 · copa: repaso */
'b1.32':['Repaso mixto 1 · los 6 casos','Mixed review 1 · all 6 cases','Смешанное повторение 1 · все 6 падежей','مراجعة مختلطة 1 · الحالات الست'],
'b1.33':['Repaso mixto 2 · los 6 casos','Mixed review 2 · all 6 cases','Смешанное повторение 2 · все 6 падежей','مراجعة مختلطة 2 · الحالات الست'],
'b1.34':['Repaso mixto 3 · los 6 casos','Mixed review 3 · all 6 cases','Смешанное повторение 3 · все 6 падежей','مراجعة مختلطة 3 · الحالات الست'],
'b1.35':['Repaso mixto 4 · los 6 casos','Mixed review 4 · all 6 cases','Смешанное повторение 4 · все 6 падежей','مراجعة مختلطة 4 · الحالات الست']
};;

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
    LES[v].push({v,i,s,j,m:st[1].length,cid,title:ls[0],dt:LTT[v+'.'+i],th:ls[2],refs,items,layer:layerOf(ls[0])}); }); }); });

/* ── Forma del árbol ──
   A1: tronco (nominativo) → 5 ramas (un caso cada una) → copa (repaso).
   B1: no hay tronco; empieza por las 5 ramas.
   Ninguna lección está cerrada: reqs dice en qué lecciones se apoya cada una (es el orden
   recomendado, el que marca «¡Continuar!»), no lo que hay que tener superado.
   Cada lección se apoya en la anterior de su columna. Además:
   · las ramas parten de «Género»;
   · pronombres / posesivos / plurales / animado de una rama se apoyan en su base del tronco;
   · la copa se apoya en el tronco y en la última lección de cada rama. */
const TREE={a1:{trunk:0,branches:[1,2,3,4,5],crown:6},b1:{trunk:-1,branches:[0,1,2,3,4],crown:5}};
/* Niveles: no se eligen, se abren en orden. El siguiente se desbloquea al completar el actual
   (o si la versión 5 ya lo tenía abierto). */
const LVS=[{k:'a1',n:'A1\u2013A2',u:'basic'},{k:'b1',n:'B1\u2013B2',u:'inter'}];
const lvName=k=>{ const o=LVS.find(x=>x.k===k); return o.n+' \u00b7 '+U(o.u); };
const levelDone=v=>nextLesson(v,allInfo(v))<0;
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
  mem:{},rec:{},log:[],streak:0,best:0,cur:null,mix:false,free:null,exam:false,thTab:'nom',last:{a1:-1,b1:-1},legacy:{a1:-1,b1:-1},fails:[],res:null,brk:null,rst:0,b1:0,b1at:0};
let syNdx=0;   /* cuántas veces se ha guardado en esta pantalla: dice si se respondió algo mientras un envío viajaba */
/* el momento de cada resultado: siempre un milisegundo más tarde que el anterior, para que dos respuestas casi
   simultáneas no compartan fecha. Al combinar copias la fecha distingue un resultado de otro (merge.js) */
let lastT=0;
const stamp=()=>lastT=Math.max(Date.now(),lastT+1);

/* lo que se guarda, en el navegador y en la nube, es siempre este mismo objeto */
function snap(){ return {lvl:S.lvl,mode:S.mode,lang:S.lang,theme:S.theme,mem:S.mem,rec:S.rec,
  log:S.log.slice(-100),best:S.best,last:S.last,legacy:S.legacy,fails:S.fails||[],res:S.res||null,brk:S.brk||null,own:S.own||null,rst:S.rst||0}; }
function save(){ syNdx++; try{ localStorage.setItem(STORE6,JSON.stringify(snap())); }catch(e){} syDirty(); }
function load(){
  let raw=null,mig=false;
  try{ raw=localStorage.getItem(STORE6); }catch(e){}
  if(!raw){ mig=true; try{ raw=localStorage.getItem(STORE5); }catch(e){} }
  if(raw){ try{ const d=JSON.parse(raw);
    ['lvl','mode','lang','theme','best'].forEach(k=>{ if(d[k]!==undefined) S[k]=d[k]; });
    S.mem=d.mem||{}; S.log=(d.log||[]).map(x=>{ const e={c:x.c?1:0,f:x.f?1:0}; if(+x.t>0) e.t=+x.t; return e; }); S.rec=d.rec||{};
    S.last=Object.assign({a1:-1,b1:-1},d.last||{}); S.legacy=Object.assign({a1:-1,b1:-1},d.legacy||{});
    S.fails=Array.isArray(d.fails)?d.fails:[]; S.res=d.res&&d.res.tot?d.res:null; S.brk=d.brk&&isFinite(d.brk.until)?d.brk:null; S.own=typeof d.own==='string'?d.own:null; S.rst=+d.rst||0;
    if(mig){ /* primera vez en v6: se hereda el progreso de la versión anterior */
      const up=d.up||{};
      if(up.a1!==undefined) S.legacy.a1=Math.max(0,+up.a1||0);
      if(up.b1!==undefined) S.legacy.b1=Math.max(0,+up.b1||0);
      (d.log||[]).forEach(x=>{ if(x.v===undefined||x.s===undefined) return; const k=x.v+'.'+x.s,a=S.rec[k]||(S.rec[k]=[]); a.push({c:x.c?1:0,f:x.f?1:0}); if(a.length>30) a.shift(); });
    }
  }catch(e){} }
  tidyMem();
  if(!DB[S.lvl]||!lvUnlocked(S.lvl)) S.lvl='a1';
  if(LANGS.indexOf(S.lang)<0) S.lang='es';
  if(S.mode!=='hard') S.mode='easy';
  if(S.theme!=='light') S.theme='dark';
}
/* Las cajas se arreglan al cargar y cada vez que llega avance combinado de la nube */
function tidyMem(){
  const now=Date.now();
  Object.keys(S.mem).forEach(id=>{ const m=S.mem[id]; if(!m||typeof m!=='object'){ delete S.mem[id]; return; }
    if(m.d===null||m.d===undefined||!isFinite(m.d)){ m.d=now+7*DAY; if(m.b>4) m.b=4; }
    m.b=+m.b||0; m.x=+m.x||0; m.r=+m.r||0; m.s=+m.s||0; m.t=+m.t||0; });
  Object.keys(S.rec).forEach(k=>{ if(!Array.isArray(S.rec[k])) delete S.rec[k]; else if(S.rec[k].length>30) S.rec[k]=S.rec[k].slice(-30); });
}

/* ══════════════════════════════════════════════════════════
   MEDIDAS POR LECCIÓN
   Aprendido = acertado al menos una vez · Firme = caja ≥2 · Consolidado = caja 4.
   «Por reforzar» = con un fallo o una respuesta con dudas sin resolver.
   Afianzado = caja ≥3 (acertada escribiendo). Estrellas: ★ superada · ★★ 80 % firme · ★★★ todo afianzado
   escribiendo y nada por reforzar.
   Se supera la lección con ≥80 % aprendido y ≥80 % de aciertos en las últimas
   respuestas. El historial se guarda por lección: el progreso no retrocede.
   ══════════════════════════════════════════════════════════ */
function info(v,i){
  const its=LES[v][i].items,now=Date.now(); let lrn=0,fir=0,con=0,afz=0,du=0,fail=0,slow=0,seen=0,nx=Infinity,wr=0;
  its.forEach(o=>{ const m=S.mem[o.id]; if(!m) return; seen++;
    if(m.b>=1) lrn++; if(m.b>=2) fir++; if(m.b>=3) afz++; if(m.b>=4) con++; if(m.x) fail++; if(m.s) slow++; if(m.d<=now) du++; else nx=Math.min(nx,m.d-now);
    /* se puede afianzar escribiendo ya: está firme, sin fallo ni duda, no le toca todavía y se escribe (no es elección ni clasificación) */
    if(m.b===2&&!m.x&&!m.s&&m.d>now&&o.it.k!=='pick'&&o.it.k!=='sort') wr++; });
  const r=(S.rec[v+'.'+i]||[]).slice(-30),n=r.length,ok=r.filter(x=>x.c).length,tot=its.length||1,lp=Math.round(lrn/tot*100),A=pct(ok,n);
  const pass=lp>=80&&n>=Math.min(8,tot)&&A>=80;
  const fx=fail+slow,firm=fir/tot;
  const deep=afz/tot,stars=!pass?0:deep>=1&&fx===0?3:firm>=.8?2:1;   // superada · 80 % firme · todo afianzado escribiendo y nada por reforzar
  return {tot,seen,du,fail,slow,fx,nx,n,A,F:pct(r.filter(x=>x.c&&x.f).length,ok),lp,fp:Math.round(fir/tot*100),cp:Math.round(con/tot*100),dp:Math.round(deep*100),wr,wait:tot-afz-wr,pass,stars,firm,deep,
    weak:fx>0};
}
const allInfo=v=>LES[v].map((_,i)=>info(v,i));
/* La que sigue: ninguna lección está cerrada, así que se puede entrar por cualquiera y «¡Continuar!»
   marca la primera no superada en el orden del camino (primero la rama donde está, luego el tronco,
   luego el resto). Así saltar a otra lección no rompe la continuidad */
function nextLesson(v,SI){
  const A=LES[v],L=S.last[v],st=L>=0&&A[L]?A[L].s:0,tr=TREE[v].trunk,order=[];
  A.forEach((x,i)=>{ if(x.s===st&&i>L) order.push(i); });   // sigue por la rama actual
  A.forEach((x,i)=>{ if(x.s===tr) order.push(i); });        // luego el tronco
  A.forEach((x,i)=>{ if(x.s!==st&&x.s!==tr) order.push(i); });
  for(const i of order) if(!SI[i].pass) return i;
  return -1;
}
const passedSet=v=>allInfo(v).map((x,i)=>x.pass?i:-1).filter(i=>i>=0);

/* ══════════════════════════════════════════════════════════
   CAJAS DE MEMORIA (repaso espaciado)
   Caja 0 nueva · 1 aprendida · 2 firme · 3 afianzada · 4 consolidada.
   Sube con un acierto cuando ya tocaba repasar; baja con un fallo. En modo
   Opciones, lo que no es elección/classificación no pasa de la caja 2.
   Además de la caja, cada palabra recuerda si dejó un fallo (x) o una respuesta
   con dudas (s) sin resolver: eso es lo que hay que reforzar. t = última vez vista.
   ══════════════════════════════════════════════════════════ */
const IV=[0,7*MIN,1*DAY,3*DAY,7*DAY],TOP=[7*DAY,14*DAY,30*DAY,60*DAY],BRK=IV[1];   // BRK: primer repaso = descanso de tomate
const THR={fill:12000,pick:8000,sort:8000,ask:25000,fix:18000};   // tiempo-límite (ms) para considerar fluida la respuesta
const RT_MAX=2,RT_GAP=3;   // lo que falla vuelve como mucho 2 veces por sesión y nunca pegado a su intento anterior
function grade(q,good,dt){
  const id=q.id; if(id.indexOf('exam.')===0) return null;
  const m=S.mem[id]||(S.mem[id]={b:0,d:0,n:0,x:0,r:0,s:0,t:0}),now=Date.now(),o=ofId(id),lim=THR[q.k]||1e4,
    fast=good&&dt<=lim,slow=good&&dt>lim*2&&dt<=lim*20;      // el doble de lenta = con dudas; irse de la pantalla no cuenta
  if(o){ const k=o.v+'.'+o.i,a=S.rec[k]||(S.rec[k]=[]),e={c:good?1:0,f:fast?1:0,t:stamp()}; a.push(e); if(a.length>30) a.shift();
    S.log.push({c:e.c,f:e.f,t:e.t}); if(S.log.length>100) S.log.shift(); }
  m.n++; m.t=now;
  const g={fast,slow,from:m.b,to:m.b,promoted:false,demoted:false,capped:false,top:false,next:m.d};
  if(good){ m.x=0; m.s=slow?1:0;
    if(m.b===0||now>=m.d||(g.written=S.mode==='hard'&&m.b===2&&!slow&&q.k!=='pick'&&q.k!=='sort')){   // tocaba repasar: sube de caja; lo firme se afianza escribiéndolo
      const cap=S.mode==='easy'&&q.k!=='pick'&&q.k!=='sort'?2:4;
      if(m.b<cap){ m.b++; m.d=now+IV[m.b]; g.promoted=true; }
      else if(m.b<4){ m.d=now+IV[3]; g.capped=true; }        // en Opciones no pasa de la caja 2
      else { m.r=Math.min(3,m.r+1); m.d=now+TOP[m.r]; g.top=true; }
    }
  } else { m.x=1; m.s=0; g.demoted=m.b>0; m.b=m.b>=3?m.b-2:0; m.d=now; m.r=0; }
  g.to=m.b; g.next=m.d-now; return g;
}

/* ══════════════════════════════════════════════════════════
   SESIONES
   Toda sesión lleva tres grupos, que se ven en pantalla:
   · Refuerzo (fx): palabras que dejaron un fallo o una respuesta con dudas sin resolver,
     de esta lección o de cualquier otra. Van primero.
   · Repaso (rv): lo ya aprendido que vuelve: porque le toca por su caja (rev = de la
     lección, pr = de otras lecciones) o porque la espiral lo trae aunque aún no le toque
     (sp = de otras lecciones, own = de la propia, para rematar una lección no superada).
   · Nuevo (nw): lo que se estrena.
   Dentro de la sesión, lo fallado o lo acertado con dudas vuelve unas preguntas más
   adelante (hasta RT_MAX veces), hasta que sale bien.
   ══════════════════════════════════════════════════════════ */
const ofId=id=>{ const p=id.split('.'); return OF[p[0]+'.'+p[1]+'.'+p[2]]; };
const isDue=id=>{ const m=S.mem[id]; return !m||m.d<=Date.now(); };
/* Título tal como se ve: el de la tabla LTT (lo que se estudia, con las formas rusas). Para el HTML el ruso va
   aislado (<bdi>), así en árabe conserva su orden y su puntuación dentro del texto de derecha a izquierda.
   lName es texto sin etiquetas (atributos title y avisos); lNameH lleva el HTML. */
const lt=(v,i)=>{ const l=LES[v][i]; return l.dt?l.dt[li()]:tr(l.title); };
const ltH=(v,i)=>T(lt(v,i)).replace(/\(?-?[\u0400-\u04FF](?:[^\u0041-\u007A\u00C0-\u024F\u0590-\u08FF<>]*[\u0400-\u04FF][?!…»]*)?\)?/g,m=>'<bdi>'+m+'</bdi>');
const lName=(v,i)=>tn(LES[v][i].cid)+' · '+lt(v,i);
const lNameH=(v,i)=>T(tn(LES[v][i].cid))+' · '+ltH(v,i);
function dueOf(v,j){ return LES[v][j].items.filter(o=>S.mem[o.id]&&isDue(o.id))
  .sort((a,b)=>(S.mem[b.id].x-S.mem[a.id].x)||(S.mem[a.id].b-S.mem[b.id].b)); }
/* Las lecciones que alimentan una sesión: todas las de los niveles anteriores y todas las del
   nivel actual (la propia solo si withCur), de la más cercana a la más lejana. Así la espiral sigue
   al cambiar de nivel y no deja fuera lo visto en otra rama. */
function pool(v,i,withCur){ const out=[];
  LVS.slice(0,LVS.findIndex(o=>o.k===v)).forEach(o=>LES[o.k].forEach((_,j)=>out.push([o.k,j])));
  const idx=LES[v].map((_,j)=>j).filter(j=>withCur||j!==i);
  idx.sort((a,b)=>Math.abs(a-i)-Math.abs(b-i)); idx.forEach(j=>out.push([v,j])); return out; }
/* Repasos pendientes y próximo vencimiento en todo el nivel */
function dueIn(v,last){ let due=0,nx=Infinity; pool(v,last,last>=0).forEach(p=>{ const x=info(p[0],p[1]); due+=x.du; nx=Math.min(nx,x.nx); }); return {due,nx}; }
const inA=(a,o)=>a.some(x=>x.id===o.id);
/* De varias listas, una por vuelta: reparte las preguntas entre todas las lecciones */
const roundRobin=(by,max)=>{ const out=[]; for(let k=0;out.length<max&&by.some(a=>a[k]);k++) by.forEach(a=>{ if(a[k]&&out.length<max) out.push(a[k]); }); return out; };
/* Repasos pendientes de otras lecciones, los fallos antes */
function prior(v,i,max){ const by=pool(v,i,false).map(p=>dueOf(p[0],p[1])).filter(a=>a.length);
  by.sort((a,b)=>(S.mem[b[0].id].x-S.mem[a[0].id].x)||(S.mem[a[0].id].b-S.mem[b[0].id].b)); return roundRobin(by,max); }
/* Refuerzo pendiente: palabras con un fallo (x) o con dudas (s) sin resolver, de cualquier lección.
   La lección propia y las más cercanas van antes; dentro de cada una, los fallos antes que las dudas. */
function flagged(v,i,max){ const by=pool(v,i,true).map(p=>LES[p[0]][p[1]].items.filter(o=>{ const m=S.mem[o.id]; return m&&(m.x||m.s); })
    .sort((a,b)=>S.mem[b.id].x-S.mem[a.id].x||S.mem[a.id].b-S.mem[b.id].b)).filter(a=>a.length); return roundRobin(by,max); }
/* Espiral: aunque todavía no le toque, cada sesión trae un poco de lo ya aprendido en otras lecciones
   (las más cercanas primero, y de cada una lo más próximo a tocar repaso). Así lo visto no se enfría. */
function spiral(v,i,max,skip){ if(max<=0) return [];
  const by=pool(v,i,false).map(p=>LES[p[0]][p[1]].items.filter(o=>{ const m=S.mem[o.id]; return m&&m.b>=1&&!m.x&&!m.s&&m.d>Date.now()&&!inA(skip,o); })
    .sort((a,b)=>S.mem[a.id].d-S.mem[b.id].d)).filter(a=>a.length); return roundRobin(by,max); }
/* Qué lleva la sesión de una lección:
   fx = refuerzo pendiente (hasta 8) · rev = repasos de la propia lección (hasta 8; 16 si ya no le quedan palabras nuevas) · pr = repasos pendientes de
   otras lecciones (hasta 8) · sp = espiral (hasta 4 contando pr) · nw = nuevo (12 palabras: una lección típica
   se estrena en una sesión; menos si toca mucho repaso) · own = repaso adelantado de la propia lección cuando
   no queda otra cosa y sigue sin superarse (para rematarla) · wr = afianzar escribiendo: lo firme que aún no se
   escribió bien, en modo Escribir y sin palabras nuevas pendientes (el paso final de la ★★★).
   Con mucho repaso atrasado (más de BACKLOG pendientes de antes) la sesión se dedica a él: hasta 30 y nada nuevo. */
const BACKLOG=16;
function planLes(v,i){ const its=LES[v][i].items,x=info(v,i),fresh=its.filter(o=>!S.mem[o.id]),fx=flagged(v,i,8),
    rev=dueOf(v,i).filter(o=>!inA(fx,o)).slice(0,fresh.length?8:16),pend=prior(v,i,999).filter(o=>!inA(fx,o)&&!inA(rev,o)),late=pend.length>BACKLOG,
    pr=pend.slice(0,late?Math.max(0,30-rev.length-fx.length):8),
    sp=late?[]:spiral(v,i,Math.max(0,Math.min(4,pr.length+2)-pr.length),fx.concat(rev,pr)),
    nw=late?[]:its.filter(o=>!S.mem[o.id]).slice(0,rev.length>=8?6:pr.length+sp.length>=6?10:12),
    own=late||x.pass||nw.length||rev.length?[]:its.filter(o=>{ const m=S.mem[o.id]; return m&&m.b>=1&&!m.x&&!m.s&&!inA(fx,o)&&!inA(rev,o); })
      .sort((a,b)=>S.mem[a.id].b-S.mem[b.id].b||S.mem[a.id].d-S.mem[b.id].d).slice(0,10),
    /* afianzar escribiendo: en modo Escribir, lo que ya está firme y todavía no se escribió bien vuelve aunque no
       le toque (hasta 6, al final de la sesión) cuando la lección ya no tiene palabras nuevas: es el paso de la ★★★ */
    wr=S.mode==='hard'&&!late&&!fresh.length?its.filter(o=>{ const m=S.mem[o.id]; return m&&m.b===2&&!m.x&&!m.s&&m.d>Date.now()&&o.it.k!=='pick'&&o.it.k!=='sort'&&!inA(fx,o)&&!inA(rev,o)&&!inA(own,o); }).slice(0,6):[];
  return {fx,rev,pr,sp,nw,own,wr,pend:pend.length+rev.length}; }
/* ¿Hay sesión que hacer ya? La espiral sola no cuenta: es acompañamiento, no tarea (la propia lección, sí). */
const hasNow=p=>!!p&&p.nw.length+p.fx.length+p.rev.length+p.pr.length+p.own.length+p.wr.length>0;
/* Grupo de cada pregunta al entrar en la sesión: nueva (nunca vista), refuerzo (con fallo o dudas pendientes) o repaso */
const sgOf=o=>{ const m=S.mem[o.id]; return !m?'nw':(m.x||m.s)?'fx':'rv'; };
/* El título de cada pregunta se calcula al dibujar (así cambia con el idioma):
   exam = examen · ft = título del ejercicio en práctica libre · lv/li = lección de origen */
/* Nunca dos opciones que se lean igual: la clave compara como el corrector y, además, sin distinguir
   ё/е («нем» junto a «нём» es la respuesta repetida). Los datos ya vienen limpios; esto es la red. */
const optKey=s=>norm(String(s)).replace(/\u0308/g,'');
/* Respuesta con varias partes («а;б»): el ítem tiene dos huecos y sus trampas son partes sueltas,
   así que no se ofrecen como opciones: siempre se escribe. */
const multi=s=>String(s||'').includes(';');
function mkQ(arr,v,cur){ return arr.map(o=>{ const it=o.it,m=S.mem[o.id]; let opts=null,cols=null;
  if(it.k==='sort'){ const p=o.id.split('.'),e=DB[p[0]].cases[p[1]].ex[+p[2]]; cols=(e&&e.cols)||[]; opts=cols.map((c,i)=>({txt:c,val:i})); }
  else if(!multi(it.answer)&&(it.k==='pick'||S.mode==='easy')){ const seen=new Set([optKey(it.answer)]);
    opts=shuffle([it.answer,...it.traps.filter(x=>{ const k=optKey(x); if(seen.has(k)) return false; seen.add(k); return true; })]);
    opts=opts.length>1?opts.map(x=>({txt:x,val:x})):null; }   // sin ningún distractor → se escribe
  const exam=o.id.indexOf('exam.')===0;
  return Object.assign({},it,{id:o.id,opts,cols,exam,lv:o.v||v,li:o.i===undefined?-1:o.i,curLes:o.i===cur,ft:o.ft||'',src:o,
    sg:exam?'':o.wr?'wr':sgOf(o),ret:0,retWhy:'',was:m?{x:!!m.x,s:!!m.s,ago:m.t?Date.now()-m.t:0}:null}); }); }
function begin(arr,v,cur,mix){
  S.q=mkQ(arr,v,cur); if(!S.q.length) return toast(U('noneDue','—'));
  S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.fails=[]; S.b1=0; S.b1at=0; S.sessUp=0; S.sessDn=0; S.mix=!!mix; S.exam=false; S.free=null;
  /* refuerzo dentro de la sesión: lo que vuelve (rt), cuántas veces ha vuelto cada palabra (rtN), lo corregido (fixed),
     el reparto de la sesión (comp) y las preguntas de relleno para no ver una palabra pegada a su intento (fill) */
  S.rt=[]; S.rtN={}; S.fixed=[]; S.wrong={}; S.comp={fx:0,rv:0,nw:0,wr:0};
  S.q.forEach(q=>{ if(q.sg) S.comp[q.sg==='nw'?'nw':q.sg==='fx'?'fx':q.sg==='wr'?'wr':'rv']++; });
  S.fill=cur>=0?spiral(v,cur,10,arr):[];
  S.cur=cur>=0?{v,i:cur}:null; S.pass0=passedSet(v);
  if(cur>=0){ S.last[v]=cur; S.lesI=cur; } go('practice'); }
/* Nada pendiente: si lo próximo vence enseguida (como mucho, un descanso) se abre el descanso con cuenta atrás */
const none=(x,kind,i)=>x<=BRK&&isFinite(x)?startBreak(Date.now()+Math.max(0,x),kind,i):toast(U('noneDue',fmt(x)));
function startLes(i){ const v=S.lvl,A=LES[v]; if(!A||!A[i]) return;
  /* primero lo que hay que reforzar (como mucho 4 seguidas); el resto, mezclado */
  const p=planLes(v,i),lead=p.fx.slice(0,4),rest=p.fx.slice(4).concat(p.rev,p.pr,p.sp,p.own,p.nw);
  if(!lead.length&&!rest.length&&!p.wr.length) return none(dueIn(v,i).nx,'les',i);
  begin(lead.concat(shuffle(rest),p.wr.map(o=>Object.assign({},o,{wr:1}))),v,i); }
/* La técnica final de la ★★★: se pasa a Escribir y se afianza lo firme de la lección */
function startWriting(i){ setMode('hard'); startLes(i); }
function startMix(){ const v=S.lvl,A=LES[v],a=prior(v,A.length,30);
  if(!a.length) return none(dueIn(v,-1).nx,'mix');
  begin(shuffle(a),v,-1,true); }
/* Práctica libre de un ejercicio entero (desde la lección o desde Ejercicios) */
function startEx(ei){ const v=S.lvl,cid=S.cid,e=DB[v].cases[cid]&&DB[v].cases[cid].ex[ei]; if(!e) return go('lib');
  const items=e.items.map((it,k)=>({it,id:v+'.'+cid+'.'+ei+'.'+k}));
  S.q=mkQ(items,v,-1); S.q.forEach(q=>{ q.ft=e.t; }); S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.fails=[]; S.b1=0; S.b1at=0; S.sessUp=0; S.sessDn=0; S.mix=true; S.exam=false;
  S.rt=[]; S.rtN={}; S.fixed=[]; S.wrong={}; S.comp=null; S.fill=[];
  S.cur=null; S.free={v,cid,ei}; S.pass0=passedSet(v); go('practice'); }
function startExam(){ S.q=shuffle(mkQ(EXAM.items.map((it,k)=>({it,id:'exam.'+k})),S.lvl,-1)).slice(0,25);
  S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.fails=[]; S.b1=0; S.b1at=0; S.sessUp=0; S.sessDn=0; S.rt=[]; S.rtN={}; S.fixed=[]; S.wrong={}; S.comp=null; S.fill=[]; S.mix=true; S.exam=true; S.cur=null; S.free=null; go('practice'); }

/* ══════════════════════════════════════════════════════════
   NAVEGACIÓN Y CABECERA
   ══════════════════════════════════════════════════════════ */
function go(w,arg){ clearInterval(brkT); S.view=w; S.jump=w==='home'; document.body.classList.remove('hstuck'); if(arg!==undefined) S.cid=arg; render(); window.scrollTo(0,0); }
function setLevel(l){ if(!lvUnlocked(l)){ const p=LVS[LVS.findIndex(o=>o.k===l)-1];
    return toast(U('lvLocked',lvName(p.k),LES[p.k].filter((_,i)=>!info(p.k,i).pass).length),4200); }
  S.lvl=l; save(); go('home'); }
function setMode(m){ S.mode=m; save(); render(); }
function setTheme(th){ S.theme=th; save(); render(); }
function toggleTheme(){ setTheme(S.theme==='dark'?'light':'dark'); }
/* cualquier lección se puede abrir, superada o no, empezada o no: el orden es una sugerencia */
function openLes(i){ const v=S.lvl; if(i<0||!LES[v][i]) return; S.lesI=i; S.last[v]=i; go('lesson'); }
/* al pasar por encima de una lección se iluminan aquellas en las que se apoya */
function hl(i,on){ reqs(S.lvl,i).forEach(k=>{ const n=document.querySelector('.nd[data-n="'+k+'"]'); if(n) n.classList.toggle('src',!!on); }); }
function syncTop(){
  document.body.dataset.theme=S.theme;
  document.documentElement.dir=S.lang==='ar'?'rtl':'ltr'; document.documentElement.lang=S.lang; document.title=U('docTitle');
  const on={home:'home',lesson:'home',practice:'home',result:'home',lib:'lib',case:'lib',theory:'theory',exam:'exam'}[S.view]||'home';
  document.querySelectorAll('#nav button').forEach(b=>{ b.classList.toggle('on',b.dataset.n===on); b.textContent=U('nav_'+b.dataset.n); });
  document.querySelectorAll('#modeSeg button').forEach(b=>{ b.classList.toggle('on',b.dataset.m===S.mode); b.textContent=t(b.dataset.m==='easy'?'mode_easy':'mode_hard'); });
  /* idioma y tema viven en la barra: el botón de idioma abre su menú y el de tema muestra a cuál se cambia */
  $('#langBtn').innerHTML='<span class="ic">\ud83c\udf10</span><span class="cd">'+S.lang.toUpperCase()+'</span>'; $('#langBtn').title=U('setLang');
  langRows('#langPop');
  $('#themeBtn').textContent=S.theme==='dark'?'\u2600\ufe0f':'\ud83c\udf19'; $('#themeBtn').title=U(S.theme==='dark'?'toLight':'toDark');
  $('#gear').title=U('set');
  document.querySelectorAll('#themeSeg button').forEach(b=>{ b.classList.toggle('on',b.dataset.th===S.theme); b.textContent=(b.dataset.th==='dark'?'\ud83c\udf19 ':'\u2600\ufe0f ')+U(b.dataset.th==='dark'?'themeDark':'themeLight'); });
  $('#lbM').textContent=U('setMode'); $('#lbT').textContent=U('setTheme');
  $('#tipM').textContent=U(S.mode==='easy'?'modeOpt':'modeTyp'); $('#resetBtn').textContent=U('reset');
  syTop();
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
   MAPA DEL NIVEL (SVG)
   Un solo camino que va de un lado a otro, capítulo a capítulo (tronco → ramas →
   copa), con un nodo grande por lección y su título al lado: todas se pueden abrir;
   la que sigue lleva «¡Continuar!», las superadas la ✓ y sus estrellas, las empezadas
   van señaladas y las que faltan quedan neutras.
   Se lee de arriba abajo, sin leyenda.
   ══════════════════════════════════════════════════════════ */
const LICO={form:'\ud83d\udcdd',use:'\ud83e\udde9',adj:'\ud83c\udfa8',pro:'\ud83d\udc65',prod:'\u2753',rev:'\ud83d\udd04'};
function mapSVG(v,SI,up){
  const A=LES[v],t=TREE[v],C=window.innerWidth<700?{W:380,N:64,P:112,X:[50,330],L:196,PAD:48}:{W:760,N:88,P:118,X:[96,664],L:300,PAD:52},f=n=>Math.round(n*10)/10;
  /* superada (done) · la que sigue (now) · empezada (open) · sin empezar, disponible (avail) */
  const stOf=i=>SI[i].pass?'done':i===up?'now':SI[i].seen?'open':'avail';
  /* «¡Empieza aquí!» solo con el nivel sin empezar; después, aunque la lección sea nueva, es «¡Continuar!» */
  const fresh=SI.every(y=>!y.seen);
  let y=0,road='',cas='',fo='',prev=null,k=0;
  A.forEach((l,i)=>{
    /* capítulo: una tarjeta ancha al empezar cada caso; el camino pasa por debajo.
       Completado (done), empezado (open) o sin empezar (sin realce) */
    if(l.j===0){ if(k) y+=52;
      const ids=A.map((x,q)=>x.s===l.s?q:-1).filter(q=>q>=0),dn=ids.filter(q=>SI[q].pass).length,st=dn>=ids.length?'done':ids.some(q=>SI[q].seen)?'open':'';
      fo+='<foreignObject x="14" y="'+f(y)+'" width="'+(C.W-28)+'" height="92"><div class="chb'+(st?' st-'+st:'')+'"><span class="em">'+THEORY[l.cid].em+'</span><div class="t"><b>'+T(tn(l.cid))+'</b><span>'+T(U(l.s===t.trunk?'trunk':l.s===t.crown?'crown':'branch'))+' \u00b7 '+dn+'/'+ids.length+'</span><div class="bar"><i style="width:'+pct(dn,ids.length)+'%"></i></div></div></div></foreignObject>';
      y+=108; }
    /* en los idiomas de derecha a izquierda el camino empieza por la derecha */
    const r=(k%2===1)!==(document.documentElement.dir==='rtl'),cx=C.X[r?1:0],cy=y+C.PAD+C.N/2,st=stOf(i),x=SI[i],lay=l.s===t.crown?'rev':l.layer; k++;
    if(prev){ const my=f((prev[1]+cy)/2),d='M'+prev[0]+' '+prev[1]+' C'+prev[0]+' '+my+' '+cx+' '+my+' '+cx+' '+cy;
      cas+='<path d="'+d+'" class="rd cas"/>'; road+='<path d="'+d+'" class="rd '+(st==='done'||st==='now'?'on':'mid')+'"/>'; }
    prev=[cx,cy];
    const sub=x.pass?'<span class="stars">'+'\u2605'.repeat(x.stars)+'\u2606'.repeat(3-x.stars)+'</span>':x.seen?'<span class="lp">'+x.lp+' %</span>':'',
      chk=st==='done'?(x.weak?'!':x.stars>=3?'\u2605':'\u2713'):'',
      /* el aviso de cada nodo dice cómo va y en qué lecciones se apoya (la continuidad del camino);
         la primera lección de la copa se apoya en todo, así que se resume */
      base=reqs(v,i),
      on=l.s===t.crown&&l.j===0&&t.trunk>=0?U('trunkDone')+' + '+U('branchesDone',t.branches.length):base.slice(0,3).map(q=>lName(v,q)).join(' \u00b7 ')+(base.length>3?' +'+(base.length-3):''),
      tip='title="'+T(lName(v,i)+(x.seen?' \u00b7 '+U('learned')+' '+x.lp+'% \u00b7 '+U('solid')+' '+x.fp+'%':'')+(base.length?' \u00b7 '+U('buildsOn',on):''))+'" onclick="openLes('+i+')"';
    /* una fila: el nodo en su columna y el título entre las dos columnas */
    fo+='<foreignObject x="0" y="'+f(y)+'" width="'+C.W+'" height="'+(C.PAD*2+C.N)+'"><div class="ndw" style="--n:'+C.N+'px">'
      +'<div class="nbx" style="left:'+(cx-C.N/2)+'px;top:'+C.PAD+'px">'
      +(st==='now'?'<div class="bub">'+U(fresh?'startGo':'goOn')+'</div>':'')
      +'<button type="button" class="nd '+st+(x.weak?' wk':'')+(st==='done'&&x.stars>=3?' gold':'')+'" data-n="'+i+'" '+tip+' onmouseenter="hl('+i+',1)" onmouseleave="hl('+i+',0)"><span class="ic">'+LICO[lay]+'</span><span class="chk">'+chk+'</span></button></div>'
      +'<div class="nl '+(r?'sr':'sl')+'" style="left:'+(r?cx-C.N/2-14-C.L:cx+C.N/2+14)+'px;top:'+C.PAD+'px;width:'+C.L+'px;height:'+C.N+'px" '+tip+'><b>'+ltH(v,i)+'</b>'+sub+'</div></div></foreignObject>';
    y+=C.P;
  });
  return '<svg class="mapsvg'+(C.W<400?' narrow':'')+'" viewBox="0 0 '+C.W+' '+f(y-C.P+C.PAD*2+C.N+8)+'" role="img" aria-label="'+T(U('hTitle'))+'">'+cas+road+fo+'</svg>';
}

function where(v,l){ const t=TREE[v];
  return l.s===t.trunk?U('ofTrunk',l.j+1,l.m):l.s===t.crown?U('ofCrown',l.j+1,l.m):U('ofBranch',t.branches.indexOf(l.s)+1,t.branches.length,l.j+1,l.m); }

/* ══════════════════════════════════════════════════════════
   INICIO: cabecera del nivel + mapa
   Arriba, la cabecera dice dónde estás (nivel y progreso) y qué sigue; debajo, el
   camino se recorre de arriba abajo; al lado, cómo vas.
   ══════════════════════════════════════════════════════════ */
function renderHome(){
  const v=S.lvl,A=LES[v]; if(!A) return;
  const SI=allInfo(v),up=nextLesson(v,SI);
  const doneN=SI.filter(x=>x.pass).length,fresh=SI.every(x=>!x.seen),k=LVS.findIndex(o=>o.k===v),nxt=LVS[k+1],pc=pct(doneN,A.length),
    tot=SI.reduce((a,x)=>a+x.tot,0)||1,lrn=Math.round(SI.reduce((a,x)=>a+x.lp*x.tot,0)/tot),fir=Math.round(SI.reduce((a,x)=>a+x.fp*x.tot,0)/tot),
    stars=SI.reduce((a,x)=>a+x.stars,0),d=dueIn(v,-1),fails=SI.reduce((a,x)=>a+x.fx,0);

  /* qué sigue: la próxima lección con lo que lleva su sesión o, con el nivel completo, el nivel siguiente */
  let nx,ses='';
  if(up>=0){ const l=A[up],x=SI[up],p=planLes(v,up),nxx=dueIn(v,up).nx;
    if(!hasNow(p)) ses=nxx<=BRK?'<button class="btn" onclick="startBreak(Date.now()+'+nxx+',\'les\','+up+')">\ud83c\udf45 '+U('brkT')+' \u00b7 '+mmss(nxx)+'</button>':U('noneDue',fmt(nxx));
    else ses='<span class="pl">'+U('sesPlan')+'</span>'+compN(p.fx.length,p.rev.length+p.pr.length+p.sp.length+p.own.length,p.nw.length,p.wr.length);
    nx='<div class="kick">'+U(fresh?'startHere':'nextUp')+'</div><h2>'+ltH(v,up)+'</h2><p>'+T(tn(l.cid)+' \u00b7 '+where(v,l))+'</p><div class="sess cstrip">'+ses+'</div><div class="btns"><button class="btn pri big" onclick="openLes('+up+')">\u25b6 '+(x.seen?U('cont'):U('begin'))+'</button></div>'; }
  else nx='<div class="kick">'+U('nextUp')+'</div><h2>'+(nxt?nxt.n+' \u00b7 '+U(nxt.u):U('allDone'))+'</h2><p>'+(nxt?U('lvDone'):U('allDoneD'))+'</p><div class="btns">'
      +(nxt?'<button class="btn pri big" onclick="setLevel(\''+nxt.k+'\')">'+U('cont')+' \u203a</button>':'')
      +(d.due?'<button class="btn big'+(nxt?'':' pri')+'" onclick="startMix()">\ud83d\udd01 '+U('revDay',d.due)+'</button>':'<button class="btn big" disabled>'+U('allUp')+'</button>')+'</div>'
      +(d.due?'':'<div class="sess">'+U('noneDue',fmt(d.nx))+'</div>');

  /* los niveles no se eligen: se abren en orden al completar el anterior; la lista va en «Cómo vas» */
  const lvSteps=LVS.map((o,q)=>{ const un=lvUnlocked(o.k),done=levelDone(o.k),here=o.k===v;
    return '<button class="lvst '+(here?'on':done?'done':un?'open':'lock')+'" onclick="setLevel(\''+o.k+'\')"><b>'+(q+1)+'</b><span>'+o.n+'</span><i>'+(done?'\u2713':here?'\u25cf':un?'\u25cb':'\ud83d\udd12')+'</i></button>'; }).join('');
  const head='<div class="lh"><div class="lh-top"><div><div class="lh-kick">'+U('lvlN',k+1)+'</div><h1>'+LVS[k].n+' \u00b7 '+U(LVS[k].u)+'</h1></div><button class="lhb" onclick="guide(1)">\ud83d\udcda '+U('guide')+'</button></div>'
    +'<div class="lh-bar"><i style="width:'+pc+'%"></i></div><div class="lh-meta"><span>'+U('brkLessons',doneN,A.length)+'</span><b>'+pc+' %</b></div><div class="lh-next">'+nx+'</div></div>';
  /* barra fina que se queda fija al bajar por el camino: nivel, progreso y seguir */
  const mini='<div class="lhm"><span class="t"><b>'+U('lvlN',k+1)+'</b>'+LVS[k].n+'</span><span class="bar"><i style="width:'+pc+'%"></i></span><b class="pc">'+pc+' %</b>'
    +(up>=0?'<button class="btn pri" onclick="openLes('+up+')">\u25b6 '+U('cont')+'</button>':nxt?'<button class="btn pri" onclick="setLevel(\''+nxt.k+'\')">'+U('cont')+' \u203a</button>':d.due?'<button class="btn pri" onclick="startMix()">\ud83d\udd01 '+U('revDay',d.due)+'</button>':'<button class="btn" disabled>'+U('allUp')+'</button>')+'</div>';
  const tile=(ic,v,l)=>'<div class="tile"><div class="v">'+(ic?'<span class="ti">'+ic+'</span>':'')+v+'</div><div class="l">'+l+'</div></div>';
  const side='<div class="side-in"><h3>'+U('brkHowT')+'</h3><div class="tiles">'+tile('\u2b50',stars,U('starsL'))+tile('\ud83d\udd25',S.best,U('streakL'))+tile('',lrn+' %',U('learned'))+tile('',fir+' %',U('solid'))+'</div>'
    +'<div class="srows"><div class="srow"><span>'+U('dueT')+'</span><b>'+d.due+'</b></div><div class="srow"><span>'+U('fxL')+'</span><b class="'+(fails?'bad':'')+'">'+fails+'</b></div></div>'
    +'<h3 class="lvh">'+U('levels')+'</h3><div class="lvls">'+lvSteps+'</div></div>';
  const step=(a,b)=>'<div class="step"><b>'+a+'</b><span>'+b+'</span></div>';

  app.innerHTML='<div class="hmap">'+head+mini+'<aside class="haside">'+side+'</aside><div class="map" id="map">'+mapSVG(v,SI,up)+'</div></div>'
    +'<div class="modal" id="guide" onclick="if(event.target===this)guide(0)"><div class="gcard"><button class="btn gx" onclick="guide(0)">\u2715</button><h3>'+U('how')+'</h3>'
    +'<div class="steps">'+step(U('s1'),U('s1d'))+step(U('s2'),U('s2d'))+step(U('s3'),U('s3d'))+step(U('s4'),U('s4d'))+'</div><p>'+U('howT')+'</p></div></div>';

  /* al llegar a la portada, si la lección actual no cabe en la primera pantalla, el camino se coloca a su altura */
  if(S.jump){ S.jump=false; const nd=app.querySelector('.nd[data-n="'+up+'"]');
    if(nd) setTimeout(()=>{ const b=nd.getBoundingClientRect(); if(b.bottom<70||b.top>innerHeight-60) nd.scrollIntoView({block:'center'}); },0); }
}
function guide(on){ const g=document.getElementById('guide'); if(g) g.classList.toggle('open',!!on); }

/* ══════════════════════════════════════════════════════════
   LECCIÓN: estado, un solo botón, teoría y ejercicios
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
  const SI=allInfo(v),x=SI[i],p=planLes(v,i),now=hasNow(p),nxx=dueIn(v,i).nx,nx=x.pass?nextLesson(v,SI):-1;
  /* el único botón principal: seguir con esta lección o, ya superada y sin nada pendiente, pasar a la
     que sigue en el camino. Si el próximo repaso cae enseguida, se ofrece al lado el descanso que lo espera */
  const tom=nxx<=BRK&&isFinite(nxx)?'<button class="btn big" onclick="startBreak(Date.now()+'+nxx+',\'les\','+i+')">\ud83c\udf45 '+U('brkT')+' \u00b7 '+mmss(nxx)+'</button>':'';
  /* lección superada sin la ★★★: si quedan palabras que se pueden afianzar escribiendo, se ofrece el paso final */
  write=x.pass&&x.stars<3&&x.wr>0&&S.mode!=='hard'?'<button class="btn big" onclick="startWriting('+i+')">\u270d\ufe0f '+U('wrBtn')+'</button>':'';
  let act;
  if(now) act='<button class="btn pri big" onclick="startLes('+i+')">\u25b6 '+(x.pass?(S.mode==='hard'&&p.wr.length&&!p.nw.length?U('wrBtn'):U('reviewW')):x.seen?U('cont'):U('begin'))+'</button>';
  else if(x.pass&&nx>=0) act='<button class="btn pri big" onclick="openLes('+nx+')">\u25b6 '+U('nextLes')+' \u203a</button>';
  else if(tom) act=tom;
  else act='<button class="btn big" disabled>'+U('noneDue',fmt(nxx))+'</button>';
  const rows=l.refs.map(e=>{ const ex=DB[v].cases[l.cid].ex[e],n=ex.items.length; let a=0,f=0,w=0;
    ex.items.forEach((_,k)=>{ const m=S.mem[v+'.'+l.cid+'.'+e+'.'+k]; if(m){ if(m.b>=1) a++; if(m.b>=2) f++; if(m.x) w++; } });
    return '<div class="exrow '+(a===n?'done':'')+'" onclick="S.cid=\''+l.cid+'\';startEx('+e+')"><div class="exnum">'+(a===n?'\u2713':e+1)+'</div><div class="t"><b>'+T(tr(ex.t))+'</b><span>'+U('learned')+' '+a+'/'+n+' \u00b7 '+U('solid')+' '+f+(w?' \u00b7 <span style="color:var(--no)">'+w+' '+U('toReinf')+'</span>':'')+'</span></div><div class="pill">'+pct(a,n)+'%</div></div>'; }).join('');
  const stars='<div class="lc-stars">'+[1,2,3].map(n=>'<span class="'+(x.stars>=n?'on':'')+'">\u2605</span>').join('')+'</div>',
    rules='<div class="rules">'+[1,2,3].map(n=>'<div class="rule '+(x.stars===n-1?'next':x.stars>=n?'on':'')+'"><b><span class="s">\u2605</span>'+U('star'+n)+'</b><span>'+U('rule'+n)+'</span></div>').join('')+'</div>',
    nb=(k,j)=>'<button class="btn" '+(j<0||j>=A.length?'disabled':'onclick="openLes('+j+')"')+'>'+U(k)+'</button>';
  app.innerHTML='<button class="back" onclick="go(\'home\')">'+U('back')+'</button>'
    +'<div class="lh lc"><div class="lh-top"><div><div class="lh-kick">'+U(x.pass?'star'+x.stars:x.seen?'stProg':'stNew')+'</div><h1>'+ltH(v,i)+'</h1><p>'+T(tn(l.cid)+' \u00b7 '+where(v,l))+'</p></div>'+stars+'</div>'
    +'<div class="lh-bar"><i style="width:'+Math.min(100,Math.round(x.lp/80*100))+'%"></i></div>'
    +'<div class="lh-meta"><span>'+U('solid')+' '+x.fp+' % \u00b7 '+U('deep')+' '+x.dp+' % \u00b7 '+U('fxL')+' '+x.fx+'</span><b>'+U('learned')+' '+x.lp+' %</b></div>'
    +(now?'<div class="cstrip"><span class="pl">'+U('sesPlan')+'</span>'+compN(p.fx.length,p.rev.length+p.pr.length+p.sp.length+p.own.length,p.nw.length,p.wr.length)+'</div>':'')
    +'<div class="lc-act">'+act+(act!==tom?tom:'')+write+'<div class="mrow"><b>'+U('ansMode')+'</b><div class="seg"><button class="'+(S.mode==='easy'?'on':'')+'" onclick="setMode(\'easy\')">'+t('mode_easy')+'</button><button class="'+(S.mode==='hard'?'on':'')+'" onclick="setMode(\'hard\')">'+t('mode_hard')+'</button></div></div></div>'
    +'<div class="lc-tip">'+U(S.mode==='easy'?'modeOpt':'modeTyp')+'</div>'
    +'<div class="lc-miss">'+missTxt(x)+(!x.pass&&x.tot-x.seen>0?' '+(x.tot-x.seen===1?U('moreNw1'):U('moreNw',x.tot-x.seen)):'')+'</div></div>'
    +rules
    +'<details class="th lth"'+(x.seen?'':' open')+'><summary>'+U('thT')+'</summary>'
    +'<div class="note" style="margin-top:14px"><b>'+U('keyI')+'</b><br>'+KEY[l.cid][li()]+(EX[l.cid]?'<br><span class="ru">'+EX[l.cid]+'</span>':'')+'</div>'+thHTML(l.cid,l.th)
    +'<div style="margin-top:4px">'+(GRAM.indexOf(l.cid)>=0?'<button class="btn" onclick="S.thTab=\''+l.cid+'\';go(\'theory\')">\ud83d\udcd6 '+U('teoLink')+'</button>':'')+'</div></details>'
    +'<h3 style="margin:18px 0 8px">'+U('free')+'</h3><div class="exlist">'+rows+'</div>'
    +'<div class="lnav">'+nb('prev',i-1)+nb('next',i+1)+'</div>';
}

/* ══════════════════════════════════════════════════════════
   PRÁCTICA
   Arriba, qué sesión es y qué lleva; en cada pregunta, de qué grupo es (nueva, repaso,
   refuerzo u «otra vez»); tras responder, qué le ha pasado a esa palabra y si vuelve.
   ══════════════════════════════════════════════════════════ */
const chip=(k,n)=>n?'<span class="cs '+k+'">'+U(k==='fx'?'tagFx':k==='wr'?'tagWr':k==='rv'?'tagRv':'tagNw')+' <b>'+n+'</b></span>':'';
const compN=(fx,rv,nw,wr)=>chip('fx',fx)+chip('wr',wr)+chip('rv',rv)+chip('nw',nw);
const seenAgo=ms=>ms<MIN*1.5?U('justNow'):U('ago',fmt(ms));
/* Etiqueta de grupo de cada pregunta */
function qTag(q){ if(!q.sg) return ''; const w=q.was||{};
  if(q.ret) return '<span class="qt ag">'+U('tagRt')+'</span><span class="qd">'+U(q.retWhy==='slow'?'rtS':'rtX')+'</span>';
  if(q.sg==='wr') return '<span class="qt wr">'+U('tagWr')+'</span>';
  if(q.sg==='nw') return '<span class="qt nw">'+U('tagNw')+'</span>';
  if(q.sg==='fx') return '<span class="qt fx">'+U('tagFx')+'</span><span class="qd">'+U(w.x?'wasX':'wasS')+'</span>';
  if(q.sg==='sp') return '<span class="qt rv">'+U('tagSp')+'</span>';
  return '<span class="qt rv">'+U('tagRv')+'</span>'+(w.ago?'<span class="qd">'+seenAgo(w.ago)+'</span>':''); }
function renderPractice(){
  const q=S.q[S.qi]; if(!q) return go('result');
  const key=S.qi+':'+q.id; if(S.pk!==key){ S.qStartTime=Date.now(); S.pk=key; }
  const isInput=!q.opts,types={fill:t('type_fill'),pick:t('type_pick'),sort:t('type_sort'),ask:t('type_ask'),fix:t('type_fix')},
    hints={fill:t('hint_fill'),pick:t('hint_pick'),ask:t('hint_ask'),fix:t('hint_fix'),sort:t('hint_sort')},
    title=q.exam?t('exam_title'):q.ft?tr(q.ft):S.cur?lName(S.cur.v,S.cur.i):U('mixT'),
    from=q.li>=0&&!q.curLes&&!q.ft&&!q.exam?'<div class="qfrom">'+U('fromLes')+': <b>'+lNameH(q.lv,q.li)+'</b></div>':'',
    strip=S.comp&&!S.exam&&!S.free&&compN(S.comp.fx,S.comp.rv,S.comp.nw,S.comp.wr)?'<div class="cstrip">'+compN(S.comp.fx,S.comp.rv,S.comp.nw,S.comp.wr)
      +(S.rt.length?'<span class="cs rt">\ud83c\udfaf '+U('retPending',S.rt.length)+'</span>':'')+'</div>':'';
  const promptHtml=q.k==='sort'?'<div class="qtext ru">'+T(q.prompt)+'</div><div class="qhint">'+t('hint_sort')+'</div>'
    :'<div class="qtext ru">'+T(trPrompt(q.prompt)).replace(/___/g,'<span class="gap">&nbsp;</span>')+'</div>';
  app.innerHTML='<div class="pr"><button class="back" onclick="quit()">'+t('exit')+'</button>'
    +'<div class="pr-head"><div class="t"><b>'+(S.cur?lNameH(S.cur.v,S.cur.i):T(title))+'</b><span>'+t('item_of',{i:S.qi+1,n:S.q.length,ok:S.ok})+'</span></div>'
    +'<div class="pill" style="'+(S.streak>=5?'background:var(--ac);color:#fff':'')+'">\ud83d\udd25 '+S.streak+'</div></div>'
    +strip
    +'<div class="pr-bar"><i style="width:'+Math.round(S.qi/S.q.length*100)+'%"></i></div>'
    +'<div class="qcard" id="qc"><div class="qtags"><span class="qtag">'+types[q.k]+(S.mode==='hard'&&isInput?t('easy_mode'):'')+'</span>'+qTag(q)+'</div>'+from+promptHtml
    +'<div id="tx"></div>'
    +(isInput?'<div class="inp-wrap"><input class="inp" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+hints[q.k]+'\u2026"></div>'+(multi(q.answer)&&!q.exam?'<div class="qhint" id="multi">'+U('multiBlank')+'</div>':'')
      :'<div class="opts" id="opts">'+q.opts.map((o,i)=>'<button class="opt" data-i="'+i+'" onclick="answer('+i+')"><span class="k">'+(i+1)+'</span><span class="'+(q.k==='sort'||q.exam?'':'ru')+'">'+T(q.k==='sort'?tc(String(o.txt)):tr(String(o.txt)))+'</span></button>').join('')+'</div>')
    +'<div id="fb"></div></div>'
    +'<div class="pr-foot" id="foot"><button class="btn" onclick="skip()">'+U('dontKnow')+'</button>'
    +(isInput?'<button class="btn pri" onclick="answerInput()">'+t('check')+'</button>':'<div style="flex:1"></div>')
    +'<div class="kbd">'+(isInput?t('kbd_enter'):t('kbd_nums'))+' \u00b7 '+t('kbd_esc')+'</div></div></div>';
  const inp=$('#inp'); if(isInput&&inp) inp.focus();
  /* al re-dibujar (p. ej. cambiar de idioma) se conserva la respuesta y el cronómetro */
  if(S.answered&&S.ans&&S.ans.key===key){ S.qStartTime=Date.now()-S.ans.dt; paintAnswer(q); paintSolved(q); showFeedback(q); }
}
const solutionOf=q=>q.k==='sort'?tc(String((q.cols||[])[q.answer]||'')):(q.exam?tr(q.answer):String(q.answer).replace(/;/g,', '));
/* En las respuestas de varias partes («а;б») el separador da igual: espacio, coma o punto y coma. */
const sep=s=>String(s).replace(/[,;]+/g,' ');
function judge(q,val){ if(q.k==='sort') return val===q.answer;
  const cands=[q.answer,...(q.alts||[]).slice(1)], v=String(val);
  return cands.some(a=>norm(sep(a))===norm(sep(v))||(q.exam&&norm(tr(a))===norm(v))); }
function answer(i){ const q=S.q[S.qi]; if(S.answered||!q||!q.opts||!q.opts[i]) return;
  resolve(q,judge(q,q.opts[i].val),q.opts[i].val,!judge(q,q.opts[i].val)?q.opts[i].txt:null); }
function answerInput(){ const q=S.q[S.qi],inp=$('#inp'); if(S.answered||!q||!inp) return; const v=inp.value.trim(); if(!v) return inp.focus();
  resolve(q,judge(q,v),v,null); }
/* «No lo sé» muestra la solución y cuenta como fallo: la palabra queda para reforzar */
function skip(){ const q=S.q[S.qi],inp=$('#inp'); if(S.answered||!q) return; resolve(q,false,inp?inp.value.trim():'',null); }
/* Lo que falla o sale con dudas vuelve: se apunta aquí y la cuela next() unas preguntas más adelante */
function requeue(q,why){ const n=(S.rtN[q.id]||0)+1;
  if(n>RT_MAX) return false;                                   // sigue costando: se refuerza al inicio de la próxima sesión
  S.rtN[q.id]=n;
  const fresh=mkQ([q.src],S.lvl,S.cur?S.cur.i:-1)[0]; fresh.ret=n; fresh.retWhy=why;
  S.rt=S.rt.filter(r=>r.id!==q.id); S.rt.push({id:q.id,q:fresh,at:S.qi}); return true; }
function resolve(q,good,given,trapTxt){
  const dt=Date.now()-S.qStartTime,m0=S.mem[q.id],wasFx=!!(m0&&(m0.x||m0.s)),live=!S.exam&&!S.free;
  S.answered=true;
  const g=grade(q,good,dt); if(g){ if(g.promoted){ S.sessUp++; if(g.to===1){ S.b1++; if(!S.b1at) S.b1at=Date.now(); } } if(g.demoted) S.sessDn++; }
  /* refuerzo: lo fallado o lo acertado con dudas vuelve en la sesión; lo que sale bien deja de estar pendiente */
  let back=0,fix=false;   // back: 0 no vuelve · 1 vuelve más adelante · 2 se queda para la próxima sesión
  if(live&&g){
    if(!good||g.slow) back=requeue(q,good?'slow':'fail')?1:2;
    else if(wasFx){ fix=true; S.fixed.push({id:q.id,wrong:S.wrong[q.id]||''}); } }
  if(!good) S.wrong[q.id]=trapTxt||String(given||'');
  /* lo que sigue fallando se guarda para el resultado y el descanso: es lo que toca mirar antes de seguir */
  if(!good&&g) S.fails=S.fails.filter(f=>f.id!==q.id).concat([{id:q.id,wrong:S.wrong[q.id]}]); else if(good&&g) S.fails=S.fails.filter(f=>f.id!==q.id);
  S.qLog.push({t:dt,c:!!good,f:!!good&&dt<=(THR[q.k]||1e4),id:q.id,sg:q.sg,ret:q.ret||0});
  syAnswer(!!good);   /* cuenta la respuesta para el administrador */
  if(good){ S.ok++; S.streak++; S.best=Math.max(S.best,S.streak); } else S.streak=0;
  S.ans={key:S.qi+':'+q.id,good:!!good,given:String(given||''),trapTxt:trapTxt||null,g,dt,back,fix};
  save(); paintAnswer(q); paintSolved(q); showFeedback(q); }
function paintAnswer(q){ const a=S.ans;
  if(q.opts) document.querySelectorAll('.opt').forEach((b,j)=>{ const o=q.opts[j],v=String(o.val); b.disabled=true;
    if(q.k==='sort'?o.val===q.answer:norm(v)===norm(q.answer)) b.classList.add('good');
    else if(v===a.given) b.classList.add('bad'); else b.classList.add('dim'); });
  else { const inp=$('#inp'); if(inp){ inp.value=a.given; inp.disabled=true; inp.classList.add(a.good?'good':'bad'); } }
  if(!a.good) $('#qc').classList.add('shake'); }
/* Lo que le pasa a la memoria de la palabra: se dice siempre, en el idioma activo */
function srsLine(a){ const g=a.g; if(!g) return ''; const sec=(a.dt/1000).toFixed(1); let m;
  if(!a.good) m=g.demoted?U('fbDown'):U('fbNew');
  else if(g.capped) m=U('fbCap');
  else if(g.promoted) m=g.written?U('fbWr',fmt(IV[g.to])):U('fbL'+Math.min(4,g.to),fmt(IV[g.to]));
  else if(g.top) m=U('fbTop',fmt(g.next));
  else m=U('fbStay',fmt(g.next));
  const spd=a.good?(g.fast?'<span class="spd f">\u26a1 '+U('fast')+'</span>':g.slow?'':'<span class="spd s">'+U('slow',sec)+'</span>'):'';
  const rt=a.back===1?'<span class="rt w">'+U(a.good?'rtSlow':'rtWill',sec)+'</span>'
    :a.back===2?'<span class="rt n">'+U(a.good?'rtSlowN':'rtNext',sec)+'</span>'
    :a.fix?'<span class="rt ok">'+U('rtFixed')+'</span>':'';
  return '<div class="srs"><span>'+m+'</span>'+spd+rt+'</div>'; }
/* ── La oración del ejercicio tal como queda al resolverla ──
   El hueco relleno con la forma correcta y sin la pista «(город)»; en las de corregir, con la palabra
   corregida; en las de construir la pregunta, la frase de partida y la pregunta; al ordenar una palabra
   suelta, la palabra. Devuelve frases {t: texto, at: [[inicio, fin] de lo que se ha puesto]} (at vacío
   cuando no hay nada que señalar) o null si no se puede reconstruir.
   tools/a1tx-extract.js copia este bloque (entre las marcas @@SOLVED) para traducir lo mismo que se ve aquí. */
/* @@SOLVED */
const CYR='\\u0400-\\u04FF', cyCh=/[\u0400-\u04FF]/;
const escRe=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const capRu=s=>s&&/[\u0430-\u044f\u0451]/.test(s[0])?s[0].toUpperCase()+s.slice(1):s;
/* palabra entera (que «на» no aparezca dentro de «национальности») */
const wordRe=w=>new RegExp('(^|[^'+CYR+'])'+escRe(w)+'(?=$|[^'+CYR+'])');
/* correcciones del contenido que no salen de sus trampas: aquí el error («Во») sobra y la opción correcta es la palabra siguiente */
const SOLVED_FIX={ 'a1.dat.15.6':{t:'\u0421\u043a\u043e\u043b\u044c\u043a\u043e \u0442\u0435\u0431\u0435 \u043b\u0435\u0442?',at:[[0,8]]} };
function solvedRu(it){
  if(it.k==='sort') return [{t:String(it.prompt||'').trim(),at:[]}];
  if(SOLVED_FIX[it.id]) return [SOLVED_FIX[it.id]];
  const p=String(it.prompt||'').trim(), ans=String(it.answer||'').trim();
  if(it.k==='ask'){
    /* la frase de partida sin la pista «(qué cosa)» o «→ (persona)»; si solo da palabras que ordenar, solo la pregunta */
    const st=p.includes(' / ')?'':p.replace(/\s*(?:\u2192\s*)?\(([^()]*)\)\s*$/,m=>cyCh.test(m)?m:'').trim();
    return [{t:st,at:[]},{t:ans,at:[]}].filter(x=>x.t); }
  if(it.k==='fix'){
    /* la palabra equivocada es la trampa que aparece en la frase; si aparecen varias, la que más se parece a la corrección */
    let best=null;
    for(const w of (it.traps||[])){ if(!cyCh.test(w)) continue; const m=wordRe(w).exec(p); if(!m) continue;
      let k=0; while(k<w.length&&k<ans.length&&w[k].toLowerCase()===ans[k].toLowerCase()) k++;
      if(!best||k>best.k) best={m,k}; }
    if(!best) return null;
    const a=best.m.index+best.m[1].length, w=best.m[0].length-best.m[1].length;
    return [{t:p.slice(0,a)+ans+p.slice(a+w),at:[[a,a+ans.length]]}]; }
  const parts=ans.split(/\s*[;/]\s*/), gaps=(p.match(/___/g)||[]).length;   // las de dos huecos: «а;б»
  if(!gaps||parts.length!==gaps) return null;
  /* fuera la pista: la que sigue al hueco y, en los adjetivos de B1, la que queda al final de la frase */
  const s2=p.replace(/___\s*\(([^()]*)\)/g,'___').replace(/\s*\(([^()]*[\u0400-\u04FF][^()]*)\)([.!?]*)$/, '$2'), at=[]; let i=0;
  const t=s2.replace(/(\s*)___/g,(all,sp,pos)=>{ const a=parts[i++];
    if(/^\(.*\)$/.test(a)) return '';                                              // «(sin с)»: en el hueco no va nada
    const b=pos+sp.length, w=(pos===0||/[.!?]\s*$/.test(s2.slice(0,pos)))?capRu(a):a;  // a principio de frase, con mayúscula
    at.push([b,b+w.length]); return sp+w; });
  return [{t,at}];
}
/* @@SOLVED-END */
/* La frase resuelta lista para pintar; con «mark», lo que se ha puesto va señalado en verde */
function solvedHTML(ph,mark){ let h='',i=0;
  ph.at.forEach(([a,b])=>{ h+=T(ph.t.slice(i,a))+'<span class="fill'+(mark?' fix':'')+'">'+T(ph.t.slice(a,b))+'</span>'; i=b; });
  return h+T(ph.t.slice(i)); }
/* Al responder, la oración del ejercicio queda resuelta: el hueco relleno con la forma correcta y sin la pista.
   Si acertaste, sale limpia, como una frase normal; si fallaste (o el ejercicio era corregir), la forma
   correcta va marcada en verde para que se vea cuál es. */
function paintSolved(q){ if(!txOn(q)||(q.k!=='fill'&&q.k!=='pick'&&q.k!=='fix')) return;
  const ph=solvedRu(q), el=$('#qc .qtext'); if(!ph||!el) return;
  el.innerHTML=solvedHTML(ph[0],!S.ans.good||q.k==='fix'); }
/* ── Traducción de lo que se practica (pedido de los usuarios: no entienden el ruso) ──
   Solo en el nivel A1 y solo con la app en español o inglés (en ruso y árabe no se ofrece).
   A1TX (build/a1tx.js, lo genera tools/a1tx-merge.js) lleva cada frase resuelta con su traducción;
   si una frase no está, no se ofrece. */
const txOn=it=>(S.lang==='es'||S.lang==='en')&&String(it.id||'').indexOf('a1.')===0;
/* Lo que significa la frase ya resuelta, para leerlo al lado. Con «top» va justo debajo del enunciado
   (antes de las opciones), así que la primera frase en ruso no se repite: ya está encima.
   La etiqueta del idioma va solo en la primera fila (si hay dos, ya se sobreentiende). */
function txCard(it,top){
  if(!txOn(it)||typeof A1TX==='undefined') return '';
  const d=A1TX[S.lang]||{}, ph=solvedRu(it); if(!ph) return '';
  let first=true, rows='';
  ph.forEach((x,i)=>{ const tr=d[x.t]; if(!tr) return;
    rows+='<div class="txr">'+(top&&i===0?'':'<div class="txru ru">'+T(x.t)+'</div>')+'<div class="txt">'+(first?'<span class="txlg">'+S.lang.toUpperCase()+'</span>':'')+T(tr)+'</div></div>'; first=false; });
  return rows?'<div class="tx">'+rows+'</div>':''; }
function showFeedback(q){ const a=S.ans,good=a.good;
  let h='<div class="fb '+(good?'ok':'no')+'"><b>'+(good?t('correct'):t('incorrect'))+'</b>';
  if(!good) h+='<div class="sol">'+T(solutionOf(q))+'</div>';
  if(q.why) h+='<div class="why">'+tr(q.why)+'</div>';
  /* la palabra elegida va en línea y con su grafía original (el <b> del título la ponía en mayúsculas) */
  if(!good&&a.trapTxt) h+='<div class="trap">'+t('trap_warn',{w:T(q.k==='sort'?tc(a.trapTxt):q.exam?tr(a.trapTxt):a.trapTxt)}).replace('<b>','<span class="tw">').replace('</b>','</span>')+'</div>';
  h+=srsLine(a)+'</div>';
  $('#fb').innerHTML=h;
  /* lo que significa va pegado al enunciado, antes de las opciones: no hace falta bajar a buscarlo */
  const tx=$('#tx'); if(tx) tx.innerHTML=txCard(q,true);
  $('#foot').innerHTML='<button class="btn" onclick="quit()">'+t('exit')+'</button><button class="btn pri" onclick="next()">'+(S.qi+1<S.q.length||S.rt.length?t('next'):t('see_results'))+'</button><div class="kbd">'+t('kbd_cont')+'</div>';
  const inp=$('#inp'); if(inp) inp.blur(); }
function next(){
  /* lo que falló o salió con dudas vuelve: se cuela como siguiente pregunta cuando ya han pasado RT_GAP
     preguntas desde su intento; si la sesión se acaba y todavía no han pasado, se pone una de repaso
     (espiral) por medio para no verla pegada a la que acaba de fallar */
  const pos=S.qi+1;
  if(S.rt.length&&!S.exam&&!S.free){
    const k=S.rt.findIndex(r=>r.at+RT_GAP<=pos);
    if(k>=0){ S.q.splice(pos,0,S.rt[k].q); S.rt.splice(k,1); }
    else if(pos>=S.q.length){ const f=S.fill.length?mkQ([S.fill.shift()],S.lvl,S.cur?S.cur.i:-1)[0]:null;
      if(f){ f.sg='sp'; S.q.splice(pos,0,f); } else { S.q.splice(pos,0,S.rt[0].q); S.rt.splice(0,1); } } }
  S.qi=pos; S.answered=false; S.ans=null;
  if(S.qi>=S.q.length){ S.res={tot:S.qLog.length,nOk:S.qLog.filter(x=>x.c).length,fast:S.qLog.filter(x=>x.c&&x.f).length,v:S.lvl,i:S.cur?S.cur.i:-1,
      fixed:(S.fixed||[]).length,still:[...new Set(S.qLog.map(x=>x.id))].filter(id=>{ const m=S.mem[id]; return m&&(m.x||m.s); }).length}; save(); go('result'); }
  else renderPractice(); }
function quit(){ const to=S.exam?'exam':S.free?'case':S.cur?'lesson':'home'; S.exam=false; go(to); }

/* ══════════════════════════════════════════════════════════
   RESULTADO
   Cómo fue la sesión (qué se aprendió, qué repasos, qué se corrigió y qué sigue
   pendiente), cómo queda la lección y qué se hace ahora: un solo botón principal.
   ══════════════════════════════════════════════════════════ */
/* Fila de error: qué se preguntó, qué se respondió y qué era correcto (id = nivel.caso.ejercicio.palabra) */
function errRows(list,noAns){ return list.map(f=>{ const p=f.id.split('.'),e=DB[p[0]].cases[p[1]]&&DB[p[0]].cases[p[1]].ex[+p[2]];
    if(!e||!e.items[+p[3]]) return ''; const it=e.items[+p[3]],sol=it.k==='sort'?tc(String(((e.cols)||[])[it.answer]||'')):String(it.answer).replace(/;/g,', ');
    return '<div class="be"><div class="be-q ru">'+(it.k==='sort'?T(it.prompt):T(trPrompt(it.prompt)).replace(/___/g,'<span class="gap">&nbsp;</span>'))+'</div>'
      +'<div class="be-a">'+(f.wrong?'<span class="w">\u2717 '+T(tr(String(f.wrong)))+'</span>':noAns?'<span class="w">\u2717 '+U('brkNoAns')+'</span>':'')+'<span class="r">\u2713 '+T(tr(sol))+'</span></div>'+(it.why?'<div class="why">'+tr(it.why)+'</div>':'')
      +txCard(Object.assign({id:f.id},it))+'</div>'; }).join(''); }
const starStr=n=>'<span class="stars">'+'\u2605'.repeat(n)+'\u2606'.repeat(3-n)+'</span>';
/* Qué falta para la siguiente estrella: siempre en números, con el objetivo al lado */
function missTxt(x){ const g=(a,b)=>a+' ('+U('goal',b)+')',num=n=>Math.round(n*100)+' %';
  if(x.stars>=3) return U('allStars');
  if(!x.pass) return U('missN','\u2605',g(U('learned')+' '+x.lp+' %','80 %')+' \u00b7 '+g(U('acc')+' '+x.A+' %','80 %'));
  if(x.firm<.8) return U('missN','\u2605\u2605',g(U('solid')+' '+num(x.firm),'80 %'));
  return U('missN','\u2605\u2605\u2605',[g(U('deep')+' '+x.dp+' %','100 %'),x.wr?U(x.wr===1?'missWr1':'missWr',x.wr):'',x.wait?U(x.wait===1?'missWait1':'missWait',x.wait):'',x.fx?g(U('fxL'),0):''].filter(Boolean).join(' \u00b7 ')); }
function renderResult(){
  const v=S.lvl,A=LES[v],SI=allInfo(v),cnt=S.q.length,okN=S.qLog.filter(x=>x.c).length,p=pct(okN,cnt),em=p===100?'\ud83c\udfc6':p>=80?'\ud83c\udf89':p>=50?'\ud83d\udcaa':'\ud83d\udcda';
  const okA=(S.qLog||[]).filter(x=>x.c),avgT=okA.length?Math.round(okA.reduce((s,x)=>s+x.t,0)/okA.length/100)/10:0;
  const msg=p===100?t('res_perfect'):p>=80?t('res_great'):p>=50?t('res_ok'):t('res_bad');
  const live=!S.exam&&!S.free,passedNow=S.pass0?passedSet(v).filter(i=>S.pass0.indexOf(i)<0):[];
  /* la que sigue en el camino (ninguna lección está cerrada) */
  const cur=S.cur,cx=cur?SI[cur.i]:null,nx=cur&&cx.pass?nextLesson(v,SI):-1;
  const dueN=dueIn(v,-1).due,nxt=LVS[LVS.findIndex(o=>o.k===v)+1],just=!!nxt&&levelDone(v)&&!!S.pass0&&A.some((_,i)=>S.pass0.indexOf(i)<0);
  /* cómo fue la sesión: palabras nuevas aprendidas, repasos, refuerzo corregido y pendiente */
  const ids=r=>[...new Set(r.map(x=>x.id))],last=S.qLog.reduce((a,x)=>(a[x.id]=x,a),{}),nwAll=ids(S.qLog.filter(x=>x.sg==='nw')),nwOk=nwAll.filter(id=>last[id].c),
    rvIds=ids(S.qLog.filter(x=>x.sg==='rv'||x.sg==='sp'||x.sg==='wr')),rvOk=rvIds.filter(id=>last[id].c),
    fixed=live?(S.fixed||[]):[],stillN=S.res?S.res.still:0;
  const row=(a,b)=>'<div class="rrow"><span>'+a+'</span><b>'+b+'</b></div>';
  let notes='';
  passedNow.forEach(i=>{ notes+='<div class="note" style="text-align:center"><b>'+U('lessonPass',lNameH(v,i))+'</b></div>'; });
  if(just) notes+='<div class="note" style="text-align:center"><b>'+U('lvNote',lvName(nxt.k))+'</b></div>';
  /* qué se hace ahora: un solo botón principal */
  let btns='';
  if(cur){ const more=hasNow(planLes(v,cur.i)),nxx=dueIn(v,cur.i).nx;
    if(cx.pass&&nx>=0){ btns+='<button class="btn pri" onclick="openLes('+nx+')">'+U('nextLes')+' \u203a</button>';
      if(more) btns+='<button class="btn" onclick="startLes('+cur.i+')">\u25b6 '+(cx.pass?U('reviewW'):U('cont'))+'</button>'; }
    else if(more) btns+='<button class="btn pri" onclick="startLes('+cur.i+')">\u25b6 '+(cx.pass?U('reviewW'):U('cont'))+'</button>';
    else if(nxx<=BRK&&isFinite(nxx)) btns+='<button class="btn pri" onclick="startBreak(Date.now()+'+nxx+',\'les\','+cur.i+')">\ud83c\udf45 '+U('brkT')+' \u00b7 '+mmss(nxx)+'</button>';
    else btns+='<span class="none">'+U('noneDue',fmt(nxx))+'</span>'; }
  else if(dueN&&live) btns+='<button class="btn pri" onclick="startMix()">\ud83d\udd01 '+U('revDay',dueN)+'</button>';
  if(S.exam) btns+='<button class="btn" onclick="startExam()">'+t('repeat')+'</button>';
  if(S.free) btns+='<button class="btn" onclick="quit()">'+t('back_to')+'</button>';
  if(just) btns+='<button class="btn pri" onclick="setLevel(\''+nxt.k+'\')">'+nxt.n+' \u00b7 '+U(nxt.u)+' \u203a</button>';
  btns+='<button class="btn" onclick="go(\'home\')">'+U('toTree')+'</button>';
  app.innerHTML='<div class="pr"><div class="qcard res"><div class="ring">'+em+'</div>'
    +'<div class="big" style="color:'+(p>=80?'var(--ok)':p>=50?'var(--warn)':'var(--no)')+'">'+p+'%</div>'
    +'<div class="lbl">'+t('of_correct',{ok:S.ok,t:cnt,msg})+'</div>'
    +'<div style="text-align:center;font-size:13px;color:var(--tx2);margin:10px 0 16px">'+t('caf_avg')+': '+avgT+'s</div>'
    /* cómo fue la sesión */
    +(live&&S.qLog.length?'<div class="rsec"><h4>'+U('sesDone')+'</h4>'
      +(nwAll.length?row(U('gNw'),nwOk.length+' / '+nwAll.length):'')
      +(rvIds.length?row(U('rRv'),rvOk.length+' / '+rvIds.length):'')
      +(fixed.length?row(U('rFixedL'),fixed.length):'')
      +(stillN?row(U('rStillL'),stillN)+'<p class="hint">'+U('rStill')+'</p>':'')+'</div>':'')
    /* cómo queda la lección */
    +(cx?'<div class="rsec"><h4>'+ltH(v,cur.i)+'</h4>'
      +row(U('learned')+' \u00b7 '+U('solid')+' \u00b7 '+U('deep'),cx.lp+' % \u00b7 '+cx.fp+' % \u00b7 '+cx.dp+' %')
      +row(starStr(cx.stars),U(cx.stars?'star'+cx.stars:'noStars'))
      +'<p class="hint">'+missTxt(cx)+(!cx.pass&&cx.tot-cx.seen>0?' '+(cx.tot-cx.seen===1?U('moreNw1'):U('moreNw',cx.tot-cx.seen)):'')+'</p></div>':'')
    /* los que siguen fallando, para mirarlos; debajo, los corregidos */
    +(live&&(S.fails.length||fixed.length)?'<div class="rsec"><h4>'+U(S.fails.length?'errT':'errFixT')+'</h4>'
      +(S.fails.length?'<p class="hint">'+U('brkErrH')+'</p>'+errRows(S.fails.slice(0,6),true)+(S.fails.length>6?'<div class="more">'+U('brkMore',S.fails.length-6)+'</div>':''):'')
      +(fixed.length?(S.fails.length?'<h4 class="fxh">'+U('errFixT')+'</h4>':'')+errRows(fixed.slice(0,4))+(fixed.length>4?'<div class="more">'+U('brkMore',fixed.length-4)+'</div>':''):'')+'</div>':'')
    +(S.sessUp||S.sessDn?'<div style="text-align:center;font-size:13px;color:var(--tx2);margin-bottom:8px">'+U('itemUp',S.sessUp,S.sessDn)+'</div>':'')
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
  const rows=errRows(all.slice(0,8),true);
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
document.addEventListener('keydown',e=>{ const g=document.getElementById('guide'); if(e.key==='Escape'&&g&&g.classList.contains('open')) return guide(0);
  const pf=document.getElementById('pfm'); if(pf&&pf.classList.contains('open')){ if(e.key==='Escape') profClose(); return; }
  if(document.getElementById('cfm')) return;
  if(e.key==='Escape'&&document.querySelector('.pop.open')) return closePop();
  if(S.view!=='practice') return;
  if(e.key==='Escape'){ quit(); return; }
  if(e.key==='Enter'){ if(e.target&&e.target.tagName==='BUTTON') return;     // el Enter de un botón enfocado es del botón
    e.preventDefault(); const q=S.q[S.qi]; S.answered?next():(q&&!q.opts&&answerInput()); return; }
  if(S.answered) return;
  const q=S.q[S.qi]; if(q&&q.opts&&/^[1-9]$/.test(e.key)){ const i=+e.key-1; if(i<q.opts.length){ e.preventDefault(); answer(i); } } });
function resetProgress(){ if(!confirm(U(SY.name?'resetQ2':'resetQ'))) return; const rst=Date.now();
  try{ localStorage.removeItem(STORE6); }catch(e){} if(SY.name) syMeta({name:SY.name,ver:SY.ver,dirty:true,rst}); location.reload(); }
/* ══════════════════════════════════════════════════════════
   PERFILES Y GUARDADO EN LA NUBE  (como en Netflix: cada quien elige su perfil)
   Solo existe en la versión publicada: si api/prof responde, al abrir la app aparece «¿Quién quiere
   practicar?». Cada perfil tiene su nombre, su PIN de 4 números y su avance en la nube; el avance de un
   perfil nunca se mezcla con el de otro. Sin perfil, o abriendo el archivo en local, la app funciona
   como siempre.
   Reglas: el avance de la nube y el de este dispositivo, si es del mismo perfil, se COMBINAN (mergeStates):
   de cada palabra se queda la copia más reciente, así lo hecho en dos dispositivos se suma y nunca hay que
   elegir entre la nube y el dispositivo. El servidor combina también cada guardado, guarda una copia al día
   por perfil y recuerda los reinicios.
   Cambiar de perfil deja el dispositivo como nuevo. Reiniciar el progreso borra también la nube (la fecha
   del reinicio va en el avance, rst, para que lo anterior no vuelva al combinar).
   S.own dice de qué perfil es el avance que hay en este dispositivo. Quien tiene la clave de
   administrador (variable ADMIN_KEY del servidor) ve todos los perfiles y renueva los PIN olvidados, y
   decide si al entrar se ofrecen todos o solo los usados en ese dispositivo. Si entra con la clave desde
   su propio perfil, ese perfil pasa a ser administrador para siempre (SY.meAdm) y entra con la sesión.
   Además la app mide su uso (SY.use: tiempo con la app a la vista; SY.ans y SY.ok: respuestas y aciertos) y
   lo sube con el avance: en el panel, «Cómo van» enseña por perfil cómo va, cuánto ha practicado (14 días)
   y si mejora (sus últimos 7 días frente a los 7 anteriores).
   ══════════════════════════════════════════════════════════ */
const SY={on:false,name:null,ver:0,dirty:false,st:'off',at:0,busy:false,admin:false,meAdm:false,all:[],use:0,ans:0,ok:0,sent:0},SYK='padezi6.sy',PFK='padezi6.profiles',PF_NAME=/^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} ._-]{1,23}$/u;
const ADM={pub:false,list:[]};
let syT=0,syN=0,pfMode='pick',pfPick='',pfBusy=false,pfLang=null,ADMK='',ADMS=false,syAct=0,syRfT=0,syRfB=false,syRfSlow=0;
/* los dígitos árabes (٤٥٦٧) valen lo mismo que 0-9 */
const digits=s=>String(s||'').replace(/[\u0660-\u0669\u06f0-\u06f9]/g,d=>String(d.charCodeAt(0)-(d<='\u0669'?0x660:0x6f0))).replace(/\D/g,'');
/* lo que se recuerda entre sesiones: de qué perfil es el avance que quedó en el navegador y si faltaba por subir */
function syMeta(o){ let m={}; try{ m=JSON.parse(localStorage.getItem(SYK)||'{}')||{}; }catch(e){} if(o){ Object.assign(m,o); try{ localStorage.setItem(SYK,JSON.stringify(m)); }catch(e){} } return m; }
function api(a,x){ const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);
  return fetch('api/prof',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({a},x||{})),signal:c.signal})
    .then(r=>r.json().then(j=>({s:r.status,j}),()=>({s:r.status,j:{}}))).finally(()=>clearTimeout(t)); }
const syU=()=>SY.name?U(SY.st==='busy'?'syBusy':SY.st==='ok'?'syOk':SY.st==='srv'?'sySrv':SY.st==='err'?'syErr':'syPend'):U('syAnon');

/* perfiles que se ofrecen al entrar: los usados en este dispositivo y, si el administrador activó la lista
   pública (SY.all), todos; en ese caso los borrados dejan de conocerse aquí */
function pfKnown(){ try{ const a=JSON.parse(localStorage.getItem(PFK)||'[]'); return Array.isArray(a)?a.filter(x=>x&&typeof x.n==='string').slice(0,8):[]; }catch(e){ return []; } }
function pfSave(a){ try{ localStorage.setItem(PFK,JSON.stringify(a.slice(0,8))); }catch(e){} }
function pfRemember(n){ pfSave([{n,t:Date.now()}].concat(pfKnown().filter(x=>x.n!==n))); }
function pfTiles(){ const known=pfKnown(), out=[]; known.forEach(x=>{ if(!out.includes(x.n)) out.push(x.n); }); SY.all.forEach(n=>{ if(!out.includes(n)) out.push(n); });
  if(SY.all.length) pfSave(known.filter(x=>SY.all.includes(x.n))); return out; }
/* el color del avatar sale del nombre: siempre el mismo para el mismo perfil */
const avOf=n=>{ let h=0; for(const ch of String(n)) h=(h*31+ch.codePointAt(0))>>>0; return 'av c'+(h%8); };
const ini=n=>T(Array.from(String(n).trim())[0].toUpperCase());

/* botón de la barra y su menú */
function syTop(){
  const b=document.getElementById('profBtn'); if(!b) return;
  b.hidden=!SY.on; if(!SY.on) return;
  b.innerHTML=SY.name?'<span class="ini">'+ini(SY.name)+'</span>':'<span class="ic">\ud83d\udc64</span>';
  b.classList.toggle('soft',!SY.name||SY.st==='pend'); b.classList.toggle('alert',SY.st==='err'||SY.st==='srv');
  b.title=(SY.name?SY.name+' \u00b7 ':'')+syU();
  const p=document.getElementById('profPop'); if(p.classList.contains('open')) p.innerHTML=syPop();
  if(pfLang!==S.lang) pfBuild();
}
function syPop(){
  const ago=SY.st==='ok'&&SY.at&&Date.now()-SY.at>9e4?' \u00b7 '+U('syAgo',fmt(Date.now()-SY.at)):'';
  let h='<div class="pfhead">'+(SY.name?'<b>'+T(SY.name)+'</b><span class="pfst '+SY.st+'">'+syU()+ago+'</span>':'<b>'+U('syNoProf')+'</b><span class="pfst">'+U('syAnonPop')+'</span>')+'</div>';
  if(SY.name){
    if(SY.st==='pend'||SY.st==='err'||SY.st==='srv') h+='<button class="lrow" onclick="syFlush(true)"><span class="nm">\u23f3 '+U('syNow')+'</span></button>';
    h+='<button class="lrow" onclick="cpOpen()"><span class="nm">\ud83d\udd11 '+U('cpT')+'</span></button>';
    h+='<button class="lrow" onclick="profOut()"><span class="nm">\u21c4 '+U('profOut')+'</span></button>';
    if(syAdm()) h+='<button class="lrow" onclick="admOpen()"><span class="nm">\ud83d\udee1 '+U('pfAdmin')+'</span></button>';
  } else h+='<button class="lrow" onclick="closePop();profOpen()"><span class="nm">'+U('syJoin')+'</span></button>';
  return h;
}
/* el menú cuelga con su borde exterior alineado con el de su botón (el botón de idioma cambia de ancho con el idioma) */
function popAlign(p){ const t=document.querySelector('.top-in'),k=$(p==='#langPop'?'#langBtn':'#profBtn'); if(!t||!k) return;
  const c=t.getBoundingClientRect(),b=k.getBoundingClientRect(),rtl=document.documentElement.dir==='rtl',w=$(p).getBoundingClientRect().width;
  const off=rtl?b.left-c.left:c.right-b.right;      /* borde exterior del botón … */
  $(p).style.insetInlineEnd=Math.max(0,Math.min(off,rtl?document.documentElement.clientWidth-8-c.left-w:c.right-w-8))+'px'; }   /* … sin salirse de la pantalla */

/* subir: cada cambio espera 4 s por si viene otro; sin conexión se reintenta solo */
function syBadge(st){ SY.st=st; syTop(); }
function syDirty(){ if(!SY.on||!SY.name) return; SY.dirty=true; syBadge('pend'); syMeta({name:SY.name,ver:SY.ver,dirty:true}); clearTimeout(syT); syT=setTimeout(syFlush,4000); }
/* lo medido (tiempo y respuestas) también se sube solo, sin esperar a un cambio en el avance */
function syStat(){ if(!SY.on||!SY.name||SY.dirty) return; SY.dirty=true; syBadge('pend'); clearTimeout(syT); syT=setTimeout(syFlush,4000); }
async function syFlush(force){
  if(!SY.on||!SY.name) return true;
  if(!SY.dirty) return true;
  if(SY.busy) return false;
  if(!force&&navigator.onLine===false){ syBadge('err'); return false; }
  let rep=null; try{ rep=syRep(); }catch(e){}   /* las estadísticas nunca pueden estorbar el guardado del avance */
  const was=syNdx;   /* si se responde algo mientras viaja este guardado, quedará otro por subir */
  SY.busy=true; syBadge('busy');
  let r=null; try{ r=await api('save',Object.assign({ver:SY.ver,state:snap()},rep)); }catch(e){}
  SY.busy=false;
  if(r&&r.s===200){
    /* la nube combina lo de todos los dispositivos y, si a este le faltaba algo, se lo devuelve: se incorpora
       sin pisar lo respondido desde entonces */
    if(r.j.state) syTake(r.j.state);
    SY.dirty=syNdx!==was; SY.ver=r.j.ver||SY.ver+1; SY.at=r.j.at||Date.now(); syN=0; SY.sent=Date.now(); syGot(rep); syMeta({name:SY.name,ver:SY.ver,dirty:SY.dirty,at:SY.at}); syBadge(SY.dirty?'pend':'ok');
    if(SY.dirty){ clearTimeout(syT); syT=setTimeout(syFlush,1500); } return !SY.dirty; }
  if(r&&r.s===409){ SY.ver=r.j.ver||SY.ver; }   /* ya no debería pasar (el servidor combina): por si acaso, se toma la versión de la nube */
  if(r&&r.s===401){ SY.name=null; syMeta({dirty:true}); syBadge('anon'); toast(U('syLost'),6000); profOpen(); return false; }   /* el nombre se guarda: al volver a entrar se rescatan los cambios sin subir */
  syBadge(r&&r.s>=500?'srv':'err'); clearTimeout(syT); syT=setTimeout(syFlush,Math.min(6e4,15000*++syN)); return false;   /* «srv»: falla la nube, no la conexión de este dispositivo */
}
/* el panel de administrador existe si el servidor tiene clave (SY.admin) o si este perfil ya es administrador (SY.meAdm) */
const syAdm=()=>SY.admin||SY.meAdm;

/* ── uso medido: cuánto tiempo se practica y cuántas respuestas se aciertan; lo ve el administrador ──
   Lo pendiente por subir es de este dispositivo, no del avance: se guarda en padezi6.sy (use, ans, ok) y viaja
   con cada guardado (syRep). El tiempo cuenta de 15 en 15 segundos mientras la app está a la vista y hubo
   actividad hace menos de 3 min: una pestaña abierta y olvidada no cuenta. Sin perfil no se mide nada. */
const syPersist=()=>syMeta({use:SY.use,ans:SY.ans,ok:SY.ok});
/* cómo va el nivel, en corto: lecciones superadas, estrellas y palabras (aprendidas = caja 1 o más) */
function syProg(){
  const v=LES[S.lvl]?S.lvl:'a1',SI=allInfo(v); let L=0,ST=0,W=0,F=0,TW=0;
  SI.forEach(x=>{ if(x.pass) L++; ST+=x.stars; W+=Math.round(x.lp*x.tot/100); F+=Math.round(x.fp*x.tot/100); TW+=x.tot; });
  return {lv:v,L,T:LES[v].length,S:ST,W,F,TW};
}
const syDay=()=>{ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
/* el parte que viaja con el próximo guardado; null si no hay nada pendiente */
function syRep(){ const tm=Math.min(86400,SY.use|0),a=Math.min(5000,SY.ans|0); return tm>0||a>0?{tm,ans:a,hit:Math.min(a,SY.ok|0),pg:syProg(),day:syDay()}:null; }
/* lo que ya está en la nube deja de estar pendiente, sin perder lo contado mientras subía */
function syGot(rep){ if(!rep) return; SY.use=Math.max(0,SY.use-rep.tm); SY.ans=Math.max(0,SY.ans-rep.ans); SY.ok=Math.max(0,SY.ok-rep.hit); syPersist(); }
function syAnswer(good){ if(!SY.on||!SY.name) return; SY.ans++; if(good) SY.ok++; syPersist(); }
function syTick(){
  if(!SY.on||!SY.name) return;
  if(syAct&&document.visibilityState==='visible'&&Date.now()-syAct<18e4){ SY.use=Math.min(86400,SY.use+15); syPersist(); }
  if(!SY.dirty&&!SY.busy&&(SY.use||SY.ans)&&Date.now()-SY.sent>=3e5) syStat();   /* sin cambios en el avance: cada 5 min sube lo medido */
}
/* Antes de que el avance de este dispositivo lo sustituya otro (el de la nube, el de otro perfil) se guarda aparte
   el que había (padezi6.bak). Pero si ya hay una copia de este mismo perfil con palabras más recientes que las de
   ahora —lo que se perdió cuando la app hacía elegir entre la nube y el dispositivo—, esa se conserva: es la que
   syBak ofrece recuperar */
function bakKeep(){
  try{
    const raw=localStorage.getItem(STORE6); if(!raw) return;
    const cur=JSON.parse(raw), old=localStorage.getItem(STORE6+'.bak');
    if(old){ const b=JSON.parse(old);
      if(b&&typeof b==='object'&&b.own&&!b.rt&&!b.no&&b.own===cur.own&&mergeStates(cur,b).ahead>0) return; }   /* no: el usuario ya dijo que no */
    cur.rt=1;   /* copia de rutina de esta versión: nunca guarda nada que recuperar (aquí la nube no pisa nada) */
    localStorage.setItem(STORE6+'.bak',JSON.stringify(cur));
  }catch(e){}
}
/* el avance de la nube pasa a este dispositivo (el que había se guarda aparte, por si acaso) */
function syApply(d,name){
  bakKeep();
  d.own=name; try{ localStorage.setItem(STORE6,JSON.stringify(d)); }catch(e){}
  load(); go('home');
}
/* el avance de este dispositivo era de otro perfil: el nuevo empieza de cero */
function syFresh(){
  bakKeep(); try{ localStorage.removeItem(STORE6); }catch(e){}
  syMeta({name:SY.name,ver:SY.ver,dirty:false,at:SY.at}); location.reload();
}

/* ── Combinar el avance con la nube ──
   mergeStates (el mismo archivo que usa el servidor) junta dos copias palabra por palabra y se queda, de cada
   palabra, con la que la vio más recientemente. Así lo hecho en dos dispositivos se suma y ninguna copia vieja
   borra lo guardado después; la nube no sustituye a ciegas lo de este dispositivo ni al revés. */
/* tras «Reiniciar progreso» el avance guardado se borró y la fecha del reinicio quedó apuntada aparte: pasa al
   estado para que, al combinar con la nube, lo anterior no vuelva */
function syRstTake(){ const m=syMeta(), r=+m.rst||0; if(r<=S.rst) return; S.rst=r; if(typeof m.name==='string'&&m.name) S.own=m.name;   /* el avance vacío sigue siendo de ese perfil: al combinarlo con la nube, la fecha manda */
  try{ localStorage.setItem(STORE6,JSON.stringify(snap())); syMeta({rst:0}); }catch(e){} }
/* pone en el estado en vivo el avance de un estado ya combinado: no toca los ajustes de este dispositivo ni la
   sesión en curso. Lo guarda en el navegador y, si no hay un ejercicio en pantalla, repinta. Devuelve si cambió. */
function syPut(m){
  if(!m||typeof m!=='object') return false;
  const before=JSON.stringify(snap());
  S.mem=m.mem&&typeof m.mem==='object'&&!Array.isArray(m.mem)?m.mem:{}; S.rec=m.rec&&typeof m.rec==='object'&&!Array.isArray(m.rec)?m.rec:{};
  S.log=Array.isArray(m.log)?m.log:[]; S.best=Math.max(S.best,+m.best||0);
  S.last=Object.assign({a1:-1,b1:-1},m.last||{}); S.legacy=Object.assign({a1:-1,b1:-1},m.legacy||{});
  S.fails=Array.isArray(m.fails)?m.fails.filter(f=>f&&typeof f.id==='string'):[]; S.res=m.res||null; S.brk=m.brk||null; S.rst=+m.rst||0;
  tidyMem();
  if(S.view!=='practice'&&!lvUnlocked(S.lvl)) S.lvl='a1';
  const changed=JSON.stringify(snap())!==before;
  if(changed){ try{ localStorage.setItem(STORE6,JSON.stringify(snap())); }catch(e){} if(S.view!=='practice') render(); }
  return changed;
}
/* un avance que viene de la nube (allí ya combinado) pasa al estado en vivo sin interrumpir la sesión. La fecha
   de reinicio manda la nube (el administrador puede haber deshecho un reinicio); lo demás se combina con lo de
   aquí, que manda en lo respondido mientras viajaba el guardado */
function syTake(st){
  if(!st||typeof st!=='object') return false;
  rstOf(st,false,true);   /* es la respuesta a nuestro propio guardado: la nube ya conoce nuestra fecha */
  return syPut(mergeStates(snap(),st).state);
}
/* la fecha de reinicio que manda es la de la nube cuando a esta ya le hemos subido todo lo de aquí (ni SY.dirty
   ni lo pendiente de la sesión anterior): el administrador puede haber deshecho un reinicio al restaurar una
   copia, y entonces la nube trae rst 0 y las palabras de antes del reinicio vuelven. Si aquí queda algo por
   subir, la fecha de aquí se respeta: puede ser un reinicio hecho sin conexión que la nube aún no conoce */
function rstOf(st,pending,force){
  if(!st||typeof st!=='object'||(+st.rst||0)===S.rst) return false;
  if(!force&&(SY.dirty||pending)) return false;
  S.rst=+st.rst||0; try{ localStorage.setItem(STORE6,JSON.stringify(snap())); }catch(e){}
  return true;
}
/* al abrir la app o entrar en el perfil: la nube manda su avance y este dispositivo tiene el suyo. Si el de aquí
   es de este mismo perfil, se combinan; si no, la nube lo sustituye (como siempre). Devuelve si lo de aquí
   aportaba algo que subir */
function syMergeIn(cloud,name){
  if(!cloud||typeof cloud!=='object') return false;
  const meta=syMeta();
  if(S.own===name) rstOf(cloud,!!meta.dirty&&meta.name===name);
  const mine=S.own===name?snap():null, add=!!mine&&mergeStates(cloud,mine).took>0;
  syApply(add?mergeStates(mine,cloud).state:cloud,name);
  return add;
}
/* al volver a la app (de otro programa, de otra pestaña o con el botón atrás) y cada 2 min mientras está a la
   vista: mirar si la nube cambió —guardó otro dispositivo, o el último envío de este entró al cerrar— e
   incorporarlo sin interrumpir. Así una pestaña dejada abierta días no trabaja con una copia vieja */
async function syRefresh(force){
  if(!SY.on||!SY.name||syRfB||SY.busy) return;
  const now=Date.now(); if(!force&&now-syRfT<15e3) return; syRfT=now; syRfB=true;
  let r=null; try{ r=await api('me'); }catch(e){}
  syRfB=false;
  if(!r||r.s!==200||r.j.anon||r.j.name!==SY.name||!r.j.state||r.j.ver===SY.ver) return;
  SY.ver=r.j.ver||SY.ver; SY.at=r.j.at||SY.at;
  rstOf(r.j.state);
  syPut(mergeStates(snap(),r.j.state).state);
  /* lo de este dispositivo que falte por subir ya está marcado (SY.dirty): la nube combina cada guardado, así que
     nunca le falta nada que aquí se hubiera guardado ya. No se vuelve a marcar «pendiente» por combines */
  syMeta({name:SY.name,ver:SY.ver,at:SY.at});
}
/* una pregunta de sí o no, en una ventanita como las demás */
function syAsk(title,body,yes,no){
  return new Promise(res=>{
    const old=document.getElementById('askm'); if(old) old.remove();
    const d=document.createElement('div'); d.className='modal open'; d.id='askm';
    d.innerHTML='<div class="gcard narrow"><h3>'+T(title)+'</h3><p>'+T(body)+'</p><div class="cfbtns"><button class="btn pri" id="askYes">'+T(yes)+'</button><button class="btn" id="askNo">'+T(no)+'</button></div></div>';
    document.body.appendChild(d);
    const done=v=>{ d.remove(); res(v); };
    document.getElementById('askYes').onclick=()=>done(true); document.getElementById('askNo').onclick=()=>done(false);
    d.onclick=e=>{ if(e.target===d) done(false); };
    document.getElementById('askYes').focus(); });
}
/* Antes de sustituir un avance por el de la nube, la app siempre guardó una copia del que había
   (padezi6.bak). Si esa copia tiene palabras más recientes que las de ahora —lo que se perdió cuando la app
   hacía elegir entre la nube y el dispositivo—, se ofrece recuperarla. Si se dice que no, no se vuelve a pedir
   por esa misma copia */
async function syBak(){
  try{
    if(!SY.on||!SY.name) return;
    const b=JSON.parse(localStorage.getItem(STORE6+'.bak')||'null');
    if(!b||typeof b!=='object'||b.own!==SY.name||b.rt) return;
    const m=mergeStates(snap(),b); if(!(m.ahead>0)) return;
    const fp=m.ahead+':'+Object.keys(b.mem||{}).length+':'+JSON.stringify(b.last||null);
    if(syMeta().bakNo===fp) return;
    if(!await syAsk(U('bkT'),U('bkB',m.ahead),U('bkYes'),U('bkNo'))){
      try{ b.no=1; localStorage.setItem(STORE6+'.bak',JSON.stringify(b)); }catch(e){}   /* marcada: ya no se conserva encima de las copias nuevas */
      return syMeta({bakNo:fp}); }
    syPut(m.state); save(); await syFlush(true); toast(U('bkDone'),5000);
  }catch(e){}
}
/* ── la ventana: quién practica ──
   pfMode: pick (solo los perfiles) · pin (el PIN de un perfil elegido) · new (perfil nuevo) · has (nombre y
   PIN de un perfil que no aparece) · adm (administrador) · chpin (cambiar el PIN) */
function pfBuild(){
  pfLang=S.lang;
  const g=document.getElementById('pfm'); if(!g) return;
  if(pfMode==='adm'||pfMode==='chpin'){ g.innerHTML=pfMode==='adm'?admCard():cpCard(); admWire(); return; }
  const vals=g.classList.contains('open')?pfVals():null, tiles=pfTiles();
  g.innerHTML='<div class="gcard narrow pf"><button class="btn gx" onclick="profClose()" aria-label="\u2715">\u2715</button><h3>'+U('pfT')+'</h3><p>'+U('pfI')+'</p>'
    +'<div class="pftiles" id="pfTiles">'+tiles.map(n=>'<button class="tile" data-n="'+T(n)+'"><span class="'+avOf(n)+'">'+ini(n)+'</span><span class="tnm">'+T(n)+'</span></button>').join('')
    +'<button class="tile add" data-n=""><span class="av add">+</span><span class="tnm">'+U('pfNew')+'</span></button></div>'
    +(pfMode!=='has'?'<button class="pflink" id="pfHasLink">'+U('pfHas')+'</button>':'')
    +'<div class="pfform" id="pfForm"></div>'
    +'<div class="pffoot"><button class="pflater" onclick="profClose()">'+U('pfLater')+'</button>'+(syAdm()?'<button class="pflater" onclick="admOpen()">'+U('pfAdmin')+'</button>':'')+'</div></div>';
  g.querySelectorAll('#pfTiles .tile').forEach(b=>b.onclick=()=>{ b.dataset.n?pfTap(b.dataset.n):pfModeSet('new'); });
  const hl=document.getElementById('pfHasLink'); if(hl) hl.onclick=()=>pfModeSet('has');
  pfForm(vals);
}
function pfVals(){ const a=document.getElementById('pfName'),b=document.getElementById('pfPin'); return { name:a?a.value:'', pin:b?b.value:'' }; }
/* ── el PIN en cuatro casillas, como en Netflix ──
   El campo de verdad sigue siendo un <input> (invisible, encima de las casillas): al tocar cualquiera sale
   el teclado de números y cada cifra va llenando una casilla. Así no parece un campo de texto largo. */
const pinBox=(id,extra,cls)=>'<span class="pinw'+(cls?' '+cls:'')+'"><span class="pinb" aria-hidden="true"><i></i><i></i><i></i><i></i></span>'
  +'<input class="inp pin" id="'+id+'" type="password" inputmode="numeric" autocomplete="off" maxlength="4" '+(extra||'')+'></span>';
function pinDraw(inp){
  const v=inp.value.replace(/\D/g,'').slice(0,4); if(v!==inp.value) inp.value=v;
  const w=inp.closest('.pinw'); if(!w) return;
  w.querySelectorAll('.pinb i').forEach((b,i)=>{ b.textContent=v[i]?'\u2022':''; b.classList.toggle('on',i<v.length); b.classList.toggle('cur',i===v.length); });
}
/* la casilla activa se resalta solo en el campo que tiene el foco */
function pinFocusTo(inp){ document.querySelectorAll('.pinw.focus').forEach(w=>w.classList.remove('focus'));
  if(inp&&inp.closest&&inp.closest('.pinw')) inp.closest('.pinw').classList.add('focus'); }
/* se conecta una sola vez; «onFull» se llama en cuanto hay cuatro cifras (entrar con el PIN, pasar al campo siguiente) */
function pinWire(inp,onFull){
  if(!inp||!inp.closest('.pinw')) return;
  if(!inp.dataset.pin){ inp.dataset.pin='1';
    inp.addEventListener('input',()=>{ inp.closest('.pinw').classList.remove('bad'); pinFocusTo(inp); pinDraw(inp); if(onFull&&inp.value.length===4) onFull(); });
    inp.addEventListener('focus',()=>pinFocusTo(inp));
    inp.addEventListener('blur',()=>inp.closest('.pinw').classList.remove('focus')); }
  pinDraw(inp);
  if(document.activeElement===inp) pinFocusTo(inp);   /* ya estaba enfocado al conectarse */
}
/* PIN equivocado o incompleto: las casillas tiemblan, se vacían y vuelven a pedir el PIN */
function pinBad(inp){ if(!inp) return; inp.value=''; const w=inp.closest('.pinw'); pinDraw(inp); if(!w) return;
  w.classList.remove('bad'); void w.offsetWidth; w.classList.add('bad'); inp.focus(); pinFocusTo(inp); }
/* tras un fallo que no es del PIN (sin red, servidor…), las casillas siguen llenas: se enfocan para reintentar */
const pinFocus=()=>{ const p=document.getElementById('pfPin'); if(p){ p.focus(); pinFocusTo(p); } };
function pfForm(keep){
  const f=document.getElementById('pfForm'); if(!f) return;
  document.querySelectorAll('#pfTiles .tile').forEach(b=>b.classList.toggle('on',(pfMode==='pin'&&b.dataset.n===pfPick)||(pfMode==='new'&&!b.dataset.n)));
  if(pfMode==='pick'){ f.innerHTML=''; return; }
  const base=pfTiles().length?'pick':'new', back=pfMode===base?'':'<button class="pflink" onclick="pfModeSet(\''+base+'\')">'+U('pfBack')+'</button>', err='<div class="pferr" id="pfErr" role="alert"></div>';
  const pin=pinBox('pfPin','enterkeyhint="done"');
  if(pfMode==='pin') f.innerHTML='<div class="pfpin"><label for="pfPin">'+U('pfPinOf',pfPick)+'</label>'+pin+err+'<button class="btn pri" id="pfGo" onclick="profSend()">'+U('pfIn')+'</button><p class="pfnote">'+U('pfPinNote')+'</p></div>'+back;
  else {
    const nw=pfMode==='new', guest=nw&&!S.own&&(Object.keys(S.mem).length>0||Object.keys(S.rec).length>0);   /* sin perfil, con avance: sube con el perfil nuevo */
    f.innerHTML='<label for="pfName">'+U('pfName')+'</label><input class="inp" id="pfName" maxlength="24" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done">'
      +'<label for="pfPin">'+U('pfPin')+'</label>'+pin+'<p class="pfnote">'+(nw&&guest?U('pfKeep'):U('pfPinNote'))+'</p>'+err
      +'<button class="btn pri" id="pfGo" onclick="profSend()">'+U(nw?'pfGo':'pfIn')+'</button>'+back;
  }
  if(keep){ const a=document.getElementById('pfName'),b=document.getElementById('pfPin'); if(a) a.value=keep.name; if(b) b.value=keep.pin; }
  /* al entrar con el PIN del perfil, en cuanto están las cuatro cifras se entra solo (como en Netflix) */
  pinWire(document.getElementById('pfPin'),pfMode==='pin'?profSend:null);
  if(pfBusy) pfGoBusy(true);
}
function pfGoBusy(on){ const go=document.getElementById('pfGo'); if(!go) return; go.disabled=on; go.textContent=U(on?'pfBusy':pfMode==='new'?'pfGo':'pfIn'); }
function pfModeSet(m){
  if(pfMode==='adm'){ ADMK=''; ADMS=false; }
  pfMode=m; if(m!=='pin') pfPick=''; pfBuild();
  setTimeout(()=>{ const e=document.querySelector('#pfForm .inp'); if(e&&document.getElementById('pfm').classList.contains('open')) e.focus(); },40);
}
function pfTap(n){ pfPick=n; pfModeSet('pin'); }
function profOpen(auto){
  const g=document.getElementById('pfm'); if(!g) return; closePop();
  g.dataset.auto=auto?'1':''; g.classList.add('open'); pfMode=pfTiles().length?'pick':'new'; pfPick=''; pfBusy=false; pfBuild(); syMeta({seen:true});
  setTimeout(()=>{ const e=document.querySelector('#pfForm .inp'); if(e&&g.classList.contains('open')) e.focus(); },60);
}
function profClose(){ const g=document.getElementById('pfm'); if(!g) return; g.classList.remove('open'); pfBusy=false; if(pfMode==='adm'){ ADMK=''; ADMS=false; } }
function profErr(msg){ const e=document.getElementById('pfErr'); if(e) e.textContent=msg; }
async function profSend(){
  const go=document.getElementById('pfGo'); if(!go||pfBusy) return;
  const typed=document.getElementById('pfName'), nw=pfMode==='new', name=(nw||pfMode==='has')?typed.value.normalize('NFC').trim().replace(/\s+/g,' '):pfPick, pin=digits(document.getElementById('pfPin').value);
  if(!PF_NAME.test(name)) return profErr(U('pfEName'));
  if(!/^[0-9]{4}$/.test(pin)) return profErr(U('pfEPin'));
  const keep=nw&&!S.own;   /* perfil nuevo: el avance de este dispositivo sube con él si no era de otro perfil */
  pfBusy=true; pfGoBusy(true); profErr('');
  let r=null; try{ r=await api(nw?'create':'login',nw?{name,pin,state:keep?Object.assign(snap(),{own:name}):null}:{name,pin}); }catch(e){}
  pfBusy=false; pfGoBusy(false);
  if(!r){ profErr(U('pfENet')); return pinFocus(); }
  if(r.s>=500){ profErr(U('pfESrv')); return pinFocus(); }
  if(r.s===400){ profErr(U(r.j.error==='pin'?'pfEPin':'pfEName')); return pinFocus(); }
  if(r.s===413){ profErr(U('pfEBig')); return pinFocus(); }
  if(r.s===429){ profErr(U(r.j.error==='many'?'pfEMany':'pfELock',r.j.wait||10)); return pinFocus(); }
  if(r.s===409) return profErr(U('pfETaken'));
  /* PIN equivocado: se borra y se vuelve a pedir */
  if(r.s===401){ profErr(U('pfEBad',r.j.left||0)); return pinBad(document.getElementById('pfPin')); }
  if(r.s!==200) return profErr(U('pfENet'));
  if(syMeta().name!==r.j.name){ SY.use=0; SY.ans=0; SY.ok=0; }   /* lo medido que quedara era de otro perfil */
  SY.name=r.j.name; SY.meAdm=!!r.j.adm; SY.ver=r.j.ver||0; SY.at=r.j.at||0; syN=0; pfRemember(SY.name);
  if(r.j.state){
    /* lo de este dispositivo (si era de este perfil) se combina con la nube; lo que a la nube le faltara se sube */
    const add=syMergeIn(r.j.state,r.j.name); SY.dirty=false;
    if(add) save();
  } else if(S.own&&S.own!==r.j.name) return syFresh();   /* la nube está vacía y este avance era de otro perfil */
  else { S.own=r.j.name; SY.dirty=false; save(); }       /* la nube está vacía: sube el avance de este dispositivo */
  syMeta({name:SY.name,ver:SY.ver,dirty:SY.dirty,at:SY.at,seen:true}); profClose(); syBadge(SY.dirty?'pend':'ok');
  if(SY.dirty) syFlush(true);
  syBak();
}
/* cambiar de perfil: sube lo que falte y deja este dispositivo como nuevo (el avance sigue en el perfil) */
async function profOut(){
  closePop();
  if(!await syFlush(true)&&SY.dirty&&!confirm(U('outLose'))) return;
  try{ await api('logout'); }catch(e){}
  bakKeep(); try{ localStorage.removeItem(STORE6); }catch(e){}
  SY.use=0; SY.ans=0; SY.ok=0; syMeta({name:null,ver:0,dirty:false,use:0,ans:0,ok:0}); location.reload();
}

/* ── cambiar el PIN (el propio usuario, con el actual) ── */
function cpCard(){
  return '<div class="gcard narrow pf chpin"><button class="btn gx" onclick="profClose()" aria-label="\u2715">\u2715</button><h3>'+U('cpT')+'</h3>'
    +'<label for="cpOld">'+U('cpOld')+'</label>'+pinBox('cpOld','enterkeyhint="next"')
    +'<label for="cpNew">'+U('cpNew')+'</label>'+pinBox('cpNew','enterkeyhint="done"')
    +'<div class="pferr" id="cpErr" role="alert"></div><button class="btn pri" id="cpGo" onclick="cpSend()">'+U('cpSave')+'</button></div>';
}
function cpOpen(){
  const g=document.getElementById('pfm'); if(!g) return; closePop();
  g.dataset.auto=''; g.classList.add('open'); pfMode='chpin'; pfBuild();
  setTimeout(()=>{ const e=document.getElementById('cpOld'); if(e&&g.classList.contains('open')) e.focus(); },60);
}
async function cpSend(){
  const go=document.getElementById('cpGo'), err=document.getElementById('cpErr'); if(!go||go.disabled) return;
  const oInp=document.getElementById('cpOld'), nInp=document.getElementById('cpNew');
  const old=digits(oInp.value), pin=digits(nInp.value);
  /* un PIN incompleto no se manda: contaría como intento equivocado */
  if(!/^[0-9]{4}$/.test(old)){ err.textContent=U('pfEPin'); return pinBad(oInp); }
  if(!/^[0-9]{4}$/.test(pin)){ err.textContent=U('pfEPin'); return pinBad(nInp); }
  go.disabled=true; go.textContent=U('pfBusy'); err.textContent='';
  let r=null; try{ r=await api('pin',{old,pin}); }catch(e){}
  go.disabled=false; go.textContent=U('cpSave');
  if(!r) return err.textContent=U('pfENet');
  if(r.s===400){ err.textContent=U('pfEPin'); return pinBad(nInp); }
  if(r.s===401){ err.textContent=U('cpEBad',r.j.left||0); return pinBad(oInp); }
  if(r.s===429) return err.textContent=U('pfELock',r.j.wait||10);
  if(r.s!==200) return err.textContent=U('pfESrv');
  profClose(); toast(U('cpDone'),3000);
}

/* ── administrador: todos los perfiles, renovar un PIN olvidado, borrar, lista pública ── */
function admCard(){
  const gx='<button class="btn gx" onclick="profClose()" aria-label="\u2715">\u2715</button>';
  if(!ADMK&&!ADMS) return '<div class="gcard narrow pf adm">'+gx+'<h3>'+U('pfAdmin')+'</h3><p>'+U('adKeyI')+'</p>'
    +(SY.name?'<p class="pfnote">'+U('adKeyNote')+'</p>':'')
    +'<label for="adKey">'+U('adKey')+'</label><input class="inp" id="adKey" type="password" autocomplete="off" enterkeyhint="done"><div class="pferr" id="adErr" role="alert"></div>'
    +'<button class="btn pri" id="adGo" onclick="admIn()">'+U('pfIn')+'</button><button class="pflink" onclick="admBack()">'+U('pfBack')+'</button></div>';
  return '<div class="gcard pf adm">'+gx+'<h3>'+U('adHowGo')+'</h3><p class="pfnote">'+U('adHow')+'</p><div class="admsg" id="adMsg"></div><div id="adList"><p class="pfnote">'+U('pfBusy')+'</p></div>'
    +'<button class="pflink" onclick="admBack()">'+U('adOut')+'</button></div>';
}
function admBack(){ if(SY.name) profClose(); else pfModeSet('pick'); }
/* el administrador borró el perfil con el que está en este dispositivo: la sesión ya no vale y el dispositivo
   queda como después de salir de un perfil (el avance local se retira a .bak, como al cambiar de perfil) */
async function syGone(){
  try{ await api('logout'); }catch(e){}
  bakKeep(); try{ localStorage.removeItem(STORE6); }catch(e){}
  SY.use=0; SY.ans=0; SY.ok=0; syMeta({name:null,ver:0,dirty:false,use:0,ans:0,ok:0}); location.reload();
}
function admOpen(){
  const g=document.getElementById('pfm'); if(!g) return; closePop();
  g.dataset.auto=''; g.classList.add('open'); pfMode='adm'; ADMS=!!SY.meAdm; pfBuild();
  if(ADMS) admLoad();   /* perfil administrador: entra con la sesión, sin clave */
  setTimeout(()=>{ const e=document.querySelector('#adList .inp, #adKey'); if(e&&g.classList.contains('open')) e.focus(); },60);
}
function admWire(){
  if(pfMode==='chpin'){ const o=document.getElementById('cpOld'),nw=document.getElementById('cpNew'); if(!o||!nw) return;
    /* con las cuatro cifras del PIN actual se pasa solo al nuevo; Intro también pasa y, en el nuevo, guarda
       (el nuevo no se manda solo: primero tienen que estar los dos) */
    pinWire(o,()=>{ nw.focus(); pinFocusTo(nw); }); pinWire(nw);
    o.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); nw.focus(); pinFocusTo(nw); } };
    nw.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); cpSend(); } };
    return; }
  if(pfMode==='adm'&&!ADMK&&!ADMS){ const k=document.getElementById('adKey'); if(k) k.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); admIn(); } }; }
}
function adm(op,key,x){ const o=Object.assign({op},x||{}); if(key||ADMK) o.key=key||ADMK; return api('admin',o); }
async function admIn(){
  const k=document.getElementById('adKey'), go=document.getElementById('adGo'), err=document.getElementById('adErr'); if(!k||go.disabled) return;
  const v=k.value; if(!v) return err.textContent=U('adEKey');
  go.disabled=true; go.textContent=U('pfBusy'); err.textContent='';
  let r=null; try{ r=await adm('list',v,SY.name?{claim:1}:null); }catch(e){}   /* desde un perfil: lo hace administrador permanente */
  go.disabled=false; go.textContent=U('pfIn');
  if(!r) return err.textContent=U('pfENet');
  if(r.s===403) return err.textContent=U('adEKey');
  if(r.s===429) return err.textContent=U('pfELock',r.j.wait||15);
  if(r.s!==200) return err.textContent=U('pfESrv');
  if(r.j.adm){ SY.meAdm=true; ADMS=true; ADMK=''; } else ADMK=v;   /* ya es administrador permanente: que no vuelva a pedir la clave */
  pfBuild(); admShow(r.j.profiles||[],!!r.j.public);
  if(r.j.adm&&SY.name) admMsg(U('adIsAdm',SY.name));
}
/* los errores del panel se dicen encima de la lista */
function admMsg(x){
  const m=document.getElementById('adMsg'); if(!m) return;
  if(typeof x==='string'){ m.textContent=x; m.className='admsg'; return; }
  if(x&&x.s===403){ ADMK=''; ADMS=false; SY.meAdm=false; pfBuild(); const e=document.getElementById('adErr'); if(e) e.textContent=U('adEKey'); return; }   /* la sesión o la clave ya no valen: se pide la clave */
  m.className='admsg bad';
  m.textContent=!x?U('pfENet'):x.s===404?(x.j.error==='gone'?U('adBakGone'):U('adNoFile')):x.s===429?U('pfELock',x.j.wait||15):x.s===400?U('pfEPin'):U('pfESrv');
}
async function admLoad(){
  let r=null; try{ r=await adm('list'); }catch(e){}
  if(r&&r.s===200) admShow(r.j.profiles||[],!!r.j.public); else admMsg(r);
}
function admShow(ps,pub){
  ADM.list=ps; ADM.pub=pub; SY.all=pub?ps.map(p=>p.name):[];
  const box=document.getElementById('adList'); if(!box) return;
  const rows=ps.map((p,i)=>({p,i})), withSt=rows.filter(o=>o.p.st), without=rows.filter(o=>!o.p.st), now=Date.now();
  withSt.sort((a,b)=>(b.p.st.seen||0)-(a.p.st.seen||0)); without.sort((a,b)=>b.p.at-a.p.at);
  const tot=ps.reduce((a,p)=>a+((p.st&&p.st.tm)||0),0), act=ps.filter(p=>p.st&&p.st.seen&&now-p.st.seen<7*864e5).length;
  const ago=p=>p.st?(now-(p.st.seen||now)<9e4?U('adNow'):U('syAgo',fmt(Math.max(0,now-(p.st.seen||now))))):U('adNoSeen');
  box.innerHTML=(ps.length?'<p class="adsum"><span>'+U('adSum',ps.length,act,fmt(tot*1000))+'</span><button class="pflink" onclick="admLoad()">'+U('adRefresh')+'</button></p>':'<p class="pfnote">'+U('adEmpty')+'</p>')
    +withSt.concat(without).map(o=>admCardOf(o.p,o.i,ago(o.p))).join('')
    +'<div class="adpub"><label>'+U('adPublic')+'</label><div class="seg" id="adPub"><button data-v="1"'+(pub?' class="on"':'')+'>'+U('adYes')+'</button><button data-v="0"'+(pub?'':' class="on"')+'>'+U('adNo')+'</button></div><p class="pfnote">'+U('adPublicD')+'</p></div>';
  box.querySelectorAll('button[data-a]').forEach(b=>b.onclick=()=>admRow(b));
  box.querySelectorAll('#adPub button').forEach(b=>b.onclick=()=>admPublic(b.dataset.v==='1'));
}
/* la tarjeta de un perfil: arriba quién, cuándo y su nivel; luego tres cifras (lecciones, palabras, tiempo),
   los últimos 14 días en barras y la mejora de sus últimos 7 días; al final, las acciones */
function admCardOf(p,i,ago){
  const b='<div class="adbtns"><button class="btn sm" data-a="pin" data-i="'+i+'">'+U('adRenew')+'</button><button class="btn sm" data-a="bak" data-i="'+i+'">'+U('adBak')+(p.baks?' ('+p.baks+')':'')+'</button><button class="btn sm danger" data-a="del" data-i="'+i+'">'+U('adDel')+'</button></div>';
  const g=p.st&&p.st.pg?p.st.pg:{},lv=LVS.find(o=>o.k===g.lv)||LVS[0];
  let h='<div class="adcard"><div class="adtop"><span class="ti '+avOf(p.name)+'">'+ini(p.name)+'</span><span class="adn"><b>'+T(p.name)+'</b>'
    +(p.adm?'<span class="adtag">'+U('pfAdmin')+'<button class="adx" data-a="un" data-i="'+i+'">'+U('adUnAdm')+'</button></span>':'')
    +(p.st?'<span class="adlv">'+lv.n+'</span>':'')+'</span>'
    +'<span class="adseen'+(p.st&&p.st.seen&&Date.now()-p.st.seen<7*864e5?'':' off')+'">'+ago+'</span></div>';
  if(!p.st) return h+'<p class="adnote">'+U('adWords',p.words||0)+'</p>'+b+'</div>';
  const st=p.st,pc=g.T?Math.min(100,Math.round(g.L/g.T*100)):0,ds=st.days||[],mx=Math.max(1,...ds.map(d=>d.t));
  h+='<div class="adkpi"><div class="k"><b>'+(g.T?g.L+'<i>/'+g.T+'</i>':'\u2014')+'</b><span>'+U('adLes')+'</span><span class="bar"><i style="width:'+pc+'%"></i></span></div>'
    +'<div class="k"><b>'+(g.W||0)+'</b><span>'+U('adWrL')+(g.S?' <em>\u2605 '+g.S+'</em>':'')+'</span></div>'
    +'<div class="k"><b>'+fmt((st.tm||0)*1000)+'</b><span>'+U('adDays',st.dd||0)+'</span></div></div>'
    +'<div class="adbars" role="img" aria-label="'+T(U('adBarsT'))+'">'+ds.map(d=>'<span class="b'+(d.t?'':' z')+'" style="height:'+(d.t?Math.max(10,Math.round(d.t/mx*100)):0)+'%" title="'+T(syDayName(d.k)+(d.t?' \u00b7 '+fmt(d.t*1000):''))+'"></span>').join('')+'</div>'
    +syTrend(st)+b+'</div>';
  return h;
}
/* la mejora: sus últimos 7 días de actividad frente a los 7 anteriores */
function syTrend(st){
  const w1=st.w1||{t:0,a:0,c:0},w2=st.w2||{t:0,a:0,c:0},dl=st.dl,ds=st.days||[],to=ds[ds.length-1],from=ds.slice(-7).find(d=>d.t||d.a)||to;   /* desde su primer día con actividad de la semana */
  const chip=(l,v,c)=>'<span class="adc"><span>'+l+'</span><b'+(c?' class="'+c+'"':'')+'>'+v+'</b></span>',sg=n=>(n>0?'+':'')+n,way=n=>n>0?'up':n<0?'dn':'';
  let h='<div class="adtrend"><span class="adt">'+U(from&&from.k!==to.k?'adLast7':'adLast1',from?syDayName(from.k):'',to?syDayName(to.k):'')+'</span>';
  if(dl) h+=chip(U('adLes'),sg(dl.L),way(dl.L))+chip(U('adWrL'),sg(dl.W),way(dl.W));
  h+=chip(U('adTmL'),fmt(w1.t*1000));
  if(w1.a){ const p1=Math.round(w1.c/w1.a*100),p2=w2.a>=10?Math.round(w2.c/w2.a*100):null,up=p2!==null&&p1>=p2+3,dn=p2!==null&&p1<=p2-3;
    h+=chip(U('adAccL'),p2===null?U('adAcc1',p1):U(dn?'adAccDn':up?'adAccUp':'adAccEq',p1,p2),dn?'dn':up?'up':''); }
  return h+'</div>';
}
const syDayName=k=>{ const d=new Date(k+'T12:00:00'); return isNaN(d)?k:d.toLocaleDateString(S.lang+(S.lang==='ar'?'-u-nu-latn':''),{day:'numeric',month:'short'}); };
async function admRow(b){
  const p=ADM.list[+b.dataset.i]; if(!p) return;
  /* quitar el administrador (el enlace solo sale en los perfiles que lo son) */
  if(b.dataset.a==='un'){
    if(!confirm(U('adUnQ',p.name))) return;
    let r=null; try{ r=await adm('noadm',null,{name:p.name}); }catch(e){}
    if(!(r&&r.s===200)) return admMsg(r);
    if(p.name===SY.name) SY.meAdm=false;
    if(p.name===SY.name&&!ADMK){ toast(U('adUnDone',p.name),4000); profClose(); return; }   /* entraba por ser administrador: se cierra el panel */
    admMsg(U('adUnDone',p.name)); await admLoad(); return;
  }
  const row=b.closest('.adbtns'); if(!row) return;
  if(b.dataset.a==='del'){
    if(!confirm(U('adDelQ',p.name))) return;
    row.innerHTML='<span class="pfnote">'+U('pfBusy')+'</span>'; let r=null; try{ r=await adm('del',null,{name:p.name}); }catch(e){}
    if(r&&r.s===200){ admMsg(U('adDeleted',p.name)); pfForget(p.name); if(p.name===SY.name){ await syGone(); return; } await admLoad(); } else { admMsg(r); await admLoad(); }
    return;
  }
  /* las copias de seguridad: se listan en la misma fila y cada una se puede restaurar */
  if(b.dataset.a==='bak'){
    row.innerHTML='<span class="pfnote">'+U('pfBusy')+'</span>';
    let r=null; try{ r=await adm('backups',null,{name:p.name}); }catch(e){}
    if(!(r&&r.s===200)){ admMsg(r); await admLoad(); return; }
    const when=t=>t?new Date(t).toLocaleString(S.lang+(S.lang==='ar'?'-u-nu-latn':''),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'—';
    row.innerHTML=(r.j.days.length?r.j.days.map(d=>'<button class="btn sm" data-k="'+T(d.k)+'" data-at="'+(+d.at||0)+'">'+U('adBakRestore')+' · '+T(when(+d.at||0))+'</button>').join(''):'<span class="pfnote">'+U('adBakNone')+'</span>')
      +'<button class="btn sm" id="adBCancel">'+U('adCancel')+'</button><p class="pfnote adbk">'+U('adBakKeep')+'</p>';
    row.querySelector('#adBCancel').onclick=()=>admLoad();
    row.querySelectorAll('button[data-k]').forEach(x=>x.onclick=async()=>{
      const at=+x.dataset.at||0;
      if(!confirm(U('adBakQ',p.name,when(at)))) return;
      row.innerHTML='<span class="pfnote">'+U('pfBusy')+'</span>';
      let q=null; try{ q=await adm('restore',null,{name:p.name,k:x.dataset.k}); }catch(e){}
      if(!(q&&q.s===200)){ admMsg(q); await admLoad(); return; }
      admMsg(U('adBakDone',p.name,when(at))); await admLoad(); });
    return;
  }
  /* renovar el PIN: se escribe en la misma fila */
  row.innerHTML=pinBox('adPin','aria-label="'+T(U('adNewPin',p.name))+'" enterkeyhint="done"','sm')+'<button class="btn sm pri" id="adSave">'+U('adSave')+'</button><button class="btn sm" id="adCancel">'+U('adCancel')+'</button>';
  const inp=row.querySelector('#adPin'); pinWire(inp); inp.focus();
  row.querySelector('#adCancel').onclick=()=>admLoad();
  const savePin=async()=>{ const pin=digits(inp.value); if(!/^[0-9]{4}$/.test(pin)) return pinBad(inp); let r=null; try{ r=await adm('pin',null,{name:p.name,pin}); }catch(e){}
    if(r&&r.s===200){ admMsg(U('adDone',p.name,pin)); await admLoad(); } else { admMsg(r); await admLoad(); } };
  row.querySelector('#adSave').onclick=savePin;
  inp.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); savePin(); } };
}
function pfForget(n){ pfSave(pfKnown().filter(x=>x.n!==n)); }
async function admPublic(v){
  let r=null; try{ r=await adm('public',null,{val:v?1:0}); }catch(e){}
  if(r&&r.s===200) admLoad(); else admMsg(r);
}

/* al abrir la versión publicada: mira si hay función y sesión, baja el avance de la nube y ofrece los perfiles */
async function syInit(){
  if(!/^https?:$/.test(location.protocol)) return;
  let hj=null; try{ const h=await fetch('api/prof',{cache:'no-store'}); if(h.ok) hj=await h.json(); }catch(e){}
  if(!hj||hj.ok!==true) return;
  SY.on=true; SY.admin=!!hj.admin;
  let m=null; try{ m=await api('me'); }catch(e){}
  if(m&&m.s===200&&!m.j.anon&&m.j.name){
    SY.name=m.j.name; SY.ver=m.j.ver||0; SY.at=m.j.at||0; SY.meAdm=!!m.j.adm; pfRemember(SY.name);
    const meta=syMeta(), other=meta.name!==m.j.name;   /* other: lo que quedara pendiente era de otro perfil */
    SY.use=other?0:Math.min(86400,meta.use|0); SY.ans=other?0:Math.min(5000,meta.ans|0); SY.ok=Math.min(SY.ans,meta.ok|0);
    /* lo de este dispositivo se combina con la nube (si es de este perfil) y lo que a la nube le faltara se sube */
    let add=false;
    if(m.j.state) add=syMergeIn(m.j.state,m.j.name);
    else if(S.own===m.j.name){ add=true; save(); }   /* la nube está vacía y aquí hay avance de este perfil: se sube */
    SY.dirty=false; if(add){ S.own=m.j.name; save(); }
    syMeta({name:SY.name,ver:SY.ver,dirty:SY.dirty,at:SY.at,seen:true}); profClose(); syBadge(add?'pend':'ok');
    if(add) syFlush(true);
    syBak();
    return;
  }
  /* sin sesión: los perfiles que se ofrecen y la pantalla de quién practica */
  try{ const l=await api('list'); if(l&&l.s===200) SY.all=Array.isArray(l.j.profiles)?l.j.profiles:[]; }catch(e){}
  syTop();
  profOpen(true);   /* sin perfil activo, siempre se ofrece elegirlo */
}
/* montaje: ventana, botón, cierre de pestaña (sube lo pendiente) y vuelta de la conexión */
document.body.insertAdjacentHTML('beforeend','<div class="modal" id="pfm" onclick="if(event.target===this)profClose()"></div>');
document.getElementById('pfm').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); if(pfMode!=='adm'&&pfMode!=='chpin') profSend(); } });
$('#profBtn').onclick=e=>{ e.stopPropagation(); togglePop('#profPop'); };
pfBuild();
addEventListener('pagehide',()=>{ if(!SY.on||!SY.name||!SY.dirty||!navigator.sendBeacon) return; let rep=null; try{ rep=syRep(); }catch(e){}
  if(navigator.sendBeacon('api/prof',new Blob([JSON.stringify(Object.assign({a:'save',ver:SY.ver,state:snap()},rep))],{type:'application/json'}))) syGot(rep); });
/* uso: cualquier toque marca la actividad; cada 15 s se cuenta el tiempo (syTick) */
['pointerdown','keydown','touchstart','wheel','scroll','input'].forEach(ev=>addEventListener(ev,()=>{ syAct=Date.now(); },{passive:true,capture:true}));
setInterval(syTick,15e3);
addEventListener('online',()=>{ if(SY.dirty||SY.use||SY.ans) syFlush(true); });
/* al volver a la app (de otro programa, de otra pestaña o con el botón atrás) y cada 2 min mientras está a la vista
   y alguien la usa: mirar si la nube cambió. Dejada abierta sin tocarla, cada 15 min: cada consulta cuenta en la
   cuota diaria de la base de datos */
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') syRefresh(true); });
addEventListener('pageshow',e=>{ if(e.persisted) syRefresh(true); });
setInterval(()=>{ if(document.visibilityState!=='visible') return;
  if(Date.now()-syAct<6e5) syRefresh();
  else if(Date.now()-syRfSlow>=9e5){ syRfSlow=Date.now(); syRefresh(); } },12e4);
load();
syRstTake();
/* cabecera: logo · navegación · idioma · tema · ajustes (modo de práctica, tema, reiniciar).
   El idioma lleva su menú junto al botón; el tema se cambia de un toque y también desde Ajustes. */
$('#nav').innerHTML=['home','lib','theory','exam'].map(k=>'<button data-n="'+k+'" onclick="go(\''+k+'\')"></button>').join('');
$('#modeSeg').innerHTML='<button data-m="easy" onclick="setMode(\'easy\')"></button><button data-m="hard" onclick="setMode(\'hard\')"></button>';
const langRows=id=>{ $(id).innerHTML=LANGS.map(l=>'<button class="lrow'+(S.lang===l?' on':'')+'" data-lg="'+l+'" onclick="pickLang(\''+l+'\')"><span class="cd">'+l.toUpperCase()+'</span><span class="nm">'+LANGN[l]+'</span>'+(S.lang===l?'<span class="ok">\u2713</span>':'')+'</button>').join(''); };
/* menús de la barra: solo uno abierto; se cierran al elegir, al tocar fuera o con Escape */
const closePop=()=>{ ['#langPop','#pop','#profPop'].forEach(k=>$(k).classList.remove('open')); $('#langBtn').setAttribute('aria-expanded','false'); $('#gear').classList.remove('on'); };
const togglePop=id=>{ const was=$(id).classList.contains('open'); closePop(); if(!was){ $(id).classList.add('open'); if(id==='#langPop') $('#langBtn').setAttribute('aria-expanded','true'); else if(id==='#pop') $('#gear').classList.add('on'); if(id==='#profPop') $(id).innerHTML=syPop(); if(id!=='#pop') popAlign(id); } };
function pickLang(l){ setLang(l); closePop(); }
$('#themeSeg').innerHTML='<button data-th="dark" onclick="setTheme(\'dark\')"></button><button data-th="light" onclick="setTheme(\'light\')"></button>';
$('#resetBtn').onclick=resetProgress;
$('#langBtn').onclick=e=>{ e.stopPropagation(); togglePop('#langPop'); };
$('#themeBtn').onclick=()=>toggleTheme();
$('#gear').onclick=e=>{ e.stopPropagation(); togglePop('#pop'); };
document.addEventListener('click',e=>{ const t=e.target; if(t.closest&&!t.closest('.pop,#langBtn,#gear,#profBtn')) closePop(); });
/* al bajar por el camino, la barra fina sustituye a la cabecera */
window.addEventListener('scroll',()=>{ const h=document.querySelector('.lh'); document.body.classList.toggle('hstuck',!!h&&h.getBoundingClientRect().bottom<64); },{passive:true});
let mapNarrow=window.innerWidth<700;
window.addEventListener('resize',()=>{ const n=window.innerWidth<700; if(n!==mapNarrow){ mapNarrow=n; if(S.view==='home') render(); } });
render();
/* perfil: solo si api/prof responde (versión publicada) */
syInit();
