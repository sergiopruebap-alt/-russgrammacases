/* ══════════════════════════════════════════════════════════
   PRÁCTICA
   Arriba, qué sesión es y qué lleva; en cada pregunta, de qué grupo es (nueva, repaso,
   refuerzo u «otra vez»); tras responder, qué le ha pasado a esa palabra y si vuelve.
   ══════════════════════════════════════════════════════════ */
const chip=(k,n)=>n?'<span class="cs '+k+'">'+U(k==='fx'?'tagFx':k==='rv'?'tagRv':'tagNw')+' <b>'+n+'</b></span>':'';
const compN=(fx,rv,nw)=>chip('fx',fx)+chip('rv',rv)+chip('nw',nw);
const seenAgo=ms=>ms<MIN*1.5?U('justNow'):U('ago',fmt(ms));
/* Etiqueta de grupo de cada pregunta */
function qTag(q){ if(!q.sg) return ''; const w=q.was||{};
  if(q.ret) return '<span class="qt rt">'+U('tagRt')+'</span><span class="qd">'+U(q.retWhy==='slow'?'rtS':'rtX')+'</span>';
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
    from=q.li>=0&&!q.curLes&&!q.ft&&!q.exam?'<div class="qfrom">'+U('fromLes')+': <b>'+T(lName(q.lv,q.li))+'</b></div>':'',
    strip=S.comp&&!S.exam&&!S.free&&compN(S.comp.fx,S.comp.rv,S.comp.nw)?'<div class="cstrip">'+compN(S.comp.fx,S.comp.rv,S.comp.nw)
      +(S.rt.length?'<span class="cs rt">\ud83c\udfaf '+U('retPending',S.rt.length)+'</span>':'')+'</div>':'';
  const promptHtml=q.k==='sort'?'<div class="qtext ru">'+T(q.prompt)+'</div><div class="qhint">'+t('hint_sort')+'</div>'
    :'<div class="qtext ru">'+T(trPrompt(q.prompt)).replace(/___/g,'<span class="gap">&nbsp;</span>')+'</div>';
  app.innerHTML='<div class="pr"><button class="back" onclick="quit()">'+t('exit')+'</button>'
    +'<div class="pr-head"><div class="t"><b>'+T(title)+'</b><span>'+t('item_of',{i:S.qi+1,n:S.q.length,ok:S.ok})+'</span></div>'
    +'<div class="pill" style="'+(S.streak>=5?'background:var(--ac);color:#fff':'')+'">\ud83d\udd25 '+S.streak+'</div></div>'
    +strip
    +'<div class="pr-bar"><i style="width:'+Math.round(S.qi/S.q.length*100)+'%"></i></div>'
    +'<div class="qcard" id="qc"><div class="qtags"><span class="qtag">'+types[q.k]+(S.mode==='hard'&&isInput?' \u00b7 '+t('easy_mode'):'')+'</span>'+qTag(q)+'</div>'+from+promptHtml
    +(isInput?'<div class="inp-wrap"><input class="inp" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+hints[q.k]+'\u2026"></div>'+(multi(q.answer)&&!q.exam?'<div class="qhint" id="multi">'+U('multiBlank')+'</div>':'')
      :'<div class="opts" id="opts">'+q.opts.map((o,i)=>'<button class="opt" data-i="'+i+'" onclick="answer('+i+')"><span class="k">'+(i+1)+'</span><span class="'+(q.k==='sort'||q.exam?'':'ru')+'">'+T(q.k==='sort'?tc(String(o.txt)):tr(String(o.txt)))+'</span></button>').join('')+'</div>')
    +'<div id="fb"></div></div>'
    +'<div class="pr-foot" id="foot"><button class="btn" onclick="skip()">'+U('dontKnow')+'</button>'
    +(isInput?'<button class="btn pri" onclick="answerInput()">'+t('check')+'</button>':'<div style="flex:1"></div>')
    +'<div class="kbd">'+(isInput?t('kbd_enter'):t('kbd_nums'))+' \u00b7 '+t('kbd_esc')+'</div></div></div>';
  const inp=$('#inp'); if(isInput&&inp) inp.focus();
  /* al re-dibujar (p. ej. cambiar de idioma) se conserva la respuesta y el cronómetro */
  if(S.answered&&S.ans&&S.ans.key===key){ S.qStartTime=Date.now()-S.ans.dt; paintAnswer(q); showFeedback(q); }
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
  if(good){ S.ok++; S.streak++; S.best=Math.max(S.best,S.streak); } else S.streak=0;
  S.ans={key:S.qi+':'+q.id,good:!!good,given:String(given||''),trapTxt:trapTxt||null,g,dt,back,fix};
  save(); paintAnswer(q); showFeedback(q); }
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
  else if(g.promoted) m=U('fbUp',g.to,fmt(IV[g.to]));
  else if(g.top) m=U('fbTop',fmt(g.next));
  else m=U('fbStay',fmt(g.next));
  const spd=a.good?(g.fast?'<span class="spd f">\u26a1 '+U('fast')+'</span>':'<span class="spd s">'+U('slow',sec)+'</span>'):'';
  const rt=a.back===1?'<span class="rt w">'+U(a.good?'rtSlow':'rtWill',sec)+'</span>'
    :a.back===2?'<span class="rt n">'+U(a.good?'rtSlowN':'rtNext',sec)+'</span>'
    :a.fix?'<span class="rt ok">'+U('rtFixed')+'</span>':'';
  return '<div class="srs"><span>'+m+'</span>'+spd+rt+'</div>'; }
