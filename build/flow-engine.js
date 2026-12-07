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
  if(o){ const k=o.v+'.'+o.i,a=S.rec[k]||(S.rec[k]=[]); a.push({c:good?1:0,f:fast?1:0}); if(a.length>30) a.shift();
    S.log.push({c:good?1:0,f:fast?1:0}); if(S.log.length>100) S.log.shift(); }
  m.n++; m.t=now;
  const g={fast,slow,from:m.b,to:m.b,promoted:false,demoted:false,capped:false,top:false,next:m.d};
  if(good){ m.x=0; m.s=slow?1:0;
    if(m.b===0||now>=m.d){                                   // tocaba repasar: sube de caja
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
     de esta lección o de cualquier otra abierta. Van primero.
   · Repaso (rv): lo ya aprendido que vuelve: porque le toca por su caja (rev = de la
     lección, pr = de otras lecciones) o porque la espiral lo trae aunque aún no le toque
     (sp = de otras lecciones, own = de la propia, para rematar una lección no superada).
   · Nuevo (nw): lo que se estrena.
   Dentro de la sesión, lo fallado o lo acertado con dudas vuelve unas preguntas más
   adelante (hasta RT_MAX veces), hasta que sale bien.
   ══════════════════════════════════════════════════════════ */
const ofId=id=>{ const p=id.split('.'); return OF[p[0]+'.'+p[1]+'.'+p[2]]; };
const isDue=id=>{ const m=S.mem[id]; return !m||m.d<=Date.now(); };
const lName=(v,i)=>tn(LES[v][i].cid)+' · '+tr(LES[v][i].title);
function dueOf(v,j){ return LES[v][j].items.filter(o=>S.mem[o.id]&&isDue(o.id))
  .sort((a,b)=>(S.mem[b.id].x-S.mem[a.id].x)||(S.mem[a.id].b-S.mem[b.id].b)); }
/* Las lecciones que alimentan una sesión: todas las de los niveles anteriores y las abiertas del
   nivel actual (la propia solo si withCur), de la más cercana a la más lejana. Así la espiral sigue
   al cambiar de nivel y no deja fuera lo visto en otra rama. */
function pool(v,i,withCur){ const out=[];
  LVS.slice(0,LVS.findIndex(o=>o.k===v)).forEach(o=>LES[o.k].forEach((_,j)=>out.push([o.k,j])));
  const SI=allInfo(v),idx=LES[v].map((_,j)=>j).filter(j=>(withCur||j!==i)&&isOpenSI(v,j,SI));
  idx.sort((a,b)=>Math.abs(a-i)-Math.abs(b-i)); idx.forEach(j=>out.push([v,j])); return out; }
/* Repasos pendientes y próximo vencimiento en todo lo abierto */
function dueIn(v,last){ let due=0,nx=Infinity; pool(v,last,last>=0).forEach(p=>{ const x=info(p[0],p[1]); due+=x.du; nx=Math.min(nx,x.nx); }); return {due,nx}; }
const inA=(a,o)=>a.some(x=>x.id===o.id);
/* De varias listas, una por vuelta: reparte las preguntas entre todas las lecciones */
const roundRobin=(by,max)=>{ const out=[]; for(let k=0;out.length<max&&by.some(a=>a[k]);k++) by.forEach(a=>{ if(a[k]&&out.length<max) out.push(a[k]); }); return out; };
/* Repasos pendientes de otras lecciones, los fallos antes */
function prior(v,i,max){ const by=pool(v,i,false).map(p=>dueOf(p[0],p[1])).filter(a=>a.length);
  by.sort((a,b)=>(S.mem[b[0].id].x-S.mem[a[0].id].x)||(S.mem[a[0].id].b-S.mem[b[0].id].b)); return roundRobin(by,max); }
/* Refuerzo pendiente: palabras con un fallo (x) o con dudas (s) sin resolver, de cualquier lección abierta.
   La lección propia y las más cercanas van antes; dentro de cada una, los fallos antes que las dudas. */
function flagged(v,i,max){ const by=pool(v,i,true).map(p=>LES[p[0]][p[1]].items.filter(o=>{ const m=S.mem[o.id]; return m&&(m.x||m.s); })
    .sort((a,b)=>S.mem[b.id].x-S.mem[a.id].x||S.mem[a.id].b-S.mem[b.id].b)).filter(a=>a.length); return roundRobin(by,max); }
/* Espiral: aunque todavía no le toque, cada sesión trae un poco de lo ya aprendido en otras lecciones
   (las más cercanas primero, y de cada una lo más próximo a tocar repaso). Así lo visto no se enfría. */
function spiral(v,i,max,skip){ if(max<=0) return [];
  const by=pool(v,i,false).map(p=>LES[p[0]][p[1]].items.filter(o=>{ const m=S.mem[o.id]; return m&&m.b>=1&&!m.x&&!m.s&&m.d>Date.now()&&!inA(skip,o); })
    .sort((a,b)=>S.mem[a.id].d-S.mem[b.id].d)).filter(a=>a.length); return roundRobin(by,max); }
/* Qué lleva la sesión de una lección:
   fx = refuerzo pendiente (hasta 8) · rev = repasos de la propia lección (hasta 8) · pr = repasos pendientes de
   otras lecciones (hasta 8) · sp = espiral (hasta 4 contando pr) · nw = nuevo (12 palabras: una lección típica
   se estrena en una sesión; menos si toca mucho repaso) · own = repaso adelantado de la propia lección cuando
   no queda otra cosa y sigue sin superarse (para rematarla).
   Con mucho repaso atrasado (más de BACKLOG pendientes de antes) la sesión se dedica a él: hasta 30 y nada nuevo. */
const BACKLOG=16;
function planLes(v,i){ const its=LES[v][i].items,x=info(v,i),fx=flagged(v,i,8),
    rev=dueOf(v,i).filter(o=>!inA(fx,o)).slice(0,8),pend=prior(v,i,999).filter(o=>!inA(fx,o)&&!inA(rev,o)),late=pend.length>BACKLOG,
    pr=pend.slice(0,late?Math.max(0,30-rev.length-fx.length):8),
    sp=late?[]:spiral(v,i,Math.max(0,Math.min(4,pr.length+2)-pr.length),fx.concat(rev,pr)),
    nw=late?[]:its.filter(o=>!S.mem[o.id]).slice(0,rev.length>=8?6:pr.length+sp.length>=6?10:12),
    own=late||x.pass||nw.length||rev.length?[]:its.filter(o=>{ const m=S.mem[o.id]; return m&&m.b>=1&&!m.x&&!m.s&&!inA(fx,o)&&!inA(rev,o); })
      .sort((a,b)=>S.mem[a.id].b-S.mem[b.id].b||S.mem[a.id].d-S.mem[b.id].d).slice(0,10);
  return {fx,rev,pr,sp,nw,own,pend:pend.length+rev.length}; }
/* ¿Hay sesión que hacer ya? La espiral sola no cuenta: es acompañamiento, no tarea (la propia lección, sí). */
const hasNow=p=>!!p&&p.nw.length+p.fx.length+p.rev.length+p.pr.length+p.own.length>0;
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
    sg:exam?'':sgOf(o),ret:0,retWhy:'',was:m?{x:!!m.x,s:!!m.s,ago:m.t?Date.now()-m.t:0}:null}); }); }
