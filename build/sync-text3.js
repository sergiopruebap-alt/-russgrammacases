// Correcciones de la revisión de los textos del administrador permanente y «Cómo van» (build/sync-review3.txt:
// clave, idioma, texto corregido, motivo). Cambia solo un idioma de cada clave en src/app.js y, para que no se
// deshagan si se repite build/sync-keys3.js, también allí. Uso: node build/sync-text3.js (una sola vez)
const fs = require('fs');
const names = ['es', 'en', 'ru', 'ar'], errs = [], done = new Set();
let app = fs.readFileSync('src/app.js', 'utf8'), keys = fs.readFileSync('build/sync-keys3.js', 'utf8');
const keyRe = k => new RegExp('\\n' + k + ':\\[([^\\]\\n]*)\\],');
const get = k => { const m = app.match(keyRe(k)); if (!m) { errs.push('clave ' + k + ': no existe'); return null; } const p = m[1].split("','").map(x => x.replace(/^'|'$/g, '')); if (p.length !== 4) { errs.push(k + ': esperaba 4 textos, hay ' + p.length); return null; } return p; };
const set1 = (k, i, text) => { const p = get(k); if (!p) return;
  if (/['\\\n\t]/.test(text)) { errs.push(k + ' ' + names[i] + ': comilla simple, barra invertida o salto de línea'); return; }
  if ((text.match(/\{\d\}/g) || []).length !== (p[0].match(/\{\d\}/g) || []).length) { errs.push(k + ' ' + names[i] + ': número de {n} distinto'); return; }
  if (p[i] === text) { errs.push(k + ' ' + names[i] + ': ya está puesto'); return; }
  p[i] = text; app = app.replace(keyRe(k), () => '\n' + k + ':[' + p.map(x => "'" + x + "'").join(',') + '],');
  /* y en el script de textos, para que repetirlo no deshaga la corrección */
  const line = new RegExp('^  ' + k + ': \\[[^\\n]*\\],$', 'm');
  if (!line.test(keys)) errs.push(k + ': no está en build/sync-keys3.js'); else keys = keys.replace(line, () => '  ' + k + ': [' + p.map(x => "'" + x + "'").join(',') + '],');
  done.add(k + '.' + names[i]); };

fs.readFileSync('build/sync-review3.txt', 'utf8').split(/\r?\n/).filter(Boolean).forEach(l => { const c = l.split('\t'); if (c.length < 3) { errs.push('línea sin 3 campos: ' + l.slice(0, 40)); return; } set1(c[0], names.indexOf(c[1]), c[2]); });

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
try { new (require('vm').Script)(app); } catch (e) { console.log('ERROR de sintaxis tras el cambio (no se escribe): ' + e.message); process.exit(1); }
try { new (require('vm').Script)(keys); } catch (e) { console.log('ERROR de sintaxis en sync-keys3.js (no se escribe): ' + e.message); process.exit(1); }
fs.writeFileSync('src/app.js', app);
fs.writeFileSync('build/sync-keys3.js', keys);
console.log('ok: ' + done.size + ' textos corregidos');
