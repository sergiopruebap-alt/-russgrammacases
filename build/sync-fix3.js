// Ajuste de la pantalla de perfiles: sin perfil activo se ofrece siempre al abrir (como en Netflix), no solo la
// primera vez; por eso ya hace falta la marca de sessionStorage.
// Uso: node build/sync-fix3.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [];
const once = (from, to) => { const n = s.split(from).length - 1; if (n !== 1) { errs.push('esperado 1, hay ' + n + ' → ' + from.slice(0, 50)); return; } s = s.split(from).join(to); };
once("  try{ sessionStorage.setItem('padezi6.pick','1'); }catch(e){}\n", "");
once("  let pick=false; try{ pick=sessionStorage.getItem('padezi6.pick')==='1'; sessionStorage.removeItem('padezi6.pick'); }catch(e){}\n", "");
once("  if(pick||!syMeta().seen||pfTiles().length) profOpen(true);", "  profOpen(true);   /* sin perfil activo, siempre se ofrece elegirlo */");
if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
try { new (require('vm').Script)(s); } catch (e) { console.log('ERROR de sintaxis (no se escribe): ' + e.message); process.exit(1); }
fs.writeFileSync('src/app.js', s);
console.log('ok: la pantalla de perfiles se ofrece siempre que no hay perfil activo');
