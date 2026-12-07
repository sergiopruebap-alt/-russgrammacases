// Líneas DSL (prompt|respuestas|trampas|explicación) de los ítems señalados por la auditoría.
const fs = require('fs');
const d = JSON.parse(fs.readFileSync('build/data.json', 'utf8'));
const ids = process.argv.slice(2);
const show = (n, ei, ii) => { const e = d.arrays[n] && d.arrays[n][ei]; const it = e && e.items[ii]; if (!it) return console.log('?? ' + n + '[' + ei + '].' + ii);
  console.log(n + '[' + ei + '].' + ii + '  «' + e.title + '» (' + e.kind + (e.cols ? ' · cols ' + JSON.stringify(e.cols) : '') + ')');
  console.log('   ' + (it.prompt || '') + '|' + (it.alts ? it.alts.join('~') : it.answer) + '|' + (it.traps || []).join(';') + '|' + it.why); };
for (const a of ids) { const m = a.match(/^(\w+)\[(\d+)\](?:\.(\d+))?$/); if (!m) { const x = +a.replace('EXAM.', ''); const it = d.exam.items[x]; console.log('EXAM.' + x + '\n   ' + it.prompt + '|' + it.alts.join('~') + '|' + it.traps.join(';') + '|' + it.why); continue; }
  const n = m[1], ei = +m[2]; if (m[3] === undefined) d.arrays[n][ei].items.forEach((_, ii) => show(n, ei, ii)); else show(n, ei, +m[3]); }
