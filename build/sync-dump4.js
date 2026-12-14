// Saca los textos nuevos de la interfaz a build/sync-review4.txt para que un revisor los compare con el español.
// Uso: node build/sync-dump4.js
const fs = require('fs'), path = require('path');
const s = fs.readFileSync(path.join(__dirname, '..', 'src', 'app.js'), 'utf8');
const keys = ['sySrv', 'bkT', 'bkB', 'bkYes', 'bkNo', 'bkDone', 'adBak', 'adBakNone', 'adBakKeep', 'adBakRestore', 'adBakQ', 'adBakDone', 'adBakGone'];
const out = ['Textos nuevos de la app de casos rusos «Падежи·Trainer» (clave | español ||| inglés ||| ruso ||| árabe).', 'Son avisos para el usuario sobre el guardado del avance en la nube: «palabra» = una palabra que se está aprendiendo; «perfil» = la cuenta de cada usuario; «copias» = copias de seguridad del avance. La app tutea al usuario («tú»/«usted» en ruso: la app ya usa «вы»).', ''];
for (const k of keys) {
  const m = new RegExp('^' + k + ":\\['((?:[^'\\\\]|\\\\.)*)','((?:[^'\\\\]|\\\\.)*)','((?:[^'\\\\]|\\\\.)*)','((?:[^'\\\\]|\\\\.)*)'\\],", 'm').exec(s);
  if (!m) { out.push(k + ' | NO ENCONTRADO'); continue; }
  out.push(k + ' | ' + m[1] + ' ||| ' + m[2] + ' ||| ' + m[3] + ' ||| ' + m[4]);
}
fs.writeFileSync(path.join(__dirname, 'sync-review4.txt'), out.join('\n\n') + '\n', 'utf8');
console.log('sacados ' + keys.length + ' textos a build/sync-review4.txt');
