// Construye la v6 a partir de: el contenido del v5 (datos, correcciones aplicadas), sus textos de
// interfaz ya traducidos, las traducciones mezcladas (build/tx.js) y el motor nuevo (src/app.js).
// Uso: node tools/build.js <Padeji_Trainer_Completo_v5.html> <salida.html>
const fs = require('fs'), path = require('path');
const [, , v5, outFile] = process.argv;
if (!v5 || !outFile) { console.error('uso: node build.js <v5.html> <salida.html>'); process.exit(2); }
const { prepare } = require('./fixdata');
const txt = prepare(fs.readFileSync(v5, 'utf8'));
const cut = (a, b, from) => { const i = txt.indexOf(a, from || 0), j = i < 0 ? -1 : txt.indexOf(b, i); if (i < 0 || j < 0) throw new Error('no se encuentra «' + a + '»'); return [i, j]; };

/* Hoja de estilos original */
const [c0, c1] = cut('<style>\n', '</style>');
const css = txt.slice(c0 + 8, c1);
/* Contenido: parser DSL, teoría, examen, ejercicios y registro (hasta const ORDER) */
const [d0, d1] = cut('/* ═══', 'const ORDER=', txt.indexOf('<script>'));
const data = txt.slice(d0, txt.indexOf(';', d1) + 1);
/* Textos de interfaz ES/EN/RU (I18N, t, nombres de caso y de columna) */
const [i0, i1] = cut('const I18N={', 'function tc(label)');
const i18n = txt.slice(i0, txt.indexOf('\n', i1));
/* Añadidos de la v5: árabe y etiquetas de modo */
const [a0, a1] = cut("Object.assign(I18N.es,{mode_easy:", 'COL_TR.ar=');
const ar = txt.slice(a0, txt.indexOf('\n', a1)).replace(/ \(الأسئلة بالإسبانية\)/, '');   // el examen ya está traducido

const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
/* traducciones de las oraciones de los ejercicios de A1 (build/a1tx.js lo genera tools/a1tx-merge.js) */
const a1txFile = path.join(__dirname, '..', 'build', 'a1tx.js');
const a1tx = fs.existsSync(a1txFile) ? fs.readFileSync(a1txFile, 'utf8').trim() : 'const A1TX={es:{},en:{}};';
/* combinar el avance de dos copias: el mismo archivo que usa el servidor (deploy/lib/merge.js), metido en la
   página sin los «export» y encerrado en una función, para que sus auxiliares no choquen con los de la v5 */
const merge = '(function(){\n' + read('deploy/lib/merge.js').replace(/^export /gm, '').trim() + '\nwindow.mergeStates=mergeStates;\n})();';
const html = ['<!DOCTYPE html>', '<html lang="es">', '<head>', '<meta charset="UTF-8">',
  '<meta name="viewport" content="width=device-width,initial-scale=1">', '<title>Падежи · Trainer de Casos Rusos</title>',
  '<style>', css.trim(), read('src/extra.css').trim(), '</style>', '</head>', '<body data-theme="dark">',
  read('src/top.html').trim(), '<script>', data, i18n, ar, read('build/tx.js').trim(), a1tx, merge, read('src/app.js').trim(),
  '</script>', '</body>', '</html>', ''].join('\n');
fs.writeFileSync(outFile, html);
console.log('Construido ' + outFile + ' (' + Math.round(Buffer.byteLength(html) / 1024) + ' KB): datos ' + Math.round(data.length / 1024) + ' KB · traducciones ' + Math.round(read('build/tx.js').length / 1024) + ' KB · motor ' + Math.round(read('src/app.js').length / 1024) + ' KB');
