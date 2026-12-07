// Correcciones de la revisión de los textos del perfil (build/sync-review.txt) y de tres frases ambiguas en español.
// Cambia solo un idioma de cada clave; los otros tres se quedan tal cual.
// Uso: node build/sync-text.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [], names = ['es', 'en', 'ru', 'ar'], done = new Set();
const keyRe = k => new RegExp('\\n' + k + ':\\[([^\\]\\n]*)\\],');
const get = k => { const m = s.match(keyRe(k)); if (!m) { errs.push('clave ' + k + ': no existe'); return null; } const p = m[1].split("','").map(x => x.replace(/^'|'$/g, '')); if (p.length !== 4) { errs.push(k + ': esperaba 4 textos, hay ' + p.length); return null; } return p; };
const set1 = (k, i, text) => { const p = get(k); if (!p) return;
  if (/['\\\n]/.test(text)) { errs.push(k + ' ' + names[i] + ': comilla simple, barra invertida o salto de línea'); return; }
  if ((text.match(/\{\d\}/g) || []).length !== (p[0].match(/\{\d\}/g) || []).length) { errs.push(k + ' ' + names[i] + ': número de {n} distinto'); return; }
  p[i] = text; s = s.replace(keyRe(k), '\n' + k + ':[' + p.map(x => "'" + x + "'").join(',') + '],'); done.add(k + '.' + names[i]); };

/* 1. correcciones del revisor (una línea por corrección: clave, idioma, texto, motivo) */
fs.readFileSync('build/sync-review.txt', 'utf8').split(/\r?\n/).filter(Boolean).forEach(l => { const c = l.split('\t'); if (c.length < 3) { errs.push('línea sin 3 campos: ' + l.slice(0, 40)); return; } set1(c[0], names.indexOf(c[1]), c[2]); });

/* 2. frases mías ambiguas */
set1('syErr', 0, 'Sin conexión: se guardará en cuanto haya internet');                     // «en cuanto vuelva» no dejaba claro qué volvía
set1('cfT', 0, 'Tu avance cambió en otro dispositivo'); set1('cfT', 1, 'Your progress changed on another device');
set1('cfT', 2, 'Ваш прогресс изменился на другом устройстве'); set1('cfT', 3, 'تغيّر تقدّمك على جهاز آخر');
/* el «Reiniciar» de siempre, en árabe: mismo vocabulario que el nuevo y verbo en femenino (plural no humano) */
set1('resetQ', 3, 'ستُحذف صناديق الذاكرة وتقدّم المسار والدروس المفتوحة في المستويين. هل تريد المتابعة؟');

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
try { new (require('vm').Script)(s); } catch (e) { console.log('ERROR de sintaxis tras el cambio (no se escribe): ' + e.message); process.exit(1); }
fs.writeFileSync('src/app.js', s);
console.log('ok: ' + done.size + ' textos corregidos · ' + [...done].join(' '));
