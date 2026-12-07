const fs=require('fs');
const rep=(f,pairs)=>{let s=fs.readFileSync(f,'utf8');for(const [a,b] of pairs){const c=s.split(a).length-1;if(c!==1)throw.new('no');}};