function begin(arr,v,cur,mix){
  S.q=mkQ(arr,v,cur); if(!S.q.length) return toast(U('noneDue','—'));
  S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.fails=[]; S.b1=0; S.b1at=0; S.sessUp=0; S.sessDn=0; S.mix=!!mix; S.exam=false; S.free=null;
  /* refuerzo dentro de la sesión: lo que vuelve (rt), cuántas veces ha vuelto cada palabra (rtN), lo corregido (fixed),
     el reparto de la sesión (comp) y las preguntas de relleno para no ver una palabra pegada a su intento (fill) */
  S.rt=[]; S.rtN={}; S.fixed=[]; S.wrong={}; S.comp={fx:0,rv:0,nw:0};
  S.q.forEach(q=>{ if(q.sg) S.comp[q.sg==='nw'?'nw':q.sg==='fx'?'fx':'rv']++; });
  S.fill=cur>=0?spiral(v,cur,10,arr):[];
  S.cur=cur>=0?{v,i:cur}:null; S.pass0=passedSet(v); S.open0=openSet(v);
  if(cur>=0){ S.last[v]=cur; S.lesI=cur; } go('practice'); }
/* Nada pendiente: si lo próximo vence enseguida (como mucho, un descanso) se abre el descanso con cuenta atrás */
const none=(x,kind,i)=>x<=BRK&&isFinite(x)?startBreak(Date.now()+Math.max(0,x),kind,i):toast(U('noneDue',fmt(x)));
function startLes(i){ const v=S.lvl,A=LES[v]; if(!A||!A[i]) return;
  if(i>S.legacy[v]&&!isOpen(v,i)) return lockInfo(i);
  /* primero lo que hay que reforzar (como mucho 4 seguidas); el resto, mezclado */
  const p=planLes(v,i),lead=p.fx.slice(0,4),rest=p.fx.slice(4).concat(p.rev,p.pr,p.sp,p.own,p.nw);
  if(!lead.length&&!rest.length) return none(dueIn(v,i).nx,'les',i);
  begin(lead.concat(shuffle(rest)),v,i); }
function startMix(){ const v=S.lvl,A=LES[v],a=prior(v,A.length,30);
  if(!a.length) return none(dueIn(v,-1).nx,'mix');
  begin(shuffle(a),v,-1,true); }
/* Práctica libre de un ejercicio entero (desde la lección o desde Ejercicios) */
function startEx(ei){ const v=S.lvl,cid=S.cid,e=DB[v].cases[cid]&&DB[v].cases[cid].ex[ei]; if(!e) return go('lib');
  const items=e.items.map((it,k)=>({it,id:v+'.'+cid+'.'+ei+'.'+k}));
  S.q=mkQ(items,v,-1); S.q.forEach(q=>{ q.ft=e.t; }); S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.fails=[]; S.b1=0; S.b1at=0; S.sessUp=0; S.sessDn=0; S.mix=true; S.exam=false;
  S.rt=[]; S.rtN={}; S.fixed=[]; S.wrong={}; S.comp=null; S.fill=[];
  S.cur=null; S.free={v,cid,ei}; S.pass0=passedSet(v); S.open0=openSet(v); go('practice'); }
function startExam(){ S.q=shuffle(mkQ(EXAM.items.map((it,k)=>({it,id:'exam.'+k})),S.lvl,-1)).slice(0,25);
  S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.fails=[]; S.b1=0; S.b1at=0; S.sessUp=0; S.sessDn=0; S.rt=[]; S.rtN={}; S.fixed=[]; S.wrong={}; S.comp=null; S.fill=[]; S.mix=true; S.exam=true; S.cur=null; S.free=null; go('practice'); }