function showFeedback(q){ const a=S.ans,good=a.good;
  let h='<div class="fb '+(good?'ok':'no')+'"><b>'+(good?t('correct'):t('incorrect'))+'</b>';
  if(!good) h+='<div class="sol">'+T(solutionOf(q))+'</div>';
  if(q.why) h+='<div class="why">'+tr(q.why)+'</div>';
  /* la palabra elegida va en línea y con su grafía original (el <b> del título la ponía en mayúsculas) */
  if(!good&&a.trapTxt) h+='<div class="trap">'+t('trap_warn',{w:T(q.k==='sort'?tc(a.trapTxt):q.exam?tr(a.trapTxt):a.trapTxt)}).replace('<b>','<span class="tw">').replace('</b>','</span>')+'</div>';
  h+=srsLine(a)+'</div>';
  $('#fb').innerHTML=h;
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
      +'<div class="be-a">'+(f.wrong?'<span class="w">\u2717 '+T(tr(String(f.wrong)))+'</span>':noAns?'<span class="w">\u2717 '+U('brkNoAns')+'</span>':'')+'<span class="r">\u2713 '+T(tr(sol))+'</span></div>'+(it.why?'<div class="why">'+tr(it.why)+'</div>':'')+'</div>'; }).join(''); }
const starStr=n=>'<span class="stars">'+'\u2605'.repeat(n)+'\u2606'.repeat(3-n)+'</span>';
/* Qué falta para la siguiente estrella: siempre en números, con el objetivo al lado */
function missTxt(x){ const g=(a,b)=>a+' ('+U('goal',b)+')',num=n=>Math.round(n*100)+' %';
  if(x.stars>=3) return U('allStars');
  if(!x.pass) return U('missN','\u2605',g(U('learned')+' '+x.lp+' %','80 %')+' \u00b7 '+g(U('acc')+' '+x.A+' %','80 %'));
  if(x.firm<.8) return U('missN','\u2605\u2605',g(U('solid')+' '+num(x.firm),'80 %'));
  return U('missN','\u2605\u2605\u2605',g(U('solid')+' '+num(x.firm),'100 %')+' \u00b7 '+g(U('fxL'),0)); }
