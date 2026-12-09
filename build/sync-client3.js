/* PIEZA YA MONTADA por build/feat-admin2.js el 2026-12-09: desde entonces se quedó atrás de src/app.js (las
   correcciones posteriores solo están en src/). No se ejecuta; se edita src/app.js directamente.
   Administrador permanente y «Cómo van»: uso medido (tiempo,
   respuestas y aciertos), tarjetas por perfil y entrada al panel con la sesión.
   Trozos «//# swap»: cada función sustituye en src/app.js a la del mismo nombre (o se añade detrás de la
   anterior del trozo si no existe). Trozos «//# after:X»: todo el trozo va detrás de la función X.
   Las llaves de cierre de las funciones van siempre solas en la primera columna. */

//# swap
function syDirty(){ if(!SY.on||!SY.name) return; SY.dirty=true; SY.chg=true; syBadge(SY.st==='conflict'?'conflict':'pend'); syMeta({name:SY.name,ver:SY.ver,dirty:true}); clearTimeout(syT); syT=setTimeout(syFlush,4000); }
/* lo medido (tiempo y respuestas) también se sube solo, sin esperar a un cambio en el avance; como el avance
   de este dispositivo no cambió, si la nube cambió manda la nube sin preguntar */
function syStat(){ if(!SY.on||!SY.name||SY.dirty) return; SY.dirty=true; syBadge(SY.st==='conflict'?'conflict':'pend'); clearTimeout(syT); syT=setTimeout(syFlush,4000); }
async function syFlush(force){
  if(!SY.on||!SY.name) return true;
  if(!SY.dirty) return true;
  if(SY.busy) return false;
  if(!force&&navigator.onLine===false){ syBadge('err'); return false; }
  let rep=null; try{ rep=syRep(); }catch(e){}   /* las estadísticas nunca pueden estorbar el guardado del avance */
  SY.busy=true; syBadge('busy');
  let r=null; try{ r=await api('save',Object.assign({ver:SY.ver,state:snap()},rep)); }catch(e){}
  SY.busy=false;
  if(r&&r.s===200){ SY.dirty=false; SY.chg=false; SY.ver=r.j.ver||SY.ver+1; SY.at=r.j.at||Date.now(); syN=0; SY.sent=Date.now(); syGot(rep); syMeta({name:SY.name,ver:SY.ver,dirty:false,at:SY.at}); syBadge('ok'); return true; }
  if(r&&r.s===409){ SY.cloud={ver:r.j.ver,state:r.j.state}; if(SY.chg){ syBadge('conflict'); syConflict(); } else { syPick(1); SY.sent=0; } return false; }
  if(r&&r.s===401){ SY.name=null; syMeta({dirty:true}); syBadge('anon'); toast(U('syLost'),6000); profOpen(); return false; }   /* el nombre se guarda: al volver a entrar se rescatan los cambios sin subir */
  syBadge('err'); clearTimeout(syT); syT=setTimeout(syFlush,Math.min(6e4,15000*++syN)); return false;
}

//# after:syFlush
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

