// Textos del perfil y del guardado en la nube (diccionario UI de src/app.js, los cuatro idiomas en la misma línea).
// Uso: node build/sync-keys.js     (se puede repetir: cambia la clave si ya existe y la añade si no)
const fs = require('fs');
const file = process.argv[2] || 'src/app.js';
let s = fs.readFileSync(file, 'utf8');
const K = {
  pfT: ['Guarda tu avance', 'Save your progress', 'Сохраните свой прогресс', 'احفظ تقدّمك'],
  pfI: ['Con un perfil, tu avance se guarda en la nube: te espera al volver y en cualquier dispositivo.', 'With a profile, your progress is saved in the cloud: it waits for you when you come back, on any device.', 'С профилем прогресс сохраняется в облаке: он ждёт вас, когда вы вернётесь, на любом устройстве.', 'مع الملف الشخصي يُحفظ تقدّمك في السحابة: يجدك حين تعود وعلى أي جهاز.'],
  pfNew: ['Crear perfil', 'Create profile', 'Создать профиль', 'إنشاء ملف'],
  pfHas: ['Ya tengo perfil', 'I have a profile', 'У меня уже есть профиль', 'لي ملف بالفعل'],
  pfName: ['Nombre', 'Name', 'Имя', 'الاسم'],
  pfPin: ['PIN de 4 números', '4-digit PIN', 'PIN-код из 4 цифр', 'رقم سري من 4 أرقام'],
  pfGo: ['Crear perfil y guardar', 'Create profile and save', 'Создать профиль и сохранить', 'إنشاء الملف والحفظ'],
  pfIn: ['Entrar', 'Sign in', 'Войти', 'دخول'],
  pfKeep: ['El avance de este dispositivo pasa a tu perfil.', 'The progress on this device moves to your profile.', 'Прогресс на этом устройстве перейдёт в ваш профиль.', 'ينتقل تقدّم هذا الجهاز إلى ملفك.'],
  pfPinNote: ['Si olvidas el PIN no se puede recuperar: habría que crear otro perfil.', 'If you forget the PIN it cannot be recovered: you would need a new profile.', 'Если забудете PIN-код, восстановить его нельзя: придётся создать новый профиль.', 'إذا نسيت الرقم السري فلا يمكن استعادته: ستحتاج إلى ملف جديد.'],
  pfLater: ['Ahora no', 'Not now', 'Не сейчас', 'ليس الآن'],
  pfBusy: ['Un momento…', 'One moment…', 'Секунду…', 'لحظة…'],
  pfEName: ['Escribe un nombre de 2 a 24 letras o números.', 'Enter a name of 2 to 24 letters or digits.', 'Введите имя из 2–24 букв или цифр.', 'اكتب اسمًا من 2 إلى 24 حرفًا أو رقمًا.'],
  pfEPin: ['El PIN tiene 4 números.', 'The PIN has 4 digits.', 'В PIN-коде 4 цифры.', 'الرقم السري مكوَّن من 4 أرقام.'],
  pfETaken: ['Ese nombre ya tiene perfil. Si es tuyo, entra con tu PIN en «Ya tengo perfil»; si no, elige otro nombre.', 'That name already has a profile. If it is yours, sign in with your PIN under “I have a profile”; if not, choose another name.', 'У этого имени уже есть профиль. Если это ваш, войдите с PIN-кодом в «У меня уже есть профиль»; если нет, выберите другое имя.', 'هذا الاسم له ملف بالفعل. إن كان ملفك فادخل برقمك السري من «لي ملف بالفعل»؛ وإن لم يكن فاختر اسمًا آخر.'],
  pfEBad: ['Nombre o PIN incorrecto. Intentos que te quedan: {0}.', 'Wrong name or PIN. Attempts left: {0}.', 'Неверное имя или PIN-код. Осталось попыток: {0}.', 'الاسم أو الرقم السري غير صحيح. المحاولات المتبقية: {0}.'],
  pfELock: ['Demasiados intentos. Espera {0} min y vuelve a probar.', 'Too many attempts. Wait {0} min and try again.', 'Слишком много попыток. Подождите {0} мин и попробуйте снова.', 'محاولات كثيرة. انتظر {0} دقيقة ثم حاول مجددًا.'],
  pfENet: ['No se pudo conectar. Comprueba tu internet y vuelve a probar.', 'Could not connect. Check your internet and try again.', 'Не удалось подключиться. Проверьте интернет и попробуйте снова.', 'تعذّر الاتصال. تحقّق من الإنترنت وحاول مجددًا.'],
  pfESrv: ['El guardado en la nube no está disponible ahora mismo. Prueba más tarde.', 'Cloud saving is not available right now. Try later.', 'Сохранение в облаке сейчас недоступно. Попробуйте позже.', 'الحفظ في السحابة غير متاح الآن. حاول لاحقًا.'],
  pfEBig: ['El avance es demasiado grande para guardarlo.', 'The progress is too large to save.', 'Прогресс слишком велик для сохранения.', 'التقدّم أكبر من أن يُحفظ.'],
  pfEMany: ['Hoy se han creado muchos perfiles desde esta conexión. Prueba más tarde.', 'Too many profiles were created from this connection today. Try later.', 'Сегодня с этого подключения создано слишком много профилей. Попробуйте позже.', 'أُنشئت ملفات كثيرة من هذا الاتصال اليوم. حاول لاحقًا.'],
  syAnon: ['Sin perfil: crea uno para guardar tu avance en la nube', 'No profile: create one to save your progress in the cloud', 'Без профиля: создайте его, чтобы сохранять прогресс в облаке', 'بلا ملف: أنشئ ملفًا لحفظ تقدّمك في السحابة'],
  syNoProf: ['Sin perfil', 'No profile', 'Без профиля', 'بلا ملف'],
  syAnonPop: ['Tu avance está solo en este dispositivo. Crea un perfil para no perderlo.', 'Your progress is only on this device. Create a profile so you do not lose it.', 'Прогресс есть только на этом устройстве. Создайте профиль, чтобы не потерять его.', 'تقدّمك على هذا الجهاز فقط. أنشئ ملفًا حتى لا تفقده.'],
  syJoin: ['Crear perfil o entrar', 'Create profile or sign in', 'Создать профиль или войти', 'إنشاء ملف أو دخول'],
  syOk: ['Guardado en la nube', 'Saved in the cloud', 'Сохранено в облаке', 'محفوظ في السحابة'],
  syAgo: ['hace {0}', '{0} ago', '{0} назад', 'قبل {0}'],
  syBusy: ['Guardando…', 'Saving…', 'Сохранение…', 'يُحفظ…'],
  syPend: ['Cambios sin guardar todavía', 'Changes not saved yet', 'Изменения ещё не сохранены', 'تغييرات لم تُحفظ بعد'],
  syErr: ['Sin conexión: se guardará en cuanto vuelva', 'Offline: it will save as soon as you are back', 'Нет связи: сохранится, как только она появится', 'لا اتصال: يُحفظ فور عودته'],
  syConf: ['Hay un avance más nuevo en la nube', 'There is newer progress in the cloud', 'В облаке есть более новый прогресс', 'في السحابة تقدّم أحدث'],
  syNow: ['Guardar ahora', 'Save now', 'Сохранить сейчас', 'احفظ الآن'],
  syFix: ['Elegir qué avance conservo', 'Choose which progress to keep', 'Выбрать, какой прогресс оставить', 'اختر التقدّم الذي تحتفظ به'],
  profOut: ['Salir', 'Sign out', 'Выйти', 'خروج'],
  outLose: ['Los últimos cambios aún no se han guardado en la nube. ¿Salir de todos modos? Se perderán.', 'The latest changes are not saved in the cloud yet. Sign out anyway? They will be lost.', 'Последние изменения ещё не сохранены в облаке. Всё равно выйти? Они пропадут.', 'آخر التغييرات لم تُحفظ في السحابة بعد. أتخرج رغمًا عن ذلك؟ ستضيع.'],
  syLost: ['Tu sesión se cerró. Vuelve a entrar con tu perfil para seguir guardando en la nube.', 'Your session was closed. Sign in to your profile to keep saving in the cloud.', 'Сеанс закрыт. Войдите в профиль, чтобы продолжить сохранение в облаке.', 'أُغلقت جلستك. ادخل إلى ملفك لتتابع الحفظ في السحابة.'],
  cfT: ['Tu perfil tiene otro avance', 'Your profile has other progress', 'В вашем профиле другой прогресс', 'في ملفك تقدّم آخر'],
  cfB: ['Desde otro dispositivo se guardó un avance más reciente que el de este. ¿Cuál conservo? El otro se pierde.', 'Another device saved more recent progress than this one. Which one do you keep? The other is lost.', 'На другом устройстве сохранён более новый прогресс, чем на этом. Какой оставить? Другой пропадёт.', 'حُفظ من جهاز آخر تقدّم أحدث من تقدّم هذا الجهاز. أيّهما تحتفظ به؟ يضيع الآخر.'],
  cfCloud: ['El de la nube', 'The cloud one', 'Облачный', 'المحفوظ في السحابة'],
  cfLocal: ['El de este dispositivo', 'This device’s one', 'Этот, с устройства', 'تقدّم هذا الجهاز'],
  resetQ2: ['Se borrarán las cajas de memoria, el progreso de la ruta y los desbloqueos de los dos niveles, aquí y en tu perfil. ¿Continuar?', 'This deletes the memory boxes, path progress and unlocks in both levels, here and in your profile. Continue?', 'Будут удалены ящики памяти, прогресс по пути и открытые уроки обоих уровней — здесь и в вашем профиле. Продолжить?', 'ستُحذف صناديق الذاكرة وتقدّم المسار والدروس المفتوحة في المستويين، هنا وفي ملفك. أتتابع؟']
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
console.log('ok: ' + Object.keys(K).length + ' textos del perfil en el diccionario');