function renderResult(){
  const v=S.lvl,A=LES[v],SI=allInfo(v),cnt=S.q.length,okN=S.qLog.filter(x=>x.c).length,p=pct(okN,cnt),em=p===100?'\ud83c\udfc6':p>=80?'\ud83c\udf89':p>=50?'\ud83d\udcaa':'\ud83d\udcda';
  const okA=(S.qLog||[]).filter(x=>x.c),avgT=okA.length?Math.round(okA.reduce((s,x)=>s+x.t,0)/okA.length/100)/10:0;
  const msg=p===100?t('res_perfect'):p>=80?t('res_great'):p>=50?t('res_ok'):t('res_bad');
  const live=!S.exam&&!S.free,openNow=openSet(v),op=A.map((_,i)=>openNow.indexOf(i)>=0);
  const opened=S.open0?openNow.filter(i=>S.open0.indexOf(i)<0):[],passedNow=S.pass0?passedSet(v).filter(i=>S.pass0.indexOf(i)<0):[];
  const cur=S.cur,cx=cur?SI[cur.i]:null,na=cur&&cx.pass?nextAfter(v,cur.i,SI,op):-1,nl=cur&&cx.pass?nextLesson(v,SI,op):-1,nx=na>=0?na:nl;
  const dueN=dueIn(v,-1).due,nxt=LVS[LVS.findIndex(o=>o.k===v)+1],just=!!nxt&&levelDone(v)&&!!S.pass0&&A.some((_,i)=>S.pass0.indexOf(i)<0),tom=S.b1&&S.b1at&&!S.exam&&!S.free;
  /* cómo fue la sesión: palabras nuevas aprendidas, repasos, refuerzo corregido y pendiente */
  const ids=r=>[...new Set(r.map(x=>x.id))],nwAll=ids(S.qLog.filter(x=>x.sg==='nw')),nwOk=ids(S.qLog.filter(x=>x.sg==='nw'&&x.c)),rv=S.qLog.filter(x=>x.sg==='rv'||x.sg==='sp'),
    fixed=live?(S.fixed||[]):[],stillN=S.res?S.res.still:0;
  const row=(a,b)=>'<div class="rrow"><span>'+a+'</span><b>'+b+'</b></div>';
  let notes='';
  passedNow.forEach(i=>{ notes+='<div class="note" style="text-align:center"><b>'+U('lessonPass',lName(v,i))+'</b></div>'; });
  if(opened.length) notes+='<div class="note" style="text-align:center"><b>'+U('unlockN',opened.slice(0,4).map(i=>lName(v,i)).join(' \u00b7 ')+(opened.length>4?' +'+(opened.length-4):''))+'</b></div>';
  if(just) notes+='<div class="note" style="text-align:center"><b>'+U('lvNote',lvName(nxt.k))+'</b></div>';
  /* qué se hace ahora: un solo botón principal */
  let btns='';
  if(cur){ const more=hasNow(planLes(v,cur.i)),nxx=dueIn(v,cur.i).nx;
    if(cx.pass&&nx>=0){ btns+='<button class="btn pri" onclick="openLes('+nx+')">'+U('nextLes')+' \u203a</button>';
      if(more) btns+='<button class="btn" onclick="startLes('+cur.i+')">\u25b6 '+U('cont')+'</button>'; }
    else if(more) btns+='<button class="btn pri" onclick="startLes('+cur.i+')">\u25b6 '+U('cont')+'</button>';
    else if(nxx<=BRK&&isFinite(nxx)) btns+='<button class="btn pri" onclick="startBreak(Date.now()+'+nxx+',\'les\','+cur.i+')">\ud83c\udf45 '+U('brkT')+' \u00b7 '+mmss(nxx)+'</button>';
    else btns+='<span class="none">'+U('noneDue',fmt(nxx))+'</span>'; }
  else if(dueN&&live) btns+='<button class="btn pri" onclick="startMix()">\ud83d\udd01 '+U('revDay',dueN)+'</button>';
  if(S.exam) btns+='<button class="btn" onclick="startExam()">\u21bb '+t('repeat')+'</button>';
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
      +(rv.length?row(U('rRv'),rv.filter(x=>x.c).length+' / '+rv.length):'')
      +(fixed.length?row(U('rFixedL'),fixed.length):'')
      +(stillN?row(U('rStillL'),stillN)+'<p class="hint">'+U('rStill')+'</p>':'')+'</div>':'')
    /* cómo queda la lección */
    +(cx?'<div class="rsec"><h4>'+T(tr(A[cur.i].title))+'</h4>'
      +row(U('learned')+' \u00b7 '+U('solid'),cx.lp+' % \u00b7 '+cx.fp+' %')
      +row(starStr(cx.stars),U(cx.stars?'star'+cx.stars:'noStars'))
      +'<p class="hint">'+missTxt(cx)+'</p></div>':'')
    /* los que siguen fallando, para mirarlos; debajo, los corregidos */
    +(live&&(S.fails.length||fixed.length)?'<div class="rsec"><h4>'+U('errT')+'</h4>'
      +(S.fails.length?'<p class="hint">'+U('brkErrH')+'</p>'+errRows(S.fails.slice(0,6),true)+(S.fails.length>6?'<div class="more">'+U('brkMore',S.fails.length-6)+'</div>':''):'')
      +(fixed.length?'<h4 class="fxh">'+U('errFixT')+'</h4>'+errRows(fixed.slice(0,4))+(fixed.length>4?'<div class="more">'+U('brkMore',fixed.length-4)+'</div>':''):'')+'</div>':'')
    +(S.sessUp||S.sessDn?'<div style="text-align:center;font-size:13px;color:var(--tx2);margin-bottom:8px">'+U('itemUp',S.sessUp,S.sessDn)+'</div>':'')
    /* los aciertos de la sesión vuelven a los BRK minutos: se ofrece el descanso para afianzarlos */
    +(tom?'<div class="tomato"><div>\ud83c\udf45 '+U('tomato',S.b1,fmt(S.b1at+BRK-Date.now()),U('solid'))+'</div><button class="btn" onclick="startBreak(S.b1at+BRK,'+(cur?"'les',"+cur.i:"'mix'")+')">'+U('tomatoGo')+'</button></div>':'')
    +notes+'<div class="res-btns">'+btns+'</div></div></div>';
  S.exam=false;
}

