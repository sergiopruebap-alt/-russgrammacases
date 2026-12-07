// Mezcla las traducciones validadas en un único tx.js alineado con la lista maestra src.json.
// Uso: node tools/merge.js <build/i18n> [--partial]
//   --partial: admite paquetes todavía sin traducir (se mostrará español), pero nunca paquetes con errores.
// Encima de cada paquete se aplican las correcciones de revisión: overrides/<idioma>.tsv
//   (id<TAB>traducción<TAB>motivo; las guarda tools/review-apply.js). Se validan igual que un paquete.
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const dir = process.argv[2], partial = process.argv.includes('--partial');
const LANGS = ['en', 'ru', 'ar'];
const SRC = JSON.parse(fs.readFileSync(path.join(dir, 'src.json'), 'utf8'));
const js = x => JSON.stringify(x).replace(/</g, '\\u003c');
const readTsv = f => { const m = new Map(); fs.readFileSync(f, 'utf8').split(/\r?\n/).forEach(l => { const x = l.match(/^\s*(\d{4})[ \t]+(.*)$/); if (x) m.set(+x[1], x[2]); }); return m; };
const qa = (lang, a, b) => { try { cp.execSync('node tools/qa.js ' + lang + ' "' + a + '" "' + b + '"', { stdio: 'pipe' }); return ''; } catch (e) { return ((e.stdout || Buffer.alloc(0)).toString('utf8') + (e.stderr || Buffer.alloc(0)).toString('utf8')); } };
const out = { TXSRC: SRC }, report = []; let bad = 0;

for (const lang of LANGS) {
  const arr = new Array(SRC.length).fill(null); let done = 0;
  const odir = path.join(dir, 'out', lang);
  const ovrFile = path.join(dir, 'overrides', lang + '.tsv'), ovr = new Map();
  if (fs.existsSync(ovrFile)) fs.readFileSync(ovrFile, 'utf8').split(/\r?\n/).forEach(l => { const x = l.match(/^\s*(\d{4})[ \t]+([^\t]+?)[ \t]*(?:\t.*)?$/); if (x) ovr.set(+x[1], x[2]); });
  const pad = id => String(id).padStart(4, '0'), applied = new Set();
  for (const f of fs.readdirSync(path.join(dir, 'packets')).filter(f => f.endsWith('.tsv'))) {
    const of = path.join(odir, f);
    if (!fs.existsSync(of)) { report.push(lang + ' ' + f + ': sin traducir'); if (!partial) bad++; continue; }
    // Se valida la traducción efectiva (paquete + correcciones) contra el texto español actual
    const m = readTsv(of); ovr.forEach((t, id) => { if (m.has(id)) { m.set(id, t); applied.add(id); } });
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'padezi-'));
    fs.writeFileSync(path.join(tmp, 'dst.tsv'), [...m.keys()].sort((a, b) => a - b).map(id => pad(id) + '\t' + m.get(id)).join('\n') + '\n');
    const err = qa(lang, path.join(dir, 'packets', f), path.join(tmp, 'dst.tsv'));
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) {}
    if (err) { bad++; report.push(lang + ' ' + f + ': QA con errores\n' + err); continue; }
    m.forEach((t, id) => { if (id >= 1 && id <= SRC.length && t.trim()) { arr[id - 1] = t; done++; } });
  }
  out.TX = out.TX || {}; out.TX[lang] = arr;
  report.push(lang + ': ' + done + '/' + SRC.length + ' textos (' + Math.round(done / SRC.length * 100) + ' %)');
  if (ovr.size) {
    const orphan = [...ovr.keys()].filter(id => !applied.has(id));
    if (orphan.length) { bad++; report.push(lang + ': correcciones sin texto en los paquetes: ' + orphan.join(', ')); }
    else report.push(lang + ': ' + applied.size + ' correcciones aplicadas');
  }
  // Teoría
  const tdir = path.join(dir, 'theory', lang);
  if (fs.existsSync(tdir)) {
    let r = 0; try { cp.execSync('node tools/qa.js ' + lang + ' --html "' + path.join(dir, 'theory', 'es') + '" "' + tdir + '"', { stdio: 'pipe' }); } catch (e) { r = 1; }
    if (r) { bad++; report.push(lang + ' teoría: QA con errores'); }
    else { out.THTR = out.THTR || {}; out.THTR[lang] = {}; fs.readdirSync(tdir).filter(f => f.endsWith('.html')).forEach(f => { out.THTR[lang][f.replace('.html', '')] = fs.readFileSync(path.join(tdir, f), 'utf8'); }); report.push(lang + ' teoría: ' + Object.keys(out.THTR[lang]).join(',')); }
  } else { report.push(lang + ' teoría: sin traducir'); if (!partial) bad++; }
}

// Traducciones idénticas al original que aún contienen palabras solo españolas (posible olvido)
const ES = /(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])(el|los|las|del|para|pero|también|tras|una|sustantivo|adjetivo|pronombre|preposición|animado|inanimado|femenino|masculino|neutro|acento|terminación|raíz|consonante|lugar|tiempo|instrumento|compañía|profesión|edad|nombre|número|cantidad|ausencia|posesión|objeto|sujeto|verbo|movimiento|dirección|transporte|ropa|juego|quita|inserta|añade|escribe|siempre|nunca|correcta|correcto|pregunta|respuesta|ejemplo)(?=$|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/i;
const lat = s => /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]{2,}/.test(s.replace(/[\u0400-\u04FF]+/g, ' '));
for (const lang of LANGS) { if (!out.TX || !out.TX[lang]) continue; let n = 0;
  out.TX[lang].forEach((t, i) => { if (t === SRC[i] && lat(SRC[i]) && ES.test(SRC[i])) { n++; if (n <= 8) report.push('  revisar ' + lang + ' #' + (i + 1) + ': ' + SRC[i]); } });
  if (n) report.push(lang + ': ' + n + ' textos idénticos con palabras españolas'); }

fs.writeFileSync(path.join(dir, '..', 'tx.js'),
  '/* Generado por tools/merge.js: traducciones del contenido, alineadas con TXSRC */\n' +
  'const TXSRC=' + js(SRC) + ';\nconst TX=' + js(out.TX || {}) + ';\nconst THTR=' + js(out.THTR || {}) + ';\n');
console.log(report.join('\n'));
console.log(bad ? 'MEZCLA INCOMPLETA: ' + bad + ' problema(s)' : 'Mezcla correcta');
process.exit(bad ? 1 : 0);