//# swap
async function syInit(){
  if(!/^https?:$/.test(location.protocol)) return;
  let hj=null; try{ const h=await fetch('api/prof',{cache:'no-store'}); if(h.ok) hj=await h.json(); }catch(e){}
  if(!hj||hj.ok!==true) return;
  SY.on=true; SY.admin=!!hj.admin;
  let m=null; try{ m=await api('me'); }catch(e){}
  if(m&&m.s===200&&!m.j.anon&&m.j.name){
    SY.name=m.j.name; SY.ver=m.j.ver||0; SY.at=m.j.at||0; SY.meAdm=!!m.j.adm; pfRemember(SY.name);
    const meta=syMeta(), same=!!m.j.state&&JSON.stringify(snap())===JSON.stringify(m.j.state), other=meta.name!==m.j.name;   /* other: lo que quedara pendiente era de otro perfil */
    SY.use=other?0:Math.min(86400,meta.use|0); SY.ans=other?0:Math.min(5000,meta.ans|0); SY.ok=Math.min(SY.ans,meta.ok|0);
    if(meta.name===m.j.name&&meta.dirty&&!same){ SY.dirty=true; SY.chg=true; syBadge('pend'); syMeta({name:SY.name,ver:SY.ver,dirty:true}); profClose(); syFlush(true); }
    else { if(m.j.state&&!same) syApply(m.j.state,m.j.name); S.own=m.j.name; SY.chg=false; syMeta({name:SY.name,ver:SY.ver,dirty:false,at:SY.at}); profClose(); syBadge('ok'); }
    return;
  }
  /* sin sesión: los perfiles que se ofrecen y la pantalla de quién practica */
  try{ const l=await api('list'); if(l&&l.s===200) SY.all=Array.isArray(l.j.profiles)?l.j.profiles:[]; }catch(e){}
  syTop();
  profOpen(true);   /* sin perfil activo, siempre se ofrece elegirlo */
}
async function profOut(){
  closePop();
  if(!await syFlush(true)&&SY.dirty&&SY.chg&&!confirm(U('outLose'))) return;
  try{ await api('logout'); }catch(e){}
  try{ const raw=localStorage.getItem(STORE6); if(raw) localStorage.setItem(STORE6+'.bak',raw); localStorage.removeItem(STORE6); }catch(e){}
  SY.use=0; SY.ans=0; SY.ok=0; syMeta({name:null,ver:0,dirty:false,use:0,ans:0,ok:0}); location.reload();
}
async function syGone(){
  try{ await api('logout'); }catch(e){}
  try{ const raw=localStorage.getItem(STORE6); if(raw) localStorage.setItem(STORE6+'.bak',raw); localStorage.removeItem(STORE6); }catch(e){}
  SY.use=0; SY.ans=0; SY.ok=0; syMeta({name:null,ver:0,dirty:false,use:0,ans:0,ok:0}); location.reload();
}
function profClose(){ const g=document.getElementById('pfm'); if(!g) return; g.classList.remove('open'); pfBusy=false; if(pfMode==='adm'){ ADMK=''; ADMS=false; } }
function pfModeSet(m){
  if(pfMode==='adm'){ ADMK=''; ADMS=false; }
  pfMode=m; if(m!=='pin') pfPick=''; pfBuild();
  setTimeout(()=>{ const e=document.querySelector('#pfForm .inp'); if(e&&document.getElementById('pfm').classList.contains('open')) e.focus(); },40);
}
/* el panel pide la clave solo si este perfil no es administrador ya */
function admCard(){
  const gx='<button class="btn gx" onclick="profClose()" aria-label="\u2715">\u2715</button>';
  if(!ADMK&&!ADMS) return '<div class="gcard narrow pf adm">'+gx+'<h3>'+U('pfAdmin')+'</h3><p>'+U('adKeyI')+'</p>'
    +(SY.name?'<p class="pfnote">'+U('adKeyNote')+'</p>':'')
    +'<label for="adKey">'+U('adKey')+'</label><input class="inp" id="adKey" type="password" autocomplete="off" enterkeyhint="done"><div class="pferr" id="adErr" role="alert"></div>'
    +'<button class="btn pri" id="adGo" onclick="admIn()">'+U('pfIn')+'</button><button class="pflink" onclick="admBack()">'+U('pfBack')+'</button></div>';
  return '<div class="gcard pf adm">'+gx+'<h3>'+U('adHowGo')+'</h3><p class="pfnote">'+U('adHow')+'</p><div class="admsg" id="adMsg"></div><div id="adList"><p class="pfnote">'+U('pfBusy')+'</p></div>'
    +'<button class="pflink" onclick="admBack()">'+U('adOut')+'</button></div>';
}
function admOpen(){
  const g=document.getElementById('pfm'); if(!g) return; closePop();
  g.dataset.auto=''; g.classList.add('open'); pfMode='adm'; ADMS=!!SY.meAdm; pfBuild();
  if(ADMS) admLoad();   /* perfil administrador: entra con la sesión, sin clave */
  setTimeout(()=>{ const e=document.querySelector('#adList .inp, #adKey'); if(e&&g.classList.contains('open')) e.focus(); },60);
}
function admWire(){
  if(pfMode==='chpin'){ const o=document.getElementById('cpOld'),nw=document.getElementById('cpNew'); if(o) o.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); nw.focus(); } }; return; }
  if(pfMode==='adm'&&!ADMK&&!ADMS){ const k=document.getElementById('adKey'); if(k) k.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); admIn(); } }; }
}
/* la clave va solo si se entró con ella; el perfil administrador entra con su sesión */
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
function admMsg(x){
  const m=document.getElementById('adMsg'); if(!m) return;
  if(typeof x==='string'){ m.textContent=x; m.className='admsg'; return; }
  if(x&&x.s===403){ ADMK=''; ADMS=false; SY.meAdm=false; pfBuild(); const e=document.getElementById('adErr'); if(e) e.textContent=U('adEKey'); return; }   /* la sesión o la clave ya no valen: se pide la clave */
  m.className='admsg bad';
  m.textContent=!x?U('pfENet'):x.s===404?U('adNoFile'):x.s===429?U('pfELock',x.j.wait||15):x.s===400?U('pfEPin'):U('pfESrv');
}
/* una tarjeta por perfil, el más reciente primero: cómo va, cuánto ha practicado y si mejora */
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
  /* renovar el PIN: se escribe en la misma fila */
  row.innerHTML='<input class="inp pin" id="adPin" type="password" inputmode="numeric" maxlength="4" aria-label="'+T(U('adNewPin',p.name))+'" enterkeyhint="done"><button class="btn sm pri" id="adSave">'+U('adSave')+'</button><button class="btn sm" id="adCancel">'+U('adCancel')+'</button>';
  const inp=row.querySelector('#adPin'); inp.focus();
  row.querySelector('#adCancel').onclick=()=>admLoad();
  const savePin=async()=>{ const pin=digits(inp.value); if(!/^[0-9]{4}$/.test(pin)){ inp.classList.add('bad'); return inp.focus(); } let r=null; try{ r=await adm('pin',null,{name:p.name,pin}); }catch(e){}
    if(r&&r.s===200){ admMsg(U('adDone',p.name,pin)); await admLoad(); } else { admMsg(r); await admLoad(); } };
  row.querySelector('#adSave').onclick=savePin;
  inp.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); savePin(); } };
}

//# after:admShow
/* la tarjeta de un perfil: arriba quién, cuándo y su nivel; luego tres cifras (lecciones, palabras, tiempo),
   los últimos 14 días en barras y la mejora de sus últimos 7 días; al final, las acciones */
function admCardOf(p,i,ago){
  const b='<div class="adbtns"><button class="btn sm" data-a="pin" data-i="'+i+'">'+U('adRenew')+'</button><button class="btn sm danger" data-a="del" data-i="'+i+'">'+U('adDel')+'</button></div>';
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
