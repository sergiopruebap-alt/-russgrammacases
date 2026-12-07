// Validación de traducciones. Sale con código 0 solo si no hay errores duros.
//   Paquete TSV: node tools/qa.js <lang> <paquete.tsv> <traducción.tsv>
//   Teoría HTML: node tools/qa.js <lang> --html <dir origen> <dir traducción>
// Errores duros: ids que faltan/sobran, traducciones vacías, texto ruso alterado (o etiquetas HTML, en teoría).
// Avisos: textos aparentemente sin traducir o con palabras españolas que quedaron.
const fs = require('fs'), path = require('path');
const [, , lang, a, b, c] = process.argv;
if (!lang || !a || !b) { console.error('ver cabecera del archivo'); process.exit(2); }

const cyrToks = s => s.match(/[\u0400-\u04FF\u0300\u0301]+/g) || [];
const bag = a => a.reduce((m, t) => (m[t] = (m[t] || 0) + 1, m), {});
const missingCyr = (src, dst) => { const b = bag(cyrToks(dst)); return cyrToks(src).filter(t => b[t] > 0 ? (b[t]--, false) : true); };
const latinWords = s => (s.replace(/[\u0400-\u04FF]+/g, ' ').match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]{2,}/g) || []);
const hasSpanish = s => latinWords(s).length > 0;

// Palabras claramente españolas (ninguna existe con ese sentido en el idioma de destino)
const ES = 'el los las del con para pero también tras una sustantivo adjetivo pronombre preposición singular animado inanimado femenino masculino neutro acento terminación raíz consonante lugar tiempo tema instrumento compañía profesión edad nombre número cantidad ausencia posesión objeto sujeto verbo movimiento dirección transporte ropa juego quita inserta añade escribe siempre nunca correcta correcto pregunta respuesta forma ejemplo cuando donde cuándo dónde cómo quién';
const ES_BASIC = 'de la y en es un una no se que se su por sin más día como o a';
const esRe = l => new RegExp('(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])((?:' + (ES + (l === 'en' ? '' : ' ' + ES_BASIC)).trim().split(' ').join('|') + '))(?=$|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])', 'i');
const LATIN_OK = new Set(['vs']);

let errors = 0, warns = 0;
const err = m => { errors++; console.log('ERROR  ' + m); };
const warn = m => { warns++; console.log('aviso  ' + m); };

if (a === '--html') {
  const [srcDir, dstDir] = [b, c];
  for (const f of fs.readdirSync(srcDir).filter(f => f.endsWith('.html'))) {
    const src = fs.readFileSync(path.join(srcDir, f), 'utf8'), df = path.join(dstDir, f);
    if (!fs.existsSync(df)) { err(f + ': falta el archivo ' + df); continue; }
    const dst = fs.readFileSync(df, 'utf8');
    const tags = s => s.match(/<[^>]+>/g) || [];
    const ts = tags(src).join('\n'), td = tags(dst).join('\n');
    if (ts !== td) err(f + ': las etiquetas HTML no coinciden con el original (misma cantidad, orden y atributos)');
    const text = s => s.replace(/<[^>]+>/g, ' ');
    const mc = missingCyr(text(src), text(dst));
    if (mc.length) err(f + ': texto ruso alterado o perdido: ' + mc.join(' '));
    const plain = text(dst);
    const hit = plain.match(new RegExp(esRe(lang).source, 'gi'));
    if (hit && hit.length) warn(f + ': posibles palabras en español: ' + [...new Set(hit.map(h => h.trim()))].slice(0, 25).join(', '));
    if (lang !== 'en') { const lw = [...new Set(latinWords(plain))].filter(w => !LATIN_OK.has(w.toLowerCase())); if (lw.length) warn(f + ': palabras en letras latinas: ' + lw.slice(0, 25).join(', ')); }
    const ratio = dst.length / src.length;
    if (ratio < 0.6 || ratio > 2.2) warn(f + ': longitud sospechosa (' + Math.round(ratio * 100) + '% del original)');
  }
} else {
  const src = new Map(fs.readFileSync(a, 'utf8').split(/\r?\n/).filter(l => l.trim()).map(l => { const i = l.indexOf('\t'); return [l.slice(0, i), l.slice(i + 1)]; }));
  const dst = new Map();
  fs.readFileSync(b, 'utf8').split(/\r?\n/).filter(l => l.trim()).forEach(l => {
    const m = l.match(/^(\s*)(\d{4})[ \t]+(.*)$/);
    if (!m) { err('línea con formato distinto a "id<TAB>traducción": ' + l.slice(0, 60)); return; }
    const id = m[2], val = m[3];
    if (dst.has(id)) err('id repetido: ' + id);
    dst.set(id, val);
  });
  const re = esRe(lang);
  for (const [id, s] of src) {
    if (!dst.has(id)) { err(id + ' falta'); continue; }
    const t = dst.get(id);
    if (!t.trim()) { err(id + ' vacía'); continue; }
    if (t.includes('\t')) err(id + ' más de un tabulador');
    if (/[<>]/.test(t) && !/[<>]/.test(s)) err(id + ' contiene < o > que el original no tiene: ' + t);
    const mc = missingCyr(s, t);
    if (mc.length) { err(id + ' texto ruso alterado o perdido [' + mc.join(' ') + ']\n         orig: ' + s + '\n         trad: ' + t); continue; }
    const hit = t.match(new RegExp(re.source, 'gi'));
    if (hit && hit.length) warn(id + ' posibles palabras en español (' + [...new Set(hit.map(h => h.trim()))].join(', ') + '): ' + t);
    if (lang !== 'en') { const lw = [...new Set(latinWords(t))].filter(w => !LATIN_OK.has(w.toLowerCase())); if (lw.length) warn(id + ' palabras en letras latinas (' + lw.join(', ') + '): ' + t); }
    if (t === s && hasSpanish(s)) warn(id + ' idéntico al original: ' + s);
  }
  for (const id of dst.keys()) if (!src.has(id)) err('id desconocido: ' + id);
}
console.log(lang + ': ' + errors + ' error(es), ' + warns + ' aviso(s)');
process.exit(errors ? 1 : 0);
