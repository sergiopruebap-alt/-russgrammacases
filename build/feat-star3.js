// Tercera estrella: el modo Escribir es la técnica final.
//   · ★★★ = todas las palabras afianzadas escribiendo (caja ≥3) y nada por reforzar;
//   · en modo Escribir, lo que ya está firme se afianza aunque todavía no le toque (grupo «wr», hasta 6, al final
//     de la sesión, solo si la lección ya no tiene palabras nuevas);
//   · la lección superada ofrece «Afianzar escribiendo» y el resultado dice qué falta para la ★★★.
// Uso: node build/feat-star3.js (una sola vez; si algo no cuadra exactamente, no escribe nada)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };
const sub = (from, to, nExp) => { const n = s.split(from).length - 1; one(n === (nExp || 1), 'esperados ' + (nExp || 1) + ', hay ' + n + ': ' + from.slice(0, 70)); if (!errs.length) s = s.split(from).join(to); };
const line = (prefix, ...repl) => { const hits = s.split('\n').map((l, i) => l.trim().startsWith(prefix) ? i : -1).filter(i => i >= 0);
  one(hits.length === 1, 'línea «' + prefix.slice(0, 50) + '»: esperada 1, hay ' + hits.length);
  if (hits.length === 1) { const L = s.split('\n'); L.splice(hits[0], 1, ...repl); s = L.join('\n'); } };
const setKey = (k, es, en, ru, ar) => { const re = new RegExp('\\b' + k + ':\\[[^\\]]*\\],?'), n = (s.match(re) || []).length; one(n === 1, 'clave ' + k + ': esperada 1, hay ' + n); if (!errs.length) s = s.replace(re, k + ':[' + [es, en, ru, ar].map(x => "'" + x + "'").join(',') + '],'); };
const addKeys = txt => { const n = s.split('const UI={').length - 1; one(n === 1, 'const UI={ no aparece una sola vez'); if (!errs.length) s = s.split('const UI={').join('const UI={\n' + txt); };

/* ── 1. memoria: lo firme se afianza escribiéndolo, aunque aún no le toque ── */
line('if(m.b===0||now>=m.d){', "    if(m.b===0||now>=m.d||(g.written=S.mode==='hard'&&m.b===2&&!slow&&q.k!=='pick'&&q.k!=='sort')){   // tocaba repasar: sube de caja; lo firme se afianza escribiéndolo");
sub("  else if(g.promoted) m=U('fbL'+Math.min(4,g.to),fmt(IV[g.to]));",
    "  else if(g.promoted) m=g.written?U('fbWr',fmt(IV[g.to])):U('fbL'+Math.min(4,g.to),fmt(IV[g.to]));");

/* ── 2. medidas por lección: afianzado, cuántas se pueden afianzar ya escribiendo y la regla de las estrellas ── */
line('«Por reforzar» = con un fallo o una respuesta con dudas sin resolver.', '   «Por reforzar» = con un fallo o una respuesta con dudas sin resolver.');
line('★★★ todo firme y nada por reforzar.', '   Afianzado = caja ≥3 (acertada escribiendo). Estrellas: ★ superada · ★★ 80 % firme · ★★★ todo afianzado', '   escribiendo y nada por reforzar.');
sub("const its=LES[v][i].items,now=Date.now(); let lrn=0,fir=0,con=0,du=0,fail=0,slow=0,seen=0,nx=Infinity;",
    "const its=LES[v][i].items,now=Date.now(); let lrn=0,fir=0,con=0,afz=0,du=0,fail=0,slow=0,seen=0,nx=Infinity,wr=0;");
sub("if(m.b>=2) fir++; if(m.b>=4) con++;", "if(m.b>=2) fir++; if(m.b>=3) afz++; if(m.b>=4) con++;");
sub("if(m.x) fail++; if(m.s) slow++; if(m.d<=now) du++; else nx=Math.min(nx,m.d-now); });",
    "if(m.x) fail++; if(m.s) slow++; if(m.d<=now) du++; else nx=Math.min(nx,m.d-now);\n"
  + "    /* se puede afianzar escribiendo ya: está firme, sin fallo ni duda, no le toca todavía y se escribe (no es elección ni clasificación) */\n"
  + "    if(m.b===2&&!m.x&&!m.s&&m.d>now&&o.it.k!=='pick'&&o.it.k!=='sort') wr++; });");
