// Coherencia terminológica: para cada término clave español, qué variantes se usan en cada idioma.
const fs = require('fs'), path = require('path');
const dir = 'build/i18n';
const SRC = JSON.parse(fs.readFileSync(dir + '/src.json', 'utf8'));
const readTsv = f => { const m = new Map(); fs.readFileSync(f, 'utf8').split(/\r?\n/).forEach(l => { const x = l.match(/^\s*(\d{4})[ \t]+(.*)$/); if (x) m.set(+x[1], x[2]); }); return m; };
const all = {};
for (const lang of ['en', 'ru', 'ar']) { all[lang] = new Map(); for (const f of fs.readdirSync(dir + '/packets')) for (const [id, t] of readTsv(path.join(dir, 'out', lang, f))) all[lang].set(id, t); }

const TERMS = [
  ['nominativo', /nominativ/i, { ru: /именительный|И\. ?п\.|Им\. ?п\./i, ar: /الاسمية|الرفع/ }],
  ['genitivo', /genitiv/i, { ru: /родительный|Р\. ?п\./i, ar: /الإضافية|الإضافة|الجرّ|الجر |المجرور|الملكية/ }],
  ['dativo', /dativ/i, { ru: /дательный|Д\. ?п\./i, ar: /الإهدائية|الإعطاء|المعطاة|الإهداء|المفعول به غير/ }],
  ['acusativo', /acusativ/i, { ru: /винительный|В\. ?п\./i, ar: /المفعول به|النصب/ }],
  ['instrumental', /instrumental/i, { ru: /творительный|Т\. ?п\.|Тв\. ?п\.|Инстр/i, ar: /الأداتية|الأداة|الآلة|الحال/ }],
  ['preposicional', /preposicional/i, { ru: /предложный|П\. ?п\./i, ar: /الجارّة|الجارة|المجزورة|حروف الجر|المجرور/ }],
  ['sustantivo', /sustantiv/i, { ru: /существительн/i, ar: /الاسم|الأسماء/ }],
  ['adjetivo', /adjetiv/i, { ru: /прилагательн/i, ar: /الصفة|النعت|الوصفي/ }],
  ['pronombre', /pronombre/i, { ru: /местоимени/i, ar: /الضمير|الضمائر/ }],
  ['animado', /animad/i, { ru: /одушевл/i, ar: /عاقل|مثقل/ }],
  ['posesivo', /posesiv/i, { ru: /притяжательн|принадлежащ|свой|мо[йяего]/i, ar: /الملكية|الضمائر الملكية/ }],
  ['plural', /plural/i, { ru: /мн\. ?ч\.|множественн/i, ar: /الجمع/ }],
  ['acento', /acento/i, { ru: /ударени/i, ar: /النبر|الشدة|الشدّة|الضغط|التشديد|اللكنة/ }],
  ['preposición', /preposici/i, { ru: /предлог/i, ar: /حرف الجر|حروف الجر|الجرّ/ }],
  ['género', /género|genero/i, { ru: /род\b/i, ar: /الجنس/ }],
];
for (const [name, sre, re] of TERMS) {
  for (const lang of ['ru', 'ar']) {
    const hits = []; let miss = 0;
    SRC.forEach((s, i) => {
      if (!sre.test(s)) return;
      const t = all[lang].get(i + 1); if (!t) return;
      if (re[lang].test(t)) hits.push(i + 1); else { miss++; if (miss <= 6) console.log('   ' + lang + ' ¿' + name + '? #' + (i + 1) + ' | ' + s + '\n        ⇒ ' + t); }
    });
    console.log('== ' + lang + ' «' + name + '»: fuentes ' + (hits.length + miss) + ' · con término esperado ' + hits.length + ' · sin él ' + miss);
  }
}
// Variantes exactas usadas (conteo de formas) para ver incoherencias entre paquetes
const count = (lang, re) => { const c = {}; all[lang].forEach(t => { (t.match(re) || []).forEach(w => { w = w.toLowerCase().replace(/\s+/g, ' '); c[w] = (c[w] || 0) + 1; }); }); return Object.entries(c).sort((a, b) => b[1] - a[1]); };
const show = (lang, name, re) => console.log('-- ' + lang + ' formas de «' + name + '»: ' + count(lang, re).map(x => x[0] + '×' + x[1]).join(' · '));
show('ru', 'casos', /[А-ЯЁа-яё]+ный падеж|<[a-z]+>[А-ЯЁа-яё]+ный<\/[a-z]+>|[А-ЯЁа-яё]*(ительный|ательный|нительный|ложный)(?=<| |,|\.|\)|$)/g);
show('ru', 'падеж', /[А-ЯЁа-яё]+ий падеж/g);
show('ar', 'الحالة', /الحالة [\u0600-\u06FF]+|حالة [\u0600-\u06FF]+/g);
show('ar', 'stress', /[\u0600-\u06FF]*(?:نبر|شدة|شدّة|ضغط|تشديد|لكنة)[\u0600-\u06FF]*/g);
show('ru', 'stress', /[А-ЯЁа-яё]*(?:ударени|акцент)[А-ЯЁа-яё]*/g);
console.log('fin');
