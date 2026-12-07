/* ══════════════════════════════════════════════════════════
   MAPA DEL NIVEL (SVG)
   Un solo camino que va de un lado a otro, capítulo a capítulo (tronco → ramas →
   copa), con un nodo grande por lección y su título al lado: el actual lleva
   «¡Continuar!», los superados la ✓ y sus estrellas, los cerrados el candado.
   Se lee de arriba abajo, sin leyenda.
   ══════════════════════════════════════════════════════════ */
const LICO={form:'\ud83d\udcdd',use:'\ud83e\udde9',adj:'\ud83c\udfa8',pro:'\ud83d\udc65',prod:'\u2753',rev:'\ud83d\udd04'};
function mapSVG(v,SI,open,up){
  const A=LES[v],t=TREE[v],C=window.innerWidth<700?{W:380,N:64,P:104,X:[50,330],L:196,PAD:48}:{W:760,N:88,P:112,X:[96,664],L:300,PAD:52},f=n=>Math.round(n*10)/10;
  const stOf=i=>!open[i]?'lock':SI[i].pass?'done':i===up?'now':'open';
  let y=0,road='',cas='',fo='',prev=null,k=0;
  A.forEach((l,i)=>{
    /* capítulo: una tarjeta ancha al empezar cada caso; el camino pasa por debajo */
    if(l.j===0){ if(k) y+=52;
      const ids=A.map((x,q)=>x.s===l.s?q:-1).filter(q=>q>=0),dn=ids.filter(q=>SI[q].pass).length,st=!open[i]?'lock':dn>=ids.length?'done':'open';
      fo+='<foreignObject x="14" y="'+f(y)+'" width="'+(C.W-28)+'" height="92"><div class="chb st-'+st+'"><span class="em">'+THEORY[l.cid].em+'</span><div class="t"><b>'+T(tn(l.cid))+'</b><span>'+T(U(l.s===t.trunk?'trunk':l.s===t.crown?'crown':'branch'))+' \u00b7 '+dn+'/'+ids.length+'</span><div class="bar"><i style="width:'+pct(dn,ids.length)+'%"></i></div></div></div></foreignObject>';
      y+=144; }
    const r=k%2===1,cx=C.X[r?1:0],cy=y+C.PAD+C.N/2,st=stOf(i),x=SI[i],lay=l.s===t.crown?'rev':l.layer; k++;
    if(prev){ const my=f((prev[1]+cy)/2),d='M'+prev[0]+' '+prev[1]+' C'+prev[0]+' '+my+' '+cx+' '+my+' '+cx+' '+cy;
      cas+='<path d="'+d+'" class="rd cas"/>'; road+='<path d="'+d+'" class="rd '+(st==='lock'||st==='open'?'off':'on')+'"/>'; }
    prev=[cx,cy];
    const sub=x.pass?'<span class="stars">'+'\u2605'.repeat(x.stars)+'\u2606'.repeat(3-x.stars)+'</span>':st==='lock'?'':'<span class="lp">'+x.lp+' %</span>',
      chk=st==='done'?(x.weak?'!':x.stars>=3?'\u2605':'\u2713'):st==='lock'?'\ud83d\udd12':'',
      tip='title="'+T(lName(v,i)+' \u00b7 '+U('learned')+' '+x.lp+'% \u00b7 '+U('solid')+' '+x.fp+'%')+'" onclick="nodeClick('+i+')"';
    /* una fila: el nodo en su columna y el título entre las dos columnas */
    fo+='<foreignObject x="0" y="'+f(y)+'" width="'+C.W+'" height="'+(C.PAD*2+C.N)+'"><div class="ndw st-'+st+'" style="--n:'+C.N+'px">'
      +'<div class="nbx" style="left:'+(cx-C.N/2)+'px;top:'+C.PAD+'px">'
      +(st==='now'?'<div class="bub">'+U('goOn')+'</div>':'')
      +'<div class="nd '+st+(x.weak&&st!=='lock'?' wk':'')+(st==='done'&&x.stars>=3?' gold':'')+'" data-n="'+i+'" '+tip+' onmouseenter="hl('+i+',1)" onmouseleave="hl('+i+',0)"><span class="ic">'+LICO[lay]+'</span><span class="chk">'+chk+'</span></div></div>'
      +'<div class="nl '+(r?'sr':'sl')+'" style="left:'+(r?cx-C.N/2-14-C.L:cx+C.N/2+14)+'px;top:'+C.PAD+'px;width:'+C.L+'px;height:'+C.N+'px" '+tip+'><b>'+T(tr(l.title))+'</b>'+sub+'</div></div></foreignObject>';
    y+=C.P;
  });
  return '<svg class="mapsvg'+(C.W<400?' narrow':'')+'" viewBox="0 0 '+C.W+' '+f(y-C.P+C.PAD*2+C.N+8)+'" role="img" aria-label="'+T(U('hTitle'))+'">'+cas+road+fo+'</svg>';
}

