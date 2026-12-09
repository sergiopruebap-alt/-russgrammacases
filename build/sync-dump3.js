// Saca a un archivo de texto los textos de una lista de claves del diccionario UI (los cuatro idiomas), para
// que un revisor los lea fuera del código. Uso: node build/sync-dump3.js     (deja build/sync-dump3.txt)
const fs = require('fs');
const s = fs.readFileSync('src/app.js', 'utf8'), names = ['es', 'en', 'ru', 'ar'];
const get = k => { const m = s.match(new RegExp('\\n' + k + ':\\[([^\\]\\n]*)\\],')); return m ? m[1].split("','").map(x => x.replace(/^'|'$/g, '')) : null; };
const NEW = ['adKeyNote', 'adIsAdm', 'adUnAdm', 'adUnQ', 'adUnDone', 'adHowGo', 'adSum', 'adRefresh', 'adNow', 'adNoSeen', 'adLes', 'adWrL', 'adTmL', 'adAccL', 'adDays', 'adLast7', 'adLast1', 'adAcc1', 'adAccUp', 'adAccDn', 'adAccEq', 'adBarsT'];
const REF = ['pfAdmin', 'adKeyI', 'adHow', 'adWords', 'adRenew', 'adDone', 'pfPin', 'cpT', 'syAgo', 'syNow', 'syAgo', 'starsL', 'learned', 'solid', 'tMin', 'tHr', 'tDay', 'brkLessons', 'lvlN', 'pfT', 'pfI', 'syOk'];
const out = ['TEXTOS NUEVOS (revisar en, ru y ar contra el español)', ''];
NEW.forEach(k => { const t = get(k); if (!t) { out.push(k + ': NO ENCONTRADA'); return; } out.push(k); names.forEach((n, i) => out.push('  ' + n + ': ' + t[i])); });
out.push('', 'TEXTOS YA USADOS EN LA APP (solo como referencia de términos; no corregir)', '');
REF.forEach(k => { const t = get(k); if (!t) return; out.push(k); names.forEach((n, i) => out.push('  ' + n + ': ' + t[i])); });
fs.writeFileSync('build/sync-dump3.txt', out.join('\n') + '\n');
console.log('ok: ' + NEW.length + ' claves nuevas y ' + REF.length + ' de referencia en build/sync-dump3.txt');