sub("  const stars=!pass?0:firm>=1&&fx===0?3:firm>=.8?2:1;   // superada · 80 % firme · todo firme y nada por reforzar",
    "  const deep=afz/tot,stars=!pass?0:deep>=1&&fx===0?3:firm>=.8?2:1;   // superada · 80 % firme · todo afianzado escribiendo y nada por reforzar");
sub("cp:Math.round(con/tot*100),pass,stars,firm,", "cp:Math.round(con/tot*100),dp:Math.round(deep*100),wr,wait:tot-afz-wr,pass,stars,firm,deep,");

/* ── 3. sesiones: grupo «afianzar escribiendo» ── */
sub("no queda otra cosa y sigue sin superarse (para rematarla).",
    "no queda otra cosa y sigue sin superarse (para rematarla) · wr = afianzar escribiendo: lo firme que aún no se\n   escribió bien, en modo Escribir y sin palabras nuevas pendientes (el paso final de la ★★★).");
sub(".slice(0,10);\n  return {fx,rev,pr,sp,nw,own,pend:pend.length+rev.length}; }",
    ".slice(0,10),\n"
  + "    /* afianzar escribiendo: en modo Escribir, lo que ya está firme y todavía no se escribió bien vuelve aunque no\n"
  + "       le toque (hasta 6, al final de la sesión) cuando la lección ya no tiene palabras nuevas: es el paso de la ★★★ */\n"
  + "    wr=S.mode==='hard'&&!late&&!fresh.length?its.filter(o=>{ const m=S.mem[o.id]; return m&&m.b===2&&!m.x&&!m.s&&m.d>Date.now()&&o.it.k!=='pick'&&o.it.k!=='sort'&&!inA(fx,o)&&!inA(rev,o)&&!inA(own,o); }).slice(0,6):[];\n"
  + "  return {fx,rev,pr,sp,nw,own,wr,pend:pend.length+rev.length}; }");
sub("p.nw.length+p.fx.length+p.rev.length+p.pr.length+p.own.length>0;", "p.nw.length+p.fx.length+p.rev.length+p.pr.length+p.own.length+p.wr.length>0;");
sub("sg:exam?'':sgOf(o),", "sg:exam?'':o.wr?'wr':sgOf(o),");
sub("  if(!lead.length&&!rest.length) return none(dueIn(v,i).nx,'les',i);\n  begin(lead.concat(shuffle(rest)),v,i); }",
    "  if(!lead.length&&!rest.length&&!p.wr.length) return none(dueIn(v,i).nx,'les',i);\n  begin(lead.concat(shuffle(rest),p.wr.map(o=>Object.assign({},o,{wr:1}))),v,i); }\n"
  + "/* La técnica final de la ★★★: se pasa a Escribir y se afianza lo firme de la lección */\n"
  + "function startWriting(i){ setMode('hard'); startLes(i); }");
sub("S.comp={fx:0,rv:0,nw:0};", "S.comp={fx:0,rv:0,nw:0,wr:0};");
sub("S.comp[q.sg==='nw'?'nw':q.sg==='fx'?'fx':'rv']++;", "S.comp[q.sg==='nw'?'nw':q.sg==='fx'?'fx':q.sg==='wr'?'wr':'rv']++;");
sub("const chip=(k,n)=>n?'<span class=\"cs '+k+'\">'+U(k==='fx'?'tagFx':k==='rv'?'tagRv':'tagNw')+' <b>'+n+'</b></span>':'';\nconst compN=(fx,rv,nw)=>chip('fx',fx)+chip('rv',rv)+chip('nw',nw);",
    "const chip=(k,n)=>n?'<span class=\"cs '+k+'\">'+U(k==='fx'?'tagFx':k==='wr'?'tagWr':k==='rv'?'tagRv':'tagNw')+' <b>'+n+'</b></span>':'';\nconst compN=(fx,rv,nw,wr)=>chip('fx',fx)+chip('wr',wr)+chip('rv',rv)+chip('nw',nw);");
