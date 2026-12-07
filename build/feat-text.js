// Cambios de texto con caracteres no ASCII en src/app.js (2026-12-06, niveles + descanso de tomate):
// la fila de niveles pasa a ser la franja de niveles, y «Cómo funciona» pasa de 20 min a 7 min y explica
// que los niveles se abren solos. Uso: node build/feat-text.js  (una sola vez; si algo no cuadra, no escribe)
const fs = require('fs');
const F = 'src/app.js';
let L = fs.readFileSync(F, 'utf8').split(/\r?\n/);
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };

/* 1 · la fila con el selector de niveles → la franja de niveles */
{ const at = L.map((l, i) => l.startsWith(`    +'<div class="lvl"><small>'`) ? i : -1).filter(i => i >= 0);
  one(at.length === 1, 'fila de niveles: esperada 1, hay ' + at.length);
  if (at.length === 1) L[at[0]] = `    +'<div class="lvls">'+lvSteps+'</div>'`; }

/* 2 · «Cómo funciona»: 20 min → 7 min en los cuatro idiomas + una frase sobre los niveles */
{ const at = L.findIndex(l => l.startsWith('howT:['));
  one(at >= 0, 'no encuentro howT');
  if (at >= 0) {
    const arr0 = eval(L[at].slice('howT:'.length).replace(/,$/, '')); let arr = arr0;
    one(Array.isArray(arr) && arr.length === 4 && arr.every(s => typeof s === 'string'), 'howT no tiene 4 textos');
    if (!Array.isArray(arr) || arr.length !== 4 || arr.some(s => typeof s !== 'string')) arr = ['%', '%', '%', '%'];
    const fix = [['20 min', '7 min'], ['20 min', '7 min'], ['20 мин', '7 мин'], ['20 دقيقة', '7 دقائق']];
    const add = [' Al completar un nivel se desbloquea el siguiente: no hace falta elegirlo.',
      ' Completing a level unlocks the next one; there is nothing to choose.',
      ' Пройдя уровень, вы открываете следующий: выбирать ничего не нужно.',
      ' بإكمال المستوى يُفتح الذي يليه؛ لا حاجة لاختياره.'];
    const out = arr.map((s, i) => { one(s.split(fix[i][0]).length - 1 === 1, 'howT[' + i + ']: «' + fix[i][0] + '» no aparece una sola vez');
      return s.split(fix[i][0]).join(fix[i][1]) + add[i]; });
    out.forEach(s => one(!/'/.test(s), 'howT: apóstrofe en un texto entre comillas simples'));
    if (!errs.length) L[at] = 'howT:[' + out.map(s => "'" + s + "'").join(',') + '],';
  } }

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync(F, L.join('\n'));
console.log('ok: franja de niveles + howT (20 min → 7 min) en 4 idiomas');
