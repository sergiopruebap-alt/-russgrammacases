// Aplica correcciones de revisión sobre las traducciones. Cada línea del archivo es
//   id<TAB>traducción corregida[<TAB>motivo]
// Uso: node tools/review-apply.js <idioma> <archivo.fix.tsv> [--check]
//   --check : solo validar (tools/qa.js sobre los ids corregidos) e informar; no escribe nada.
//   sin --check : valida y las guarda en build/i18n/overrides/<idioma>.tsv, que tools/merge.js aplica
//   encima del paquete correspondiente. El archivo original en out/ no se modifica.
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const [, , lang, fixFile] = process.argv;
const check = process.argv.includes('--check');
if (!lang || !fixFile || !fs.existsSync(fixFile)) { console.error('uso: node tools/review-apply.js <idioma> <archivo.fix.tsv> [--check]'); process.exit(2); }
const dir = 'build/i18n';
const SRC = JSON.parse(fs.readFileSync(path.join(dir, 'src.json'), 'utf8'));
const readTsv = f => { const m = new Map(); if (!fs.existsSync(f)) return m; fs.readFileSync(f, 'utf8').split(/\r?\n/).forEach(l => { const x = l.match(/^\s*(\d{4})[ \t]+(.*)$/); if (x) m.set(+x[1], x[2]); }); return m; };
const cur = new Map(); for (const f of fs.readdirSync(path.join(dir, 'packets'))) for (const [id, t] of readTsv(path.join(dir, 'out', lang, f))) cur.set(id, t);
const ovrFile = path.join(dir, 'overrides', lang + '.tsv');
const ovr = new Map(); if (fs.existsSync(ovrFile)) fs.readFileSync(ovrFile, 'utf8').split(/\r?\n/).forEach(l => { const x = l.match(/^\s*(\d{4})[ \t]+([^\t]+)(?:\t(.*))?$/); if (x) ovr.set(+x[1], [x[2], x[3] || '']); });

const fix = new Map(), problems = [];
fs.readFileSync(fixFile, 'utf8').split(/\r?\n/).forEach((l, n) => {
  if (!l.trim() || /^\s*#/.test(l)) return;
  const x = l.match(/^\s*(\d{4})[ \t]+([^\t]+?)[ \t]*(?:\t(.*))?$/);
  if (!x) { problems.push('línea ' + (n + 1) + ' con formato distinto a "id<TAB>traducción<TAB>motivo": ' + l.slice(0, 70)); return; }
  const id = +x[1], text = x[2], why = (x[3] || '').trim();
  if (!(id >= 1 && id <= SRC.length)) { problems.push('id fuera de rango: ' + id); return; }
  if (fix.has(id)) { problems.push('id repetido en el archivo: ' + id); return; }
  if (!text.trim()) { problems.push(id + ': traducción vacía'); return; }
  if (!why) problems.push(id + ': falta el motivo (tercera columna)');
  if (/<|>/.test(text) && !/<|>/.test(SRC[id - 1])) problems.push(id + ': contiene < o > que el original no tiene');
  fix.set(id, { text, why });
});
problems.forEach(p => console.log('PROBLEMA  ' + p));

// Validación igual que un paquete: texto ruso intacto, nada en español, etc.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'padezi-'));
const ids = [...fix.keys()].sort((a, b) => a - b);
fs.writeFileSync(path.join(tmp, 'src.tsv'), ids.map(id => String(id).padStart(4, '0') + '\t' + SRC[id - 1]).join('\n') + '\n');
fs.writeFileSync(path.join(tmp, 'dst.tsv'), ids.map(id => String(id).padStart(4, '0') + '\t' + fix.get(id).text).join('\n') + '\n');
let r = 0; try { cp.execSync('node tools/qa.js ' + lang + ' "' + path.join(tmp, 'src.tsv') + '" "' + path.join(tmp, 'dst.tsv') + '"', { stdio: 'inherit' }); } catch (e) { r = 1; }
try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}

let same = 0;
ids.forEach(id => { const now = ovr.has(id) ? ovr.get(id)[0] : cur.get(id); if (now === fix.get(id).text) same++; });
console.log(lang + ': ' + ids.length + ' correcciones · iguales a lo que ya había ' + same + ' · problemas de formato ' + problems.length + ' · QA ' + (r ? 'CON ERRORES' : 'ok'));
ids.forEach(id => { const now = ovr.has(id) ? ovr.get(id)[0] : cur.get(id); if (now !== fix.get(id).text) console.log('   ' + id + ' | ' + SRC[id - 1] + '\n      antes: ' + now + '\n      ahora: ' + fix.get(id).text + '\n      motivo: ' + fix.get(id).why); });
if (r || problems.length) { console.log('NO SE APLICA'); process.exit(1); }
if (check) { console.log('Solo comprobación: nada escrito'); process.exit(0); }
ids.forEach(id => ovr.set(id, [fix.get(id).text, fix.get(id).why]));
fs.mkdirSync(path.dirname(ovrFile), { recursive: true });
fs.writeFileSync(ovrFile, [...ovr.keys()].sort((a, b) => a - b).map(id => String(id).padStart(4, '0') + '\t' + ovr.get(id)[0] + '\t' + ovr.get(id)[1]).join('\n') + '\n');
console.log('Guardado en ' + path.relative('.', ovrFile) + ' (' + ovr.size + ' correcciones para ' + lang + ')');
