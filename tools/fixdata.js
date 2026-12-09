// Correcciones de datos del v5. Se aplican igual al extraer (generación de traducciones)
// y al construir la v6, para que el texto original de cada traducción coincida siempre
// con lo que realmente lleva el HTML final.
// Comparación de opciones: sin tildes, sin puntuación, sin distinción ё/е (el alumno las ve iguales).
const norm = s => s.normalize('NFD').replace(/[\u0301\u0300\u0308]/g, '').toLowerCase().replace(/ё/g, 'е')
  .replace(/[?!.,;:«»"'()\u2014\u2013-]/g, '').replace(/\s+/g, ' ').trim();

// Palabras rusas escritas con letras latinas mezcladas (se veían iguales, pero el
// corrector las comparaba como distintas) y otras erratas del contenido
const TYPOS = [
  ['странax', 'странах', 1], ['жарkim', 'жарким', 1], ['insertа', 'inserta', 7],
  ['ziмах', 'зимах', 1], ['rodiтели', 'родители', 1],
  // ejercicio (instrumental): una pregunta terminada en punto
  ['Почему ты пишешь ___ (моя ручка).', 'Почему ты пишешь ___ (моя ручка)?', 1],
  // teoría: una palabra checa colada y el nombre ruso de «Repaso»
  ['4. celý / каждый / весь', '4. целый / каждый / весь', 1], ['Поветорение', 'Повторение', 1],
  // teoría (acusativo y genitivo): la caja «3 reglas» enumera 4; no existe la regla «я→ь» (тётя → тётей)
  ['<b>3 reglas críticas</b>', '<b>4 reglas críticas</b>', 1], ['а→∅ · я→ь</td>', 'а→∅</td>', 1],
  ['гостей · подруг · тёть', 'гостей · подруг · тётей', 1], ['дорогих тёть', 'дорогих тётей', 1],
  ['а→∅ · я→ь<br>ь→ей', 'а→∅<br>я→ей · ь→ей', 1],
  // teoría (genitivo): errata
  ['apesar de acabar en 1-4', 'a pesar de acabar en 1-4', 1],
  // teoría (instrumental): «a por» es за + instrumental; el ejemplo lo decía y el rótulo no
  ['<b>за + Instr</b> = detrás (estático). <b>за + Acus</b> = "a por / a buscar": <span class="ru">Я иду в магазин за свежим хлебом</span> → Instr.',
    '<b>за + Instr</b> = detrás (estático) y también "a por / a buscar": <span class="ru">Я иду в магазин за свежим хлебом</span> → Instr. <b>за + Acus</b> = movimiento hacia detrás de: <span class="ru">Я иду за угол</span>.', 1]
];

function fixTypos(txt) {
  for (const [a, b, n] of TYPOS) {
    const c = txt.split(a).length - 1;
    if (c !== n) throw new Error('errata "' + a + '": esperada ' + n + ' vez/veces, encontrada ' + c);
    txt = txt.split(a).join(b);
  }
  return txt;
}

// En ~200 ítems una "trampa" repetía la respuesta: en modo Opciones salían dos veces
// la misma palabra correcta. Se eliminan las trampas equivalentes a la respuesta o a otra trampa.
function dedupeTraps(txt, fromMark, toMark) {
  const a = txt.indexOf(fromMark), b = txt.indexOf(toMark, a);
  if (a < 0 || b < 0) throw new Error('no se encuentra la zona de datos');
  const zone = txt.slice(a, b).replace(/P\('(\w+)',`([^`]*)`\)/g, (all, kind, body) => {
    if (kind === 'sort') return all;
    const lines = body.split('\n').map(l => {
      if (!l.trim()) return l;
      const p = l.split('|');
      if (p.length < 3) return l;
      const seen = new Set(p[1].split('~').map(norm));
      const keep = p[2].split(';').map(s => s.trim()).filter(Boolean).filter(t => {
        const n = norm(t);
        if (seen.has(n)) return false;
        seen.add(n); return true;
      });
      p[2] = keep.join(';');
      return p.join('|');
    });
    return "P('" + kind + "',`" + lines.join('\n') + "`)";
  });
  return txt.slice(0, a) + zone + txt.slice(b);
}

// Opciones que faltaban. Seis ítems traían como trampa la misma palabra sin ё («нем» junto a «нём»),
// que el alumno ve como respuesta repetida (la comparación de arriba la quita); y varios ítems se
// quedaban con una o dos opciones al quitar la trampa repetida. Se sustituye la línea del ítem
// (prompt|respuesta|trampas, ya sin repetidas) por otra con distractores reales pero claramente
// erróneos para esa frase. Cada entrada debe aparecer exactamente una vez.
const ITEM_PATCHES = [
  ['сестра → ___|сёстры|сестри|', 'сестра → ___|сёстры|сестёр;сестри|'],
  ['Я ничего не знаю о ___ (он).|нём|его;ним|', 'Я ничего не знаю о ___ (он).|нём|его;ним;нему|'],
  ['он → ___|нём|его;ним|', 'он → ___|нём|его;ним;нему|'],
  ['(Моя подруга) нужны часы.|Моей подруге|Мою подруге|', '(Моя подруга) нужны часы.|Моей подруге|Мою подруге;Моей подруги|'],
  ['(Моя дочь) нужно делать упражнения.|Моей дочери|Мою дочерю|', '(Моя дочь) нужно делать упражнения.|Моей дочери|Мою дочерю;Моей дочерью|'],
  ['(Моя фирма) уже много лет.|Моей фирме|Мою фирму|', '(Моя фирма) уже много лет.|Моей фирме|Мою фирму;Моей фирмой|'],
  ['Мы гуляем в ___ (лес).|лесу|лесе|', 'Мы гуляем в ___ (лес).|лесу|лесе;лесом;лесах|'],
  ['Футболка лежит в ___ (шкаф).|шкафу|шкафе|', 'Футболка лежит в ___ (шкаф).|шкафу|шкафе;шкафом;шкафах|'],
  ['Туристы гуляют на ___ (площадь).|площади|площаде|', 'Туристы гуляют на ___ (площадь).|площади|площаде;площадь;площадью|'],
  ['Раньше он жил в ___ (Италия).|Италии|Италие|', 'Раньше он жил в ___ (Италия).|Италии|Италие;Италию;Италией|'],
  ['страна → в ___|странах|странахь|', 'страна → в ___|странах|стране;страны;странам|'],
  ['(их страна).|их страной|их страну|', '(их страна).|их страной|их страну;их стране;их страны|'],
  ['(их деревня) летает вертолёт.|их деревней|их деревню|', '(их деревня) летает вертолёт.|их деревней|их деревню;их деревне;их деревни|'],
  ['(следующая осень).|следующей осени|следующую осень|', '(следующая осень).|следующей осени|следующую осень;следующей осенью;следующей осене|'],
  ['картошка и чеснок).|лука, моркови, помидоров, картошки и чеснока|лук, морковь, помидоры, картошка и чеснок|',
    'картошка и чеснок).|лука, моркови, помидоров, картошки и чеснока|лук, морковь, помидоры, картошка и чеснок;лука, морковь, помидоров, картошки и чеснока;лук, моркови, помидоров, картошки и чеснока|'],
  ['(твоя младшая дочь)?|твоей младшей дочери|твою младшую дочерю|', '(твоя младшая дочь)?|твоей младшей дочери|твою младшую дочерю;твоей младшей дочерью;твоей младшей дочере|'],
  ['(Моя маленькая дочь) нравится печенье.|Моей маленькой дочери|Мою маленькую дочерю|', '(Моя маленькая дочь) нравится печенье.|Моей маленькой дочери|Мою маленькую дочерю;Моей маленькой дочерью;Моей маленькой дочере|'],
  ['(уютная гостиная).|уютной гостиной|уютную гостиную|', '(уютная гостиная).|уютной гостиной|уютную гостиную;уютном гостиной;уютные гостиные|'],
  // ── Errores de contenido del original, comprobados uno a uno (tercer elemento = veces esperadas) ──
  // respuesta con errata · verbo sin conjugar · frase sin concordar (pedía «Мужчин» como sujeto)
  ['Чем он режет мясо? (его острый нож)|Он режет мясо его острым ножном.|', 'Чем он режет мясо? (его острый нож)|Он режет мясо его острым ножом.|'],
  ['Мне нравиться гулять по ___ улицам.|узким|', 'Мне нравится гулять по ___ улицам.|узким|'],
  ['___ (Мужчины) зовут Иван и Дмитрий.|Мужчин|Мужчины;Мужчинам;Мужчинах|', 'Я не знаю этих ___ (Мужчины).|мужчин|мужчины;мужчинам;мужчинах|'],
  // tras «три» el sustantivo va en genitivo singular (сестры, sin ё)
  ['(старшие сёстры).|старшие сёстры|старших сестёр;старшим сёстрам;старшими сёстрами|Acus. plural inanimado... ⚠️ NO: animado pero irregular. Tras 3 → gen. sing: ые→их + сёстры.',
    '(старшие сёстры).|старших сестры|старшие сёстры;старшим сёстрам;старшими сёстрами|Numeral 3 → adjetivo en gen. plural + sustantivo en gen. singular: ые→их + сестры.'],
  // тётя → тётей (no existe «тёть» ni la regla «я → ь»)
  ['(тётей / тёт / тёть)?|тёть|тётей;тёт|Masc.-like fem. -я: plural -ь (no -ей).', '(тётей / тёт / тёть)?|тётей|тёт;тёть|Fem. en -я → -ей: тётей (como ь → -ей).'],
  // notas falsas o perdidas: no hay alternancia г→з en друге / книге / сумке / друга / другу
  ['|⚠️ г→з en la raíz: друге.', '|⚠️ La г se conserva: друге.'],
  ['|⚠️ г→з: книге.', '|⚠️ -а → -е, la г se conserva: книге.'],
  ['|Femenino → -е (сумке, г→з).', '|Femenino → -е (сумке).'],
  ['|Masc. animado: cons.+а. ⚠️ г→з en la raíz.', '|Masc. animado: cons.+а. ⚠️ La г se conserva: друга.'],
  ['|Masc.: cons.+у. ⚠️ г→з en la raíz.', '|Masc.: cons.+у. ⚠️ La г se conserva: другу.'],
  // acento: Москве́ sigue siendo final · деревнях/деревням lo llevan en la raíz · по́езде (no поезде́)
  ['|-а → -е con acento desplazado.', '|-а → -е (Москве: acento en la última sílaba).'],
  ['|-я → -ях, acento al final.', '|-я → -ях, acento en la raíz.'],
  ['|Fem. -я → -ям, acento final.', '|Fem. -я → -ям, acento en la raíz.'],
  ['|⚠️ Acento fijo: поезде (no поезде).', '|⚠️ Acento fijo: по́езде (no поезде́).'],
  // «во» va ante grupo de consonantes (вт-), no ante vocal
  ['|⚠️ во + vocal. Ac = Nom.', '|⚠️ во + grupo de consonantes. Ac = Nom.'],
  // vocal de apoyo: -о-, pero -е- tras ш/ж/ч/щ (девочек)
  ['|Fem. animado: quita -а → inserta -о-.', '|Fem. animado: quita -а → inserta -о- (o -е- tras ш/ж/ч/щ).', 2],
  ['девочки) в парке.|девочек|девочки;девочк;девочков|Fem. animado plural: inserta -о-.', 'девочки) в парке.|девочек|девочки;девочк;девочков|Fem. animado plural: inserta -е- tras ч.'],
  ['(девочк / девочок / девочек).|девочек|девочк;девочок;девочка|Fem. animado plural: inserta -о-.', '(девочк / девочок / девочек).|девочек|девочк;девочок;девочка|Fem. animado plural: inserta -е- tras ч.'],
  // «+ prep.» quería decir «tras la preposición»; se leía como caso preposicional (es acusativo)
  ['|"про" + prep.: она → её → неё.', '|Tras "про": она → её → неё.'],
  ['|"за" + prep.: он → его → него.', '|Tras "за": он → его → него.'],
  ['|"на" + prep. (movimiento): она → её → неё.', '|Tras "на" (movimiento): она → её → неё.'],
  ['|"в" + prep.: она → её → неё.', '|Tras "в": она → её → неё.'],
  ['|"на" + prep.: он → его → него.', '|Tras "на": он → его → него.'],
  ['|"про" + prep.: он → его → него.', '|Tras "про": он → его → него.'],
  // ── Auditoría de ejercicios (2156 ítems revisados): opciones que también eran correctas, pistas y frases ──
  // letra ucraniana en un distractor · errata que creaba un segundo error en «encuentra el error»
  ['улица → ___|улицы|улиці;улиц|', 'улица → ___|улицы|улице;улиц|'],
  ['ваш учебник, ваша дедушка, ваше упражение, ваш стол|', 'ваш учебник, ваша дедушка, ваше упражнение, ваш стол|'],
  // «Во что играют?» también preguntaba bien por la frase
  ['Что играют мальчики?;Во что играют?;Кто играет?|', 'Что играют мальчики?;Где играют мальчики?;Кто играет?|'],
  // variantes normativas que se rechazaban: дочерями, мною, ею (se aceptan además de la forma principal)
  ['дочь → с ___|дочерьми|дочери;дочерями;дочерью|', 'дочь → с ___|дочерьми~дочерями|дочери;дочерью;дочерях|'],
  ['с ___ (дочери).|дочерьми|дочери;дочерей;дочерях|', 'с ___ (дочери).|дочерьми~дочерями|дочери;дочерей;дочерях|'],
  ['(я)?|мной|я;мне;меня|', '(я)?|мной~мною|я;мне;меня|', 3],
  ['Я ___ (она) ем.|ей|она;её;ней|', 'Я ___ (она) ем.|ей~ею|она;её;ней|'],
  // partitiva en -у tras una medida: чаю и супу son válidas (se aceptan); las demás, coloquiales, dejan de mostrarse
  ['|чая|чай;чаю;чае|', '|чая~чаю|чай;чаем;чае|', 3],
  ['|супа|суп;супу;супе|', '|супа~супу|суп;супом;супе|', 2],
  ['|шоколада|шоколад;шоколаду;шоколаде|', '|шоколада|шоколад;шоколадом;шоколаде|', 2],
  ['|лука|лук;луку;луке|', '|лука|лук;луком;луке|'],
  ['|сыра|сыр;сыру;сыре|', '|сыра|сыр;сыром;сыре|'],
  ['|сахара|сахар;сахару;сахаре|', '|сахара|сахар;сахаром;сахаре|', 2],
  ['|сока|сок;соку;соке|', '|сока|сок;соком;соке|'],
  ['|снега|снег;снегу;снеге|', '|снега|снег;снегом;снеге|'],
  ['|золота|золото;золоту;золоте|', '|золота|золото;золотом;золоте|'],
  ['|серебра|серебро;серебру;серебре|', '|серебра|серебро;серебром;серебре|'],
  // «нет» no obliga al plural (кошки/конфеты eran también genitivo singular)
  ['У неё нет ___ (кошки).|кошек|', 'У неё нет этих ___ (кошки).|кошек|'],
  ['На столе нет ___ (конфеты).|конфет|', 'На столе нет этих ___ (конфеты).|конфет|'],
  // frases que admitían las dos opciones
  ['Нож лежит ___ столе.|на|в|', 'Нож лежит ___ столе рядом с тарелкой.|на|в|', 2],
  ['Ваши друзья тоже идут ___ оперу?|на|', 'Ваши друзья тоже идут ___ концерт?|на|'],
  ['У меня нет кошки. (qué cosa)|', 'У меня нет книги. (qué cosa)|'],
  ['Кого нет у дяди?;Где нет у дяди?|Ausencia (animado plural masculino) → Чего?', 'Кого нет у дяди?;Где нет у дяди?|Ausencia (tiempo) → Чего?'],
  ['У дяди нет сыновей. (qué cosa)|', 'У дяди нет времени. (qué cosa)|'],
  ['|следующей неделе|следующую неделю;следующей недели|', '|следующей неделе|следующая неделя;следующей недели;следующем неделе|'],
  ['|Следующим летом|Следующее лето;Следующего лета;Следующем лете|', '|Следующим летом|Следующему лету;Следующего лета;Следующем лете|'],
  ['|Прошлой весной|Прошлую весну;Прошлого весну|', '|Прошлой весной|Прошлая весна;Прошлого весну|'],
  ['|Прошлой весной|Прошлую весну;Прошлой весны|', '|Прошлой весной|Прошлая весна;Прошлой весны|'],
  ['Это мальчик не хочет быть ___ моим другом.|(sin с)|', 'Кем хочет быть этот мальчик? — Он хочет быть ___ врачом.|(sin с)|'],
  ['Утром она учится, а вечером работает ___ официанткой.|(sin с)|', 'Кем она работает? — Она работает ___ официанткой.|(sin с)|'],
  // examen: con femeninas el adjetivo también puede ir en nominativo plural
  ['|Genitivo PLURAL|Genitivo singular;Nominativo plural;Nominativo singular|', '|Genitivo PLURAL|Genitivo singular;Instrumental plural;Nominativo singular|'],
  // respuestas oficiales incorrectas o frase sin concordar
  ['(белые утки)...|белых уток|белые утки;белым уткам;белыми утками|Gen. plural: ые→ых + уток.', '(белые утки)...|белых утки|белых уток;белым уткам;белыми утками|Tras 3 → gen. sing: ые→их + утки.'],
  ['Я часто занимаются спортом по ___ (утра).|', 'Я часто занимаюсь спортом по ___ (утра).|'],
  // clasificación: las frases admitían dos de las columnas
  ['Вечером люди идут домой.|0|', 'Люди идут домой.|0|'],
  ['Вчера я видел бабушку в магазине.|5|', 'Я видел бабушку в магазине.|5|'],
  ['на корабле|5|', 'на метро|5|'],
  // pistas que no eran la forma base o repetían la respuesta
  ['___ (Твой здание) уже 100 лет.|', '___ (Твоё здание) уже 100 лет.|'],
  ['о ___ (первом упражнение).|', 'о ___ (первое упражнение).|'],
  ['(большие курица).|', '(большие курицы).|'],
  ['У ___ (её дочери) нет ___ (кошки).|', 'У ___ (её дочь) нет ___ (кошки).|'],
  ['в ___ (словаре / словари / словаре).|', 'в ___ (словаре / словари / словарю).|'],
  ['в ___ (тихий район).|тихом районе|тихий районе;тихого района;тихим районом|', 'в ___ (хороший район).|хорошем районе|хороший районе;хорошего района;хорошим районом|'],
  ['(хороший и тихий район).|хорошем и тихом районе|хороший и тихий районе;хорошего и тихого района;хорошим и тихим районом|', '(новый и хороший район).|новом и хорошем районе|новый и хороший районе;нового и хорошего района;новым и хорошим районом|'],
  // banco de palabras: cualquier adjetivo del banco encajaba; la pista fija cuál
  ['Мне нравится гулять по ___ улицам.|узким|', 'Мне нравится гулять по ___ улицам (узкий).|узким|'],
  ['к ___ пациентке.|больной|', 'к ___ пациентке (больная).|больной|'],
  ['___ студенту нравится делать упражнения.|Трудолюбивому|', '___ студенту нравится делать упражнения (трудолюбивый).|Трудолюбивому|'],
  ['Сколько лет твоей ___ дочери?|младшей|', 'Сколько лет твоей ___ дочери (младшая)?|младшей|'],
  ['уроки по ___ языку.|русскому|', 'уроки по ___ языку (русский).|русскому|'],
  ['___ солдату ничего не страшно.|Смелому|', '___ солдату ничего не страшно (смелый).|Смелому|'],
  ['___ ребёнку нужно больше заниматься спортом.|Слабому|', '___ ребёнку нужно больше заниматься спортом (слабый).|Слабому|'],
  ['Туристы ходят по ___ площади.|главной|', 'Туристы ходят по ___ площади (главная).|главной|'],
  // «Completa pregunta + respuesta»: un distractor era la respuesta correcta truncada
  ['Я знаю 34 русских слова.|Сколько русский слова;Сколько русских словы;Сколько русских слов|', 'Я знаю 34 русских слова.|Сколько русский слова;Сколько русских словы;Сколько русских слов ты знаешь? Я знаю 34 русских слов.|'],
  ['Я купил 21 свежее яйцо.|Сколько свежие яйца;Сколько свежих яиц;Сколько свежих яйца|', 'Я купил 21 свежее яйцо.|Сколько свежие яйца;Сколько свежих яиц ты купил? Я купил 21 свежих яиц.;Сколько свежих яйца|'],
  ['Я видел 23 красивых девушки.|Сколько красивые девушки;Сколько красивых девушек;Сколько красивых девушки|', 'Я видел 23 красивых девушки.|Сколько красивые девушки;Сколько красивых девушек ты видел? Я видел 23 красивых девушек.;Сколько красивых девушки|'],
  ['Я читал 16 скучных книг.|Сколько скучные книги;Сколько скучных книги;Сколько скучных книг|', 'Я читал 16 скучных книг.|Сколько скучные книги;Сколько скучных книги;Сколько скучных книг ты читал? Я читал 16 скучные книги.|'],
  ['Я смотрел 4 хороших спектакля.|Сколько хорошие спектакли;Сколько хороших спектакли;Сколько хороших спектаклей|', 'Я смотрел 4 хороших спектакля.|Сколько хорошие спектакли;Сколько хороших спектакли;Сколько хороших спектаклей ты смотрел? Я смотрел 4 хороших спектаклей.|'],
  ['Сколько чашек чёрного кофе ты пьёшь в день?|Сколько чашки чёрный кофе ты пьёшь;Сколько чашек чёрного кофе ты пьёшь;Сколько чашек чёрный кофе ты пьёшь|', 'Сколько чашек чёрного кофе ты пьёшь в день?|Сколько чашки чёрный кофе ты пьёшь;Сколько чашке чёрного кофе ты пьёшь в день?;Сколько чашек чёрный кофе ты пьёшь|']
];

function patchItems(txt) {
  for (const [a, b, n = 1] of ITEM_PATCHES) {
    const c = txt.split(a).length - 1;
    if (c !== n) throw new Error('parche de ítem «' + a + '»: esperado ' + n + ' vez/veces, encontrado ' + c);
    txt = txt.split(a).join(b);
  }
  return txt;
}

// B1 · Genitivo «Pronombres personales» traía un solo ítem (los demás casos tienen 22).
// Se completan las formas con el mismo formato y nivel que B1ACC / B1DAT.
const GEN_PRON = [
  'У ___ (я) нет времени сегодня.|меня|я;мне;мной|Genitivo (нет): я → меня.',
  'У ___ (ты) есть вопросы?|тебя|ты;тебе;тобой|Genitivo (у + есть): ты → тебя.',
  'У ___ (мы) сегодня экзамен.|нас|мы;нам;нами|Genitivo (у): мы → нас.',
  'У ___ (вы) очень красивый дом.|вас|вы;вам;вами|Genitivo (у): вы → вас.',
  'У ___ (они) родился сын.|них|они;их;ими|Genitivo con preposición: они → их → них.',
  'У ___ (я) болит голова.|меня|я;мне;мной|Genitivo (у + estado): я → меня.',
  'У ___ (она) вчера была встреча.|неё|она;её;ей|Genitivo con preposición: она → её → неё.',
  'У ___ (он) новая машина.|него|он;его;им|Genitivo con preposición: он → его → него.',
  'Этот подарок для ___ (она).|неё|она;её;ей|Genitivo (para): она → её → неё.',
  'Около ___ (мы) остановилась машина.|нас|мы;нам;нами|Genitivo (около): мы → нас.',
  'Это старый стул. У ___ (он) сломалась ножка.|него|он;его;им|Genitivo con preposición: он → его → него.',
  'Без ___ (вы) мы не справимся.|вас|вы;вам;вами|Genitivo (без): вы → вас.',
  'Дети скучают без ___ (они).|них|они;их;ими|Genitivo con preposición (без): они → их → них.',
  'У ___ (ты) красные глаза. Ты плакал?|тебя|ты;тебе;тобой|Genitivo (у + estado): ты → тебя.',
  'Для ___ (они) это не проблема.|них|они;их;ими|Genitivo con preposición (для): они → их → них.',
  'Завтра мы играем против ___ (вы).|вас|вы;вам;вами|Genitivo (против): вы → вас.',
  'Мне не хватает ___ (ты).|тебя|ты;тебе;тобой|Genitivo tras не хватать: ты → тебя.',
  'Он боится ___ (они)?|их|они;им;ними|Genitivo tras бояться: они → их (sin preposición).',
  'У ___ (мы) не было времени.|нас|мы;нам;нами|Genitivo (не было): мы → нас.',
  'У ___ (она) хороший вкус.|неё|она;её;ей|Genitivo con preposición: она → её → неё.'
];

function augment(txt) {
  const s = txt.indexOf('const B1GEN=['), e = txt.indexOf('\n];', s);
  const head = "{t:'Ej 6 · Pronombres personales',k:'fill',items:P('fill',`";
  const a = txt.indexOf(head, s);
  if (s < 0 || a < 0 || a > e) throw new Error('no se encuentra B1GEN «Pronombres personales»');
  const b = txt.indexOf('`).items}', a);
  if (txt.slice(a + head.length, b).trim().split('\n').length !== 1) throw new Error('B1GEN pronombres: se esperaba 1 ítem antes de completar');
  return txt.slice(0, b) + '\n' + GEN_PRON.join('\n') + '\n' + txt.slice(b);
}

// Cadena completa: erratas → sin trampas repetidas → parches de ítems → contenido añadido.
// La usan extract.js (lista de textos) y build.js (HTML final), para que ambos vean lo mismo.
const prepare = txt => augment(patchItems(dedupeTraps(fixTypos(txt), 'function P(', 'const ORDER=')));

module.exports = { norm, fixTypos, dedupeTraps, patchItems, augment, prepare, ITEM_PATCHES };
