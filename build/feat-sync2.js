// Cambia la ventana de perfil por la pantalla «¿Quién quiere practicar?» (como en Netflix), más el panel de
// administrador y el cambio de PIN: sustituye el bloque anterior por build/sync-client2.js y añade los estilos
// de build/sync2.css. Uso: node build/feat-sync2.js (una sola vez)
const fs = require('fs');
const app = fs.readFileSync('src/app.js', 'utf8'), block = fs.readFileSync('build/sync-client2.js', 'utf8').trim();
if (app.includes('PERFILES Y GUARDADO EN LA NUBE')) { console.log('ERROR: ya está puesto'); process.exit(1); }
const title = app.indexOf('   PERFIL Y GUARDADO EN LA NUBE'), a = app.lastIndexOf('/* \u2550', title), end = app.indexOf('\nload();\n/* cabecera: logo', title);
if (title < 0 || a < 0 || end < 0) { console.log('ERROR: no encuentro el bloque anterior (' + title + ', ' + a + ', ' + end + ')'); process.exit(1); }
const out = app.slice(0, a) + block + app.slice(end);
try { new (require('vm').Script)(out); } catch (e) { console.log('ERROR de sintaxis (no se escribe): ' + e.message); process.exit(1); }
const css = fs.readFileSync('src/extra.css', 'utf8'), add = fs.readFileSync('build/sync2.css', 'utf8');
if (css.includes('.pftiles{')) { console.log('ERROR: los estilos ya están puestos'); process.exit(1); }
fs.writeFileSync('src/app.js', out); fs.writeFileSync('src/extra.css', css.replace(/\n*$/, '\n') + add);
console.log('ok: pantalla de perfiles, administrador y cambio de PIN (' + Math.round(block.length / 1024) + ' KB)');
