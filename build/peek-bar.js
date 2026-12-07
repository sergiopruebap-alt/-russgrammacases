// Muestra la cabecera fija: su HTML, su CSS (v5 + extra) y el código que la maneja.
// Uso: node build/peek-bar.js
const fs = require('fs');
const app = fs.readFileSync('src/app.js', 'utf8'), extra = fs.readFileSync('src/extra.css', 'utf8');
const html = fs.readFileSync('Padeji_Trainer_v6.html', 'utf8');
const re = /[^\n]{0,220}(themeBtn|#gear|#pop|langSeg|themeSeg|modeSeg|function setLang|function setTheme|function setMode)[^\n]{0,260}/g;
const seen = new Set();
for (const m of app.match(re) || []) { const k = m.trim(); if (seen.has(k)) continue; seen.add(k); console.log('APP: ' + k + '\n'); }
console.log('--- CSS de la barra (v5 + extra) ---');
const css = html.slice(html.indexOf('<style>'), html.indexOf('</style>')) + '\n' + extra;
const rules = css.split('}');
for (const r of rules) {
  const head = r.slice(r.lastIndexOf('}') + 1).split('{')[0];
  if (/\.(top|top-in|icon-btn|pop|spacer|logo)(?![\w-])/.test(head)) console.log(r.slice(r.lastIndexOf('}') + 1).trim().replace(/\s+/g, ' ') + '}');
}