sub("compN(p.fx.length,p.rev.length+p.pr.length+p.sp.length+p.own.length,p.nw.length)", "compN(p.fx.length,p.rev.length+p.pr.length+p.sp.length+p.own.length,p.nw.length,p.wr.length)", 2);
sub("compN(S.comp.fx,S.comp.rv,S.comp.nw)", "compN(S.comp.fx,S.comp.rv,S.comp.nw,S.comp.wr)", 2);
sub("  if(q.sg==='nw') return '<span class=\"qt nw\">'+U('tagNw')+'</span>';",
    "  if(q.sg==='wr') return '<span class=\"qt wr\">'+U('tagWr')+'</span>';\n  if(q.sg==='nw') return '<span class=\"qt nw\">'+U('tagNw')+'</span>';");
sub("x.sg==='rv'||x.sg==='sp'))", "x.sg==='rv'||x.sg==='sp'||x.sg==='wr'))");

/* ── 4. página de la lección: medida, botón y pistas ── */
sub("U('consol')+' '+x.cp+' % \\u00b7 '+U('fxL')", "U('deep')+' '+x.dp+' % \\u00b7 '+U('fxL')");
sub(String.raw`\u25b6 '+(x.pass?U('reviewW'):x.seen?U('cont'):U('begin'))+'</button>';`,
    String.raw`\u25b6 '+(x.pass?(S.mode==='hard'&&p.wr.length&&!p.nw.length?U('wrBtn'):U('reviewW')):x.seen?U('cont'):U('begin'))+'</button>';`);
{ const L0 = s.split('\n'), i0 = L0.findIndex(l => l.trim().startsWith('const tom=nxx<=BRK'));
  line("const tom=nxx<=BRK&&isFinite(nxx)?", L0[i0],
    String.raw`  /* lección superada sin la ★★★: si quedan palabras que se pueden afianzar escribiendo, se ofrece el paso final */`,
    String.raw`  write=x.pass&&x.stars<3&&x.wr>0&&S.mode!=='hard'?'<button class="btn big" onclick="startWriting('+i+')">\u270d\ufe0f '+U('wrBtn')+'</button>':'';`); }
sub("'<div class=\"lc-act\">'+act+(act!==tom?tom:'')+'<div class=\"mrow\"><b>'+U('ansMode')+'</b>",
    "'<div class=\"lc-act\">'+act+(act!==tom?tom:'')+write+'<div class=\"mrow\"><b>'+U('ansMode')+'</b>");
sub("  return U('missN','\\u2605\\u2605\\u2605',g(U('solid')+' '+num(x.firm),'100 %')+' \\u00b7 '+g(U('fxL'),0)); }",
    String.raw`  return U('missN','\u2605\u2605\u2605',[g(U('deep')+' '+x.dp+' %','100 %'),x.wr?U(x.wr===1?'missWr1':'missWr',x.wr):'',x.wait?U(x.wait===1?'missWait1':'missWait',x.wait):'',x.fx?g(U('fxL'),0):''].filter(Boolean).join(' \u00b7')); }`);
sub("row(U('learned')+' \\u00b7 '+U('solid'),cx.lp+' % \\u00b7 '+cx.fp+' %')", "row(U('learned')+' \\u00b7 '+U('solid')+' \\u00b7 '+U('deep'),cx.lp+' % \\u00b7 '+cx.fp+' % \\u00b7 '+cx.dp+' %')");

