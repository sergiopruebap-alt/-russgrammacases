// Segunda pasada de la tabla de títulos: a1.40 con una sola «с» (igual en los cuatro idiomas) y a1.53 con
// la «м» cirílica (se había colado una م árabe). Uso: node build/lt-fix3.js (una sola vez)
const fs = require('fs');
const L = fs.readFileSync('build/lt-data.js', 'utf8').split('\n');
const set = (key, line) => { const i = L.findIndex(l => l.startsWith("'" + key + "':")); if (i < 0) { console.log('ERROR: no encuentro ' + key); process.exit(1); } L[i] = line; };
set('a1.40', "'a1.40':['¿Lleva с? рисует карандашом · играет с сыном','With or without с? рисует карандашом · играет с сыном','Есть с или нет? рисует карандашом · играет с сыном','مع с أم بدونها؟ рисует карандашом · играет с сыном'],");
set('a1.53', "'a1.53':['Repaso: pronombres (мне · меня · мной)','Review: pronouns (мне · меня · мной)','Повторение: местоимения (мне · меня · мной)','مراجعة: الضمائر (мне · меня · мной)'],");
fs.writeFileSync('build/lt-data.js', L.join('\n'));
console.log('ok: a1.40 y a1.53 corregidos');
