// Dos erratas de tecleo en la primera versión de la tabla de títulos.
// Uso: node build/lt-fix.js (una sola vez)
const fs = require('fs');
let s = fs.readFileSync('build/lt-data.js', 'utf8');
const sub = (from, to) => { const n = s.split(from).length - 1; if (n !== 1) { console.log('ERROR: esperado 1, hay ' + n + ' → ' + from); process.exit(1); } s = s.split(from).join(to); };
sub("'Pronounces: меня", "'Pronouns: меня");
sub("для · из · بعد'],", "для · из · بعد'],".replace('بعد', 'после'));
fs.writeFileSync('build/lt-data.js', s);
console.log('ok: erratas corregidas');
