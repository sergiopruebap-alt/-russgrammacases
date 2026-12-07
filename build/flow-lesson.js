function renderLesson(){
  const v=S.lvl,i=S.lesI,A=LES[v],l=A&&A[i]; if(!l) return go('home');
  const SI=allInfo(v),x=SI[i],open=A.map((_,k)=>isOpenSI(v,k,SI)),p=planLes(v,i),now=hasNow(p),nxx=dueIn(v,i).nx,
    nx=nextAfter(v,i,SI,open),dep=A.map((_,k)=>k).filter(k=>k!==i&&reqs(v,k).indexOf(i)>=0&&!open[k]);
  /* el único botón: seguir con esta lección o, ya superada y al día, pasar a la que se abre */
  let act;
  if(now) act='<button class="btn pri big" onclick="startLes('+i+')">\u25b6 '+(x.seen?U('cont'):U('begin'))+'</button>';
  else if(x.pass&&nx>=0) act='<button class="btn pri big" onclick="openLes('+nx+')">\u25b6 '+U('nextLes')+' \u203a</button>';
  else if(nxx<=BRK&&isFinite(nxx)) act='<button class="btn big" onclick="startBreak(Date.now()+'+nxx+',\'les\','+i+')">\ud83c\udf45 '+U('brkT')+' \u00b7 '+mmss(nxx)+'</button>';
  else act='<button class="btn big" disabled>'+U('noneDue',fmt(nxx))+'</button>';
  const rows=l.refs.map(e=>{ const ex=DB[v].cases[l.cid].ex[e],n=ex.items.length; let a=0,f=0,w=0;
    ex.items.forEach((_,k)=>{ const m=S.mem[v+'.'+l.cid+'.'+e+'.'+k]; if(m){ if(m.b>=1) a++; if(m.b>=2) f++; if(m.x) w++; } });
    return '<div class="exrow '+(a===n?'done':'')+'" onclick="S.cid=\''+l.cid+'\';startEx('+e+')"><div class="exnum">'+(a===n?'\u2713':e+1)+'</div><div class="t"><b>'+T(tr(ex.t))+'</b><span>'+U('learned')+' '+a+'/'+n+' \u00b7 '+U('solid')+' '+f+(w?' \u00b7 <span style="color:var(--no)">'+w+' '+U('toReinf')+'</span>':'')+'</span></div><div class="pill">'+pct(a,n)+'%</div></div>'; }).join('');
  const stars='<div class="lc-stars">'+[1,2,3].map(n=>'<span class="'+(x.stars>=n?'on':'')+'">\u2605</span>').join('')+'</div>',
    rules='<div class="rules">'+[1,2,3].map(n=>'<div class="rule '+(x.stars===n-1?'next':x.stars>=n?'on':'')+'"><b><span class="s">\u2605</span>'+U('star'+n)+'</b><span>'+U('rule'+n)+'</span></div>').join('')+'</div>',
    nb=(k,j)=>'<button class="btn" '+(j<0||j>=A.length||!open[j]?'disabled':'onclick="openLes('+j+')"')+'>'+U(k)+'</button>';
  app.innerHTML='<button class="back" onclick="go(\'home\')">'+U('back')+'</button>'
    +'<div class="lh lc"><div class="lh-top"><div><div class="lh-kick">'+U(x.pass?'star1':x.seen?'stProg':'stNew')+'</div><h1>'+T(tr(l.title))+'</h1><p>'+T(tn(l.cid)+' \u00b7 '+where(v,l))+'</p></div>'+stars+'</div>'
    +'<div class="lh-bar"><i style="width:'+Math.min(100,Math.round(x.lp/80*100))+'%"></i></div>'
    +'<div class="lh-meta"><span>'+U('learned')+' '+x.lp+' % \u00b7 '+U('solid')+' '+x.fp+' % \u00b7 '+U('fxL')+' '+x.fx+'</span><b>'+x.lp+' %</b></div>'
    +(now?'<div class="cstrip"><span class="pl">'+U('sesPlan')+'</span>'+compN(p.fx.length,p.rev.length+p.pr.length+p.sp.length+p.own.length,p.nw.length)+'</div>':'')
    +'<div class="lc-act">'+act+'<div class="mrow"><b>'+U('ansMode')+'</b><div class="seg"><button class="'+(S.mode==='easy'?'on':'')+'" onclick="setMode(\'easy\')">'+t('mode_easy')+'</button><button class="'+(S.mode==='hard'?'on':'')+'" onclick="setMode(\'hard\')">'+t('mode_hard')+'</button></div></div></div>'
    +'<div class="lc-tip">'+U(S.mode==='easy'?'modeOpt':'modeTyp')+'</div>'
    +'<div class="lc-miss">'+missTxt(x)+'</div></div>'
    +rules
    +'<details class="th lth"'+(x.seen?'':' open')+'><summary>'+U('thT')+'</summary>'
    +'<div class="note" style="margin-top:14px"><b>'+U('keyI')+'</b><br>'+KEY[l.cid][li()]+(EX[l.cid]?'<br><span class="ru">'+EX[l.cid]+'</span>':'')+'</div>'+thHTML(l.cid,l.th)
    +'<div style="margin-top:4px">'+(GRAM.indexOf(l.cid)>=0?'<button class="btn" onclick="S.thTab=\''+l.cid+'\';go(\'theory\')">\ud83d\udcd6 '+U('teoLink')+'</button>':'')+'</div></details>'
    +(dep.length?'<p class="opens">'+U(dep.length>1?'nextsIs':'nextIs')+'<b>'+dep.slice(0,3).map(k=>T(tr(A[k].title))).join('</b>, <b>')+'</b>'+(dep.length>3?' +'+(dep.length-3):'')+'</p>':'')
    +'<h3 style="margin:18px 0 8px">'+U('free')+'</h3><div class="exlist">'+rows+'</div>'
    +'<div class="lnav">'+nb('prev',i-1)+nb('next',i+1)+'</div>';
}
