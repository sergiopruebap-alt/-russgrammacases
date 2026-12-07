// PIEZA YA MONTADA por build/feat-sync.js: desde entonces se quedó atrás de src/app.js. No se ejecuta; se edita src/app.js directamente.
/* ══════════════════════════════════════════════════════════
   PERFIL Y GUARDADO EN LA NUBE
   Solo existe en la versión publicada: si api/prof responde, la barra gana el botón de perfil y la
   ventana para crearlo o entrar (nombre + PIN de 4 números). A partir de ahí cada cambio se sube solo,
   4 s después del último, y al abrir la app se baja el avance guardado en la nube. Sin perfil, o abriendo
   el archivo en local, la app funciona como siempre.
   Reglas: al abrir o entrar manda el avance de la nube; si este dispositivo tenía cambios sin subir, se
   suben y, si la nube cambió mientras tanto, la app pregunta cuál conservar. Reiniciar el progreso con
   perfil borra también la copia de la nube. S.own dice de qué perfil es el avance de este dispositivo.
   ══════════════════════════════════════════════════════════ */
const SY={on:false,name:null,ver:0,dirty:false,st:'off',at:0,busy:false,cloud:null},SYK='padezi6.sy',PF_NAME=/^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} ._-]{1,23}$/u;
let syT=0,syN=0,pfMode='new',pfBusy=false,pfLang=null;
/* los dígitos árabes (٤٥٦٧) valen lo mismo que 0-9 */
const digits=s=>String(s||'').replace(/[\u0660-\u0669\u06f0-\u06f9]/g,d=>String(d.charCodeAt(0)-(d<='\u0669'?0x660:0x6f0))).replace(/\D/g,'');
/* lo que se recuerda entre sesiones: de qué perfil es el avance que quedó en el navegador y si faltaba por subir */
function syMeta(o){ let m={}; try{ m=JSON.parse(localStorage.getItem(SYK)||'{}')||{}; }catch(e){} if(o){ Object.assign(m,o); try{ localStorage.setItem(SYK,JSON.stringify(m)); }catch(e){} } return m; }
function api(a,x){ const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);
  return fetch('api/prof',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({a},x||{})),signal:c.signal})
    .then(r=>r.json().then(j=>({s:r.status,j}),()=>({s:r.status,j:{}}))).finally(()=>clearTimeout(t)); }
const syU=()=>SY.name?U(SY.st==='busy'?'syBusy':SY.st==='ok'?'syOk':SY.st==='conflict'?'syConf':SY.st==='err'?'syErr':'syPend'):U('syAnon');

/* botón de la barra y su menú */
function syTop(){
  const b=document.getElementById('profBtn'); if(!b) return;
  b.hidden=!SY.on; if(!SY.on) return;
  b.innerHTML=SY.name?'<span class="ini">'+T(Array.from(SY.name.trim())[0].toUpperCase())+'</span>':'<span class="ic">\ud83d\udc64</span>';
  b.classList.toggle('soft',!SY.name||SY.st==='pend'); b.classList.toggle('alert',SY.st==='err'||SY.st==='conflict');
  b.title=(SY.name?SY.name+' \u00b7 ':'')+syU();
  const p=document.getElementById('profPop'); if(p.classList.contains('open')) p.innerHTML=syPop();
  if(pfLang!==S.lang){ pfBuild(); if(document.getElementById('cfm')) syConflict(); }
}
function syPop(){
  const ago=SY.st==='ok'&&SY.at&&Date.now()-SY.at>9e4?' \u00b7 '+U('syAgo',fmt(Date.now()-SY.at)):'';
  let h='<div class="pfhead">'+(SY.name?'<b>'+T(SY.name)+'</b><span class="pfst '+SY.st+'">'+syU()+ago+'</span>':'<b>'+U('syNoProf')+'</b><span class="pfst">'+U('syAnonPop')+'</span>')+'</div>';
  if(SY.name){
    if(SY.st==='pend'||SY.st==='err') h+='<button class="lrow" onclick="syFlush(true)"><span class="nm">\u23f3 '+U('syNow')+'</span></button>';
    if(SY.st==='conflict') h+='<button class="lrow" onclick="syConflict()"><span class="nm">\u26a0\ufe0f '+U('syFix')+'</span></button>';
    h+='<button class="lrow" onclick="profOut()"><span class="nm">\u2716 '+U('profOut')+'</span></button>';
  } else h+='<button class="lrow" onclick="closePop();profOpen()"><span class="nm">'+U('syJoin')+'</span></button>';
  return h;
}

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
  if(r&&r.s===401){ SY.name=null; syMeta({name:null,dirty:true}); syBadge('anon'); toast(U('syLost'),6000); profOpen(); return false; }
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

