const fs=require('fs');const d=JSON.parse(fs.readFileSync('build/data.json','utf8'));
const fold=s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').replace(/[.!?]+$/,'').trim();
const out=[];let one=[];
for(const n in d.arrays)d.arrays[n].forEach((e,ei)=>e.items.forEach((it,ii)=>{
  if(!it.traps||!it.traps.length)return;
  const corr=[it.answer,...(it.alts||[]).slice(1)].map(fold);const seen=new Set(corr);const hit=[];
  it.traps.forEach(t=>{const k=fold(t);if(seen.has(k))hit.push(t);seen.add(k);});
  if(hit.length)out.push(n+'['+ei+'].'+ii+' «'+e.title+'» ('+e.kind+')\n   '+it.prompt+'  ⇒  '+it.answer+'   trampas '+JSON.stringify(it.traps)+'  duplicada(s) '+JSON.stringify(hit)+'\n   why: '+it.why);
  if(it.traps.length===1)one.push(n+'['+ei+'].'+ii+' «'+e.title+'»\n   '+it.prompt+'  ⇒  '+it.answer+'   trampas '+JSON.stringify(it.traps)+'  alts '+JSON.stringify(it.alts)+'\n   why: '+it.why);
}));
console.log('== variantes de ё que el alumno ve como la misma palabra: '+out.length);out.forEach(l=>console.log(l));
console.log('\n== ítems que se quedan con una sola opción errónea: '+one.length);one.forEach(l=>console.log(l));
const dist={};for(const n in d.arrays)d.arrays[n].forEach(e=>e.items.forEach(it=>{if(e.kind!=='sort'){const k=it.traps.length;dist[k]=(dist[k]||0)+1;}}));console.log('\ntrampas por ítem', JSON.stringify(dist));
// opciones: cuántas respuestas aceptadas (alts) hay por ítem con más de una
const multi=[];for(const n in d.arrays)d.arrays[n].forEach((e,ei)=>e.items.forEach((it,ii)=>{if((it.alts||[]).length>1)multi.push(n+'['+ei+'].'+ii+' '+it.prompt+' ⇒ '+JSON.stringify(it.alts));}));
console.log('\nítems con varias respuestas aceptadas: '+multi.length);multi.slice(0,12).forEach(l=>console.log('   '+l.slice(0,170)));
