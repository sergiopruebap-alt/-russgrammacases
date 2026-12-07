/* ══════════════════════════════════════════════════════════
   PIEZA YA MONTADA por build/feat-sync2.js: desde entonces se quedó atrás de src/app.js. No se ejecuta;
   se edita src/app.js directamente.
   PERFILES Y GUARDADO EN LA NUBE  (como en Netflix: cada quien elige su perfil)
   Solo existe en la versión publicada: si api/prof responde, al abrir la app aparece «¿Quién quiere
   practicar?». Cada perfil tiene su nombre, su PIN de 4 números y su avance en la nube; el avance de un
   perfil nunca se mezcla con el de otro. Sin perfil, o abriendo el archivo en local, la app funciona
   como siempre.
   Reglas: al elegir un perfil manda su avance de la nube; si este dispositivo tenía cambios sin subir
   de ese mismo perfil, se suben y, si la nube cambió mientras tanto, la app pregunta cuál conservar.
   Cambiar de perfil deja el dispositivo como nuevo. Reiniciar el progreso borra también la nube.
   S.own dice de qué perfil es el avance que hay en este dispositivo. Quien tiene la clave de
   administrador (variable ADMIN_KEY del servidor) ve todos los perfiles y renueva los PIN olvidados, y
   decide si al entrar se ofrecen todos o solo los usados en ese dispositivo.
   ══════════════════════════════════════════════════════════ */
const SY={on:false,name:null,ver:0,dirty:false,st:'off',at:0,busy:false,cloud:null,admin:false,all:[]},SYK='padezi6.sy',PFK='padezi6.profiles',PF_NAME=/^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} ._-]{1,23}$/u;
const ADM={pub:false,list:[]};
let syT=0,syN=0,pfMode='pick',pfPick='',pfBusy=false,pfLang=null,ADMK='';
/* los dígitos árabes (٤٥٦٧) valen lo mismo que 0-9 */
const digits=s=>String(s||'').replace(/[\u0660-\u0669\u06f0-\u06f9]/g,d=>String(d.charCodeAt(0)-(d<='\u0669'?0x660:0x6f0))).replace(/\D/g,'');
/* lo que se recuerda entre sesiones: de qué perfil es el avance que quedó en el navegador y si faltaba por subir */
function syMeta(o){ let m={}; try{ m=JSON.parse(localStorage.getItem(SYK)||'{}')||{}; }catch(e){} if(o){ Object.assign(m,o); try{ localStorage.setItem(SYK,JSON.stringify(m)); }catch(e){} } return m; }
function api(a,x){ const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);
  return fetch('api/prof',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({a},x||{})),signal:c.signal})
    .then(r=>r.json().then(j=>({s:r.status,j}),()=>({s:r.status,j:{}}))).finally(()=>clearTimeout(t)); }
