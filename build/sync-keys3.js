// Textos nuevos del administrador permanente y de «Cómo van» (diccionario UI de src/app.js, los cuatro
// idiomas en la misma línea). Uso: node build/sync-keys3.js     (se puede repetir: cambia la clave si ya existe)
const fs = require('fs');
const file = process.argv[2] || 'src/app.js';
let s = fs.readFileSync(file, 'utf8');
const K = {
  /* entrar al panel */
  adKeyNote: ['Estás dentro de tu perfil: al entrar con la clave, este perfil se vuelve administrador para siempre y ya no te la volverá a pedir.', 'You are inside your profile: once you sign in with the key, this profile becomes administrator for good and will not ask you for it again.', 'Вы в своём профиле: после входа с ключом этот профиль навсегда становится администратором и больше не будет просить ключ.', 'أنت داخل ملفك: بعد الدخول بالمفتاح يصبح هذا الملف مسؤولًا بشكل دائم ولن يطلبه منك مرة أخرى.'],
  adIsAdm: ['{0} ya es administrador permanente: la próxima vez entras sin clave.','{0} is now a permanent administrator: next time you will sign in without the key.','{0} теперь постоянный администратор: в следующий раз входите без ключа.','تم منح {0} صلاحية المسؤول بشكل دائم: في المرة القادمة تدخل دون مفتاح.'],
  adUnAdm: ['Quitar administrador','Remove administrator','Снять права администратора','إزالة المسؤول'],
  adUnQ: ['¿Quitar el administrador a {0}? Su avance no cambia.','Remove administrator rights from {0}? Their progress stays the same.','Снять с {0} права администратора? Прогресс не изменится.','هل أزيل صلاحية المسؤول عن {0}؟ لن يتغيّر التقدّم.'],
  adUnDone: ['{0} ya no es administrador.','{0} is no longer an administrator.','{0} больше не администратор.','تمت إزالة صلاحية المسؤول عن {0}.'],
  /* cómo van */
  adHowGo: ['Cómo van', 'How they are doing', 'Как они продвигаются', 'كيف يتقدّمون'],
  adSum: ['Perfiles: {0} · Con actividad esta semana: {1} · Tiempo de práctica en total: {2}', 'Profiles: {0} · Active this week: {1} · Total practice time: {2}', 'Профили: {0} · Активны на этой неделе: {1} · Всего времени на занятия: {2}', 'الملفات: {0} · نشطون هذا الأسبوع: {1} · إجمالي وقت التدريب: {2}'],
  adRefresh: ['Actualizar', 'Refresh', 'Обновить', 'تحديث'],
  adNow: ['Ahora mismo', 'Right now', 'Прямо сейчас', 'الآن'],
  adNoSeen: ['Sin datos de actividad', 'No activity data yet', 'Данных об активности пока нет', 'لا توجد بيانات نشاط بعد'],
  adLes: ['Lecciones', 'Lessons', 'Уроки', 'الدروس'],
  adWrL: ['Palabras', 'Words', 'Слова', 'الكلمات'],
  adTmL: ['Tiempo', 'Time', 'Время', 'الوقت'],
  adAccL: ['Aciertos', 'Correct', 'Правильные ответы', 'الإجابات الصحيحة'],
  adDays: ['Días de práctica: {0}', 'Days of practice: {0}', 'Дней с занятиями: {0}', 'أيام التدريب: {0}'],
  adLast7: ['Últimos 7 días de actividad ({0} – {1})', 'Last 7 active days ({0} – {1})', 'Последние 7 дней с занятиями ({0} – {1})', 'آخر 7 أيام نشاط ({0} – {1})'],
  adLast1: ['Último día de actividad ({0})', 'Last active day ({0})', 'Последний день с занятиями ({0})', 'آخر يوم نشاط ({0})'],
  adAcc1: ['{0} %', '{0} %', '{0} %', '{0} %'],
  adAccUp: ['▲ {0} % (antes {1} %)','▲ {0} % (was {1} %)','▲ {0} % (ранее {1} %)','▲ {0} % (سابقًا {1} %)'],
  adAccDn: ['▼ {0} % (antes {1} %)','▼ {0} % (was {1} %)','▼ {0} % (ранее {1} %)','▼ {0} % (سابقًا {1} %)'],
  adAccEq: ['{0} % (antes {1} %)','{0} % (was {1} %)','{0} % (ранее {1} %)','{0} % (سابقًا {1} %)'],
  adBarsT: ['Minutos de práctica de cada uno de los últimos 14 días', 'Practice minutes on each of the last 14 days', 'Минуты занятий в каждый из последних 14 дней', 'دقائق التدريب في كل من آخر 14 يومًا']
};
const names = ['es', 'en', 'ru', 'ar'], errs = [];
Object.keys(K).forEach(k => {
  const t = K[k];
  if (t.length !== 4 || t.some(x => /['\\\n]/.test(x))) { errs.push(k + ': textos con comilla simple, barra invertida o salto de línea'); return; }
  names.forEach((_, i) => { if ((t[i].match(/\{\d\}/g) || []).length !== (t[0].match(/\{\d\}/g) || []).length) errs.push(k + ': número de {n} distinto en ' + names[i]); });
  const re = new RegExp('\\n' + k + ':\\[[^\\]]*\\],'), n = (s.match(re) || []).length;
  const line = '\n' + k + ':[' + t.map(x => "'" + x + "'").join(',') + '],';
  if (n === 1) s = s.replace(re, line);
  else if (n === 0) { const a = s.indexOf('\nconst UI={'); const b = s.indexOf('\n};', a); if (a < 0 || b < 0) { errs.push('no encuentro el diccionario UI'); return; } s = s.slice(0, b) + (/\n[^\n]*[^,\s]\s*$/.test(s.slice(a, b)) ? ',' : '') + line + s.slice(b); }
  else errs.push(k + ': aparece ' + n + ' veces');
});
if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
try { new (require('vm').Script)(s); } catch (e) { console.log('ERROR de sintaxis tras el cambio (no se escribe): ' + e.message); process.exit(1); }
fs.writeFileSync(file, s);
console.log('ok: ' + Object.keys(K).length + ' textos del administrador permanente y de «Cómo van»');
