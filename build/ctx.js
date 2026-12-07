const fs=require('fs');const D=JSON.parse(fs.readFileSync('build/data.json','utf8'));
const want=process.argv.slice(2);
const items=[];const walk=(o,p)=>{if(Array.isArray(o))o.forEach((x,i)=>walk(x,p+'['+i+']'));else if(o&&typeof o==='object'){if('why'in o)items.push([p,o]);Object.entries(o).forEach(([k,v])=>walk(v,p+'.'+k));}};walk(D,'');
for(const w of want){console.log('### '+w);items.forEach(([p,it])=>{if(String(it.why)===w||String(it.why).includes(w))console.log(p,JSON.stringify(it));});}
// lección que contiene esos items
const findLes=id=>{Object.entries(D).forEach(([k,v])=>{if(Array.isArray(v))v.forEach((les,i)=>{const s=JSON.stringify(les);if(s.includes(id))console.log('   en',k,'['+i+']',les.name||les.title||'');});});};
findLes('перед = antes de');