const syU=()=>SY.name?U(SY.st==='busy'?'syBusy':SY.st==='ok'?'syOk':SY.st==='conflict'?'syConf':SY.st==='err'?'syErr':'syPend'):U('syAnon');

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
  b.classList.toggle('soft',!SY.name||SY.st==='pend'); b.classList.toggle('alert',SY.st==='err'||SY.st==='conflict');
  b.title=(SY.name?SY.name+' \u00b7 ':'')+syU();
  const p=document.getElementById('profPop'); if(p.classList.contains('open')) p.innerHTML=syPop();
  if(pfLang!==S.lang) pfBuild();
}
function syPop(){
  const ago=SY.st==='ok'&&SY.at&&Date.now()-SY.at>9e4?' \u00b7 '+U('syAgo',fmt(Date.now()-SY.at)):'';
  let h='<div class="pfhead">'+(SY.name?'<b>'+T(SY.name)+'</b><span class="pfst '+SY.st+'">'+syU()+ago+'</span>':'<b>'+U('syNoProf')+'</b><span class="pfst">'+U('syAnonPop')+'</span>')+'</div>';
  if(SY.name){
    if(SY.st==='pend'||SY.st==='err') h+='<button class="lrow" onclick="syFlush(true)"><span class="nm">\u23f3 '+U('syNow')+'</span></button>';
    if(SY.st==='conflict') h+='<button class="lrow" onclick="syConflict()"><span class="nm">\u26a0\ufe0f '+U('syFix')+'</span></button>';
    h+='<button class="lrow" onclick="cpOpen()"><span class="nm">\ud83d\udd11 '+U('cpT')+'</span></button>';
    h+='<button class="lrow" onclick="profOut()"><span class="nm">\u21c4 '+U('profOut')+'</span></button>';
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
function syDirty(){ if(!SY.on||!SY.name) return; SY.dirty=true; syBadge(SY.st==='conflict'?'conflict':'pend'); syMeta({name:SY.name,ver:SY.ver,dirty:true}); clearTimeout(syT); syT=setTimeout(syFlush,4000); }
async function syFlush(force){
  if(!SY.on||!SY.name) return true;
  if(!SY.dirty) return true;
  if(SY.busy) return false;
  if(!force&&navigator.onLine===false){ syBadge('err'); return false; }
  SY.busy=true; syBadge('busy');
  let r=null; try{ r=await api('save',{ver:SY.ver,state:snap()}); }catch(e){}
  SY.busy=false;
  if(r&&r.s===200){ SY.dirty=false; SY.ver=r.j.ver||SY.ver+1; SY.at=r.j.at||Date.now(); syN=0; syMeta({name:SY.name,ver:SY.ver,dirty:false,at:SY.at}); syBadge('ok'); return true; }
  if(r&&r.s===409){ SY.cloud={ver:r.j.ver,state:r.j.state}; syBadge('conflict'); syConflict(); return false; }
  if(r&&r.s===401){ SY.name=null; syMeta({dirty:true}); syBadge('anon'); toast(U('syLost'),6000); profOpen(); return false; }   /* el nombre se guarda: al volver a entrar se rescatan los cambios sin subir */
  syBadge('err'); clearTimeout(syT); syT=setTimeout(syFlush,Math.min(6e4,15000*++syN)); return false;
}
/* dos dispositivos guardaron a la vez: se decide a mano y el otro avance se pierde */
function syConflict(){
  const old=document.getElementById('cfm'); if(old) old.remove();
  if(!SY.cloud) return;
  const d=document.createElement('div'); d.className='modal open'; d.id='cfm';
  d.innerHTML='<div class="gcard narrow"><h3>'+U('cfT')+'</h3><p>'+U('cfB')+'</p><div class="cfbtns"><button class="btn pri" id="cfCloud">'+U('cfCloud')+'</button><button class="btn" id="cfLocal">'+U('cfLocal')+'</button></div></div>';
  document.body.appendChild(d);
  document.getElementById('cfCloud').onclick=()=>syPick(1); document.getElementById('cfLocal').onclick=()=>syPick(0); document.getElementById('cfCloud').focus();
}
function syPick(cloud){
  const m=document.getElementById('cfm'); if(m) m.remove();
  if(!SY.cloud) return;
  const c=SY.cloud; SY.cloud=null; SY.ver=c.ver||0;
  if(cloud){ syApply(c.state,SY.name); SY.dirty=false; syBadge('ok'); } else { SY.dirty=true; syBadge('pend'); }
  syMeta({name:SY.name,ver:SY.ver,dirty:SY.dirty,at:SY.at});
  if(!cloud) syFlush(true);
}
/* el avance de la nube pasa a este dispositivo (el que había se guarda aparte, por si acaso) */
function syApply(d,name){
  try{ const raw=localStorage.getItem(STORE6); if(raw) localStorage.setItem(STORE6+'.bak',raw); }catch(e){}
  d.own=name; try{ localStorage.setItem(STORE6,JSON.stringify(d)); }catch(e){}
  load(); go('home');
}
/* el avance de este dispositivo era de otro perfil: el nuevo empieza de cero */
function syFresh(){
  try{ const raw=localStorage.getItem(STORE6); if(raw) localStorage.setItem(STORE6+'.bak',raw); localStorage.removeItem(STORE6); }catch(e){}
  syMeta({name:SY.name,ver:SY.ver,dirty:false,at:SY.at}); location.reload();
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
    +(tiles.length?'<button class="pflink" id="pfHasLink">'+U('pfHas')+'</button>':'')
    +'<div class="pfform" id="pfForm"></div>'
    +'<div class="pffoot"><button class="pflater" onclick="profClose()">'+U('pfLater')+'</button>'+(SY.admin?'<button class="pflater" onclick="admOpen()">'+U('pfAdmin')+'</button>':'')+'</div></div>';
  g.querySelectorAll('#pfTiles .tile').forEach(b=>b.onclick=()=>{ b.dataset.n?pfTap(b.dataset.n):pfModeSet('new'); });
  const hl=document.getElementById('pfHasLink'); if(hl) hl.onclick=()=>pfModeSet('has');
  pfForm(vals);
}
function pfVals(){ const a=document.getElementById('pfName'),b=document.getElementById('pfPin'); return { name:a?a.value:'', pin:b?b.value:'' }; }
function pfForm(keep){
  const f=document.getElementById('pfForm'); if(!f) return;
  document.querySelectorAll('#pfTiles .tile').forEach(b=>b.classList.toggle('on',(pfMode==='pin'&&b.dataset.n===pfPick)||(pfMode==='new'&&!b.dataset.n)));
  if(pfMode==='pick'){ f.innerHTML=''; return; }
  const back=pfTiles().length?'<button class="pflink" onclick="pfModeSet(\'pick\')">'+U('pfBack')+'</button>':'', err='<div class="pferr" id="pfErr" role="alert"></div>';
  const pin='<input class="inp pin" id="pfPin" type="password" inputmode="numeric" autocomplete="off" maxlength="4" enterkeyhint="done">';
  if(pfMode==='pin') f.innerHTML='<label for="pfPin">'+U('pfPinOf',pfPick)+'</label>'+pin+err+'<button class="btn pri" id="pfGo" onclick="profSend()">'+U('pfIn')+'</button><p class="pfnote">'+U('pfPinNote')+'</p>'+back;
  else {
    const nw=pfMode==='new', guest=nw&&!S.own&&(Object.keys(S.mem).length>0||Object.keys(S.rec).length>0);   /* sin perfil, con avance: sube con el perfil nuevo */
    f.innerHTML='<label for="pfName">'+U('pfName')+'</label><input class="inp" id="pfName" maxlength="24" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done">'
      +'<label for="pfPin">'+U('pfPin')+'</label>'+pin+'<p class="pfnote">'+(nw&&guest?U('pfKeep'):U('pfPinNote'))+'</p>'+err
      +'<button class="btn pri" id="pfGo" onclick="profSend()">'+U(nw?'pfGo':'pfIn')+'</button>'+back;
  }
  if(keep){ const a=document.getElementById('pfName'),b=document.getElementById('pfPin'); if(a) a.value=keep.name; if(b) b.value=keep.pin; }
  if(pfBusy) pfGoBusy(true);
}
function pfGoBusy(on){ const go=document.getElementById('pfGo'); if(!go) return; go.disabled=on; go.textContent=U(on?'pfBusy':pfMode==='new'?'pfGo':'pfIn'); }
function pfModeSet(m){
  if(pfMode==='adm') ADMK='';
  pfMode=m; if(m!=='pin') pfPick=''; pfBuild();
  setTimeout(()=>{ const e=document.querySelector('#pfForm .inp'); if(e&&document.getElementById('pfm').classList.contains('open')) e.focus(); },40);
}
function pfTap(n){ pfPick=n; pfModeSet('pin'); }
function profOpen(auto){
  const g=document.getElementById('pfm'); if(!g) return; closePop();
  g.dataset.auto=auto?'1':''; g.classList.add('open'); pfMode=pfTiles().length?'pick':'has'; pfPick=''; pfBusy=false; pfBuild(); syMeta({seen:true});
  setTimeout(()=>{ const e=document.querySelector('#pfForm .inp'); if(e&&g.classList.contains('open')) e.focus(); },60);
}
function profClose(){ const g=document.getElementById('pfm'); if(!g) return; g.classList.remove('open'); pfBusy=false; if(pfMode==='adm') ADMK=''; }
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
  if(!r) return profErr(U('pfENet'));
  if(r.s>=500) return profErr(U('pfESrv'));
  if(r.s===400) return profErr(U(r.j.error==='pin'?'pfEPin':'pfEName'));
  if(r.s===413) return profErr(U('pfEBig'));
  if(r.s===429) return profErr(U(r.j.error==='many'?'pfEMany':'pfELock',r.j.wait||10));
  if(r.s===409) return profErr(U('pfETaken'));
  if(r.s===401) return profErr(U('pfEBad',r.j.left||0));
  if(r.s!==200) return profErr(U('pfENet'));
  SY.name=r.j.name; SY.ver=r.j.ver||0; SY.at=r.j.at||0; SY.cloud=null; syN=0; pfRemember(SY.name);
  if(r.j.state){
    /* este dispositivo tenía cambios sin subir de este mismo perfil: que decida */
    const un=syMeta();
    if(un.name===r.j.name&&un.dirty&&JSON.stringify(snap())!==JSON.stringify(r.j.state)){ SY.cloud={ver:SY.ver,state:r.j.state}; SY.dirty=true; syMeta({name:SY.name,ver:SY.ver,dirty:true}); profClose(); syBadge('conflict'); return syConflict(); }
    syApply(r.j.state,r.j.name); SY.dirty=false;
  } else if(S.own&&S.own!==r.j.name) return syFresh();   /* la nube está vacía y este avance era de otro perfil */
  else { S.own=r.j.name; SY.dirty=false; save(); }       /* la nube está vacía: sube el avance de este dispositivo */
  syMeta({name:SY.name,ver:SY.ver,dirty:SY.dirty,at:SY.at,seen:true}); profClose(); syBadge(SY.dirty?'pend':'ok');
}
/* cambiar de perfil: sube lo que falte y deja este dispositivo como nuevo (el avance sigue en el perfil) */
async function profOut(){
  closePop();
  if(SY.dirty&&!await syFlush(true)&&!confirm(U('outLose'))) return;
  try{ await api('logout'); }catch(e){}
  try{ const raw=localStorage.getItem(STORE6); if(raw) localStorage.setItem(STORE6+'.bak',raw); localStorage.removeItem(STORE6); }catch(e){}
  try{ sessionStorage.setItem('padezi6.pick','1'); }catch(e){}
  syMeta({name:null,ver:0,dirty:false}); location.reload();
}

/* ── cambiar el PIN (el propio usuario, con el actual) ── */
function cpCard(){
  return '<div class="gcard narrow pf chpin"><button class="btn gx" onclick="profClose()" aria-label="\u2715">\u2715</button><h3>'+U('cpT')+'</h3>'
    +'<label for="cpOld">'+U('cpOld')+'</label><input class="inp pin" id="cpOld" type="password" inputmode="numeric" autocomplete="off" maxlength="4" enterkeyhint="next">'
    +'<label for="cpNew">'+U('cpNew')+'</label><input class="inp pin" id="cpNew" type="password" inputmode="numeric" autocomplete="off" maxlength="4" enterkeyhint="done">'
    +'<div class="pferr" id="cpErr" role="alert"></div><button class="btn pri" id="cpGo" onclick="cpSend()">'+U('cpSave')+'</button></div>';
}
function cpOpen(){
  const g=document.getElementById('pfm'); if(!g) return; closePop();
  g.dataset.auto=''; g.classList.add('open'); pfMode='chpin'; pfBuild();
  setTimeout(()=>{ const e=document.getElementById('cpOld'); if(e&&g.classList.contains('open')) e.focus(); },60);
}
async function cpSend(){
  const go=document.getElementById('cpGo'), err=document.getElementById('cpErr'); if(!go||go.disabled) return;
  const old=digits(document.getElementById('cpOld').value), pin=digits(document.getElementById('cpNew').value);
  if(!/^[0-9]{4}$/.test(pin)) return err.textContent=U('pfEPin');
  go.disabled=true; go.textContent=U('pfBusy'); err.textContent='';
  let r=null; try{ r=await api('pin',{old,pin}); }catch(e){}
  go.disabled=false; go.textContent=U('cpSave');
  if(!r) return err.textContent=U('pfENet');
  if(r.s===400) return err.textContent=U('pfEPin');
  if(r.s===401) return err.textContent=U('pfEBad',r.j.left||0);
  if(r.s===429) return err.textContent=U('pfELock',r.j.wait||10);
  if(r.s!==200) return err.textContent=U('pfESrv');
  profClose(); toast(U('cpDone'),3000);
}

/* ── administrador: todos los perfiles, renovar un PIN olvidado, borrar, lista pública ── */
function admCard(){
  const gx='<button class="btn gx" onclick="profClose()" aria-label="\u2715">\u2715</button>';
  if(!ADMK) return '<div class="gcard narrow pf adm">'+gx+'<h3>'+U('pfAdmin')+'</h3><p>'+U('adKeyI')+'</p>'
    +'<label for="adKey">'+U('adKey')+'</label><input class="inp" id="adKey" type="password" autocomplete="off" enterkeyhint="done"><div class="pferr" id="adErr" role="alert"></div>'
    +'<button class="btn pri" id="adGo" onclick="admIn()">'+U('pfIn')+'</button><button class="pflink" onclick="pfModeSet(\'pick\')">'+U('pfBack')+'</button></div>';
  return '<div class="gcard pf adm">'+gx+'<h3>'+U('pfAdmin')+'</h3><p class="pfnote">'+U('adHow')+'</p><div class="admsg" id="adMsg"></div><div id="adList"><p class="pfnote">'+U('pfBusy')+'</p></div>'
    +'<button class="pflink" onclick="pfModeSet(\'pick\')">'+U('adOut')+'</button></div>';
}
function admOpen(){
  const g=document.getElementById('pfm'); if(!g) return; closePop();
  g.dataset.auto=''; g.classList.add('open'); pfMode='adm'; pfBuild();
  setTimeout(()=>{ const e=document.querySelector('#adList .inp, #adKey'); if(e&&g.classList.contains('open')) e.focus(); },60);
}
function admWire(){
  if(pfMode==='chpin'){ const o=document.getElementById('cpOld'),nw=document.getElementById('cpNew'); if(o) o.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); nw.focus(); } }; return; }
  if(pfMode==='adm'&&!ADMK){ const k=document.getElementById('adKey'); if(k) k.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); admIn(); } }; }
}
function adm(op,key,x){ return api('admin',Object.assign({key:key||ADMK,op},x||{})); }
async function admIn(){
  const k=document.getElementById('adKey'), go=document.getElementById('adGo'), err=document.getElementById('adErr'); if(!k||go.disabled) return;
  const v=k.value; if(!v) return err.textContent=U('adEKey');
  go.disabled=true; go.textContent=U('pfBusy'); err.textContent='';
  let r=null; try{ r=await adm('list',v); }catch(e){}
  go.disabled=false; go.textContent=U('pfIn');
  if(!r) return err.textContent=U('pfENet');
  if(r.s===403) return err.textContent=U('adEKey');
  if(r.s===429) return err.textContent=U('pfELock',r.j.wait||15);
  if(r.s!==200) return err.textContent=U('pfESrv');
  ADMK=v; pfBuild(); admShow(r.j.profiles||[],!!r.j.public);
}
/* los errores del panel se dicen encima de la lista */
function admMsg(x){
  const m=document.getElementById('adMsg'); if(!m) return;
  if(typeof x==='string'){ m.textContent=x; m.className='admsg'; return; }
  m.className='admsg bad';
  if(x&&x.s===403) ADMK='';
  m.textContent=!x?U('pfENet'):x.s===403?U('adEKey'):x.s===404?U('adNoFile'):x.s===429?U('pfELock',x.j.wait||15):x.s===400?U('pfEPin'):U('pfESrv');
}
async function admLoad(){
  let r=null; try{ r=await adm('list'); }catch(e){}
  if(r&&r.s===200) admShow(r.j.profiles||[],!!r.j.public); else admMsg(r);
}
function admShow(ps,pub){
  ADM.list=ps; ADM.pub=pub; SY.all=pub?ps.map(p=>p.name):[];
  const box=document.getElementById('adList'); if(!box) return;
  box.innerHTML=(ps.length?'':'<p class="pfnote">'+U('adEmpty')+'</p>')+ps.map((p,i)=>'<div class="adrow"><span class="ti '+avOf(p.name)+'">'+ini(p.name)+'</span><span class="adn"><b>'+T(p.name)+'</b><span>'+U('adWords',p.words)+'</span></span>'
    +'<span class="adbtns"><button class="btn sm" data-a="pin" data-i="'+i+'">'+U('adRenew')+'</button><button class="btn sm danger" data-a="del" data-i="'+i+'">'+U('adDel')+'</button></span></div>').join('')
    +'<div class="adpub"><label>'+U('adPublic')+'</label><div class="seg" id="adPub"><button data-v="1"'+(pub?' class="on"':'')+'>'+U('adYes')+'</button><button data-v="0"'+(pub?'':' class="on"')+'>'+U('adNo')+'</button></div><p class="pfnote">'+U('adPublicD')+'</p></div>';
  box.querySelectorAll('button[data-a]').forEach(b=>b.onclick=()=>admRow(b));
  box.querySelectorAll('#adPub button').forEach(b=>b.onclick=()=>admPublic(b.dataset.v==='1'));
}
async function admRow(b){
  const p=ADM.list[+b.dataset.i], row=b.closest('.adbtns'); if(!p||!row) return;
  if(b.dataset.a==='del'){
    if(!confirm(U('adDelQ',p.name))) return;
    row.innerHTML='<span class="pfnote">'+U('pfBusy')+'</span>'; let r=null; try{ r=await adm('del',null,{name:p.name}); }catch(e){}
    if(r&&r.s===200){ admMsg(U('adDeleted',p.name)); pfForget(p.name); await admLoad(); } else { admMsg(r); await admLoad(); }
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
    SY.name=m.j.name; SY.ver=m.j.ver||0; SY.at=m.j.at||0; pfRemember(SY.name);
    const meta=syMeta(), same=!!m.j.state&&JSON.stringify(snap())===JSON.stringify(m.j.state);
    if(meta.name===m.j.name&&meta.dirty&&!same){ SY.dirty=true; syBadge('pend'); syMeta({name:SY.name,ver:SY.ver,dirty:true}); profClose(); syFlush(true); }
    else { if(m.j.state&&!same) syApply(m.j.state,m.j.name); S.own=m.j.name; syMeta({name:SY.name,ver:SY.ver,dirty:false,at:SY.at}); profClose(); syBadge('ok'); }
    return;
  }
  /* sin sesión: los perfiles que se ofrecen y la pantalla de quién practica */
  try{ const l=await api('list'); if(l&&l.s===200) SY.all=Array.isArray(l.j.profiles)?l.j.profiles:[]; }catch(e){}
  let pick=false; try{ pick=sessionStorage.getItem('padezi6.pick')==='1'; sessionStorage.removeItem('padezi6.pick'); }catch(e){}
  syTop();
  if(pick||!syMeta().seen||pfTiles().length) profOpen(true);
}
/* montaje: ventana, botón, cierre de pestaña (sube lo pendiente) y vuelta de la conexión */
document.body.insertAdjacentHTML('beforeend','<div class="modal" id="pfm" onclick="if(event.target===this)profClose()"></div>');
document.getElementById('pfm').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); if(pfMode!=='adm'&&pfMode!=='chpin') profSend(); } });
$('#profBtn').onclick=e=>{ e.stopPropagation(); togglePop('#profPop'); };
pfBuild();
addEventListener('pagehide',()=>{ if(SY.on&&SY.name&&SY.dirty&&navigator.sendBeacon) navigator.sendBeacon('api/prof',new Blob([JSON.stringify({a:'save',ver:SY.ver,state:snap()})],{type:'application/json'})); });
addEventListener('online',()=>{ if(SY.dirty) syFlush(true); });
