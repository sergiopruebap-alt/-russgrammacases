// Coherencia del árabe entre paquetes (cada paquete lo tradujo un agente distinto) y frente a la teoría.
const fs = require('fs'), path = require('path');
const dir = 'build/i18n';
const readTsv = f => { const m = new Map(); fs.readFileSync(f, 'utf8').split(/\r?\n/).forEach(l => { const x = l.match(/^\s*(\d{4})[ \t]+(.*)$/); if (x) m.set(+x[1], x[2]); }); return m; };
const strip = h => h.replace(/<[^>]+>/g, ' ');
const GROUPS = [
  ['nominativo', /الاسمية|الاسمي(?![\u0627-\u064A])/g],
  ['genitivo', /الإضافية|الإضافي(?![\u0627-\u064A])|حالة الجرّ?|المجرور/g],
  ['dativo', /الإهدائية|الإهدائي(?![\u0627-\u064A])|الإعطائية|المعطى/g],
  ['acusativo', /المفعولية|المفعولي(?![\u0627-\u064A])|المفعول به|حالة النصب/g],
  ['instrumental', /الأدواتية|الأدواتي(?![\u0627-\u064A])|الحال الأداتية|حالة الأداة/g],
  ['preposicional', /الجارّة|الجارة|الجارّي|الجاري(?![\u0627-\u064A])|المجزورة|حالة الجرّ(?![\u0627-\u064A])/g],
  ['acento', /تشديد|نبر|شدة|شدّة|ضغط|لكنة/g],
  ['género', /الجنس/g],
  ['animado', /الحيّ|الحي|عاقل|مثقل/g],
  ['sustantivo', /الاسماء|الأسماء|اسم(?!يات)|الاسم(?!ية)|الاسمية|الاسمي/g],
  ['adjetivo', /الصفات|الصفة|الوصفية|الوصفي/g],
  ['posesivo', /ضمير الملكية|الملكية|ضمائر الملكية/g],
  ['número', /الأعداد|العدد|الأرقام/g],
];
const files = fs.readdirSync(path.join(dir, 'packets')).filter(f => f.endsWith('.tsv'));
const rows = {};
const bump = (g, w, col) => { w = w.replace(/[\u064B-\u0652\u0670]/g, '').replace(/^(و|ال|ف|ب|ل|ك)?/, m => m === 'و' || m === 'ف' ? '' : m); rows[g] = rows[g] || {}; rows[g][w] = rows[g][w] || {}; rows[g][w][col] = (rows[g][w][col] || 0) + 1; };
for (const f of files) for (const [id, t] of readTsv(path.join(dir, 'out', 'ar', f))) for (const [g, re] of GROUPS) (t.match(re) || []).forEach(w => bump(g, w, f.replace('.tsv', '')));
let th = '';
for (const f of fs.readdirSync(path.join(dir, 'theory', 'ar'))) th += strip(fs.readFileSync(path.join(dir, 'theory', 'ar', f), 'utf8')) + '\n';
for (const [g, re] of GROUPS) (th.match(re) || []).forEach(w => bump(g, w, 'teoría'));
for (const [g] of GROUPS) {
  console.log('== ' + g);
  for (const [w, c] of Object.entries(rows[g] || {}).sort((a, b) => Object.values(b[1]).reduce((x, y) => x + y, 0) - Object.values(a[1]).reduce((x, y) => x + y, 0)))
    console.log('   ' + w + '  ' + files.map(f => f.replace('.tsv', '')).concat('teoría').map(col => c[col] ? col + ':' + c[col] : '').filter(Boolean).join(' '));
}
console.log('fin');
