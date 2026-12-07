// Textos nuevos o cambiados de la pantalla «¿Quién quiere practicar?», el panel de administrador y el cambio de
// PIN (diccionario UI de src/app.js, los cuatro idiomas en la misma línea).
// Uso: node build/sync-keys2.js     (se puede repetir: cambia la clave si ya existe y la añade si no)
const fs = require('fs');
const file = process.argv[2] || 'src/app.js';
let s = fs.readFileSync(file, 'utf8');
const K = {
  /* cambiados */
  pfT: ['¿Quién quiere practicar?', 'Who’s practising?', 'Кто занимается?', 'من يتدرّب؟'],
  pfI: ['Cada perfil guarda su propio avance en la nube y no se mezcla con el de nadie.', 'Each profile keeps its own progress in the cloud, and it never gets mixed with anyone else’s.', 'У каждого профиля свой прогресс в облаке: он не смешивается с чужим.', 'لكل ملف تقدّمه المحفوظ في السحابة، ولا يختلط بتقدّم أحد.'],
  pfNew: ['Añadir perfil', 'Add profile', 'Добавить профиль', 'إضافة ملف'],
  pfHas: ['Ya tengo perfil y no aparece aquí', 'I have a profile and it is not listed here', 'Мой профиль есть, но его нет здесь', 'لي ملف ولا يظهر هنا'],
  pfLater: ['Probar sin perfil', 'Try it without a profile', 'Попробовать без профиля', 'جرّب بلا ملف'],
  pfPinNote: ['¿Olvidaste tu PIN o tu perfil no entra? Pídeselo a quien te pasó la app: te pone uno nuevo.', 'Forgot your PIN, or will your profile not open? Ask whoever shared the app with you: they will give you a new one.', 'Забыли PIN-код или профиль не открывается? Попросите того, кто дал вам приложение: он задаст новый.', 'نسيت رقمك السري أو لم يُفتح ملفك؟ اطلب ممن أرسل لك التطبيق: سيضع لك رقمًا جديدًا.'],
  profOut: ['Cambiar de perfil', 'Switch profile', 'Сменить профиль', 'تغيير الملف'],
  syJoin: ['Elegir perfil', 'Choose a profile', 'Выбрать профиль', 'اختيار ملف'],
  syAnon: ['Sin perfil: elige o crea uno para guardar tu avance en la nube', 'No profile: choose or create one to save your progress in the cloud', 'Без профиля: выберите или создайте его, чтобы сохранять прогресс в облаке', 'بلا ملف: اختر ملفًا أو أنشئه لحفظ تقدّمك في السحابة'],
  syAnonPop: ['Tu avance está solo en este dispositivo. Elige o crea un perfil para guardarlo en la nube.', 'Your progress is only on this device. Choose or create a profile to save it in the cloud.', 'Прогресс есть только на этом устройстве. Выберите или создайте профиль, чтобы сохранять его в облаке.', 'تقدّمك على هذا الجهاز فقط. اختر ملفًا أو أنشئه ليُحفظ في السحابة.'],
  outLose: ['Los últimos cambios aún no se han guardado en la nube. ¿Cambiar de perfil de todos modos? Se perderán.', 'The latest changes are not saved in the cloud yet. Switch profile anyway? They will be lost.', 'Последние изменения ещё не сохранены в облаке. Всё равно сменить профиль? Они пропадут.', 'آخر التغييرات لم تُحفظ في السحابة بعد. أتغيّر الملف على أي حال؟ ستضيع.'],
  /* pantalla de perfiles */
  pfPinOf: ['PIN de {0}', '{0}’s PIN', 'PIN-код: {0}', 'الرقم السري لـ {0}'],
  pfBack: ['Volver', 'Back', 'Назад', 'رجوع'],
  pfAdmin: ['Administrador', 'Administrator', 'Администратор', 'المسؤول'],
  /* panel de administrador */
  adKeyI: ['Entra con la clave de administrador para ver los perfiles y renovar los PIN olvidados.', 'Sign in with the administrator key to see every profile and renew forgotten PINs.', 'Введите ключ администратора, чтобы видеть все профили и обновлять забытые PIN-коды.', 'ادخل بمفتاح المسؤول لترى كل الملفات وتجدّد الأرقام المنسية.'],
  adKey: ['Clave de administrador', 'Administrator key', 'Ключ администратора', 'مفتاح المسؤول'],
  adEKey: ['Clave incorrecta.', 'Wrong key.', 'Неверный ключ.', 'المفتاح غير صحيح.'],
  adHow: ['Estos son todos los perfiles. Si alguien olvida su PIN, renuévaselo y pásaselo por otro medio.', 'These are all the profiles. If someone forgets their PIN, renew it and pass it on another way.', 'Здесь все профили. Если кто-то забыл PIN-код, обновите его и передайте другим способом.', 'هذه كل الملفات. إن نسي أحد رقمه السري فجدّده له وأبلغه به بطريقة أخرى.'],
  adOut: ['Salir del administrador', 'Leave administrator', 'Выйти из панели администратора', 'الخروج من المسؤول'],
  adEmpty: ['Todavía no hay perfiles.', 'There are no profiles yet.', 'Профилей пока нет.', 'لا توجد ملفات بعد.'],
  adWords: ['{0} palabras guardadas', '{0} words saved', 'Сохранено слов: {0}', 'الكلمات المحفوظة: {0}'],
  adRenew: ['Renovar PIN', 'Renew PIN', 'Обновить PIN-код', 'تجديد الرقم السري'],
  adDel: ['Borrar', 'Delete', 'Удалить', 'حذف'],
  adDelQ: ['¿Borrar el perfil de {0} con todo su avance? No se puede deshacer.', 'Delete {0}’s profile with all their progress? This cannot be undone.', 'Удалить профиль {0} со всем прогрессом? Отменить будет нельзя.', 'أتحذف ملف {0} بكل تقدّمه؟ لا يمكن التراجع عن ذلك.'],
  adNewPin: ['Nuevo PIN para {0}', 'New PIN for {0}', 'Новый PIN-код для {0}', 'رقم سري جديد لـ {0}'],
  adSave: ['Guardar', 'Save', 'Сохранить', 'حفظ'],
  adCancel: ['Cancelar', 'Cancel', 'Отмена', 'إلغاء'],
  adDone: ['PIN renovado. Dale a {0} su nueva clave: {1}', 'PIN renewed. Give {0} their new PIN: {1}', 'PIN-код обновлён. Сообщите {0} его новый PIN-код: {1}', 'تم تجديد الرقم السري. أعطِ {0} رقمه الجديد: {1}'],
  adDeleted: ['Perfil de {0} borrado.', 'Profile {0} deleted.', 'Профиль {0} удалён.', 'تم حذف ملف {0}.'],
  adNoFile: ['Ese perfil ya no existe.', 'That profile no longer exists.', 'Этого профиля больше нет.', 'هذا الملف لم يعد موجودًا.'],
  adPublic: ['Mostrar todos los perfiles al entrar', 'Show every profile at start', 'Показывать все профили при входе', 'إظهار كل الملفات عند الدخول'],
  adYes: ['Sí', 'Yes', 'Да', 'نعم'],
  adNo: ['No', 'No', 'Нет', 'لا'],
  adPublicD: ['Con «Sí», quien abra la app ve los nombres de todos los perfiles y elige el suyo. Con «No», un perfil aparece solo en los dispositivos donde se haya usado, y para abrirlo en uno nuevo hay que escribir nombre y PIN.', 'With “Yes”, whoever opens the app sees every profile’s name and picks theirs. With “No”, a profile only appears on devices where it has been used, and to open it on a new one you must type name and PIN.', 'С «Да» каждый, кто откроет приложение, видит имена всех профилей и выбирает свой. С «Нет» профиль появляется только на устройствах, где им уже пользовались, а чтобы открыть его на новом, нужно ввести имя и PIN-код.', 'مع «نعم» يرى كل من يفتح التطبيق أسماء كل الملفات ويختار ملفه. ومع «لا» يظهر الملف فقط على الأجهزة التي استُعمل فيها، ولفتحه على جهاز جديد تكتب الاسم والرقم السري.'],
  /* cambiar el PIN */
  cpT: ['Cambiar PIN', 'Change PIN', 'Сменить PIN-код', 'تغيير الرقم السري'],
  cpOld: ['PIN actual', 'Current PIN', 'Текущий PIN-код', 'الرقم السري الحالي'],
  cpNew: ['PIN nuevo (4 números)', 'New PIN (4 digits)', 'Новый PIN-код (4 цифры)', 'الرقم السري الجديد (4 أرقام)'],
  cpSave: ['Cambiar PIN', 'Change PIN', 'Сменить PIN-код', 'تغيير الرقم السري'],
  cpDone: ['PIN cambiado.', 'PIN changed.', 'PIN-код изменён.', 'تم تغيير الرقم السري.']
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
console.log('ok: ' + Object.keys(K).length + ' textos de perfiles, administrador y cambio de PIN');
