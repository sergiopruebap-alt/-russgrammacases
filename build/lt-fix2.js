// El título de b1.28 (pronombres en genitivo) era igual al de b1.8 (acusativo): se distingue con sus preposiciones.
// Uso: node build/lt-fix2.js (una sola vez)
const fs = require('fs');
const L = fs.readFileSync('build/lt-data.js', 'utf8').split('\n');
const i = L.findIndex(l => l.startsWith("'b1.28':"));
if (i < 0) { console.log('ERROR: no encuentro b1.28'); process.exit(1); }
L[i] = "'b1.28':['Pronombres: у меня · для неё · без вас','Pronouns: у меня · для неё · без вас','Местоимения: у меня · для неё · без вас','الضمائر: у меня · для неё · без вас'],";
fs.writeFileSync('build/lt-data.js', L.join('\n'));
console.log('ok: b1.28 distinguible');
