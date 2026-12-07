// Diagnóstico rápido de paréntesis: recorre un archivo JS saltando cadenas y comentarios e informa dónde
// se desequilibra. Uso: node build/parens.js <archivo>
const fs = require('fs');
const s = fs.readFileSync(process.argv[2], 'utf8');
const stack = []; let i = 0, line = 1, q = null, cm = null;
const open = { '(': ')', '[': ']', '{': '}' }, close = { ')': '(', ']': '[', '}': '{' };
while (i < s.length) {
  const c = s[i], d = s[i + 1];
  if (c === '\n') { line++; if (cm === '//') cm = null; i++; continue; }
  if (cm) { if (cm === '/*' && c === '*' && d === '/') { cm = null; i += 2; continue; } i++; continue; }
  if (q) { if (c === '\\') { i += 2; continue; } if (c === q) q = null; i++; continue; }
  if (c === '/' && d === '/') { cm = '//'; i += 2; continue; }
  if (c === '/' && d === '*') { cm = '/*'; i += 2; continue; }
  if (c === "'" || c === '"' || c === '`') { q = c; i++; continue; }
  if (open[c]) stack.push([c, line]);
  else if (close[c]) { const t = stack.pop(); if (!t || t[0] !== close[c]) { console.log('línea ' + line + ': «' + c + '» cierra lo que abrió ' + (t ? '«' + t[0] + '» en la línea ' + t[1] : 'nada')); process.exit(1); } }
  i++;
}
console.log(stack.length ? 'sin cerrar: ' + stack.map(t => '«' + t[0] + '» línea ' + t[1]).join(' · ') : 'equilibrado', cm ? '(comentario sin cerrar)' : '', q ? '(cadena sin cerrar: ' + q + ')' : '');