/* ventana de perfil: crear uno nuevo o entrar */
function pfBuild(){
  pfLang=S.lang;
  const g=document.getElementById('pfm'); if(!g) return;
  const open=g.classList.contains('open'), name=open?document.getElementById('pfName').value:'', pin=open?document.getElementById('pfPin').value:'';
  g.innerHTML='<div class="gcard narrow pf"><button class="btn gx" onclick="profClose()" aria-label="\u2715">\u2715</button><h3>'+U('pfT')+'</h3><p>'+U('pfI')+'</p>'
    +'<div class="seg" id="pfTab"><button data-t="new" onclick="profTab(\'new\')">'+U('pfNew')+'</button><button data-t="has" onclick="profTab(\'has\')">'+U('pfHas')+'</button></div>'
    +'<label for="pfName">'+U('pfName')+'</label><input class="inp" id="pfName" maxlength="24" autocomplete="username" autocapitalize="words" spellcheck="false" enterkeyhint="done">'
    +'<label for="pfPin">'+U('pfPin')+'</label><input class="inp pin" id="pfPin" type="password" inputmode="numeric" autocomplete="current-password" maxlength="4" enterkeyhint="done">'
    +'<p class="pfnote" id="pfNote"></p><div class="pferr" id="pfErr" role="alert"></div>'
    +'<button class="btn pri" id="pfGo" onclick="profSend()"></button><button class="pflater" id="pfLater" onclick="profClose()">'+U('pfLater')+'</button></div>';
  document.getElementById('pfName').value=name; document.getElementById('pfPin').value=pin;
  document.getElementById('pfLater').hidden=!g.dataset.auto;
  profTab(pfMode);
}
function profOpen(auto){
  const g=document.getElementById('pfm'); if(!g) return; closePop();
  g.dataset.auto=auto?'1':''; g.classList.add('open'); pfMode='new'; pfBuild(); syMeta({seen:true});
  setTimeout(()=>{ const n=document.getElementById('pfName'); if(n&&g.classList.contains('open')) n.focus(); },60);
}
function profTab(t){
  pfMode=t;
  document.querySelectorAll('#pfTab button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  const go=document.getElementById('pfGo'); if(go&&!pfBusy) go.textContent=U(t==='new'?'pfGo':'pfIn');
  const guest=!S.own&&(Object.keys(S.mem).length>0||Object.keys(S.rec).length>0);   // sin perfil, con avance: sube con el perfil nuevo
  document.getElementById('pfNote').textContent=t==='new'&&guest?U('pfKeep'):U('pfPinNote');
  profErr('');
}
function profClose(){ const g=document.getElementById('pfm'); if(g) g.classList.remove('open'); }
function profErr(msg){ const e=document.getElementById('pfErr'); if(e) e.textContent=msg; }
async function profSend(){
  const go=document.getElementById('pfGo'); if(!go||pfBusy) return;
  const name=document.getElementById('pfName').value.normalize('NFC').trim().replace(/\s+/g,' '),pin=digits(document.getElementById('pfPin').value),nw=pfMode==='new',keep=nw&&!S.own;
  if(nw&&!PF_NAME.test(name)) return profErr(U('pfEName'));
  if(!/^[0-9]{4}$/.test(pin)) return profErr(U('pfEPin'));
  pfBusy=true; go.disabled=true; go.textContent=U('pfBusy'); profErr('');
  let r=null; try{ r=await api(nw?'create':'login',nw?{name,pin,state:keep?Object.assign(snap(),{own:name}):null}:{name,pin}); }catch(e){}
  pfBusy=false; if(go){ go.disabled=false; go.textContent=U(nw?'pfGo':'pfIn'); }
  if(!r) return profErr(U('pfENet'));
  if(r.s>=500) return profErr(U('pfESrv'));
  if(r.s===400) return profErr(U(r.j.error==='pin'?'pfEPin':'pfEName'));
  if(r.s===413) return profErr(U('pfEBig'));
  if(r.s===429) return profErr(U(r.j.error==='many'?'pfEMany':'pfELock',r.j.wait||10));
  if(r.s===409) return profErr(U('pfETaken'));
  if(r.s===401) return profErr(U('pfEBad',r.j.left||0));
  if(r.s!==200) return profErr(U('pfENet'));
  SY.name=r.j.name; SY.ver=r.j.ver||0; SY.at=r.j.at||0; SY.cloud=null; syN=0;
  if(r.j.state){
    /* este dispositivo tenía cambios sin subir de este mismo perfil: que decida */
    const un=syMeta();
    if(un.name===r.j.name&&un.dirty&&JSON.stringify(snap())!==JSON.stringify(r.j.state)){ SY.cloud={ver:SY.ver,state:r.j.state}; SY.dirty=true; syMeta({name:SY.name,ver:SY.ver,dirty:true}); profClose(); syBadge('conflict'); return syConflict(); }
    syApply(r.j.state,r.j.name); SY.dirty=false;
  } else if(S.own&&S.own!==r.j.name) return syFresh();   /* la nube está vacía y este avance era de otro perfil */
  else { S.own=r.j.name; SY.dirty=false; save(); }       /* la nube está vacía: sube el avance de este dispositivo */
  syMeta({name:SY.name,ver:SY.ver,dirty:SY.dirty,at:SY.at,seen:true}); profClose(); syBadge(SY.dirty?'pend':'ok');
}
/* salir: sube lo que falte y deja este dispositivo como nuevo (el avance sigue en el perfil) */
async function profOut(){
  closePop();
  if(SY.dirty&&!await syFlush(true)&&!confirm(U('outLose'))) return;
  try{ await api('logout'); }catch(e){}
  try{ const raw=localStorage.getItem(STORE6); if(raw) localStorage.setItem(STORE6+'.bak',raw); localStorage.removeItem(STORE6); }catch(e){}
  syMeta({name:null,ver:0,dirty:false}); location.reload();
}
/* al abrir la versión publicada: mira si hay función y sesión, y baja el avance de la nube */
async function syInit(){
  if(!/^https?:$/.test(location.protocol)) return;
  let on=false; try{ const h=await fetch('api/prof',{cache:'no-store'}); on=h.ok&&(await h.json()).ok===true; }catch(e){}
  if(!on) return;
  SY.on=true; syTop(); if(!syMeta().seen) profOpen(true);
  let m=null; try{ m=await api('me'); }catch(e){}
  if(!m||m.s!==200||m.j.anon||!m.j.name) return;
  SY.name=m.j.name; SY.ver=m.j.ver||0; SY.at=m.j.at||0;
  const meta=syMeta(), same=!!m.j.state&&JSON.stringify(snap())===JSON.stringify(m.j.state);
  if(meta.name===m.j.name&&meta.dirty&&!same){ SY.dirty=true; syBadge('pend'); syMeta({name:SY.name,ver:SY.ver,dirty:true}); profClose(); syFlush(true); }
  else { if(m.j.state&&!same) syApply(m.j.state,m.j.name); S.own=m.j.name; syMeta({name:SY.name,ver:SY.ver,dirty:false,at:SY.at}); profClose(); syBadge('ok'); }
}
/* montaje: ventana, botón, cierre de pestaña (sube lo pendiente) y vuelta de la conexión */
document.body.insertAdjacentHTML('beforeend','<div class="modal" id="pfm" onclick="if(event.target===this)profClose()"></div>');
document.getElementById('pfm').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); profSend(); } });
$('#profBtn').onclick=e=>{ e.stopPropagation(); togglePop('#profPop'); };
pfBuild();
addEventListener('pagehide',()=>{ if(SY.on&&SY.name&&SY.dirty&&navigator.sendBeacon) navigator.sendBeacon('api/prof',new Blob([JSON.stringify({a:'save',ver:SY.ver,state:snap()})],{type:'application/json'})); });
addEventListener('online',()=>{ if(SY.dirty) syFlush(true); });
