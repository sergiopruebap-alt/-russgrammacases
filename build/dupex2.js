// Diagnóstico: qué trampas se eliminan por repetir la respuesta (v5 crudo), y con qué se quedan los ítems.
const fs = require('fs');
const F = require('../tools/fixdata');
const raw = fs.readFileSync('C:/Users/Sergio Grata/Downloads/Padeji_Trainer_Completo_v5.html', 'utf8');
const re = /\{t:'((?:[^'\\]|\\.)*)',k:'(\w+)'(?:,cols:\[([^\]]*)\])?,items:P\('(\w+)',`([^`]*)`\)\.items\}/g;
const rows = []; let m, total = 0; const byEx = {};
while ((m = re.exec(raw))) {
  if (m[2] === 'sort') continue;
  m[5].split('\n').forEach(l => {
    if (!l.trim()) return;
    const p = l.split('|').map(s => s.trim()); if (p.length < 3) return;
    total++;
    const alts = p[1].split('~').map(s => s.trim()), traps = p[2].split(';').map(s => s.trim()).filter(Boolean);
    const seen = new Set(alts.map(F.norm));
    const keep = traps.filter(x => { const n = F.norm(x); if (seen.has(n)) return false; seen.add(n); return true; });
    const extra = traps.filter(x => !keep.includes(x));
    if (extra.length) { rows.push({ t: m[1], k: m[2], line: l, alts, traps, keep, extra }); byEx[m[1]] = (byEx[m[1]] || 0) + 1; }
  });
}
console.log('ítems con trampas: ' + total + ' · con trampa repetida: ' + rows.length + ' · ejercicios afectados: ' + Object.keys(byEx).length);
const dist = {}; rows.forEach(r => { const k = r.keep.length + ' trampas quedan'; dist[k] = (dist[k] || 0) + 1; });
console.log(JSON.stringify(dist));
const kinds = {}; rows.forEach(r => kinds[r.k] = (kinds[r.k] || 0) + 1); console.log('por tipo ' + JSON.stringify(kinds));
// ¿la trampa repetida era idéntica a la primera respuesta o a una alternativa aceptada?
let same = 0, alt = 0; rows.forEach(r => r.extra.forEach(x => { if (x === r.alts[0]) same++; else alt++; }));
console.log('repetía la respuesta principal: ' + same + ' · repetía una alternativa aceptada: ' + alt);
const step = Math.max(1, Math.floor(rows.length / 60));
for (let i = 0; i < rows.length; i += step) { const r = rows[i]; console.log('  [' + r.k + '] ' + r.line.replace(/\|/g, ' ¦ ').slice(0, 160) + '   ⇒ trampas: ' + JSON.stringify(r.keep)); }
