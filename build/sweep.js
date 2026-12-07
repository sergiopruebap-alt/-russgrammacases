const fs=require('fs'),path=require('path');
const dir='build/i18n';
const SRC=JSON.parse(fs.readFileSync(dir+'/src.json','utf8'));
const readTsv=f=>{const m=new Map();if(!fs.existsSync(f))return m;fs.readFileSync(f,'utf8').split(/\r?\n/).forEach(l=>{const x=l.match(/^\s*(\d{4})[ \t]+(.*)$/);if(x)m.set(+x[1],x[2]);});return m;};
const all={};for(const lang of ['en','ru','ar']){all[lang]=new Map();for(const f of fs.readdirSync(dir+'/packets'))for(const [id,t] of readTsv(path.join(dir,'out',lang,f)))all[lang].set(id,t);}
const show=(lang,ids)=>{ids.forEach(id=>console.log('   '+id+' | '+SRC[id-1]+'\n      '+lang.toUpperCase()+': '+all[lang].get(id)));};
console.log('== contexto 1030-1042');['en','ru','ar'].forEach(l=>show(l,range(1030,1042)));
function range(a,b){const r=[];for(let i=a;i<=b;i++)r.push(i);return r;}
console.log('\n== RU: инструмент');
[...all.ru].filter(([id,t])=>/инструмент/i.test(t)).forEach(([id,t])=>console.log('   '+id+' | '+SRC[id-1]+'\n      RU: '+t));
console.log('\n== AR: instrumental (الأداة/الحال) muestas');
const arHits=[...all.ar].filter(([id,t])=>/الأداة|الأدات|الحال|الإنشائي/.test(t));
console.log('   total',arHits.length);arHits.slice(0,12).forEach(([id,t])=>console.log('   '+id+' | '+SRC[id-1]+'\n      AR: '+t));
console.log('\n== EN: instrumental samples');
const enHits=[...all.en].filter(([id,t])=>/instrument/i.test(t));console.log('   total',enHits.length);
console.log('\n== RU: letras latinas sueltas');
[...all.ru].filter(([id,t])=>/(?<![A-Za-z])[A-Za-z](?![A-Za-z])/.test(t)&&!/\bvs\b/.test(t.replace(/[\u0400-\u04FF]+/g,' '))).forEach(([id,t])=>console.log('   '+id+' | '+t));
console.log('\n== AR: letras latinas sueltas');
[...all.ar].filter(([id,t])=>/[A-Za-z]/.test(t)).slice(0,20).forEach(([id,t])=>console.log('   '+id+' | '+t));
console.log('\n== RU: X → X / X significa X');
[...all.ru].forEach(([id,t])=>{const m=t.match(/([А-Яа-яЁё]+)\s*(?:→|=|—|-|значит|означает|это)\s*\1(?![А-Яа-яЁё])/);if(m)console.log('   '+id+' | '+SRC[id-1]+'\n      RU: '+t);});
console.log('\n== EN: X → X');
[...all.en].forEach(([id,t])=>{const m=t.match(/([A-Za-zА-Яа-яЁё]+)\s*(?:→|=|—|-|means)\s*\1(?![A-Za-zА-Яа-яЁё])/);if(m)console.log('   '+id+' | '+SRC[id-1]+'\n      EN: '+t);});
console.log('\n== AR: X → X');
[...all.ar].forEach(([id,t])=>{const m=t.match(/([\u0600-\u06FF]{3,})\s*(?:→|=|—|-|تعني)\s*\1(?![\u0600-\u06FF])/);if(m)console.log('   '+id+' | '+SRC[id-1]+'\n      AR: '+t);});
console.log('\nfin');
