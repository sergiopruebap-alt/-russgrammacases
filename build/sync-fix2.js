// Arreglo puntual: el botón de perfil lleva `hidden` fuera de la versión publicada, pero .icon-btn (display:grid)
// gana al estilo del navegador para [hidden]. Uso: node build/sync-fix2.js (una sola vez)
const fs = require('fs');
let css = fs.readFileSync('src/extra.css', 'utf8');
const from = '.icon-btn.prof .ini{', n = css.split(from).length - 1;
if (n !== 1) { console.log('ERROR: esperado 1, hay ' + n); process.exit(1); }
if (css.includes('#profBtn[hidden]')) { console.log('ya estaba'); process.exit(0); }
css = css.replace(from, '#profBtn[hidden]{display:none}   /* fuera de la versión publicada no hay perfil */\n' + from);
fs.writeFileSync('src/extra.css', css);
console.log('ok: el botón de perfil se oculta de verdad sin servidor');
