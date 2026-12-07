/* ══════════════════════════════════════════════════════════
   MAPA DEL NIVEL (SVG)
   Un solo camino en zigzag, capítulo a capítulo (tronco → ramas → copa), con un nodo
   grande por lección: el actual lleva «¡Continuar!», los superados la ✓ y sus
   estrellas, los cerrados el candado. Se lee de arriba abajo, sin leyenda.
   ══════════════════════════════════════════════════════════ */
const LICO={form:'\ud83d\udcdd',use:'\ud83e\udde9',adj:'\ud83c\udfa8',pro:'\ud83d\udc65',prod:'\u2753',rev:'\ud83d\udd04'};
function mapSVG(v,SI,open,up){
  const A=LES[v],t=TREE[v],narrow=window.innerWidth<700,W=narrow?380:760,N=narrow?80:96,LW=narrow?168:224,P=narrow?116:130,CH=92,TOP=24,BB=46,f=n=>Math.round(n*10)/10,XS=narrow?[190,292,88]:[380,592,168];
  const stOf=i=>!open[i]?'lock':SI[i].pass?'done':i===up?'now':'open';
  let y=TOP,road='',cas='',fo='',prev=null,k=0;
  A.forEach((l,i)=>{
    /* capítulo: una tarjeta ancha al empezar cada caso */
    if(l.j===0){ const ids=A.map((x,q)=>x.s===l.s?q:-1).filter(q=>q>=0),dn=ids.filter(q=>SI[q].pass).length,st=!open[i]?'lock':dn>=ids.length?'done':'open';
      fo+='<foreignObject x="14" y="'+f(y)+'" width="'+(W-28)+'" height="'+CH+'"><div class="chb st-'+st+'"><span class="em">'+THEORY[l.cid].em+'</span><div class="t"><b>'+T(tn(l.cid))+'</b><span>'+T(U(l.s===t.trunk?'trunk':l.s===t.crown?'crown':'branch'))+' \u00b7 '+dn+'/'+ids.length+'</span><div class="bar"><i style="width:'+pct(dn,ids.length)+'%"></i></div></div></div></foreignObject>';
      y+=CH+40; }
    const cx=XS[k%3],cy=y+N/2,st=stOf(i),x=SI[i],lay=l.s===t.crown?'rev':l.layer; k++;
    if(prev){ const my=f((prev[1]+cy)/2),d='M'+prev[0]+' '+prev[1]+' C'+prev[0]+' '+my+' '+cx+' '+my+' '+cx+' '+cy;
      cas+='<path d="'+d+'" class="rd cas"/>'; road+='<path d="'+d+'" class="rd '+(st==='lock'||st==='open'?'off':'on')+'"/>'; }
    prev=[cx,cy];
    const sub=x.pass?'<span class="stars">'+'\u2605'.repeat(x.stars)+'\u2606'.repeat(3-x.stars)+'</span>':st==='lock'?'':'<span class="lp">'+x.lp+' %</span>',
      chk=st==='done'?(x.weak?'!':x.stars>=3?'\u2605':'\u2713'):st==='lock'?'\ud83d\udd12':'';
    fo+='<foreignObject x="'+f(cx-LW/2)+'" y="'+f(cy-N/2-BB)+'" width="'+LW+'" height="'+(BB+N+64)+'"><div class="ndw st-'+st+'" style="--n:'+N+'px">'
      +(st==='now'?'<div class="bub">'+U('goOn')+'</div>':'')
      +'<div class="nd st-'+st+(x.weak&&st!=='lock'?' wk':'')+(st==='done'&&x.stars>=3?' gold':'')+'" data-n="'+i+'" onclick="nodeClick('+i+')" onmouseenter="hl('+i+',1)" onmouseleave="hl('+i+',0)" title="'+T(lName(v,i)+' \u00b7 '+U('learned')+' '+x.lp+'% \u00b7 '+U('solid')+' '+x.fp+'%')+'">'
      +'<span class="ic">'+LICO[lay]+'</span><span class="chk">'+chk+'</span></div>'
      +'<div class="nl"><b>'+T(tr(l.title))+'</b>'+sub+'</div></div></foreignObject>';
    y+=P;
  });
  return '<svg class="mapsvg'+(narrow?' narrow':'')+'" viewBox="0 0 '+W+' '+f(y-P+N/2+34)+'" role="img" aria-label="'+T(U('hTitle'))+'">'+cas+road+fo+'</svg>';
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
  const SI=allInfo(v),open=A.map((_,i)=>isOpenSI(v,i,SI)),up=nextLesson(v,SI,open);
  const doneN=SI.filter(x=>x.pass).length,fresh=SI.every(x=>!x.seen),k=LVS.findIndex(o=>o.k===v),nxt=LVS[k+1],pc=pct(doneN,A.length),
    tot=SI.reduce((a,x)=>a+x.tot,0)||1,lrn=Math.round(SI.reduce((a,x)=>a+x.lp*x.tot,0)/tot),fir=Math.round(SI.reduce((a,x)=>a+x.fp*x.tot,0)/tot),
    stars=SI.reduce((a,x)=>a+x.stars,0),d=dueIn(v,-1),fails=SI.reduce((a,x,i)=>a+(open[i]?x.fail:0),0);

  /* qué sigue: la próxima lección con lo que lleva su sesión o, con el nivel completo, el nivel siguiente */
  let nx;
  if(up>=0){ const l=A[up],p=planLes(v,up),nr=p.rev.length+p.pr.length,nf=p.pr.concat(p.rev).filter(o=>S.mem[o.id].x).length,nn=p.nw.length,nxx=dueIn(v,up).nx,empty=!nr&&!nn;
    nx='<div class="kick">'+U(fresh?'startHere':'nextUp')+'</div><h2>'+T(tr(l.title))+'</h2><p>'+T(tn(l.cid)+' \u00b7 '+where(v,l))+'</p>'
      +'<div class="sess">'+(empty?(nxx<=BRK?'<button class="btn" onclick="startBreak(Date.now()+'+nxx+',\'les\','+up+')">\ud83c\udf45 '+U('brkT')+' \u00b7 '+mmss(nxx)+'</button>':U('noneDue',fmt(nxx)))
        :(U('ses')+(nr?' \u00b7 '+U('sesRev')+': '+nr+(p.pend>nr?' '+U('sesOf')+' '+p.pend:'')+(nf?' ('+nf+' '+U('sesFail')+')':'')+(nn?' \u00b7 '+U('sesNew')+': '+nn:'')))+'</div>'
      +'<div class="btns"><button class="btn pri big" onclick="openLes('+up+')">\u25b6 '+U('cont')+'</button></div>'; }
  else nx='<div class="kick">'+U('cont')+'</div><h2>'+U(nxt?'lvDone':'allDone')+'</h2><p>'+(nxt?U('lvDoneD',lvName(nxt.k)):U('allDoneD'))+'</p><div class="btns">'
      +(nxt?'<button class="btn pri big" onclick="setLevel(\''+nxt.k+'\')">'+nxt.n+' \u00b7 '+U(nxt.u)+' \u203a</button>':'')
      +(d.due?'<button class="btn big'+(nxt?'':' pri')+'" onclick="startMix()">\ud83d\udd01 '+U('revDay',d.due)+'</button>':'<button class="btn big" disabled>'+U('allUp')+'</button>')+'</div>'
      +(d.due?'':'<div class="sess">'+U('noneDue',fmt(d.nx))+'</div>');

  /* los niveles no se eligen: se abren en orden al completar el anterior */
  const lvSteps=LVS.map((o,q)=>{ const un=lvUnlocked(o.k),done=levelDone(o.k),here=o.k===v;
    return '<button class="lvst '+(here?'on':done?'done':un?'open':'lock')+'" onclick="setLevel(\''+o.k+'\')"><b>'+(q+1)+'</b>'+o.n+' \u00b7 '+U(o.u)+'<i>'+(done?'\u2713':here?'\u25cf':un?'\u25cb':'\ud83d\udd12')+'</i></button>'; }).join('');
  const head='<div class="lh"><div class="lh-top"><div><div class="lh-kick">'+U('lvlN',k+1)+'</div><h1>'+LVS[k].n+' \u00b7 '+U(LVS[k].u)+'</h1></div><button class="lhb" onclick="guide(1)">\ud83d\udcda '+U('guide')+'</button></div>'
    +'<div class="lh-bar"><i style="width:'+pc+'%"></i></div><div class="lh-meta"><span>'+U('brkLessons',doneN,A.length)+'</span><b>'+pc+' %</b></div><div class="lh-next">'+nx+'</div></div>';
  const tile=(ic,v,l)=>'<div class="tile"><div class="v">'+(ic?'<span class="ti">'+ic+'</span>':'')+v+'</div><div class="l">'+l+'</div></div>';
  const side='<div class="side-in"><h3>'+U('brkHowT')+'</h3><div class="tiles">'+tile('\u2b50',stars,U('starsL'))+tile('\ud83d\udd25',S.best,U('streakL'))+tile('',lrn+' %',U('learned'))+tile('',fir+' %',U('solid'))+'</div>'
    +'<div class="srow"><span>'+U('dueT')+'</span><b>'+d.due+'</b></div><div class="srow"><span>'+U('failsL')+'</span><b class="'+(fails?'bad':'')+'">'+fails+'</b></div></div>';
  const step=(a,b)=>'<div class="step"><b>'+a+'</b><span>'+b+'</span></div>';

  app.innerHTML='<div class="lvls">'+lvSteps+'</div><div class="hmap">'+head+'<aside class="haside">'+side+'</aside><div class="map" id="map">'+mapSVG(v,SI,open,up)+'</div></div>'
    +'<div class="modal" id="guide" onclick="if(event.target===this)guide(0)"><div class="gcard"><button class="btn gx" onclick="guide(0)">\u2715</button><h3>'+U('how')+'</h3>'
    +'<div class="steps">'+step(U('s1'),U('s1d'))+step(U('s2'),U('s2d'))+step(U('s3'),U('s3d'))+'</div><p>'+U('howT')+'</p></div></div>';

  /* al llegar a la portada, el camino se coloca a la altura de la lección actual */
  if(S.jump){ S.jump=false; const nd=up>0&&app.querySelector('.nd[data-n="'+up+'"]');
    if(nd) setTimeout(()=>nd.scrollIntoView({block:'center'}),0); }
}
function guide(on){ const g=document.getElementById('guide'); if(g) g.classList.toggle('open',!!on); }