/* ── 5. guía y textos ── */
sub("step(U('s3'),U('s3d'))", "step(U('s3'),U('s3d'))+step(U('s4'),U('s4d'))");
setKey('rule3', 'todas las palabras afianzadas escribiendo (modo Escribir) y nada por reforzar', 'every word consolidated by typing (Typing mode) and nothing left to reinforce', 'все слова закреплены письмом (режим «Ввод») и ничего не ждёт усиления', 'كل الكلمات مُرسَّخة بالكتابة (وضع الكتابة) ولا شيء ينتظر التعزيز');
setKey('modeOpt', 'Opciones: eliges la respuesta entre varias. Así se llega a la ★★; la ★★★ se gana escribiendo.', 'Choices: you pick the answer from options. This gets you to ★★; ★★★ is earned by typing.', 'Варианты: вы выбираете ответ из предложенных. Так можно дойти до ★★; ★★★ получают вводом.', 'اختيار: تختار الإجابة من خيارات. يوصلك إلى ★★؛ أما ★★★ فتُنال بالكتابة.');
setKey('modeTyp', 'Escribir: escribes la respuesta. Es la técnica final: afianza lo firme y abre la ★★★.', 'Typing: you write the answer. It is the final technique: it consolidates what is solid and unlocks ★★★.', 'Ввод: вы пишете ответ сами. Это последний приём: закрепляет прочно выученное и открывает ★★★.', 'كتابة: تكتب الإجابة بنفسك. هي التقنية الختامية: تثبّت ما راسخ وتفتح ★★★.');
setKey('fbCap', 'Ya está firme. Para afianzarla y llegar a la ★★★, prácticala escribiendo', 'It is solid now. To consolidate it and reach ★★★, practise it by typing', 'Теперь оно прочно. Чтобы закрепить его и получить ★★★, тренируйте его вводом', 'أصبحت راسخة. لتثبيتها والوصول إلى ★★★ تدرّب عليها بالكتابة');
setKey('howT', 'La ruta se recorre de arriba abajo: cada nodo es una lección y se abre al superar la anterior. Una lección queda superada con 80 % aprendido y 80 % de aciertos (★), firme cuando el 80 % de sus palabras están aprendidas dos veces (★★) y dominada cuando todas sus palabras están afianzadas escribiendo, en el modo Escribir, y no queda nada por reforzar (★★★). Lo que aprendes vuelve a los 7 min, al día siguiente, a los 3 días y a los 7 días: cada acierto a tiempo lo hace durar más; un fallo lo baja y lo marca para reforzar. Y todas las sesiones traen un poco de las lecciones anteriores, aunque todavía no les toque: por eso lo visto no se olvida. Esa vuelta constante es el aprendizaje espiralado. Al completar un nivel se desbloquea el siguiente: no hace falta elegirlo.', 'The path runs from top to bottom: each node is a lesson and opens when you pass the one before. A lesson is passed with 80 % learned and 80 % correct (★), solid when 80 % of its words have been right twice (★★) and mastered when all its words have been consolidated by typing, in Typing mode, and nothing is left to reinforce (★★★). What you learn comes back after 7 min, the next day, after 3 days and after 7 days: each correct answer on time makes it last longer; a miss moves it down and marks it for reinforcement. And every session brings a little from earlier lessons, even when it is not due yet: that is why nothing you have seen is forgotten. That constant return is spiral learning. Completing a level unlocks the next one; there is nothing to choose.', 'Путь проходится сверху вниз: каждый узел — это урок, который открывается после предыдущего. Урок пройден, когда 80 % выучено и 80 % верных ответов (★); прочно — когда 80 % его слов дважды отвечены верно (★★); освоен — когда все его слова закреплены письмом, в режиме «Ввод», и ничего не ждёт усиления (★★★). Выученное возвращается через 7 мин, на следующий день, через 3 дня и через 7 дней: каждый верный ответ вовремя продлевает память; ошибка понижает слово и отмечает его для усиления. И каждая сессия приносит немного из прошлых уроков, даже если ещё не пора: поэтому пройденное не забывается. Это постоянное возвращение и есть спиральное обучение. Пройдя уровень, вы открываете следующий: выбирать ничего не нужно.', 'يُقطع المسار من الأعلى إلى الأسفل: كل عقدة درس يُفتح باجتياز الذي قبله. يُجتاز الدرس بـ80 % متعلَّمًا و80 % إجابات صحيحة (★)، ويصبح راسخًا عندما تُجاب 80 % من كلماته صحيحًا مرتين (★★)، ومتقَنًا عندما تكون كل كلماته مُرسَّخة بالكتابة، في وضع الكتابة، ولا يبقى ما ينتظر التعزيز (★★★). يعود ما تتعلمه بعد 7 دقائق، ثم في اليوم التالي، ثم بعد 3 أيام، ثم بعد 7 أيام: كل إجابة صحيحة في وقتها تجعله يبقى أطول؛ والخطأ ينزله ويعلّمه للتعزيز. وكل جلسة تجلب قليلًا من الدروس السابقة حتى لو لم يحن موعده: لذلك لا يُنسى ما رأيته. هذا العود الدائم هو التعلّم اللولبي. بإكمال المستوى يُفتح الذي يليه؛ لا حاجة لاختياره.');
addKeys([
  "deep:['Afianzado','Written solid','Укреплено','مُرسَّخ'],",
  "wrBtn:['Afianzar escribiendo','Practise by typing','Закрепить письмом','ثبّت بالكتابة'],",
  "tagWr:['✍️ Afianzar','✍️ Consolidate','✍️ Закрепление','✍️ تثبيت'],",
  "fbWr:['✍️ ¡Afianzada! La escribiste bien: vuelve en {0}','✍️ Written solid! You typed it right: it comes back in {0}','✍️ Укреплено! Вы написали его верно: вернётся через {0}','✍️ مُرسَّخة! كتبتها صحيحًا: تعود بعد {0}'],",
  "missWr:['afianza escribiendo {0} palabras (pasa a Escribir)','consolidate {0} words by typing (switch to Typing)','закрепить письмом слова ({0}) в режиме «Ввод»','ثبّت {0} كلمات بالكتابة (بدّل إلى وضع الكتابة)'],",
  "missWr1:['afianza escribiendo 1 palabra (pasa a Escribir)','consolidate 1 word by typing (switch to Typing)','закрепить письмом 1 слово в режиме «Ввод»','ثبّت كلمة واحدة بالكتابة (بدّل إلى وضع الكتابة)'],",
  "missWait:['{0} esperan su repaso o aún no están firmes','{0} are waiting for their review or are not solid yet','{0} ждут своего повтора или ещё не прочно','{0} تنتظر مراجعتها أو لم ترسخ بعد'],",
  "missWait1:['1 espera su repaso o aún no está firme','1 is waiting for its review or is not solid yet','1 ждёт своего повтора или ещё не прочно','واحدة تنتظر مراجعتها أو لم ترسخ بعد'],",
  "s4:['4 · Escribe para la tercera estrella','4 · Type your way to the third star','4 · Пишите ради третьей звезды','٤ · اكتب لنيل النجمة الثالثة'],",
  "s4d:['Con Opciones llegas hasta la ★★. Para la ★★★ pasa a Escribir y responde cada palabra escribiéndola: lo que ya está firme queda afianzado y la lección se vuelve dominada.','With Choices you get as far as ★★. For ★★★ switch to Typing and answer each word by writing it: what is already solid gets consolidated and the lesson becomes mastered.','С «Вариантами» можно дойти до ★★. Для ★★★ перейдите в «Ввод» и отвечайте на каждое слово письменно: то, что уже прочно, закрепится, и урок будет освоен.','بوضع «اختيار» تصل إلى ★★. أما ★★★ فبدّل إلى وضع الكتابة وأجب عن كل كلمة بكتابتها: ما راسخ يُثبَّت، ويصبح الدرس متقَنًا.'],"
].join('\n'));

/* ── src/extra.css ── */
let c = fs.readFileSync('src/extra.css', 'utf8');
{ const from = '.cs.rt{'; one(c.split(from).length - 1 === 1 && c.indexOf('.cs.wr{') < 0, 'css: no encuentro .cs.rt o ya está cambiado');
  if (!errs.length) c = c.split(from).join('.cs.wr{background:color-mix(in srgb,var(--warn) 16%,var(--bg3));color:var(--tx)}\n' + from); }
{ const from = '.qt.ag{'; one(c.split(from).length - 1 === 1 && c.indexOf('.qt.wr{') < 0, 'css: no encuentro .qt.ag');
  if (!errs.length) c = c.split(from).join('.qt.wr{background:color-mix(in srgb,var(--warn) 22%,transparent);color:var(--warn)}\n' + from); }

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', s); fs.writeFileSync('src/extra.css', c);
console.log('ok: tercera estrella con el modo Escribir como técnica final');
