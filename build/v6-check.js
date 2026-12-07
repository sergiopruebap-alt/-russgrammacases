
/* ══════════════════════════════════════════════════════════
   PARSER DSL
   fill/fix/ask : prompt | answer~alt | trap;trap;trap | why
   pick         : prompt | answer | opt;opt | why
   sort         : word | colIndex | why
   ══════════════════════════════════════════════════════════ */
function P(k,d,cols){
  const items=d.trim().split('\n').filter(l=>l.trim()).map(l=>{
    const p=l.split('|').map(s=>s.trim());
    if(k==='sort')return{k,prompt:p[0],answer:+p[1],why:p[2]||''};
    return{k,prompt:p[0],alts:(p[1]||'').split('~').map(s=>s.trim()),
      answer:(p[1]||'').split('~')[0].trim(),
      traps:(p[2]||'').split(';').map(s=>s.trim()).filter(Boolean),why:p[3]||''};
  });
  return{k,cols,items};
}
const strip=s=>s.normalize('NFD').replace(/[\u0301\u0300]/g,'');
const norm=s=>strip(s).toLowerCase().replace(/ё/g,'е').replace(/[?!.,;:«»"'()\u2014\u2013-]/g,'').replace(/\s+/g,' ').trim();
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function RU(s,st){return esc(st?s:strip(s))}

/* ══════════════════════════════════════════════════════════
   TEORÍA COMPLETA
   ══════════════════════════════════════════════════════════ */
const THEORY={
nom:{n:'Nominativo',ru:'Именительный падеж',em:'🔵',html:`
<p>Es la <b>forma básica</b> de la palabra: la que encuentras en el diccionario. El <b>sujeto</b> de la frase siempre va en nominativo. Solo tiene una función.</p>
<h3>Tabla 1 · Sustantivos</h3>
<table><tr><th></th><th>Masculino</th><th>Femenino</th><th>Neutro</th></tr>
<tr><td>Singular</td><td>cons.: друг<br>й: чай, музей<br>ь: день, гость</td><td>а: фирма<br>я: тётя, деревня<br>ь: мать, ночь</td><td>о: окно<br>е: море<br>мя: имя, время</td></tr>
<tr><td>Plural</td><td>cons.+ы: студенты<br>й,ь → и: музеи, гости</td><td>а → ы: машины<br>я,ь → и: деревни, ночи</td><td>о → а: окна<br>е → я: моря<br>мя → мена: имена</td></tr></table>
<div class="exc"><b>Plurales irregulares</b><span class="ru">друг→друзья · брат→братья · сын→сыновья · город→города · дом→дома · сестра→сёстры · дерево→деревья · глаз→глаза · ребёнок→дети · человек→люди · мать→матери · дочь→дочери</span><br><br><b>Invariables:</b> <span class="ru">пальто · пианино · метро · кафе · такси</span></div>
<h3>Tabla 2 · Adjetivos</h3>
<table><tr><th>Masc.</th><th>Fem.</th><th>Neutro</th><th>Plural</th></tr>
<tr><td>ой / ый / ий</td><td>ая / яя</td><td>ое / ее</td><td>ые / ие</td></tr>
<tr><td>большой дом<br>новый друг<br>синий цвет</td><td>большая страна<br>новая подруга<br>синяя ручка</td><td>большое окно<br>новое пиво<br>синее небо</td><td>большие дома<br>новые друзья<br>синие ручки</td></tr></table>
<h3>Tabla 3 · Pronombres</h3>
<p class="ru"><b>Personales:</b> я · ты · он · она · оно · мы · вы · они</p>
<table><tr><th>Masc.</th><th>Fem.</th><th>Neutro</th><th>Plural</th></tr>
<tr><td>мой / твой<br>его / её / его<br>наш / ваш / их</td><td>моя / твоя<br>его / её / его<br>наша / ваша / их</td><td>моё / твоё<br>его / её / его<br>наше / ваше / их</td><td>мои / твои<br>его / её / его<br>наши / ваши / их</td></tr></table>
<p class="ru"><b>«этот»:</b> этот (m) · эта (f) · это (n) · эти (pl)</p>
<div class="note"><b>4 reglas de oro</b><br>
1. La única terminación compartida por varios géneros es <b>ь</b> → hay que buscar el género en el diccionario.<br>
2. <span class="ru">дедушка</span> y <span class="ru">дядя</span> son <b>masculinos</b> aunque terminen en -а/-я.<br>
3. Nunca escribas <b>ы</b> tras <span class="ru">г к х ж ч ш щ</span> → escribe <b>и</b>. <span class="ru">врач→врачи</span>, <span class="ru">подруга→подруги</span>.<br>
4. Adjetivos y posesivos <b>concuerdan</b> en género, número y caso: <span class="ru">моя большая деревня</span>.</div>
<div class="note"><b>⚠️ Trampa clásica de examen</b><br><span class="ru">животное</span> (animal) y <span class="ru">насекомое</span> (insecto) significan seres vivos, pero gramaticalmente son <b>INANIMADOS</b>. Su acusativo = nominativo.</div>`},

prep:{n:'Preposicional',ru:'Предложный падеж',em:'📍',html:`
<p>El caso más sencillo. <b>Siempre lleva preposición</b> (в, на, о/об/обо, при).</p>
<h3>Tabla 1 · Sustantivos y adjetivos</h3>
<table><tr><th></th><th>Sustantivo</th><th>Adjetivo</th><th>Ejemplo</th></tr>
<tr><td>Masc.</td><td>cons.+е<br>й→е<br>ь→е</td><td>ый→ом<br>ой→ом<br>ий→ем</td><td>новом доме<br>большом музее<br>хорошем июне</td></tr>
<tr><td>Fem.</td><td>а→е · я→е<br>ь→и · ия→ии</td><td>ая→ой<br>яя→ей</td><td>новой книге<br>родной деревне<br>синей двери<br>старой фамилии</td></tr>
<tr><td>Neutro</td><td>о→е · е→е<br>ие→ии</td><td>ое→ом<br>ее→ем</td><td>новом окне<br>большом море<br>синем здании</td></tr>
<tr><td>Plural</td><td>cons,а,о → ах<br>й,ь,е,я → ях</td><td>ые→ых<br>ие→их</td><td>старых книгах<br>больших морях</td></tr></table>
<div class="exc"><b>Excepciones · el 2º preposicional en -у</b>
<span class="ru">порт → в порту <i>(pero: о порте)</i><br>год → в году <i>(pero: о годе)</i><br>лес → в лесу <i>(pero: о лесе)</i><br>пол → на полу <i>(pero: о поле)</i><br>мост → на мосту <i>(pero: о мосте)</i><br>сад → в саду <i>(pero: о саде)</i><br>угол → в/на углу <i>(pero: об угле)</i><br>шкаф → в/на шкафу <i>(pero: о шкафе)</i><br>аэропорт → в аэропорту</span><br><br>
<b>La clave:</b> con <b>в/на + lugar (Где?)</b> → <b>-у</b> acentuado. Con <b>о + tema (О чём?)</b> → <b>-е</b> normal.<br><br>
<span class="ru">дочь → дочери · мать → матери</span></div>
<div class="exc"><b>Plurales irregulares</b><span class="ru">братья→братьях · друзья→друзьях · сыновья→сыновьях · англичане→англичанах · дочери→дочерях · матери→матерях · дети→детях · люди→людях · отцы→отцах</span></div>
<h3>Tabla 2 · Pronombres</h3>
<table><tr><th>Personales</th><th>Poses. masc./n.</th><th>Poses. fem.</th><th>Poses. plural</th></tr>
<tr><td>(обо) мне<br>(о) тебе<br>(о) нём<br>(о) ней<br>(о) нём<br>(о) нас<br>(о) вас<br>(о) них</td><td>моём / твоём<br>его / её / его<br>нашем / вашем<br>их</td><td>моей / твоей<br>его / её / его<br>нашей / вашей<br>их</td><td>моих / твоих<br>его / её / его<br>наших / ваших<br>их</td></tr></table>
<p class="ru"><b>«этот»:</b> этом (m/n) · этой (f) · этих (pl)</p>
<div class="note"><b>Recuerda</b><br>1. Nunca <b>ы, ю, я</b> tras <span class="ru">г к х ж ч ш щ</span> → <b>и, у, а</b>. Nunca <b>о átona</b> tras <span class="ru">ж ч ш щ ц</span>.<br>2. El plural se forma desde el nominativo <b>SINGULAR</b>.<br>3. <span class="ru">его, её, их</span> son <b>SIEMPRE invariables</b>.<br>4. <b>о → об</b> ante vocal (<span class="ru">об экономике</span>). <b>о → обо</b> ante <span class="ru">мне</span> (<span class="ru">обо мне</span>).</div>
<h3>Funciones</h3>
<div class="fn"><b>1. Lugar</b><span class="q">Где?</span><div class="ex">Я живу в большом красивом городе.</div>
<p style="margin-top:8px">Siempre con <b>на</b>:</p><div class="cols2">
<div class="chip">на уроке</div><div class="chip">на заводе</div><div class="chip">на почте</div><div class="chip">на вокзале</div><div class="chip">на выставке</div><div class="chip">на улице</div><div class="chip">на стене</div><div class="chip">на площади</div><div class="chip">на севере</div><div class="chip">на родине</div><div class="chip">на острове</div><div class="chip">на Земле</div><div class="chip">на работе</div><div class="chip">на этаже</div><div class="chip">на юге</div><div class="chip">на западе</div><div class="chip">на востоке</div><div class="chip">на рынке</div></div></div>
<div class="fn"><b>2. Tiempo</b><span class="q">Когда?</span><div class="ex">Я был в Москве в январе.</div>
<p style="margin-top:8px">Meses + <span class="ru">год, неделя, месяц</span>:</p><div class="cols2">
<div class="chip">в январе · феврале · марте</div><div class="chip">в апреле · мае · июне</div><div class="chip">в июле · августе · сентябре</div><div class="chip">в октябре · ноябре · декабре</div><div class="chip">на этой / прошлой / следующей неделе</div><div class="chip">в этом / прошлом / следующем году</div><div class="chip">в этом / прошлом / следующем месяце</div></div></div>
<div class="fn"><b>3. Tema</b><span class="q">О чём? О ком?</span><div class="ex">Я говорю о новом фильме.</div>
<p style="margin-top:8px">Verbos: <span class="ru">говорить, рассказывать, писать, читать, спрашивать, думать, мечтать, вспоминать, спорить</span></p></div>
<div class="fn"><b>4. Medios de transporte</b><span class="q">На чём?</span><div class="ex">Я еду в университет на автобусе.</div>
<p style="margin-top:8px"><b>Excepciones invariables:</b> <span class="ru">метро, такси</span></p></div>
<div class="fn"><b>5. Instrumentos musicales</b><span class="q">На чём?</span><div class="ex">Я играю на гитаре.</div>
<p style="margin-top:8px"><b>Excepción:</b> <span class="ru">пианино</span> es invariable.</p></div>
<div class="fn"><b>6. Ropa</b><span class="q">В чём?</span><div class="ex">На работе я всегда в галстуке и костюме.</div>
<p style="margin-top:8px"><b>Excepción:</b> <span class="ru">пальто</span> es invariable.</p></div>`},

acc:{n:'Acusativo',ru:'Винительный падеж',em:'🎯',html:`
<p>El caso del <b>objeto directo</b> y de la <b>dirección</b>. La clave maestra: <b>animado vs inanimado</b>.</p>
<h3>Tabla 1 · Sustantivos y adjetivos</h3>
<table><tr><th></th><th>Sustantivo</th><th>Adjetivo</th><th>Ejemplo</th></tr>
<tr><td>M. animado</td><td>cons.+а<br>й→я · ь→я</td><td>ый/ой→ого<br>ий→его</td><td>нового друга<br>большого героя<br>хорошего гостя</td></tr>
<tr><td>M. inanim.</td><td colspan="3"><b>Acusativo = Nominativo</b> → новый дом</td></tr>
<tr><td>Femenino</td><td>а→у · я→ю<br>ь→ь</td><td>ая→ую<br>яя→юю</td><td>новую подругу<br>синюю вишню<br>хорошую обувь</td></tr>
<tr><td>Neutro</td><td colspan="3"><b>Acusativo = Nominativo</b> → большое окно</td></tr>
<tr><td>Pl. animado</td><td>cons.+ов<br>й→ев · ь→ей<br>а→∅ · я→ь</td><td>ые→ых<br>ие→их</td><td>новых клиентов<br>больших героев<br>гостей · подруг · тёть</td></tr>
<tr><td>Pl. inanim.</td><td colspan="3"><b>Acusativo = Nominativo</b> → новые книги</td></tr></table>
<div class="exc"><b>Plurales irregulares (animados)</b><span class="ru">дочери→дочерей · матери→матерей · сыновья→сыновей · друзья→друзей · братья→братьев · дети→детей · люди→людей · сёстры→сестёр · врач→врачей</span></div>
<h3>Tabla 2 · Pronombres</h3>
<table><tr><th>Personales</th><th>Pos. m.anim / m.inanim</th><th>Fem.</th><th>Neutro</th><th>Pl. anim / inanim</th></tr>
<tr><td>меня<br>тебя<br>(н)его<br>(н)её<br>(н)его<br>нас · вас<br>(н)их</td><td>моего / мой<br>твоего / твой<br>его / его<br>её / её<br>нашего / наш<br>вашего / ваш<br>их / их</td><td>мою<br>твою<br>его<br>её<br>его<br>нашу<br>вашу<br>их</td><td>моё<br>твоё<br>его<br>её<br>его<br>наше<br>ваше<br>их</td><td>моих / мои<br>твоих / твои<br>его / его<br>её / её<br>наших / наши<br>ваших / ваши<br>их / их</td></tr></table>
<p class="ru"><b>«этот»:</b> этого (m.anim) · этот (m.inanim) · эту (f) · это (n) · этих (pl.anim) · эти (pl.inanim)</p>
<div class="note"><b>3 reglas críticas</b><br>
1. El plural se forma desde el nominativo <b>SINGULAR</b>.<br>
2. Masculino que acaba en <span class="ru">ж ч ш щ</span> → plural <b>-ей</b>, no -ов: <span class="ru">врач → врачей</span>.<br>
3. Femenino animado plural: quita la -а. Si queda un <b>grupo de consonantes</b>, inserta <b>о</b> o <b>е</b> (е tras ш/ж/ч/щ): <span class="ru">девушка → девушк → девушек</span>; <span class="ru">кошка → кошек</span>; <span class="ru">студентка → студенток</span>.<br>
4. Tras preposición: <span class="ru">его→него, её→неё, их→них</span> (<span class="ru">на него, про неё, за них</span>).</div>
<h3>Funciones</h3>
<div class="fn"><b>1. Objeto directo</b><span class="q">Кого? Что?</span><div class="ex">Вчера я видел моего друга. / Я видел красивый дом.</div>
<p style="margin-top:8px"><span class="ru">зовут</span> rige acusativo: <span class="ru">Меня зовут Наташа. Моего друга зовут Иван.</span></p></div>
<div class="fn"><b>2. Dirección (movimiento)</b><span class="q">Куда?</span><div class="ex">Я иду на интересную выставку.</div>
<p style="margin-top:8px"><b>в/на + Acusativo</b> = movimiento · <b>в/на + Preposicional</b> = sin movimiento.<br><span class="ru">Я работаю на заводе</span> (Prep) ↔ <span class="ru">Я иду на завод</span> (Ac)</p></div>
<div class="fn"><b>3. Días de la semana</b><span class="q">Когда?</span><div class="ex">Я был в Москве в прошлую субботу.</div>
<div class="cols2"><div class="chip">в понедельник</div><div class="chip">во вторник</div><div class="chip">в среду</div><div class="chip">в четверг</div><div class="chip">в пятницу</div><div class="chip">в субботу</div><div class="chip">в воскресенье</div><div class="chip">в выходные</div></div></div>
<div class="fn"><b>4. целый / каждый / весь</b><span class="q">Как долго? Как часто?</span><div class="ex">Она отдыхает каждую неделю. / Она смотрит ТВ целый час.</div>
<div class="cols2"><div class="chip">каждый / целый / весь год</div><div class="chip">каждую / целую / всю неделю</div><div class="chip">каждый / целый / весь день</div></div></div>
<div class="fn"><b>5. Deportes y juegos</b><span class="q">Во что?</span><div class="ex">Дети любят играть в футбол.</div>
<div class="cols2"><div class="chip">в баскетбол</div><div class="chip">в шахматы</div><div class="chip">в карты</div><div class="chip">в теннис</div><div class="chip">в видеоигры</div></div></div>
<div class="fn"><b>6. Preposiciones</b><span class="q">Про что? За что?</span><div class="ex">Он говорит про нашего преподавателя.<br>Спасибо за помощь. / Отец платит за сына.</div></div>`},

dat:{n:'Dativo',ru:'Дательный падеж',em:'🎁',html:`
<p>El caso del <b>objeto indirecto</b>: el destinatario, quien siente, quien tiene edad.</p>
<h3>Tabla 1 · Sustantivos y adjetivos</h3>
<table><tr><th></th><th>Sustantivo</th><th>Adjetivo</th><th>Ejemplo</th></tr>
<tr><td>Masc.</td><td>cons.+у<br>й→ю · ь→ю</td><td>ый/ой→ому<br>ий→ему</td><td>новому другу<br>дорогому чаю<br>русскому царю</td></tr>
<tr><td>Fem.</td><td>а→е · я→е<br>ь→и · ия→ии</td><td>ая→ой<br>яя→ей</td><td>новой подруге<br>родной деревне<br>синей двери<br>старой фамилии</td></tr>
<tr><td>Neutro</td><td>о→у · е→ю<br>ие→ию</td><td>ое→ому<br>ее→ему</td><td>новому окну<br>большому морю<br>синему зданию</td></tr>
<tr><td>Plural</td><td>cons,а,о → ам<br>й,ь,е,я → ям</td><td>ые→ым<br>ие→им</td><td>новым клиентам<br>русским царям<br>хорошим гостям<br>тихим деревням</td></tr></table>
<div class="exc"><b>Formas irregulares</b><span class="ru">мать→матери · дочь→дочери · отец→отцу · друзья→друзьям · братья→братьям · дети→детям · люди→людям · матери→матерям · дочери→дочерям · сыновья→сыновьям · сёстры→сёстрам · отцы→отцам</span></div>
<h3>Tabla 2 · Pronombres</h3>
<table><tr><th>Personales</th><th>Pos. masc./neutro</th><th>Pos. fem.</th><th>Pos. plural</th></tr>
<tr><td>мне<br>тебе<br>(н)ему<br>(н)ей<br>(н)ему<br>нам · вам<br>(н)им</td><td>моему / твоему<br>его / её / его<br>нашему / вашему<br>их</td><td>моей / твоей<br>его / её / его<br>нашей / вашей<br>их</td><td>моим / твоим<br>его / её / его<br>нашим / вашим<br>их</td></tr></table>
<p class="ru"><b>«этот»:</b> этому (m/n) · этой (f) · этим (pl)</p>
<div class="note"><b>Patrones que ahorran memoria</b><br>
· Masculino y neutro tienen <b>las mismas terminaciones</b> en dativo.<br>
· El femenino singular es <b>idéntico al preposicional</b> (книге, деревне, жизни).<br>
· Tras preposición: <span class="ru">ему→нему, ей→ней, им→ним</span> (<span class="ru">по нему, к ней, по ним</span>).</div>
<h3>Funciones</h3>
<div class="fn"><b>1. Objeto indirecto</b><span class="q">Кому? Чему?</span><div class="ex">Я дарю подарок моему брату.</div>
<p style="margin-top:8px">Verbos: <span class="ru">дарить, давать, помогать, говорить, рассказывать, показывать, объяснять, советовать, обещать, разрешать, покупать, звонить, предлагать</span></p></div>
<div class="fn"><b>2. Edad</b><span class="q">Сколько лет + Dat?</span><div class="ex">Моему младшему сыну 12 лет.</div></div>
<div class="fn"><b>3. Gustos con нравиться</b><span class="q">Кому нравится?</span><div class="ex">Нашему дедушке нравится футбол.</div>
<p style="margin-top:8px">⚠️ En español el sujeto es "yo"; en ruso <b>la cosa gustada es el sujeto</b> y la persona va en dativo. <span class="ru">Мне нравятся цветы</span> (plural → нравят<b>ся</b>).</p></div>
<div class="fn"><b>4. Permiso y necesidad</b><span class="q">Кому можно / нельзя / нужно / надо?</span><div class="ex">Этому пациенту нельзя есть сладкое.</div>
<div class="cols2"><div class="chip">Мне нужен зонт <i>(m)</i></div><div class="chip">Мне нужна вода <i>(f)</i></div><div class="chip">Мне нужно посольство <i>(n)</i></div><div class="chip">Мне нужны друзья <i>(pl)</i></div><div class="chip">Мне нужно есть фрукты <i>(infinitivo)</i></div></div>
<p style="margin-top:8px"><b>нужен concuerda con la cosa necesitada</b>, no con la persona.</p></div>
<div class="fn"><b>5. Estado físico / emocional</b><span class="q">Кому?</span><div class="ex">Молодым студентам скучно на уроке.</div>
<div class="cols2"><div class="chip">плохо / хорошо</div><div class="chip">скучно / интересно</div><div class="chip">холодно / жарко</div><div class="chip">весело / грустно</div><div class="chip">трудно / легко</div><div class="chip">больно / страшно</div></div></div>
<div class="fn"><b>6. Preposiciones</b><span class="q">По чему? К кому?</span><div class="ex">Мы гуляем по красивому парку. (Где?)<br>Завтра я иду к зубному врачу. (Куда?)</div>
<p style="margin-top:8px"><b>к</b> = ir a ver a una <b>persona</b> (no un lugar).<br><b>по</b> también en: <span class="ru">Кто вы по профессии? по национальности?</span> y con días/tiempo en plural: <span class="ru">по вечерам, по субботам, по утрам</span>.</p></div>`},

ins:{n:'Instrumental',ru:'Творительный падеж',em:'🔧',html:`
<p>El caso del <b>instrumento</b>, la <b>compañía</b> y la <b>profesión</b>. ⚠️ Como instrumento, <b>NO lleva preposición</b>.</p>
<h3>Tabla 1 · Sustantivos y adjetivos</h3>
<table><tr><th></th><th>Sustantivo</th><th>Adjetivo</th><th>Ejemplo</th></tr>
<tr><td>Masc.</td><td>cons.+ом<br>й→ем · ь→ем</td><td>ый→ым<br>ой→ым/им<br>ий→им</td><td>новым другом<br>дорогим чаем<br>русским царём</td></tr>
<tr><td>Fem.</td><td>а→ой · я→ей<br>ь → +ю</td><td>ая→ой<br>яя→ей</td><td>новой подругой<br>родной деревней<br>синей дверью</td></tr>
<tr><td>Neutro</td><td>о→ом<br>е→ем</td><td>ое→ым<br>ее→им</td><td>новым окном<br>большим морем</td></tr>
<tr><td>Plural</td><td>cons,а,о → ами<br>й,ь,е,я → ями</td><td>ые→ыми<br>ие→ими</td><td>новыми клиентами<br>русскими царями<br>хорошими гостями<br>тихими деревнями</td></tr></table>
<div class="exc"><b>Formas irregulares</b><span class="ru">мать→матерью · дочь→дочерью · отец→отцом · друзья→друзьями · братья→братьями · дети→детьми · люди→людьми · матери→матерями · дочери→дочерьми · сыновья→сыновьями · сёстры→сёстрами · отцы→отцами</span></div>
<h3>Tabla 2 · Pronombres</h3>
<table><tr><th>Personales</th><th>Pos. masc./neutro</th><th>Pos. fem.</th><th>Pos. plural</th></tr>
<tr><td>мной<br>тобой<br>(н)им<br>(н)ей<br>(н)им<br>нами · вами<br>(н)ими</td><td>моим / твоим<br>его / её / его<br>нашим / вашим<br>их</td><td>моей / твоей<br>его / её / его<br>нашей / вашей<br>их</td><td>моими / твоими<br>его / её / его<br>нашими / вашими<br>их</td></tr></table>
<p class="ru"><b>«этот»:</b> этим (m/n) · этой (f) · этими (pl)</p>
<div class="note"><b>Ortografía y la н- epentética</b><br>
· Nunca <b>о átona</b> tras <span class="ru">ш ж ч щ ц</span> → escribe <b>е</b>: <span class="ru">с курицей, с кашей</span> (no курицой/кашой).<br>
· <b>Sin preposición</b>: <span class="ru">Это карандаш. Я им пишу.</span><br>
· <b>Con preposición</b>: <span class="ru">Это студент. Я с ним говорю.</span> → им→ним, ей→ней, ими→ними.</div>
<h3>Funciones</h3>
<div class="fn"><b>1. Instrumento de la acción</b><span class="q">Кем? Чем?</span><div class="ex">Я пишу красным карандашом.</div>
<p style="margin-top:8px">⚠️ <b>La trampa nº1 del instrumental:</b></p>
<div class="cols2"><div class="chip">Я ем суп <b>ложкой</b>.<br><i>uso la cuchara = herramienta → SIN с</i></div><div class="chip">Я иду на кухню <b>с ложкой</b>.<br><i>la llevo conmigo = compañía → CON с</i></div></div></div>
<div class="fn"><b>2. Expresiones temporales</b><span class="q">Когда?</span><div class="ex">Мы были в Москве прошлой весной.</div>
<div class="cols2"><div class="chip">зимой</div><div class="chip">весной</div><div class="chip">летом</div><div class="chip">осенью</div><div class="chip">утром</div><div class="chip">днём</div><div class="chip">вечером</div><div class="chip">ночью</div></div></div>
<div class="fn"><b>3. En lugar de un adverbio (с + Instr)</b><span class="q">Как?</span>
<div class="cols2"><div class="chip">с радостью</div><div class="chip">с грустью</div><div class="chip">с осторожностью</div><div class="chip">с трудом</div><div class="chip">с ужасом</div><div class="chip">с раздражением</div><div class="chip">с удивлением</div><div class="chip">с нетерпением</div><div class="chip">с улыбкой</div><div class="chip">со слезами</div></div></div>
<div class="fn"><b>4. Con ciertos verbos</b>
<div class="cols2"><div class="chip"><b>быть</b> · Он был известным писателем.</div><div class="chip"><b>стать</b> · Она хочет стать балериной.</div><div class="chip"><b>работать</b> · Мой муж работает инженером.</div><div class="chip"><b>заниматься</b> · Мы любим заниматься спортом.</div><div class="chip"><b>интересоваться</b> · Мальчик интересуется физикой.</div><div class="chip"><b>гордиться</b> · Мать гордится сыном.</div><div class="chip"><b>пользоваться</b> · Студенты пользуются словарём.</div></div></div>
<div class="fn"><b>5. Preposiciones</b>
<div class="cols2"><div class="chip"><b>с/со</b> · Я люблю мясо с картошкой.</div><div class="chip"><b>под</b> · Кошка сидит под столом.</div><div class="chip"><b>над</b> · Самолёт летает над городом.</div><div class="chip"><b>перед</b> · Автобус стоит перед театром.</div><div class="chip"><b>за</b> · Очки лежали за креслом.</div><div class="chip"><b>рядом с</b> · Рядом с окном стоит ТВ.</div><div class="chip"><b>вместе с</b> · Я еду вместе с другом.</div><div class="chip"><b>между</b> · Наш дом между парком и аптекой.</div></div>
<p style="margin-top:8px">⚠️ <b>за + Instr</b> = detrás (estático). <b>за + Acus</b> = "a por / a buscar": <span class="ru">Я иду в магазин за свежим хлебом</span> → Instr.</p></div>`},

gen:{n:'Genitivo',ru:'Родительный падеж',em:'🔑',html:`
<p>El caso más complejo y más frecuente: <b>posesión, ausencia, cantidad y números</b>.</p>
<h3>Tabla 1 · Sustantivos y adjetivos</h3>
<table><tr><th></th><th>Sustantivo</th><th>Adjetivo</th><th>Ejemplo</th></tr>
<tr><td>Masc.</td><td>cons.+а<br>й→я · ь→я</td><td>ый/ой→ого<br>ий→его</td><td>нового друга<br>большого героя<br>хорошего гостя</td></tr>
<tr><td>Fem.</td><td>а→ы · я→и<br>ь→и</td><td>ая→ой<br>яя→ей</td><td>новой оперы<br>синей вишни<br>хорошей обуви</td></tr>
<tr><td>Neutro</td><td>о→а · е→я<br>мя→мени</td><td>ое→ого<br>ее→его</td><td>нового окна<br>синего моря<br>хорошего времени</td></tr>
<tr><td>Pl. masc.</td><td>cons.+ов<br>й→ев · ь→ей</td><td>ые→ых<br>ие→их</td><td>новых клиентов<br>больших героев<br>дорогих гостей</td></tr>
<tr><td>Pl. fem.</td><td>а→∅ · я→ь<br>ь→ей</td><td>ые→ых<br>ие→их</td><td>новых подруг<br>дорогих тёть<br>хороших дверей</td></tr>
<tr><td>Pl. neutro</td><td>о→∅ · е→ей<br>мя→мён</td><td>ые→ых<br>ие→их</td><td>вкусных яблок<br>больших морей<br>новых имён</td></tr></table>
<div class="exc"><b>Formas irregulares</b><span class="ru">мать→матери · дочь→дочери · отец→отца · время→времени · деньги→денег · друзья→друзей · братья→братьев · дети→детей · люди→людей · листья→листьев · дочери→дочерей · сёстры→сестёр · матери→матерей · дерево→деревьев · деревни→деревень · врачи→врачей</span></div>
<h3>Tabla 2 · Pronombres</h3>
<table><tr><th>Personales</th><th>Pos. masc./neutro</th><th>Pos. fem.</th><th>Pos. plural</th></tr>
<tr><td>меня<br>тебя<br>(н)его<br>(н)её<br>(н)его<br>нас · вас<br>(н)их</td><td>моего / твоего<br>его / её / его<br>нашего / вашего<br>их</td><td>моей / твоей<br>его / её / его<br>нашей / вашей<br>их</td><td>моих / твоих<br>его / её / его<br>наших / ваших<br>их</td></tr></table>
<p class="ru"><b>«этот»:</b> этого (m/n) · этой (f) · этих (pl)</p>
<div class="note"><b>Recuerda</b><br>
1. El plural se forma desde el nominativo <b>SINGULAR</b>.<br>
2. Femenino plural: quita -а; si queda grupo consonántico inserta <b>о/е</b>: <span class="ru">девушка→девушек</span>.<br>
3. Nunca <b>ы</b> tras <span class="ru">г к х ж ч ш щ</span>: <span class="ru">подруга→подруги</span> (no подругы).<br>
4. Tras preposición: <span class="ru">его→него, её→неё, их→них</span> (<span class="ru">у него, без неё, для них</span>).</div>
<h3>Funciones</h3>
<div class="fn"><b>1. Posesión</b><span class="q">Чей? Чья? Чьё? Чьи?</span><div class="ex">Это машина моего брата.</div>
<p style="margin-top:8px">La pregunta concuerda con <b>la cosa poseída</b>, no con el poseedor.</p></div>
<div class="fn"><b>2. Ausencia</b><span class="q">Кого? Чего?</span><div class="ex">У меня нет красного карандаша.<br>У меня не было друзей. / У меня не будет экзамена.</div>
<p style="margin-top:8px"><b>нет</b> (presente) · <b>не было</b> (pasado) · <b>не будет</b> (futuro)</p></div>
<div class="fn"><b>3. Cantidad</b><span class="q">Сколько?</span>
<div class="cols2"><div class="chip">много</div><div class="chip">мало</div><div class="chip">немного</div><div class="chip">сколько</div><div class="chip">несколько</div><div class="chip">бутылка</div><div class="chip">килограмм</div><div class="chip">литр</div><div class="chip">чашка</div><div class="chip">стакан</div><div class="chip">тарелка</div><div class="chip">пачка</div></div>
<div class="ex">На столе стоит бутылка красного вина.</div></div>
<div class="fn"><b>4. Después de números</b>
<div class="cols2"><div class="chip">Terminan en <b>1</b> → <b>Nominativo</b><br>1 стол, 21 стол</div><div class="chip">Terminan en <b>2,3,4</b> → <b>Gen. SINGULAR</b><br>два стола, три стола, сорок два стола</div><div class="chip">Terminan en <b>5–9, 0</b> → <b>Gen. PLURAL</b><br>пять столов, шестьдесят столов</div></div>
<p style="margin-top:8px">⚠️ Con <b>2,3,4</b> los <b>adjetivos</b> van en <b>genitivo PLURAL</b>: <span class="ru">два новых стола</span>.<br>⚠️ <b>11–14</b> son la excepción: apesar de acabar en 1-4, llevan <b>genitivo plural</b>: <span class="ru">11 мальчиков, 12 яблок, 14 рассказов</span>.</p></div>
<div class="fn"><b>5. Preposiciones</b>
<div class="cols2"><div class="chip"><b>без</b> · Я ем суп без хлеба.</div><div class="chip"><b>для</b> · Подарок для моей бабушки.</div><div class="chip"><b>из</b> · Мы идём из магазина. / Я из России. / стол из дерева.</div><div class="chip"><b>до</b> · До обеда я работаю много.</div><div class="chip"><b>после</b> · После ужина мы пьём чай.</div><div class="chip"><b>у</b> · У моего брата есть дом. / дом у озера.</div><div class="chip"><b>около</b> · Около университета есть завод.</div><div class="chip"><b>от</b> · Я получаю письма от родителей.</div><div class="chip"><b>недалеко от</b> · Мы живём недалеко от станции метро.</div><div class="chip"><b>вокруг</b> · Собака бегает вокруг дома.</div></div></div>`}
,

rev:{n:'Repaso',ru:'Повторение',em:'🔄',html:`
<p><b>Ejercicios de repaso</b> que mezclan <b>todos los casos</b> del nivel: tienes que deducir el caso correcto del contexto (preposición, verbo, función).</p>
<div class="note"><b>Cómo usarlos</b><br>
· Hazlos <b>después</b> de practicar cada caso individual.<br>
· Aquí no se indica qué caso usar: tienes que deducirlo del contexto (preposición, verbo, función).<br>
· Si fallas, vuelve a la teoría del caso correspondiente.<br>
· El último ejercicio es un <b>texto con huecos</b> que integra todo el nivel.</div>`}
};

/* ══════════════════════════════════════════════════════════
   EXAMEN DE TEORÍA · 50 preguntas de concepto
   ══════════════════════════════════════════════════════════ */
const EXAM=P('fill',`
¿Cuántos casos tiene el ruso?|6|5;7;4|Nominativo, genitivo, dativo, acusativo, instrumental y preposicional.
¿Qué caso expresa el SUJETO de la frase?|Nominativo|Acusativo;Preposicional;Dativo|El sujeto siempre va en nominativo: es la forma del diccionario.
¿Qué caso es la forma que encuentras en el diccionario?|Nominativo|Genitivo;Dativo;Instrumental|El nominativo es la forma base de toda palabra.
¿A qué pregunta responde el lugar donde algo ESTÁ (Где?)?|Preposicional|Acusativo;Dativo;Genitivo|Где? = ubicación estática → preposicional con в/на.
¿A qué pregunta responde la dirección HACIA donde algo va (Куда?)?|Acusativo|Preposicional;Dativo;Instrumental|Куда? = movimiento → acusativo con в/на.
"Я иду на завод" — ¿qué caso es "завод"?|Acusativo|Preposicional;Nominativo;Dativo|Hay movimiento (иду) → acusativo. Compáralo con "Я работаю на заводе" (preposicional).
¿Qué preposición usan SIEMPRE "улица", "площадь" y "работа"?|на|в;о;по|на улице, на площади, на работе. Son excepciones fijas que hay que memorizar.
¿Qué caso usan los MESES del año con "в"?|Preposicional|Acusativo;Genitivo;Dativo|в январе, в мае, в декабре → preposicional (Когда?).
¿Qué caso usan los DÍAS de la semana con "в"?|Acusativo|Preposicional;Dativo;Genitivo|в субботу, в пятницу, во вторник → acusativo (Когда?).
¿Qué caso usan las ESTACIONES y "утро/вечер/ночь/день" sin preposición?|Instrumental|Preposicional;Dativo;Genitivo|зимой, летом, утром, ночью → instrumental (Когда?).
"Я говорю о фильме" — ¿qué función del preposicional es?|Tema (О чём?)|Lugar (Где?);Transporte (На чём?);Tiempo (Когда?)|El tema sobre el que se habla/piensa/pregunta va en preposicional con о.
¿Cuándo la preposición "о" se convierte en "об"?|Delante de vocal|Delante de consonante;Siempre en plural;Delante de ж|об экономике, об опере, об актёре.
¿Cuándo "о" se convierte en "обо"?|Delante de "мне"|Delante de "тебе";Delante de "нём";Delante de plural|обо мне. Es la única forma.
"Я играю на гитаре" — ¿qué función del preposicional?|Instrumento musical (На чём?)|Instrumento de acción;Tema;Ropa|Los instrumentos musicales van en PREPOSICIONAL con на, no en instrumental.
¿Qué palabra musical es INVARIABLE en preposicional?|пианино|гитара;скрипка;флейта|пианино no cambia: играю на пианино.
¿Qué medios de transporte son invariables en preposicional?|метро y такси|автобус и поезд;трамвай и корабль;самолёт и велосипед|Son palabras extranjeras invariables: на метро, на такси.
¿Qué prenda de ropa es INVARIABLE?|пальто|костюм;платье;юбка|в пальто (no cambia). También метро, такси, кафе, пианино.
"в лесу" vs "о лесе" — ¿por qué cambian?|Где? usa -у / О чём? usa -е|Es un error del libro;Depende del plural;Depende del acento|Con в/на + lugar → -у acentuado. Con о + tema → -е regular. Igual: в саду/о саде, в шкафу/о шкафе.
¿Desde qué forma se construye el PLURAL de todos los casos oblicuos?|Nominativo SINGULAR|Nominativo plural;Genitivo singular;La raíz del plural|Siempre: город → в городах, студент → студентам.
¿Qué significa que un sustantivo sea ANIMADO en ruso?|Persona o animal|Cualquier ser vivo;Solo personas;Cualquier cosa que se mueve|Todas las personas y animales. Pero ojo: животное y насекомое son gramaticalmente INANIMADOS.
"животное" (animal) — ¿animado o inanimado gramaticalmente?|Inanimado|Animado;Depende del contexto;Solo en plural|Trampa clásica de examen: significa ser vivo pero es gramaticalmente inanimado. Igual насекомое.
En acusativo, ¿qué le pasa a un masculino INANIMADO?|Acusativo = Nominativo|Añade -а;Añade -ов;Cambia a -у|Я вижу стол, Я вижу дом. No cambia nada.
En acusativo, ¿qué le pasa a un masculino ANIMADO?|Añade -а (como el genitivo)|Se queda igual;Añade -у;Añade -ом|Я вижу студента, Я вижу брата.
¿Cómo se forma el acusativo/genitivo plural femenino de "девушка"?|девушек|девушк;девушков;девушки|Quitas -а → девушк → queda grupo consonántico → insertas -е- tras ш.
¿Y el de "студентка"?|студенток|студентек;студентк;студентков|Aquí se inserta -о- porque no hay ш/ж/ч/щ.
¿Qué terminación de plural acusativo lleva "врач"?|врачей|врачов;врачи;врачам|Masculinos en ж/ч/ш/щ → -ей, no -ов.
"Меня зовут Наташа" — ¿en qué caso está "Наташа"?|Nominativo|Acusativo;Dativo;Genitivo|Меня es acusativo (objeto directo), pero el nombre va en NOMINATIVO.
¿Qué caso rige la construcción "зовут"?|Acusativo|Dativo;Nominativo;Genitivo|Моего друга зовут Иван — "a mi amigo le llaman Iván".
¿Qué caso usa "играть в футбол"?|Acusativo|Preposicional;Dativo;Instrumental|Deportes y juegos: играть в + acusativo (Во что?).
¿Qué caso usan "каждый / целый / весь" + tiempo?|Acusativo|Preposicional;Genitivo;Dativo|каждую неделю, целый час, всю неделю.
"Спасибо за помощь" — ¿qué caso rige "за" aquí?|Acusativo|Instrumental;Genitivo;Dativo|за + acus = "por / a cambio de". за + instr = "detrás de".
"Очки лежали за креслом" — ¿qué caso rige "за" aquí?|Instrumental|Acusativo;Genitivo;Preposicional|за + instrumental = posición detrás de algo (estático).
¿Qué caso expresa el OBJETO INDIRECTO (Кому?)?|Dativo|Acusativo;Genitivo;Instrumental|Я дарю подарок брату — el destinatario va en dativo.
¿Qué caso usa la EDAD en ruso?|Dativo|Genitivo;Nominativo;Acusativo|Моему сыну 12 лет. La persona en dativo.
¿Qué caso rige "нравиться"?|Dativo|Acusativo;Nominativo;Instrumental|Мне нравится футбол — literalmente "el fútbol me agrada a mí".
En "Мне нравится футбол", ¿cuál es el SUJETO gramatical?|футбол|мне;No hay sujeto;Я|футбол es el sujeto (nominativo); мне es objeto indirecto (dativo).
¿Con qué concuerda "нужен / нужна / нужно / нужны"?|Con la cosa necesitada|Con la persona;Siempre en masculino;Con el verbo|Мне нужен зонт (m), мне нужна вода (f), мне нужны друзья (pl).
"Мне нужно есть фрукты" — ¿por qué "нужно" y no "нужен"?|Va seguido de infinitivo|Porque фрукты es plural;Porque мне es dativo;Es una excepción|Con infinitivo se usa siempre la forma neutra нужно.
¿Qué preposición de dativo se usa para ir a ver a una PERSONA?|к|в;на;по|Я иду к врачу, к подруге. Para lugares se usa в/на + acusativo.
"Кто вы по профессии?" — ¿qué caso rige "по"?|Dativo|Preposicional;Acusativo;Genitivo|по + dativo. También: по национальности, по телефону, по улице.
¿Qué caso expresa el INSTRUMENTO con el que haces algo?|Instrumental SIN preposición|Instrumental con "с";Acusativo con "с";Preposicional con "на"|Я пишу ручкой. En ruso NO se añade preposición.
"Я ем суп ложкой" vs "Я иду с ложкой" — ¿cuál es la diferencia?|Herramienta vs compañía|Singular vs plural;Presente vs pasado;No hay diferencia|Sin с = instrumento. Con с = lo llevas contigo (compañía).
¿Qué caso rige el verbo "быть" con un sustantivo (profesión)?|Instrumental|Nominativo;Dativo;Acusativo|Он был писателем. Мой муж работает инженером.
¿Qué verbos rigen instrumental además de быть?|стать, работать, заниматься, интересоваться, гордиться, пользоваться|нравиться, помогать, давать;говорить, думать, читать;видеть, любить, знать|Los 7 verbos clave del instrumental.
¿Qué le pasa a "им / ей / ими" tras una preposición?|ним / ней / ними|Se quedan igual;имы / ея / ими;мной / тобой / нами|Я им пишу (sin prep) vs Я с ним говорю (con prep). Igual en genitivo, dativo y acusativo.
¿Por qué se escribe "с курицей" y no "с курицой"?|Nunca о átona tras ц/ш/ж/ч/щ|Es una excepción lexical;Porque es femenino;Porque lleva с|Regla ortográfica: tras ж ч ш щ ц, si la о no es acentuada, se escribe е.
¿Qué letras NUNCA se escriben tras г к х ж ч ш щ?|ы, ю, я|а, у, и;о, е, ь;й, ъ, э|Se escriben и, у, а. Por eso: врачи (no врачы), подруги (no подругы).
¿Qué caso expresa POSESIÓN (Чей?)?|Genitivo|Dativo;Instrumental;Preposicional|Это машина моего брата.
¿Qué caso va después de "нет / не было / не будет"?|Genitivo|Nominativo;Acusativo;Dativo|У меня нет карандаша. La ausencia siempre en genitivo.
Después de un número acabado en 2, 3 o 4, ¿qué caso lleva el sustantivo?|Genitivo SINGULAR|Genitivo plural;Nominativo;Acusativo|два стола, три стола, сорок два стола.
Después de un número acabado en 5–9 o 0, ¿qué caso lleva el sustantivo?|Genitivo PLURAL|Genitivo singular;Nominativo;Dativo|пять столов, шестьдесят столов.
¿Y los ADJETIVOS tras un número acabado en 2, 3, 4?|Genitivo PLURAL|Genitivo singular;Nominativo plural;Nominativo singular|два новых стола — el adjetivo va en genitivo plural aunque el sustantivo sea singular.
"11 мальчиков" — ¿por qué genitivo plural si acaba en 1?|11–14 son excepción|Es un error;Porque мальчик es animado;Porque es plural|Los números 11, 12, 13, 14 llevan siempre genitivo plural.
¿Qué caso llevan "много / мало / несколько / сколько"?|Genitivo|Acusativo;Dativo;Instrumental|много воды, мало времени, сколько друзей.
"Это платье матери" — ¿qué pregunta corresponde?|Чьё?|Чья?;Чей?;Чьи?|La pregunta concuerda con la cosa poseída: платье es neutro → Чьё?
¿Qué significa "у" + genitivo en "У моего брата есть дом"?|Posesión ("mi hermano tiene")|Ubicación ("cerca de");Origen ("desde");Ausencia|Literalmente "junto a mi hermano hay una casa" = mi hermano tiene una casa.
`);

/* ══════════════════════════════════════════════════════════
   A1–A2 · NOMINATIVO (12 ejercicios completos)
   ══════════════════════════════════════════════════════════ */
const A1NOM=[
{t:'Ej 1 · Clasifica por género',k:'sort',cols:['Masculino','Femenino','Neutro'],items:P('sort',`
море|2|-ье → neutro (no femenino aunque parezca).
дочь|1|Femenino en -ь. ¡Ojo con день (m)!
язык|0|Consonante final → masculino.
суп|0|Consonante final → masculino.
врач|0|Consonante final → masculino.
семья|1|-я → femenino.
платье|2|-ье → NEUTRO. Trampa clásica.
собака|1|-а → femenino.
журнал|0|Consonante final → masculino.
метро|2|Extranjera invariable → neutro.
город|0|Consonante final → masculino.
имя|2|-мя → neutro (grupo especial).
здание|2|-ие → neutro.
профессия|1|-ия → femenino.
время|2|-мя → neutro.
стул|0|Consonante final → masculino.
тётя|1|-я → femenino.
окно|2|-о → neutro.
мать|1|Femenino en -ь (excepción a memorizar).
повар|0|Consonante final → masculino.
бабушка|1|-а → femenino (persona femenina).
дверь|1|Femenino en -ь.
дедушка|0|-а pero MASCULINO: es una persona masculina.
соль|1|Femenino en -ь.
герой|0|-й → masculino.
книга|1|-а → femenino.
стол|0|Consonante final → masculino.
музей|0|-й → masculino.
день|0|Masculino en -ь (contraste con ночь, f).
словарь|0|Masculino en -ь.
дядя|0|-я pero MASCULINO: persona masculina.
кошка|1|-а → femenino.
друг|0|Consonante final → masculino.
страна|1|-а → femenino.
чай|0|-й → masculino.
слово|2|-о → neutro.`).items},

{t:'Ej 2 · Elige el plural correcto',k:'pick',items:P('pick',`
подруга → ___|подруги|подругы;друзья|Tras г nunca se escribe ы → и. "друзья" es el plural de друг.
слово → ___|слова|словы;слови|Neutro -о → -а con acento desplazado.
сын → ___|сыновья|сыны;сынья|Plural irregular con sufijo -овь-.
пальто → ___|пальто|пальта;пальты|Palabra extranjera INVARIABLE.
дерево → ___|деревья|дерева;деревы|Plural irregular en -ья.
дядя → ___|дяди|дяды;дядевья|Tras д sí puede ы, pero -я → -и.
брат → ___|братья|браты;брати|Plural irregular en -ья.
сестра → ___|сёстры|сестры;сестри|Irregular: ё y acento en la raíz.
язык → ___|языки|языкы;языка|Tras к → и. Acento al final.
дочь → ___|дочери|дочи;дочерья|Irregular con sufijo -ер-.
имя → ___|имена|ими;имы|-мя → -мена.`).items},

{t:'Ej 3 · ¿Animado o inanimado?',k:'sort',cols:['Animado','Inanimado'],items:P('sort',`
дедушка|0|Persona → animado.
повар|0|Persona → animado.
собака|0|Animal → animado.
животное|1|⚠️ Significa "animal" pero gramaticalmente es INANIMADO.
муха|0|Insecto real (mosca) → animado.
игрушка|1|Objeto → inanimado.
дерево|1|Planta → inanimado.
родители|0|Personas → animado.
президент|0|Persona → animado.
кошка|0|Animal → animado.
насекомое|1|⚠️ Significa "insecto" pero gramaticalmente es INANIMADO.
шкаф|1|Objeto → inanimado.
жук|0|Insecto real (escarabajo) → animado.
интернет|1|Concepto/objeto → inanimado.
крокодил|0|Animal → animado.
почтальон|0|Persona → animado.
человек|0|Persona → animado.
город|1|Objeto/lugar → inanimado.
мышь|0|Animal → animado (aunque también sea "ratón de ordenador").`).items},

{t:'Ej 4 · Escribe el plural',k:'fill',items:P('fill',`
деревня → ___|деревни|деревны;деревня;деревень|-я → -и.
время → ___|времена|времы;временя;времи|-мя → -мена, acento final.
город → ___|города|городы;городов|Irregular: -а acentuado, no -ы.
врач → ___|врачи|врачы;врача;врачей|Tras ч → и. "врачей" es acus/gen plural.
студент → ___|студенты|студента;студенти;студентов|Consonante + ы.
кошка → ___|кошки|кошкы;кошек|Tras к → и. "кошек" es gen/ac plural.
мать → ___|матери|мати;матерей|Irregular con -ер-.
друг → ___|друзья|други;другы;друзей|Irregular. "друзей" es gen/ac plural.
диван → ___|диваны|дивана;дивани;диванов|Regular con -ы.
журналист → ___|журналисты|журналисти;журналиста;журналистов|Regular con -ы.
музей → ___|музеи|музея;музеев|-й → -и.
машина → ___|машины|машини;машина;машин|-а → -ы.
банк → ___|банки|банкы;банка;банков|Tras к → и, acento en la raíz.
фамилия → ___|фамилии|фамилий;фамилия|-ия → -ии.
посольство → ___|посольства|посольствы;посольство;посольств|-о → -а.
тётя → ___|тёти|тёты;тётя;тётей|-я → -и.
словарь → ___|словари|словары;словарей|Masculino -ь → -и acentuado.
карандаш → ___|карандаши|карандашы;карандаша;карандашей|Tras ш → и (nunca ы).
улица → ___|улицы|улиці;улиц|-а → -ы tras ц (aquí sí, la regla de и es tras г к х ж ч ш щ).
ресторан → ___|рестораны|ресторани;ресторана;ресторанов|Regular con -ы.
кафе → ___|кафе|кафы;кафеи|Extranjera INVARIABLE.
дом → ___|дома|домы;домов|Irregular: -а acentuado.`).items},

{t:'Ej 5 · Pronombre personal',k:'fill',items:P('fill',`
Это мой друг. ___ работает в ресторане.|он|она;оно;они|друг es masculino singular → он.
Это новое платье. ___ очень дорогое.|оно|он;она;они|платье es NEUTRO → оно.
___ учусь в университете.|я|ты;он;мы|"учусь" es 1ª persona singular → я.
Где ___ работаешь?|ты|я;вы;он|"работаешь" es 2ª persona singular → ты.
Иван Иванович, кто ___ по национальности?|вы|ты;он;они|Trato formal (nombre+patronímico) → вы.
Это моя подруга Катя. ___ работаем вместе.|мы|я;они;вы|"работаем" es 1ª plural → мы.
Это наши дети. ___ учатся в школе.|они|она;оно;мы|дети es plural → они.
Это моя тетрадь. ___ лежит на столе.|она|он;оно;они|тетрадь es FEMENINO en -ь → она.`).items},

{t:'Ej 6 · Forma el posesivo',k:'fill',items:P('fill',`
(я) платье → ___ платье|моё|моя;мой;мои|платье es neutro → моё.
(мы) квартира → ___ квартира|наша|наш;наше;наши|квартира femenino → наша.
(она) друзья → ___ друзья|её|ей;ней|его/её/их son SIEMPRE invariables.
(они) почта → ___ почта|их|её;его|их invariable, sin н- inicial (no hay preposición).
(ты) упражнение → ___ упражнение|твоё|твоя;твой;твои|упражнение neutro → твоё.
(вы) отчество → ___ отчество|ваше|ваша;ваш;ваши|отчество neutro → ваше.
(я) парк → ___ парк|мой|моя;моё;мои|парк masculino → мой.
(ты) дети → ___ дети|твои|твой;твоё;твоя|дети plural → твои.
(мы) книга → ___ книга|наша|наш;наше;наши|книга femenino → наша.
(он) лампа → ___ лампа|его|ему;ним;её|его invariable, no cambia con el género.
(они) магазин → ___ магазин|их|его;её;них|их invariable. Sin preposición → sin н-.
(вы) газета → ___ газета|ваша|ваше;ваш;ваши|газета femenino → ваша.
(ты) ручка → ___ ручка|твоя|твоё;твой;твои|ручка femenino → твоя.
(он) фильм → ___ фильм|его|ему;ним;мой|его invariable.
(мы) вино → ___ вино|наше|наша;наш;наши|вино neutro → наше.
(она) братья → ___ братья|её|ей;ней;его|её invariable incluso en plural.
(вы) работа → ___ работа|ваша|ваше;ваш;ваши|работа femenino → ваша.
(они) урок → ___ урок|их|его;её;них|их invariable.
(я) школа → ___ школа|моя|мой;моё;мои|школа femenino → моя.
(он) компьютер → ___ компьютер|его|ему;ним;мой|его invariable.
(мы) трамвай → ___ трамвай|наш|наша;наше;наши|трамвай masculino → наш (sin acento).
(ты) зеркало → ___ зеркало|твоё|твоя;твой;твои|зеркало neutro → твоё.`).items},

{t:'Ej 7 · Elige la forma de «этот»',k:'pick',items:P('pick',`
___ семья хорошая.|эта|этот;это;эти|семья femenino singular.
___ дом большой.|этот|эта;это;эти|дом masculino singular.
___ тексты очень интересные.|эти|этот;эта;это|тексты plural.
___ дети ваши?|эти|этот;эта;это|дети plural (¡no es singular!).
___ блюдо русское.|это|этот;эта;эти|блюдо neutro.
___ студент хорошо говорит по-английски.|этот|эта;это;эти|студент masculino.
___ джинсы новые.|эти|этот;эта;это|джинсы siempre plural.
___ машина очень дорогая.|эта|этот;это;эти|машина femenino.
___ женщина не работает здесь.|эта|этот;это;эти|женщина femenino.
___ озеро большое.|это|этот;эта;эти|озеро neutro.`).items},

{t:'Ej 8 · Pon «этот» en la forma correcta',k:'fill',items:P('fill',`
___ гитара новая.|эта|этот;это;эти|гитара femenino.
___ мужчина живёт здесь.|этот|эта;это;эти|⚠️ мужчина termina en -а pero es MASCULINO.
Сколько стоят ___ перчатки?|эти|этот;эта;это|перчатки plural.
___ пиво очень вкусное.|это|этот;эта;эти|пиво neutro.
___ диалоги трудные и скучные.|эти|этот;эта;это|диалоги plural.
Где живёт ___ журналист?|этот|эта;это;эти|журналист masculino.
___ девушка очень красивая.|эта|этот;это;эти|девушка femenino.
___ дерево старое.|это|этот;эта;эти|дерево neutro.
Где работают ___ переводчики?|эти|этот;эта;это|переводчики plural.
___ собака очень умная.|эта|этот;это;эти|собака femenino.
___ язык трудный.|этот|эта;это;эти|язык masculino.`).items},

{t:'Ej 9 · Construye la pregunta',k:'ask',items:P('ask',`
Антон читает журнал. → (persona)|Кто читает журнал?|Что читает журнал?;Какой читает журнал?;Кого читает Антон?|Антон es persona → Кто?
Там лежит книга. → (cosa)|Что там лежит?|Кто там лежит?;Какая там лежит?;Где там лежит?|книга es cosa → Что? (no Какая, porque preguntamos por el sujeto).
Мой родной город — Москва. → (cualidad m.)|Какой твой родной город?|Какая твой родной город?;Кто твой родной город?;Какие твой родной город?|город masculino → Какой?
Это улица Пушкина. → (cualidad f.)|Какая это улица?|Какой это улица?;Какое это улица?;Что это улица?|улица femenino → Какая?
Музыкант играет очень хорошо. → (persona)|Кто играет очень хорошо?|Что играет очень хорошо?;Какой играет очень хорошо?;Как играет музыкант?|Музыкант es persona → Кто?
Это озеро Байкал. → (cualidad n.)|Какое это озеро?|Какая это озеро?;Какой это озеро?;Какие это озеро?|озеро neutro → Какое?
Это русские книги. → (cualidad pl.)|Какие это книги?|Какая это книги?;Какое это книги?;Что это книги?|книги plural → Какие?
Телевизор стоит там. → (cosa)|Что стоит там?|Кто стоит там?;Какой стоит там?;Где стоит там?|Телевизор es inanimado → Что?`).items},

{t:'Ej 10 · Encuentra y corrige el error',k:'fix',items:P('fix',`
мой шарф, моё время, мои сапоги, моя словарь, мой чай|мой словарь|моя словарь;моё словарь;мои словарь|словарь es MASCULINO en -ь → мой.
пианина, дома, моря, сёстры, посольства, преподаватели|пианино|пианина;пианины;пианин|пианино es INVARIABLE.
наши фильмы, наша музыка, наше кухня, наш город|наша кухня|наше кухня;наш кухня;наши кухня|кухня es femenino → наша.
новая ручка, новый дверь, новое пальто, новые туфли|новая дверь|новый дверь;новое дверь;новые дверь|дверь es FEMENINO en -ь → новая.
студенты, заводы, квартиры, подругы, журналы, газеты|подруги|подругы;подруга;подругов|Tras г nunca ы → и.
твоя имя, твоя семья, твоё окно, твой дом, твои друзья|твоё имя|твоя имя;твой имя;твои имя|имя es NEUTRO (-мя) → твоё.
братья, матья, друзья, города, деревья, дочери, сыновья|матери|матья;матьи|El plural de мать es матери (con -ер-).
этот официант, эта зима, это печенье, этот ночь, эти люди|эта ночь|этот ночь;это ночь;эти ночь|ночь es FEMENINO en -ь → эта.
какая машина, какое окно, какой язык, какие профессия|какая профессия|какие профессия;какой профессия;какое профессия|профессия es femenino SINGULAR → какая.
ваш учебник, ваша дедушка, ваше упражение, ваш стол|ваш дедушка|ваша дедушка;ваше дедушка;ваши дедушка|дедушка es MASCULINO aunque acabe en -а.`).items},

{t:'Ej 11 · Concuerda el adjetivo',k:'fill',items:P('fill',`
большой + завод → ___ завод|большой|большая;большое;большие|завод masculino.
большой + книга → ___ книга|большая|большой;большое;большие|книга femenino.
большой + море → ___ море|большое|большой;большая;большие|море neutro.
новый + пальто → ___ пальто|новое|новый;новая;новые|пальто neutro (invariable el sustantivo, no el adjetivo).
новый + гитара → ___ гитара|новая|новый;новое;новые|гитара femenino.
новый + блюда → ___ блюда|новые|новый;новая;новое|блюда plural.
хороший + фильм → ___ фильм|хороший|хорошая;хорошее;хорошие|фильм masculino.
хороший + песня → ___ песня|хорошая|хороший;хорошее;хорошие|песня femenino.
хороший + люди → ___ люди|хорошие|хороший;хорошая;хорошее|люди plural.
дорогой + шапка → ___ шапка|дорогая|дорогой;дорогое;дорогие|шапка femenino, ой→ая con acento desplazado.
дорогой + вино → ___ вино|дорогое|дорогой;дорогая;дорогие|вино neutro.
дорогой + сапоги → ___ сапоги|дорогие|дорогой;дорогая;дорогое|сапоги plural.
маленький + окно → ___ окно|маленькое|маленький;маленькая;маленькие|окно neutro.
маленький + кошка → ___ кошка|маленькая|маленький;маленькое;маленькие|кошка femenino.
маленький + дети → ___ дети|маленькие|маленький;маленькая;маленькое|дети plural.
плохой + парк → ___ парк|плохой|плохая;плохое;плохие|парк masculino.
плохой + машина → ___ машина|плохая|плохой;плохое;плохие|машина femenino.
плохой + дни → ___ дни|плохие|плохой;плохая;плохое|дни plural.
короткий + урок → ___ урок|короткий|короткая;короткое;короткие|урок masculino.
короткий + ночь → ___ ночь|короткая|короткий;короткое;короткие|ночь FEMENINO en -ь.
короткий + слова → ___ слова|короткие|короткий;короткая;короткое|слова plural.
бедный + страна → ___ страна|бедная|бедный;бедное;бедные|страна femenino.
бедный + студенты → ___ студенты|бедные|бедный;бедная;бедное|студенты plural.
бедный + сын → ___ сын|бедный|бедная;бедное;бедные|сын masculino.
вкусный + салаты → ___ салаты|вкусные|вкусный;вкусная;вкусное|салаты plural.
вкусный + еда → ___ еда|вкусная|вкусный;вкусное;вкусные|еда femenino.
вкусный + печенье → ___ печенье|вкусное|вкусный;вкусная;вкусные|печенье neutro.
красивый + юбка → ___ юбка|красивая|красивый;красивое;красивые|юбка femenino.
красивый + улицы → ___ улицы|красивые|красивый;красивая;красивое|улицы plural.
красивый + лицо → ___ лицо|красивое|красивый;красивая;красивые|лицо neutro.
умный + собака → ___ собака|умная|умный;умное;умные|собака femenino.
умный + мальчик → ___ мальчик|умный|умная;умное;умные|мальчик masculino.
умный + братья → ___ братья|умные|умный;умная;умное|братья plural.
старый + дом → ___ дом|старый|старая;старое;старые|дом masculino.
старый + магазины → ___ магазины|старые|старый;старая;старое|магазины plural.
старый + скрипка → ___ скрипка|старая|старый;старое;старые|скрипка femenino.`).items},

{t:'Ej 12 · Combina posesivo + adjetivo + sustantivo',k:'fill',items:P('fill',`
мой + родной + деревня → ___|моя родная деревня|мой родной деревня;моё родное деревня;мои родные деревня|деревня femenino → todo en femenino.
твой + скучный + друг → ___|твой скучный друг|твоя скучная друг;твоё скучное друг;твои скучные друг|друг masculino → todo en masculino.
наш + богатый + театр → ___|наш богатый театр|наша богатая театр;наше богатое театр;наши богатые театр|театр masculino.
ваш + большой + упражнение → ___|ваше большое упражнение|ваш большой упражнение;ваша большая упражнение;ваши большие упражнение|упражнение neutro.
его + интересный + история → ___|его интересная история|его интересный история;его интересное история;её интересная история|его es invariable, pero el adjetivo concuerda con история (f).
её + русский + песня → ___|её русская песня|её русский песня;её русское песня;его русская песня|её invariable; песня femenino → русская.
их + длинный + урок → ___|их длинный урок|их длинная урок;их длинное урок;их длинные урок|их invariable; урок masculino → длинный.`).items}
];

/* ══════════════════════════════════════════════════════════
   A1–A2 · PREPOSICIONAL (16 ejercicios completos)
   ══════════════════════════════════════════════════════════ */
const A1PREP=[
{t:'Ej 1 · Sustantivos masculinos',k:'fill',items:P('fill',`
Я живу в ___ (город).|городе|город;городу;городом|Lugar (Где?) con в → consonante + е.
Мы гуляем в ___ (парк).|парке|парк;парку;парком|Lugar → -е. "парку" es dativo.
Гид работает в ___ (музей).|музее|музей;музею;музеем|-й → -е (музе-е, doble е).
Ты живёшь в ___ (Лондон)?|Лондоне|Лондон;Лондону;Лондоном|Ciudad masculina → -е.
Моя подруга учится в ___ (университет).|университете|университет;университету;университетом|Lugar → -е.
Люди отдыхают на ___ (пляж).|пляже|пляж;пляжу;пляжом|⚠️ Tras ж se escribe е, nunca о átona.
Официант работает в ___ (ресторан).|ресторане|ресторан;ресторану;рестораном|Lugar → -е.
Я смотрю слово в ___ (словарь).|словаре|словарь;словарю;словарём|Masculino -ь → -е acentuado.
Кошка спит на ___ (диван).|диване|диван;дивану;диваном|Superficie con на → -е.
Продавец работает в ___ (магазин).|магазине|магазин;магазину;магазином|Lugar → -е.`).items},

{t:'Ej 2 · Femeninos y neutros',k:'fill',items:P('fill',`
Мы работаем в ___ (фирма).|фирме|фирма;фирму;фирмой|-а → -е.
Вчера я был в ___ (библиотека).|библиотеке|библиотека;библиотеку;библиотекой|-а → -е.
Врач работает в ___ (больница).|больнице|больница;больницу;больницей|⚠️ Tras ц se escribe е, no ы.
Они живут в ___ (Россия).|России|Россие;Россию;Россией|⚠️ -ия → -ии (¡no -ие!). Trampa nº1.
В ___ (море) есть рыба.|море|мори;морю;морем|Neutro -е → -е (no cambia).
Я завтракаю на ___ (кухня).|кухне|кухня;кухню;кухней|-я → -е.
Он отдыхает в ___ (Испания).|Испании|Испание;Испанию;Испанией|-ия → -ии.
Твой брат живёт в ___ (Москва)?|Москве|Москва;Москву;Москвой|-а → -е con acento desplazado.
В ___ (упражнение) есть новое слово.|упражнении|упражнение;упражненью;упражнением|⚠️ -ие → -ии.
Моя бабушка живёт в ___ (деревня).|деревне|деревня;деревню;деревней|-я → -е.`).items},

{t:'Ej 3 · ¿в o на?',k:'pick',items:P('pick',`
Я покупаю хлеб ___ рынке.|на|в|рынок siempre con на: на рынке.
Повар работает ___ ресторане.|в|на|ресторан = espacio cerrado → в.
Нож лежит ___ столе.|на|в|Superficie → на.
Инженер работает ___ заводе.|на|в|⚠️ Excepción fija: SIEMPRE на заводе.
Мои родители живут ___ деревне.|в|на|деревня → в.
Люди гуляют ___ парке.|в|на|парк → в.
Дети играют ___ улице.|на|в|⚠️ Excepción fija: SIEMPRE на улице.
___ площади есть театр.|На|В|⚠️ Excepción fija: SIEMPRE на площади.
Посол работает ___ посольстве.|в|на|посольство → в.
Почтальон работает ___ почте.|на|в|⚠️ Excepción fija: SIEMPRE на почте.`).items},

{t:'Ej 4 · Meses (Cuando?)',k:'fill',items:P('fill',`
Она была в России в ___ (апрель).|апреле|апрель;апрелю;апрелем|Mes con в → preposicional -е (masculino -ь).
Я не работал в ___ (январь).|январе|январь;январю;январём|-ь → -е acentuado.
В ___ (июль) всегда хорошая погода.|июле|июль;июлю;июлем|-ь → -е.
Мы были в Москве в ___ (декабрь).|декабре|декабрь;декабрю;декабрём|-ь → -е.
Ты работаешь в ___ (август)?|августе|август;августу;августом|Consonante + е.
Мы учимся в ___ (февраль).|феврале|февраль;февралю;февралём|-ь → -е.
В ___ (май) я отдыхаю.|мае|май;маю;маем|⚠️ -й → -е con acento en la raíz: мае.
Они были в Германии в ___ (март).|марте|март;марту;мартом|Consonante + е, acento марте.
В ___ (ноябрь) был экзамен.|ноябре|ноябрь;ноябрю;ноябрём|-ь → -е.
Я хочу работать в ___ (сентябрь).|сентябре|сентябрь;сентябрю;сентябрём|-ь → -е.`).items},

{t:'Ej 5 · Tema (О чём?)',k:'fill',items:P('fill',`
Журналист пишет о ___ (политика).|политике|политика;политику;политикой|-а → -е.
Он говорит о ___ (работа).|работе|работа;работу;работой|-а → -е.
Я думаю об ___ (экзамен).|экзамене|экзамен;экзамену;экзаменом|Consonante + е. "об" porque empieza por vocal.
Студент спрашивает об ___ (упражнение).|упражнении|упражнение;упражненью;упражнением|-ие → -ии.
Дедушка думает о ___ (жизнь).|жизни|жизнь;жизнью;жизне|⚠️ Femenino en -ь → -и (no -е).
Преподаватель рассказывает о ___ (культура).|культуре|культура;культуру;культурой|-а → -е.
Он думает об ___ (отпуск).|отпуске|отпуск;отпуску;отпуском|Consonante + е.
Девушка спрашивает о ___ (друг).|друге|друг;другу;другом|⚠️ г→з en la raíz: друге.
Мы говорим о ___ (книга).|книге|книга;книгу;книгой|⚠️ г→з: книге.
Она часто думает о ___ (Россия).|России|Россие;Россию;Россией|-ия → -ии.`).items},

{t:'Ej 6 · Elige la forma correcta',k:'pick',items:P('pick',`
Мы гуляем в ___ (лес).|лесу|лесе|⚠️ в + lugar (Где?) → 2º preposicional en -у. "о лесе" sí sería -е.
Футболка лежит в ___ (шкаф).|шкафу|шкафе|в + lugar → шкафу. Pero: о шкафе.
Отец спрашивает о ___ (дочь).|дочери|доче;дочи|дочь es irregular: дочери en prep/dat/gen.
Туристы гуляют на ___ (площадь).|площади|площаде|площадь es FEMENINO en -ь → -и.
Телевизор стоит в ___ (угол).|углу|угле;уголе|в + lugar → углу. Pero: об угле.
Мы смотрим слова в ___ (словарь).|словаре|словари;словарём|словарь es MASCULINO → -е (no -и).
Раньше он жил в ___ (Италия).|Италии|Италие|-ия → -ии.
Сын часто думает о ___ (мать).|матери|мате;мати|мать es irregular: матери.
Собака спит на ___ (пол).|полу|поле;поли|на + superficie → полу. Pero: о поле (sobre el campo).
Дядя отдыхает в ___ (сад).|саду|саде;сади|в + lugar → саду. Pero: о саде.`).items},

{t:'Ej 7 · Transporte e instrumentos',k:'fill',items:P('fill',`
Девушка едет на ___ (машина).|машине|машина;машину;машиной|Transporte (На чём?) → preposicional -е.
Мы едем на ___ (трамвай).|трамвае|трамвай;трамваю;трамваем|-й → -е.
Мой сын хорошо играет на ___ (гитара).|гитаре|гитара;гитару;гитарой|Instrumento musical → PREPOSICIONAL con на.
Вы едете на ___ (автобус)?|автобусе|автобус;автобусу;автобусом|Transporte → -е.
Музыкант играет на ___ (скрипка).|скрипке|скрипка;скрипку;скрипкой|Instrumento → -е.
Я хочу играть на ___ (флейта).|флейте|флейта;флейту;флейтой|-а → -е.
Они едут на ___ (метро).|метро|метре;метрое;метром|⚠️ метро es INVARIABLE.
Мальчик едет на ___ (велосипед).|велосипеде|велосипед;велосипеду;велосипедом|Transporte → -е.
Наш отец играет на ___ (пианино).|пианино|пианине;пианину;пианином|⚠️ пианино es INVARIABLE.
Я еду на ___ (поезд).|поезде|поезд;поезду;поездом|⚠️ Acento fijo: поезде (no поезде).`).items},

{t:'Ej 8 · Pronombres personales',k:'fill',items:P('fill',`
Это моя жена. Я часто думаю о ___ (она).|ней|ей;неё|Preposicional de она = ней (con о ya hay preposición).
Что ты думаешь обо ___ (я)?|мне|меня;мной|Preposicional de я = мне. "обо" es obligatorio ante мне.
Этот мужчина спрашивал о ___ (ты).|тебе|тебя;тобой|Preposicional de ты = тебе.
Это умные собаки. Я читала о ___ (они).|них|им;ними|Preposicional de они = них (tras preposición).
Я ничего не знаю о ___ (он).|нём|его;ним;нем|Preposicional de он = нём (con н- tras preposición).
Вы говорите о ___ (мы)?|нас|нам;нами|Preposicional de мы = нас.
Я часто думаю о ___ (ты)!|тебе|тебя;тобой|Preposicional = тебе.
Мы всё знаем о ___ (вы).|вас|вам;вами|Preposicional de вы = вас.
Это его подруга. Он всегда говорит о ___ (она).|ней|ей;неё|ней tras preposición.
Что ты знаешь о ___ (они)?|них|им;ними|них tras preposición.`).items},

{t:'Ej 9 · Preposicional plural',k:'fill',items:P('fill',`
город → в ___|городах|городох;городам;городов|Plural desde nominativo SINGULAR: город + ах.
страна → в ___|странах|странахь|страна + ах, acento se desplaza: странах.
деревня → в ___|деревнях|деревням;деревень|-я → -ях, acento al final.
школа → в ___|школах|школахь;школам;школ|Consonante base + ах.
концерт → на ___|концертах|концертов;концертам;концертахь|+ ах.
магазин → в ___|магазинах|магазинов;магазинам;магазинахь|+ ах.
словарь → в ___|словарях|словарям;словарей|Masculino -ь → -ях.
сын → о ___|сыновьях|сынах;сыновьям;сыновей|⚠️ Irregular: mantiene el -овь- del plural.
мужчина → о ___|мужчинах|мужчинахь;мужчинам;мужчин|-а → -ах.
ресторан → в ___|ресторанах|ресторанов;ресторанам;ресторанахь|+ ах.
комната → в ___|комнатах|комнатахь;комнатам;комнат|+ ах.
тетрадь → в ___|тетрадях|тетрадах;тетрадям;тетрадей|Femenino -ь → -ях.
друг → о ___|друзьях|другах;друзьям;друзей|⚠️ Irregular: друзья → друзьях.
окно → в ___|окнах|окнам;окон|+ ах, acento окнах.
зима → о ___|зимах|зимам;зим|+ ах, acento зимах.
зеркало → в ___|зеркалах|зеркалам;зеркал|+ ах, acento al final.
тарелка → на ___|тарелках|тарелкахь;тарелкам;тарелок|+ ах.
лес → в ___|лесах|лесам;лесов|⚠️ En PLURAL es regular: лесах (el -у solo es singular).
урок → на ___|уроках|уроков;урокам;урокахь|+ ах.
тётя → о ___|тётях|тётяхь;тётям;тёть|-я → -ях.`).items},

{t:'Ej 10 · Plural en contexto',k:'fill',items:P('fill',`
Люди живут в ___ (города).|городах|городам;городов;городами|Lugar plural → -ах.
Студенты учатся в ___ (университеты).|университетах|университетов;университетам;университетами|+ ах.
Ветеринар читает о ___ (кошки).|кошках|кошек;кошкам;кошками|Tema plural → -ах.
Учитель рассказывает о ___ (писатели).|писателях|писателей;писателям;писателями|⚠️ -ь → -ях: писателях.
Мальчик думает об ___ (игрушки).|игрушках|игрушек;игрушкам;игрушками|+ ах.
Мы занимаемся спортом в ___ (спортклубы).|спортклубах|спортклубов;спортклубам;спортклубами|+ ах.
Повар готовит в ___ (рестораны).|ресторанах|ресторанов;ресторанам;ресторанами|+ ах.
Мы говорим о ___ (братья).|братьях|братьев;братьям;братьями|⚠️ Irregular: братья → братьях.
Бабушка спрашивает о ___ (внуки).|внуках|внуков;внукам;внуками|⚠️ Tras к → ах, y acento внуках.
Дети гуляют в ___ (парки).|парках|парков;паркам;парками|+ ах.`).items},

{t:'Ej 11 · Ingeniería inversa → nominativo singular',k:'fill',items:P('fill',`
в спальнях → ___|спальня|спальни;спальн;спальнье|-ях → -я (femenino).
на спектаклях → ___|спектакль|спектакля;спектакльь|-ях → -ь (masculino).
в шкафах → ___|шкаф|шкафа;шкафов|Quitas -ах.
на улицах → ___|улица|улицы;улиц;улице|Quitas -ах → -а.
в журналах → ___|журнал|журналы;журнала;журналов|Quitas -ах.
на кроватях → ___|кровать|кроватя;кровати;кроватей|Femenino en -ь → -ях.
в креслах → ___|кресло|кресла;кресл;кресле|Neutro -о → -ах.
на скрипках → ___|скрипка|скрипки;скрипк;скрипке|-а → -ах.
в телефонах → ___|телефон|телефоны;телефона;телефонов|Quitas -ах.
в песнях → ___|песня|песни;песнь;песне|-ях → -я.
о матерях → ___|мать|матери;матеря;матерей|⚠️ Irregular: матерях viene de мать.
об актёрах → ___|актёр|актёра;актёры;актёров|Quitas -ах.
о картинах → ___|картина|картины;картин;картине|Quitas -ах.
о людях → ___|человек|люди;людей;людям|⚠️ людях es el plural de ЧЕЛОВЕК, no de "люди".
о дочерях → ___|дочь|дочери;дочеря;дочерей|⚠️ Irregular: дочерях viene de дочь.
о ночах → ___|ночь|ночи;ночей;ночам|Femenino -ь → -ах (no -ях).
о сёстрах → ___|сестра|сёстры;сестёр;сёстрам|⚠️ Irregular: сёстры → сёстрах, de сестра.
о блюдах → ___|блюдо|блюда;блюд;блюде|Neutro -о → -ах.
о морях → ___|море|моря;морей;морям|Neutro -е → -ях.
о зданиях → ___|здание|здании;зданий;зданиям|⚠️ -ие → -иях en plural.`).items},

{t:'Ej 12 · Construye la pregunta',k:'ask',items:P('ask',`
Я читаю книгу об экономике.|О чём ты читаешь книгу?|Где ты читаешь книгу?;На чём ты читаешь книгу?;Когда ты читаешь книгу?|Tema con о → О чём?
Девочка едет на велосипеде.|На чём едет девочка?|Где едет девочка?;О чём едет девочка?;Куда едет девочка?|Transporte → На чём?
Мы работаем в посольстве.|Где вы работаете?|О чём вы работаете?;На чём вы работаете?;Когда вы работаете?|Lugar con в → Где?
Музыкант играет на пианино.|На чём играет музыкант?|Где играет музыкант?;О чём играет музыкант?;Когда играет музыкант?|Instrumento musical → На чём?
Я был в России в октябре.|Когда ты был в России?|Где ты был в России?;О чём ты был в России?;На чём ты был в России?|Mes → Когда?
Дети говорят о родителях.|О ком говорят дети?|О чём говорят дети?;Где говорят дети?;На чём говорят дети?|⚠️ родители son PERSONAS → О ком? (no О чём?)
Мы едем в театр на метро.|На чём мы едем в театр?|Где мы едем в театр?;Куда мы едем в театр?;О чём мы едем в театр?|Transporte → На чём?
В январе они не работают.|Когда они не работают?|Где они не работают?;О чём они не работают?;На чём они не работают?|Mes → Когда?
Директор думает о работе.|О чём думает директор?|Где думает директор?;На чём думает директор?;Когда думает директор?|Tema (aunque "работа" también sea lugar, aquí о → tema).
Я хочу играть на гитаре.|На чём ты хочешь играть?|Где ты хочешь играть?;О чём ты хочешь играть?;Когда ты хочешь играть?|Instrumento musical → На чём?`).items},

{t:'Ej 13 · Formas de pronombres',k:'fill',items:P('fill',`
я → ___|мне|меня;мной|Preposicional de я.
мой → ___|моём|моей;моих;моего|Masculino/neutro → моём.
наш → ___|нашем|нашей;наших;нашего|Masculino → нашем.
его → ___|его|нему;ним|⚠️ его es SIEMPRE invariable.
он → ___|нём|его;ним;нем|Tras preposición → нём.
ваша → ___|вашей|вашем;ваших;вашу|Femenino → вашей.
её → ___|её|ней;ей|⚠️ её posesivo es SIEMPRE invariable.
наши → ___|наших|нашим;нашими;нашего|Plural → наших.
моя → ___|моей|моём;моих;мою|Femenino → моей.
ты → ___|тебе|тебя;тобой|Preposicional de ты.
их → ___|их|ним;ними|⚠️ их es SIEMPRE invariable.
моё → ___|моём|моей;моих;моего|Neutro → моём (igual que masculino).
твои → ___|твоих|твоим;твоими;твоего|Plural → твоих.
ваше → ___|вашем|вашей;ваших;вашего|Neutro → вашем.
мои → ___|моих|моим;моими;моего|Plural → моих.
они → ___|них|им;ними|Tras preposición → них.
твоя → ___|твоей|твоём;твоих;твою|Femenino → твоей.
вы → ___|вас|вам;вами|Preposicional de вы.
твоё → ___|твоём|твоей;твоих;твоего|Neutro → твоём.
она → ___|ней|ей;неё|Tras preposición → ней.`).items},

{t:'Ej 14 · Posesivo + sustantivo (masc./neutro)',k:'fill',items:P('fill',`
В ___ (мой город) есть театр.|моём городе|мой город;моей городе;моих городах|город masculino singular → моём + -е.
Он живёт в ___ (твой дом)?|твоём доме|твой дом;твоей доме;твоих домах|дом masculino → твоём + -е.
Я думаю о ___ (наш преподаватель).|нашем преподавателе|наш преподаватель;нашей преподавателе;наших преподавателях|Masculino → нашем + -е.
Она читает об ___ (их президент).|их президенте|них президенте;их президента|⚠️ их es invariable, NO lleva н- (solo los personales la llevan).
Бабушка рассказывает о ___ (её внук).|её внуке|ей внуке;неё внуке;её внука|её invariable.
Можно играть на ___ (твоё пианино)?|твоём пианино|твой пианино;твоей пианино;твоём пианине|⚠️ El posesivo SÍ declina; пианино NO.
Журналист пишет о ___ (наш дедушка).|нашем дедушке|нашей дедушке;наш дедушка;наших дедушках|⚠️ дедушка es MASCULINO → нашем, aunque el sustantivo lleve -е.
В ___ (его магазин) есть хлеб и молоко.|его магазине|его магазина;нему магазине;его магазину|его invariable.
В ___ (ваш театр) был интересный спектакль.|вашем театре|ваш театр;вашей театре;ваших театрах|театр masculino → вашем.
Он едет на ___ (мой велосипед).|моём велосипеде|мой велосипед;моей велосипеде;моим велосипедом|Transporte → preposicional, no instrumental.`).items},

{t:'Ej 15 · Posesivo + sustantivo (femenino)',k:'fill',items:P('fill',`
В ___ (наша страна) есть большие города.|нашей стране|нашем стране;наша страна;наших странах|страна femenino → нашей + -е.
Я часто думаю о ___ (моя подруга).|моей подруге|моём подруге;моя подруга;моих подругах|Femenino → моей + -е.
Мы едем на ___ (твоя машина).|твоей машине|твоём машине;твоя машина;твоих машинах|Transporte femenino → preposicional.
Почему ты играешь на ___ (его скрипка)?|его скрипке|его скрипки;нему скрипке;его скрипкой|его invariable + скрипке.
На ___ (ваша улица) есть новая аптека.|вашей улице|вашем улице;ваша улица;ваших улицах|Femenino → вашей.
В ___ (её комната) спит собака.|её комнате|ей комнате;неё комнате;её комнату|её invariable.
Книга лежит в ___ (твоя сумка).|твоей сумке|твоём сумке;твоя сумка;твоей сумки|Femenino → -е (сумке, г→з).
Я ничего не знаю об ___ (их мать).|их матери|них матери;их мать;их матерях|⚠️ мать irregular → матери; их invariable.
В ___ (ваша песня) есть трудные слова.|вашей песне|вашем песне;ваша песня;ваших песнях|Femenino → вашей + -е.
Дедушка рассказывает о ___ (его деревня).|его деревне|его деревни;нему деревне;его деревню|его invariable + деревне.`).items},

{t:'Ej 16 · Posesivo + sustantivo (plural)',k:'fill',items:P('fill',`
На ___ (наши уроки) студенты читают тексты.|наших уроках|нашим уроках;наши уроки;нашими уроками|Plural preposicional → наших + -ах.
Музыкант играет на ___ (мои инструменты).|моих инструментах|моим инструментах;мои инструменты;моими инструментами|Plural → моих + -ах.
В ___ (твои упражнения) есть ошибки.|твоих упражнениях|твоим упражнениях;твои упражнения;твоими упражнениями|Plural → твоих + -ях.
Он не любит говорить о ___ (его проблемы).|его проблемах|его проблемы;их проблемах;его проблемами|его invariable + -ах.
В ___ (наши квартиры) есть мебель.|наших квартирах|нашим квартирах;наши квартиры;нашими квартирами|Plural → наших + -ах.
Она спрашивает о ___ (её братья).|её братьях|ей братьях;её братьев;её братьями|⚠️ братья → братьях (irregular).
В ___ (ваши компьютеры) есть вирус.|ваших компьютерах|вашим компьютерах;ваши компьютеры;вашими компьютерами|Plural → ваших + -ах.
Я думаю об ___ (их слова).|их словах|них словах;их слов;их словами|их invariable (sin н-) + словах.
Что ты знаешь о ___ (мои дети)?|моих детях|моим детях;мои детей;моими детьми|⚠️ дети → детях (irregular).
Эти люди работают в ___ (наши рестораны).|наших ресторанах|нашим ресторанах;наши рестораны;нашими ресторанами|Plural → наших + -ах.`).items}
];

const A1ACC=[
{t:'Ej 1 · Objeto directo (femenino e inanimado)',k:'fill',items:P('fill',`
Отец читает ___ (газета).|газету|газета;газеты;газете|Femenino -а → -у. Objeto directo: Что?
Мы смотрим ___ (телевизор).|телевизор|телевизора;телевизору;телевизоре|Masc. inanimado: Acusativo = Nominativo.
Девушка слушает ___ (музыка).|музыку|музыка;музыки;музыке|Femenino -а → -у.
Я делаю ___ (упражнение).|упражнение|упражнения;упражнению;упражнении|Neutro -ие: Acusativo = Nominativo.
Студенты читают ___ (книга).|книгу|книга;книги;книге|Femenino -а → -у.
Я покупаю ___ (молоко).|молоко|молока;молоку;молоке|Neutro -о: Acusativo = Nominativo.
Наш сын не любит ___ (рыба).|рыбу|рыба;рыбы;рыбе|Femenino -а → -у.
Он смотрит ___ (фильм).|фильм|фильма;фильму;фильме|Masc. inanimado: Acusativo = Nominativo.
Писатель пишет ___ (рассказ).|рассказ|рассказа;рассказу;рассказе|Masc. inanimado: Acusativo = Nominativo.
Я люблю ___ (курица).|курицу|курица;курицы;курице|Femenino -а → -у.`).items},

{t:'Ej 2 · Animado (persona o animal)',k:'fill',items:P('fill',`
Я люблю ___ (брат).|брата|брат;брату;брате|Masc. animado: cons.+а (como genitivo).
Студенты слушают ___ (преподаватель).|преподавателя|преподаватель;преподавателю;преподавателе|Masc. animado: cons.+я.
Мы ждём ___ (друг).|друга|друг;другу;друге|Masc. animado: cons.+а. ⚠️ г→з en la raíz.
Он знает ___ (писатель).|писателя|писатель;писателю;писателе|Masc. animado -ь → я.
Она любит ___ (дедушка).|дедушку|дедушка;дедушки;дедушке|Masc. en -а (como fem.): -у.
Преподаватель спрашивает ___ (студент).|студента|студент;студенту;студенте|Masc. animado: cons.+а.
Я знаю ___ (актёр).|актёра|актёр;актёру;актёре|Masc. animado: cons.+а.
Мы любим ___ (дядя).|дядю|дядя;дяди;дяде|Masc. animado -я → ю.
Она ждёт ___ (муж).|мужа|муж;мужу;муже|Masc. animado: cons.+а. ⚠️ ж→ж.
Ты знаешь ___ (переводчик)?|переводчика|переводчик;переводчику;переводчике|Masc. animado: cons.+а.`).items},

{t:'Ej 3 · Dirección (movimiento)',k:'fill',items:P('fill',`
Завтра я иду на ___ (выставка).|выставку|выставка;выставки;выставке|Movimiento (Куда?) + на → acusativo -у.
Когда ты идёшь на ___ (работа)?|работу|работа;работы;работе|Movimiento → acusativo -у.
Туристы идут в ___ (музей).|музей|музея;музею;музее|Masc. inanimado: Ac = Nom.
Бизнесмен едет в ___ (Москва).|Москву|Москва;Москвы;Москве|Femenino -а → -у, acento final.
Когда вы едете в ___ (Россия)?|Россию|Россия;России;Россие|-ия → -ию (trampa: no -ие).
В субботу мы идём в ___ (театр).|театр|театра;театру;театре|Masc. inanimado: Ac = Nom.
Инженер идёт на ___ (фабрика).|фабрику|фабрика;фабрики;фабрике|Movimiento → acusativo -у.
В выходные мы едем в ___ (деревня).|деревню|деревня;деревни;деревне|Femenino -я → -ю.
Врач идёт в ___ (больница).|больницу|больница;больницы;больнице|Femenino -а → -у. Tras ц → у (no ы).
Летом они едут на ___ (море).|море|моря;морю|Neutro: Ac = Nom.`).items},

{t:'Ej 4 · Días de la semana y deportes',k:'fill',items:P('fill',`
Я встаю рано в ___ (пятница).|пятницу|пятница;пятницы;пятнице|Día de la semana → acusativo (Когда?). -а → -у.
Они занимаются спортом в ___ (понедельник).|понедельник|понедельника;понедельнику;понедельнике|Masc. inanimado: Ac = Nom.
Врач не работает во ___ (вторник).|вторник|вторника;вторнику;вторнике|⚠️ во + vocal. Ac = Nom.
Мой брат любит играть в ___ (футбол).|футбол|футбола;футболу;футболе|Deporte (Во что?) → Ac = Nom.
Ты идёшь в театр в ___ (воскресенье)?|воскресенье|воскресенья;воскресенью;воскресеньи|Neutro -е: Ac = Nom.
Я смотрю телевизор в ___ (выходные).|выходные|выходной;выходных;выходным|Solo plural (выходные) → Ac = Nom.
Мы идём в ресторан в ___ (четверг).|четверг|четверга;четвергу;четверге|Masc. inanimado: Ac = Nom.
Она читает газету в ___ (суббота).|субботу|суббота;субботы;субботе|Día → acusativo -у.
Наш отец хорошо играет в ___ (шахматы).|шахматы|шахмат;шахматам;шахматах|Solo plural → Ac = Nom.
Где вы были в ___ (среда)?|среду|среда;среды;среде|Día → acusativo -у.`).items},

{t:'Ej 5 · Construye la pregunta',k:'ask',items:P('ask',`
Мама идёт в магазин. (hacia dónde)|Куда идёт мама?|Что идёт мама?;Где идёт мама?;Когда идёт мама?|Movimiento → Куда?
Мальчики играют в футбол. (a qué juego)|Во что играют мальчики?|Что играют мальчики?;Во что играют?;Кто играет?|Deportes/juegos → Во что?
Она не ест фрукты. (qué cosa)|Что она не ест?|Кого она не ест?;Как она не ест?;Где она не ест?|Objeto directo inanimado → Что?
Я гуляю в парке в субботу. (cuándo)|Когда ты гуляешь в парке?|Где ты гуляешь?;Как ты гуляешь?;Кто гуляет?|Día → Когда?
Вчера я смотрел фильм. (qué cosa)|Что ты смотрел вчера?|Кого ты смотрел?;Когда ты смотрел?;Как ты смотрел?|Objeto directo inanimado → Что?
Она любит брата. (a quién)|Кого она любит?|Что она любит?;Как она любит?;Где она любит?|Objeto directo animado → Кого?
Дедушку зовут Иван. (cómo se llama)|Как зовут дедушку?|Что зовут дедушку?;Кто зовут дедушку?;Где зовут дедушку?|Nombre → Как зовут?
В пятницу он был в Москве. (cuándo)|Когда он был в Москве?|Где он был?;Как он был?;Кто был?|Día → Когда?
Повар готовит блюдо. (qué cosa)|Что готовит повар?|Кого готовит повар?;Где готовит повар?;Как готовит повар?|Objeto directo inanimado → Что?`).items},

{t:'Ej 6 · Pronombres personales',k:'fill',items:P('fill',`
Я люблю ___ (ты)!|тебя|ты;тебе;тобой|Pronombre personal: ты → тебя (como genitivo).
Вы помните ___ (мы)?|нас|мы;нам;нами|Pronombre personal: мы → нас.
Как ___ (он) зовут?|его|он;нему;им|Pronombre personal: он → его.
Извините, я не знаю ___ (вы).|вас|вы;вам;вами|Pronombre personal: вы → вас.
Это мои дети. Я люблю ___ (они).|их|они;ним;ими|Pronombre personal: они → их.
Ты понимаешь ___ (я)?|меня|я;мне;мной|Pronombre personal: я → меня.
Я не знаю, как ___ (она) зовут.|её|она;ней|Pronombre personal: она → её.
Вчера я видела ___ (ты) в парке.|тебя|ты;тебе;тобой|Pronombre personal: ты → тебя.
Он плохо говорит по-русски. Я не понимаю ___ (он).|его|он;нему;им|Pronombre personal: он → его.
Преподаватель спрашивает ___ (мы).|нас|мы;нам;нами|Pronombre personal: мы → нас.`).items},

{t:'Ej 7 · Plural animado',k:'fill',items:P('fill',`
Мы любим читать ___ (журналы).|журналы|журналов;журналам;журналах|Masc. inanimado plural: Ac = Nom.
Директор ждёт ___ (инженеры).|инженеров|инженеры;инженерам;инженерах|Masc. animado plural: +ов.
Девочка любит ___ (собаки).|собак|собаки;собакам;собаках|Fem. animado plural: quita -а.
Студент учит ___ (слова).|слова|слов;словам;словах|Neutro inanimado plural: Ac = Nom.
Мы ищем ___ (переводчики).|переводчиков|переводчики;переводчикам;переводчиках|Masc. animado plural: +ов.
Ребёнок не ест ___ (овощи).|овощи|овощей;овощам;овощах|Masc. inanimado plural en -и: Ac = Nom.
Вчера я видела ___ (подруги).|подруг|подруги;подругам;подругах|Fem. animado plural: quita -а (nada que insertar).
Я слушаю ___ (музыканты).|музыкантов|музыканты;музыкантам;музыкантах|Masc. animado plural: +ов.
Они любят пить ___ (соки).|соки|соков;сокам;соках|Masc. inanimado plural: Ac = Nom.
Дедушка любит ___ (внуки).|внуков|внуки;внукам;внуках|Masc. animado plural: +ов.`).items},

{t:'Ej 8 · Plural (todas las formas)',k:'fill',items:P('fill',`
кошка → Я вижу ___|кошек|кошка;кошк;кошков|Fem. animado: quita -а → queda grupo consonántico → inserta -е- tras ш.
мать → Я вижу ___|матерей|матери;мать;матрей|Irregular: мать → матери → матерей.
брат → Я вижу ___|братьев|братья;братов;братев|Irregular: брат → братья → братьев.
дедушка → Я вижу ___|дедушек|дедушки;дедушк;дедушков|Fem.-like animado: quita -а → inserta -е-.
мальчик → Я вижу ___|мальчиков|мальчики;мальчик;мальчикев|Masc. animado regular: +ов.
дочь → Я вижу ___|дочерей|дочери;дочь;дочерёв|Irregular: дочь → дочери → дочерей.
врач → Я вижу ___|врачей|врачи;врачов;врач|Masc. en -ч: plural -ей (no -ов).
студентка → Я вижу ___|студенток|студентки;студентк;студентков|Fem. animado: quita -а → inserta -о- (no hay ш/ж/ч/щ).
бабушка → Я вижу ___|бабушек|бабушки;бабушк;бабушков|Fem. animado: quita -а → inserta -е- tras ш.
сын → Я вижу ___|сыновей|сыновья;сынов|Irregular: сын → сыновья → сыновей.
друг → Я вижу ___|друзей|друзья;другов;друг|Irregular: друг → друзья → друзей.
ребёнок → Я вижу ___|детей|дети;ребёнков;ребёнк|Irregular: ребёнок → дети → детей.
официантка → Я вижу ___|официанток|официантки;официантк;официантков|Fem. animado: quita -а → inserta -о-.
человек → Я вижу ___|людей|люди;человеков;человек|Irregular: человек → люди → людей.
девушка → Я вижу ___|девушек|девушки;девушк;девушков|Fem. animado: quita -а → inserta -е- tras ш.
учитель → Я вижу ___|учителей|учители;учителов;учитель|Masc. animado -ь → -ей.
девочка → Я вижу ___|девочек|девочки;девочк;девочков|Fem. animado: quita -а → inserta -о-.
писатель → Я вижу ___|писателей|писатели;писателов;писатель|Masc. animado -ь → -ей.
внучка → Я вижу ___|внучек|внучки;внучк;внучков|Fem. animado: quita -а → inserta -е- tras ч.
преподаватель → Я вижу ___|преподавателей|преподаватели;преподавателов;преподаватель|Masc. animado -ь → -ей.`).items},

{t:'Ej 9 · Mixto (singular y plural)',k:'fill',items:P('fill',`
Вчера я видел ___ (журналист).|журналиста|журналист;журналисту;журналисте|Masc. animado singular: +а.
Мы знаем ___ (писатели).|писателей|писатели;писателов;писатель|Masc. animado plural -ь → -ей.
Моя сестра очень любит ___ (кошки).|кошек|кошки;кошкам;кошках|Fem. animado plural: inserta -е- tras ш.
Завтра они идут в ___ (школа).|школу|школа;школы;школе|Movimiento → -у.
Она часто носит ___ (джинсы).|джинсы|джинсов;джинсам;джинсах|Solo plural (inanimado): Ac = Nom.
Дети слушают ___ (учитель).|учителя|учитель;учителю;учителе|Masc. animado singular -ь → -я.
Внуки спрашивают ___ (дедушки) о войне.|дедушек|дедушки;дедушк;дедушков|Masc. animado en -а: plural como fem. → inserta -е-.
Студент читает ___ (история).|историю|история;истории;историе|Fem. -ия → -ию.
В выходные они едут на ___ (родина).|родину|родина;родины;родине|Movimiento → -у.
Твой брат играет в ___ (баскетбол)?|баскетбол|баскетбола;баскетболу;баскетболе|Deporte (m inanim): Ac = Nom.
Он делает домашнее задание в ___ (пятница).|пятницу|пятница;пятницы;пятнице|Día → -у.
Туристы спрашивают ___ (гид) о музее.|гида|гид;гиду;гиде|Masc. animado: +а.
Я часто встречаю ___ (друзья).|друзей|друзья;другов;друг|Irregular: друзья → друзей.
Родители любят ___ (сын).|сына|сын;сыну;сыне|Masc. animado: +а.
Бабушка спрашивает ___ (внуки) о школе.|внуков|внуки;внукам;внуках|Masc. animado plural: +ов.
В ___ (среда) магазин не работает.|среду|среда;среды;среде|Día → -у.
Эта компания ищет ___ (инженеры).|инженеров|инженеры;инженерам;инженерах|Masc. animado plural: +ов.
Ребёнок не пьёт ___ (молоко).|молоко|молока;молоку;молоке|Neutro: Ac = Nom.
Ты любишь ___ (картошка).|картошку|картошка;картошки;картошке|Fem. -а → -у.
Я жду ___ (братья).|братьев|братья;братов;братев|Irregular: братья → братьев.
Мы приглашаем ___ (врачи) на конференцию.|врачей|врачи;врачиов;врач|Masc. en -ч: plural -ей.
Утром люди идут на ___ (работа).|работу|работа;работы;работе|Movimiento → -у.
Мальчики ждут ___ (девочки) в парке.|девочек|девочки;девочк;девочков|Fem. animado plural: inserta -о-.`).items},

{t:'Ej 10 · Posesivo + sustantivo (1)',k:'fill',items:P('fill',`
Он знает ___ (мой брат).|моего брата|мой брата;моему брата;моём брата|Masc. animado: мой → моего + брат → брата.
Ты видел ___ (мой дом)?|мой дом|моего дома;моему дому;моём доме|Masc. inanimado: Ac = Nom (no cambia).
___ (Моя сестра) зовут Наташа.|Мою сестру|Моя сестра;Моей сестры;Моей сестре|Fem.: моя → мою + сестра → сестру.
Вы читали ___ (мои книги)?|мои книги|моих книг;моим книгам;моих книгах|Plural inanimado: Ac = Nom.
Я жду ___ (мои студенты).|моих студентов|мои студенты;моим студентам;моих студентах|Plural animado: мои → моих + -ов.
___ (Мой сын) зовут Антон.|Моего сына|Мой сына;Моему сыну;Моём сыне|Masc. animado: мой → моего.
Я люблю слушать ___ (мой дедушка).|моего дедушку|мой дедушку;моему дедушке;моём дедушке|Masc. animado en -а: мой → моего + дедушку.
Вы ели ___ (моё блюдо)?|моё блюдо|моего блюда;моему блюду;моём блюде|Neutro: Ac = Nom.
Ты видела ___ (моя футболка)?|мою футболку|моя футболка;моей футболки;моей футболке|Fem.: моя → мою + -у.
___ (Мои друзья) зовут Иван и Саша.|Моих друзей|Мои друзья;Моим друзьям;Моих друзьях|Plural animado irregular: мои → моих + друзей.`).items},

{t:'Ej 11 · Posesivo + sustantivo (2)',k:'fill',items:P('fill',`
Как зовут ___ (твой друг)?|твоего друга|твой друга;твоему другу;твоём друге|Masc. animado: твой → твоего.
Я читал ___ (твоё письмо).|твоё письмо|твоего письма;твоему письму;твоём письме|Neutro: Ac = Nom.
Он знает ___ (твои подруги).|твоих подруг|твои подруги;твоим подругам;твоих подругах|Plural animado fem.: твои → твоих + подруг.
Она рисует ___ (твоя собака).|твою собаку|твоя собака;твоей собаки;твоей собаке|Fem.: твоя → твою + -у.
Как зовут ___ (твои родители)?|твоих родителей|твои родители;твоим родителям;твоих родителях|Plural animado: твои → твоих.
Я люблю ___ (твоя улыбка).|твою улыбку|твоя улыбка;твоей улыбки;твоей улыбке|Fem.: -ая → -ую.
В театре мы видели ___ (твой дядя).|твоего дядю|твой дядю;твоему дяде;твоём дяде|Masc. animado en -я: твой → твоего + дядю.
Я спрашиваю ___ (твои студентки).|твоих студенток|твои студентки;твоим студенткам;твоих студентках|Fem. plural animado: твои → твоих + -ок.
Мы покупаем ___ (твой дом).|твой дом|твоего дома;твоему дому;твоём доме|Masc. inanimado: Ac = Nom.
Они ждут ___ (твой преподаватель).|твоего преподавателя|твой преподавателя;твоему преподавателю;твоём преподавателе|Masc. animado -ь: твой → твоего + -я.`).items},

{t:'Ej 12 · Posesivo + sustantivo (3)',k:'fill',items:P('fill',`
Вы идёте на ___ (наш концерт)?|наш концерт|нашего концерта;нашему концерту;нашем концерте|Masc. inanimado: Ac = Nom.
___ (Наш директор) зовут Иван Иванович.|Нашего директора|Наш директора;Нашему директору;Нашем директоре|Masc. animado: наш → нашего + -а.
Мы любим ___ (наша страна).|нашу страну|наша страна;нашей страны;нашей стране|Fem.: наша → нашу + -у.
Ты ешь ___ (наши овощи).|наши овощи|наших овощей;нашим овощам;наших овощах|Plural inanimado: Ac = Nom.
Как зовут ___ (наш повар)?|нашего повара|Наш повара;Нашему повару;Нашем поваре|Masc. animado: наш → нашего + -а.
Художник рисует ___ (наши сыновья).|наших сыновей|наши сыновья;нашим сыновьям;наших сыновьях|Plural animado irregular: наши → наших + сыновей.
Я жду ___ (наш официант).|нашего официанта|наш официанта;нашему официанту;нашем официанте|Masc. animado: наш → нашего + -а.
Она покупает ___ (наша обувь).|нашу обувь|наша обувь;нашей обуви|Fem. en -ь: наша → нашу + обувь (no cambia).
Учитель учит ___ (наши дети).|наших детей|наши дети;нашим детям;наших детях|Plural animado irregular: наши → наших + детей.
Ты хочешь играть в ___ (наша игра)?|нашу игру|наша игра;нашей игры;нашей игре|Fem.: наша → нашу + -у.`).items},

{t:'Ej 13 · Posesivo + sustantivo (4)',k:'fill',items:P('fill',`
Как зовут ___ (ваш юрист)?|вашего юриста|ваш юриста;вашему юристу;вашем юристе|Masc. animado: ваш → вашего + -а.
Мы всегда покупаем ___ (ваши продукты).|ваши продукты|ваших продуктов;вашим продуктам;ваших продуктах|Plural inanimado: Ac = Nom.
Вы хорошо знаете ___ (ваша история)?|вашу историю|ваша история;вашей истории|Fem. -ия: ваша → вашу + -ию.
___ (Ваш сосед) зовут Николай?|Вашего соседа|Ваш соседа;Вашему соседу;Вашем соседе|Masc. animado: ваш → вашего + -а.
Я иду на ___ (ваш спектакль).|ваш спектакль|вашего спектакля;вашему спектаклю;вашем спектакле|Masc. inanimado -ь: Ac = Nom.
Он не любит ___ (ваши дочери).|ваших дочерей|ваши дочери;вашим дочерям;ваших дочерях|Plural animado irregular: ваши → ваших + дочерей.
В субботу я видела ___ (ваш врач).|вашего врача|ваш врача;вашему врачу;вашем враче|Masc. animado -ч: ваш → вашего + врача (acentuado).
Где вы покупаете ___ (ваша одежда)?|вашу одежду|ваша одежда;вашей одежды;вашей одежде|Fem.: ваша → вашу + -у.
Мы слушаем ___ (ваш переводчик).|вашего переводчика|ваш переводчика;вашему переводчику;вашем переводчике|Masc. animado: ваш → вашего + -а.
Я люблю ___ (ваше пиво).|ваше пиво|вашего пива;вашему пиву;вашем пиве|Neutro: Ac = Nom.`).items},

{t:'Ej 14 · Posesivo + sustantivo (5)',k:'fill',items:P('fill',`
Мы слушаем ___ (его песня).|его песню|её песню;ему песню;нем песню|его invariable + fem. -я → -ю.
Она читает ___ (их журнал).|их журнал|его журнал;её журнал;ним журнал|их invariable + m inanim: Ac = Nom.
Я знаю ___ (её друзья).|её друзей|ей друзей;неё друзей;её друзья|её invariable + plural animado irregular: друзей.
Они не смотрят ___ (его программа).|его программу|её программу;ему программу;нем программу|его invariable + fem. -а → -у.
Она ждёт ___ (её племянники).|её племянников|ей племянников;неё племянников;её племянники|её invariable + plural animado: +ов.
Я ещё не видела ___ (их родители).|их родителей|их родители;их родителем;их родителях|их invariable + plural animado: -ей.
Мы не любим ___ (её собака).|её собаку|ей собаку;неё собаку;её собака|её invariable + fem. -а → -у.
Вы идёте на ___ (их концерт)?|их концерт|его концерт;её концерт;ним концерт|их invariable + m inanim: Ac = Nom.
Клиенты покупают ___ (наша мебель).|нашу мебель|наша мебель;нашей мебели|Fem. en -ь: наша → нашу + мебель.
Врач ждёт ___ (его пациент).|его пациента|её пациента;ему пациента;нем пациенте|его invariable + masc. animado: +а.`).items},

{t:'Ej 15 · Caza el error',k:'fix',items:P('fix',`
Моего дедушка зовут Антон.|дедушку|дедушка;дедушки;дедушке|Masc. animado en -а: posesivo моего + дедушку (no дедушка). ⚠️ "зовут" exige acusativo.
Я покупаю обувью в магазине.|обувь|обувью;обуви;обувя|Fem. en -ь: acusativo = nominativo (обувь). "-ью" es instrumental.
Как зовут твоих внучок?|внучек|внучок;внучки;внучков|Fem. animado plural: quita -а → inserta -е- tras ч.
Вчера я видел твою брата.|твоего|твою;твоему|Masc. animado: твой → твоего (no твою que es fem.).
В воскресенью мы отдыхаем.|воскресенье|воскресенью;воскресенья;воскресению|Neutro -е: Ac = Nom (воскресенье). "-ью" no existe.
Дети играют на футбол.|в|на;о;по|Deportes: играть В + acusativo (no на).
Я люблю моих сынов.|сыновей|сынов;сыновья|Irregular: сын → сыновья → сыновей (acusativo plural).
Завтра мы едем в моё деревню.|мою|моё;моего;моему|Fem.: моё (neutro) → мою (fem. acusativo).
Он идёт на выставку в вторник.|во|в;на;о|Ante consonante sorda clusters: во вторник (no в).
Ты знаешь мою дочерю?|дочь|дочерю;дочери;дочерью|Fem. irregular en -ь: acusativo = nominativo (дочь).`).items}
];


const A1DAT=[
{t:'Ej 1 · Objeto indirecto (Кому?)',k:'fill',items:P('fill',`
Мы дарим подарок ___ (брат).|брату|брат;брата;брате|Masc.: cons.+у. Objeto indirecto: Кому?
Продавец даёт деньги ___ (клиент).|клиенту|клиент;клиента;клиенте|Masc.: cons.+у.
Я дарю ___ (бабушка) шарф.|бабушке|бабушка;бабушку;бабушкой|Fem. -а → -е. ⚠️ Tras ш → е (no ы).
Преподаватель объясняет правило ___ (студент).|студенту|студент;студента;студенте|Masc.: cons.+у.
Я показываю ___ (подруга) новые сапоги.|подруге|подруга;подругу;подругой|Fem. -а → -е. Tras г → е (no ы).
Муж дарит ___ (жена) цветы.|жене|жена;жену;женой|Fem. -а → -е (acento desplazado).
Врач даёт лекарство ___ (пациент).|пациенту|пациент;пациента;пациенте|Masc.: cons.+у.
Мы помогаем ___ (тётя) готовить обед.|тёте|тётя;тётю;тётей|Fem. -я → -е.
Дедушка рассказывает ___ (внук) о жизни.|внуку|внук;внука;внуке|Masc.: cons.+у.
Мать покупает ___ (сын) конфету.|сыну|сын;сына;сыне|Masc.: cons.+у.`).items},

{t:'Ej 2 · Preposiciones по / к',k:'fill',items:P('fill',`
Дети гуляют по ___ (парк).|парку|парк;парка;парке|Masc.: cons.+у. по + dativo (Где?).
Завтра она идёт к ___ (врач).|врачу|врач;врача;враче|Masc. -ч: +у. к + dativo (Куда?).
Кто вы по ___ (профессия)?|профессии|профессия;профессию;профессией|Fem. -ия → -ии (trampa: no -ие).
Мои родители смотрят футбол по ___ (телевизор).|телевизору|телевизор;телевизора;телевизоре|Masc.: cons.+у.
Он по ___ (национальность) немец.|национальности|национальность;национальностью;национальностию|Fem. -ь → -и.
Я иду в гости к ___ (друг).|другу|друг;друга;друге|Masc.: cons.+у. ⚠️ г→з en la raíz.
Моя сестра любит говорить по ___ (телефон).|телефону|телефон;телефона;телефоне|Masc.: cons.+у.
Мы идём на обед к ___ (племянник).|племяннику|племянник;племянника;племяннике|Masc.: cons.+у.
Туристы гуляют по ___ (площадь).|площади|площадь;площадью|Fem. -ь → -и.
Автобус едет по ___ (улица).|улице|улица;улицу;улицей|Fem. -а → -е.`).items},

{t:'Ej 3 · Gustos (нравится)',k:'fill',items:P('fill',`
___ (Мальчик) нравится кататься на велосипеде.|Мальчику|Мальчик;Мальчика;Мальчике|Masc.: +у. La persona que gusta va en dativo.
___ (Студентка) нравится изучать русский язык.|Студентке|Студентка;Студентку;Студенткой|Fem. -а → -е.
___ (Преподаватель) нравится давать уроки.|Преподавателю|Преподаватель;Преподавателя;Преподавателе|Masc. -ь → -ю.
___ (Пенсионер) нравится гулять в парке.|Пенсионеру|Пенсионер;Пенсионера;Пенсионере|Masc.: +у.
___ (Собака) нравится спать на диване.|Собаке|Собака;Собаку;Собакой|Fem. -а → -е.
___ (Писатель) нравится писать рассказы.|Писателю|Писатель;Писателя;Писателе|Masc. -ь → -ю.
___ (Художник) нравится рисовать картины.|Художнику|Художник;Художника;Художнике|Masc.: +у.
___ (Повар) нравится готовить суп.|Повару|Повар;Повара;Поваре|Masc.: +у.
___ (Тётя) нравится смотреть телевизор.|Тёте|Тётя;Тётю;Тётей|Fem. -я → -е.
___ (Девочка) нравятся кошки.|Девочке|Девочка;Девочку;Девочкой|Fem. -а → -е. ⚠️ Plural "нравятся".`).items},

{t:'Ej 4 · нужен / нужна / нужно / нужны',k:'pick',items:P('pick',`
Переводчику ___ словарь.|нужен|нужна;нужно;нужны|словарь (m) → нужен (masc.).
Мне ___ футболка.|нужна|нужен;нужно;нужны|футболка (f) → нужна (fem.).
Бизнесмену ___ клиенты.|нужны|нужен;нужна;нужно|клиенты (pl) → нужны (plural).
Ему ___ пальто.|нужно|нужен;нужна;нужны|пальто (n) → нужно (neutro).
Врачу ___ лекарства.|нужны|нужен;нужна;нужно|лекарства (pl) → нужны.
Наташе ___ шапка.|нужна|нужен;нужно;нужны|шапка (f) → нужна.
Им ___ новый компьютер.|нужен|нужна;нужно;нужны|компьютер (m) → нужен.
Туристу ___ билеты в театр.|нужны|нужен;нужна;нужно|билеты (pl) → нужны.
Ей ___ красивое платье.|нужно|нужен;нужна;нужны|платье (n) → нужно.
Нам ___ машина.|нужна|нужен;нужно;нужны|машина (f) → нужна.`).items},

{t:'Ej 5 · Plural (todas las formas)',k:'fill',items:P('fill',`
мать → по ___|матерям|матери;матеря|Irregular: мать → матери → матерям.
улица → по ___|улицам|улицы;улиц;улицах|Fem. -а → -ам.
магазин → к ___|магазинам|магазины;магазинов;магазинах|Masc.: +ам.
друг → к ___|друзьям|другам;друзей;друзьях|Irregular: друг → друзья → друзьям.
писатель → к ___|писателям|писатели;писателей;писателях|Masc. -ь → -ям.
актриса → к ___|актрисам|актрисы;актрис;актрисах|Fem. -а → -ам.
брат → к ___|братьям|братам;братьев;братьях|Irregular: брат → братья → братьям.
женщина → к ___|женщинам|женщины;женщин;женщинах|Fem. -а → -ам.
человек → к ___|людям|человекам;людей;людях|Irregular: человек → люди → людям.
деревня → по ___|деревням|деревень;деревнях|Fem. -я → -ям, acento final.
аптека → к ___|аптекам|аптеки;аптек;аптеках|Fem. -а → -ам.
ребёнок → ___ нравится|детям|ребёнкам;детей;детях|Irregular: ребёнок → дети → детям.
учитель → к ___|учителям|учители;учителей;учителях|Masc. -ь → -ям.
кухня → по ___|кухням|кухни;кухонь;кухнях|Fem. -я → -ям.
кресло → по ___|креслам|кресла;кресел;креслах|Neutro -о → -ам.
ресторан → к ___|ресторанам|рестораны;ресторанов;ресторанах|Masc.: +ам.
отель → к ___|отелям|отели;отелей;отелях|Masc. -ь → -ям.
этаж → по ___|этажам|этажи;этажей;этажах|Masc.: +ам.
история → по ___|историям|истории;историй;историях|Fem. -я → -ям.
футболист → к ___|футболистам|футболисты;футболистов;футболистах|Masc.: +ам.`).items},

{t:'Ej 6 · Plural en contexto',k:'fill',items:P('fill',`
___ (Дети) нравится играть на улице.|Детям|Дети;Детей;Детях|Irregular: дети → детям (dativo plural).
Машины едут по ___ (дороги).|дорогам|дороги;дорог;дорогах|Fem. -а → -ам.
Мы идём в гости к ___ (родители).|родителям|родители;родителей;родителях|Masc. -ь → -ям.
Я покупаю подарки ___ (коллеги).|коллегам|коллеги;коллег;коллегах|Masc.: +ам.
Учитель объясняет правило ___ (ученики).|ученикам|ученики;учеников;учениках|Masc.: +ам.
Она идёт к ___ (подруги).|подругам|подруги;подруг;подругах|Fem. -а → -ам.
___ (Фотографы) нужны хорошие фотоаппараты.|Фотографам|Фотографы;Фотографов;Фотографах|Masc.: +ам.
Сколько лет ___ (мальчики)?|мальчикам|мальчики;мальчиков;мальчиках|Masc.: +ам.
___ (Девушки) нужна красивая одежда.|Девушкам|Девушки;Девушек;Девушках|Fem. -а → -ам.
Он даёт ___ (музыканты) гитары.|музыкантам|музыканты;музыкантов;музыкантах|Masc.: +ам.`).items},

{t:'Ej 7 · Pronombres personales',k:'fill',items:P('fill',`
Сколько ___ (ты) лет?|тебе|ты;тебя;тобой|ты → тебе (dativo).
___ (Я) нравится рисовать.|Мне|Я;Меня;Мной|я → мне (dativo).
___ (Вы) нужен новый дом?|Вам|Вы;Вас;Вами|вы → вам (dativo).
Завтра я иду к ___ (ты) в гости.|тебе|ты;тебя;тобой|ты → тебе. к + dativo.
___ (Она) 25 лет.|Ей|Она;Её;Неё|она → ей (dativo).
___ (Мы) нравится русская кухня.|Нам|Мы;Нас;Нами|мы → нам (dativo).
___ (Он) нужны перчатки.|Ему|Он;Его;Нему|он → ему (dativo).
Это наша дочь. Мы дарим ___ (она) подарок.|ей|она;её;ней|она → ей (sin preposición).
Это твои дети? Сколько ___ (они) лет?|им|они;их;ними|они → им (sin preposición).
___ (Вы) нравится Москва?|Вам|Вы;Вас;Вами|вы → вам.`).items},

{t:'Ej 8 · Construye frases con нравиться',k:'ask',items:P('ask',`
Бабушка / нравиться / гулять|Бабушке нравится гулять.|Бабушка нравится;Бабушку нравится;Бабушкой нравится|La persona va en dativo: Бабушке + нравится + infinitivo.
Отец / нравиться / готовить|Отцу нравится готовить.|Отец нравится;Отцу нравиться;Отецу нравится|Masc.: отец → отцу (irregular).
Мать / нравиться / цветы|Матери нравятся цветы.|Мать нравятся;Матери нравится;Матерь нравятся|Irregular: мать → матери. Plural: нравятся.
Дочь / нравиться / учиться|Дочери нравится учиться.|Дочь нравится;Дочерью нравится;Дочерь нравится|Irregular: дочь → дочери.
Сестра / нравиться / читать|Сестре нравится читать.|Сестра нравится;Сестру нравится;Сестрой нравится|Fem. -а → -е.
Кошка / нравиться / спать|Кошке нравится спать.|Кошка нравится;Кошку нравится;Кошкой нравится|Fem. -а → -е (tras ш).
Дядя / нравиться / конфеты|Дяде нравятся конфеты.|Дядя нравятся;Дядю нравятся;Дядей нравятся|Masc. en -я → -е. Plural: нравятся.
Брат / нравиться / работать|Брату нравится работать.|Брат нравится;Брата нравится;Брате нравится|Masc.: cons.+у.
Жена / нравиться / отдыхать|Жене нравится отдыхать.|Жена нравится;Жену нравится;Женой нравится|Fem. -а → -е.
Внук / нравиться / видеоигры|Внуку нравятся видеоигры.|Внук нравятся;Внука нравятся;Внуке нравятся|Masc.: +у. Plural: нравятся.`).items},

{t:'Ej 9 · Preposiciones по / к',k:'pick',items:P('pick',`
Туристы гуляют ___ улицам.|по|к;в;на|Movimiento distributivo: по + dativo plural.
Завтра мы идём ___ дантисту.|к|по;в;на|Ir a ver a una persona: к + dativo.
Кто вы ___ профессии?|по|к;в;на|Expresión fija: по профессии.
На работе он говорит ___ телефону.|по|к;в;на|Comunicación: по телефону.
Студенты идут ___ преподавателю.|к|по;в;на|Ir a ver a una persona: к + dativo.
Кто она ___ национальности?|по|к;в;на|Expresión fija: по национальности.
Девочка идёт ___ матери.|к|по;в;на|Ir a ver a una persona: к + dativo.
Мы смотрим новости ___ телевизору.|по|к;в;на|Por el televisor: по + dativo.`).items},

{t:'Ej 10 · Forma dativa de pronombres',k:'fill',items:P('fill',`
я → ___|мне|меня;мной|я → мне (dativo).
мой → ___|моему|моё;моего;моим|Masc./neutro: моему.
наш → ___|нашему|наш;наших;нашим|Masc./neutro: нашему.
его → ___|его|нему;ним|⚠️ Posesivo de 3ª persona: SIEMPRE invariable.
он → ___|ему|его;ним|он → ему (sin preposición).
ваша → ___|вашей|ваше;вашему;ваших|Fem.: ваша → вашей.
её → ___|её|ней;ей|⚠️ Posesivo: SIEMPRE invariable.
наши → ___|нашим|наших;нашими;нашего|Plural: наши → нашим.
моя → ___|моей|мою;моём;моих|Fem.: моя → моей.
ты → ___|тебе|тебя;тобой|ты → тебе.
их → ___|их|ним;ними|⚠️ Posesivo: SIEMPRE invariable.
они → ___|им|их;ними;них|они → им (sin preposición).`).items},

{t:'Ej 11 · Posesivo + sustantivo (1)',k:'fill',items:P('fill',`
___ (Мой друг) нравится танцевать.|Моему другу|Мой другу;Моего друга;Моём друге|Masc.: мой → моему + друг → другу.
Я объясняю правило ___ (мои студенты).|моим студентам|моих студентов;моими студентами;мои студенты|Plural: мои → моим + -ам.
___ (Моя подруга) нужны часы.|Моей подруге|Моёй подруге;Мою подруге|Fem.: моя → моей + -е.
Вы знаете, сколько лет ___ (мой дедушка)?|моему дедушке|мой дедушке;моего дедушку;моём дедушке|Masc. en -а: моему (no моей) + дедушке.
___ (Мои сыновья) нравится играть в футбол.|Моим сыновьям|Моих сыновей;Моими сыновьями;Мои сыновья|Plural irregular: мои → моим + сыновьям.
___ (Моя дочь) нужно делать упражнения.|Моей дочери|Мою дочерю;Моёй дочери|Fem. irregular: моя → моей + дочери.
Я показываю книги ___ (мои клиенты).|моим клиентам|моих клиентов;моими клиентами;мои клиенты|Plural: мои → моим + -ам.
Кто гуляет по ___ (мой сад)?|моему саду|мой саду;моего сада;моём саде|Masc.: мой → моему + саду.
___ (Моя фирма) уже много лет.|Моей фирме|Мою фирму;Моёй фирме|Fem.: моя → моей + фирме.
Мы идём в гости к ___ (мои друзья).|моим друзьям|моих друзей;моими друзьями;мои друзья|Plural irregular: мои → моим + друзьям.`).items},

{t:'Ej 12 · Posesivo + sustantivo (2)',k:'fill',items:P('fill',`
Сколько лет ___ (твоя бабушка)?|твоей бабушке|твой бабушке;твоего бабушку;твоём бабушке|Fem.: твоя → твоей + бабушке.
___ (Твой пациент) нужно отдыхать.|Твоему пациенту|Твой пациенту;Твоего пациента;Твоём пациенте|Masc.: твой → твоему + -у.
Что нравится ___ (твои студентки)?|твоим студенткам|твоих студенток;твоими студентками;твои студентки|Fem. plural: твои → твоим + -ам.
В пятницу мы идём к ___ (твой юрист).|твоему юристу|твой юристу;твоего юриста;твоём юристе|Masc.: твой → твоему + -у.
Я даю ___ (твои официанты) чаевые.|твоим официантам|твоих официантов;твоими официантами;твои официанты|Plural: твои → твоим + -ам.
Он помогает ___ (твоя жена).|твоей жене|твой жене;твоего жену;твоём жене|Fem.: твоя → твоей + жене.
___ (Твой инженер) нравится проект?|Твоему инженеру|Твой инженеру;Твоего инженера;Твоём инженере|Masc.: твой → твоему + -у.
Автобус едет по ___ (твоя улица).|твоей улице|твой улице;твоего улицу;твоём улице|Fem.: твоя → твоей + улице.
___ (Твой здание) уже 100 лет.|Твоему зданию|Твой зданию;Твоего здания;Твоём здании|Neutro -ие: твой → твоему + зданию.
Я иду к ___ (твои племянники).|твоим племянникам|твоих племянников;твоими племянниками;твои племянники|Plural: твои → твоим + -ам.`).items},

{t:'Ej 13 · Posesivo + sustantivo (3)',k:'fill',items:P('fill',`
___ (Наша собака) не нравится наш сосед.|Нашей собаке|Нашу собаке;Нашего собаку;Нашем собаке|Fem.: наша → нашей + собаке.
___ (Наши актрисы) нужен новый режиссёр.|Нашим актрисам|Наших актрис;Нашими актрисами;Наши актрисы|Fem. plural: наши → нашим + -ам.
Мы дарим подарки ___ (наши коллеги).|нашим коллегам|наших коллег;нашими коллегами;наши коллеги|Plural: наши → нашим + -ам.
___ (Наш пилот) нужна практика.|Нашему пилоту|Наш пилоту;Нашего пилота;Нашем пилоте|Masc.: наш → нашему + -у.
Я люблю гулять по ___ (наша деревня).|нашей деревне|нашу деревне;нашего деревню;нашем деревне|Fem.: наша → нашей + деревне.
___ (Наш секретарь) нужен новый стол.|Нашему секретарю|Наш секретарю;Нашего секретаря;Нашем секретаре|Masc. -ь: наш → нашему + -ю.
___ (Наше вино) уже 30 лет.|Нашему вину|Наш вину;Нашего вина;Нашем вине|Neutro: наш → нашему + вину.
Они дарят словари ___ (наши переводчики).|нашим переводчикам|наших переводчиков;нашими переводчиками;наши переводчики|Plural: наши → нашим + -ам.
___ (Наш дядя) 45 лет.|Нашему дяде|Наш дяде;Нашего дядю;Нашем дяде|Masc. en -я: наш → нашему (no нашей) + дяде.
___ (Наша мать) нравится готовить суп.|Нашей матери|Нашу матери;Нашего матерь;Нашем матери|Fem. irregular: наша → нашей + матери.`).items},

{t:'Ej 14 · Posesivo + sustantivo (4)',k:'fill',items:P('fill',`
Я путешествую по ___ (ваша страна).|вашей стране|вашу стране;вашего страну;вашем стране|Fem.: ваша → вашей + стране.
Мы идём к ___ (ваш экономист).|вашему экономисту|ваш экономисту;вашего экономиста;вашем экономисте|Masc.: ваш → вашему + -у.
Сколько лет ___ (ваши родители)?|вашим родителям|ваших родителей;вашими родителями;ваши родители|Plural: ваши → вашим + -ям.
___ (Ваша внучка) нравится наш подарок?|Вашей внучке|Вашу внучке;Вашего внучку;Вашем внучке|Fem.: ваша → вашей + внучке.
Мы помогаем ___ (ваши писатели).|вашим писателям|ваших писателей;вашими писателями;ваши писатели|Plural: ваши → вашим + -ям.
Я говорю "спасибо" ___ (ваш врач).|вашему врачу|ваш врачу;вашего врача;вашем враче|Masc. -ч: ваш → вашему + врачу.
___ (Ваша машина) нужен новый мотор.|Вашей машине|Вашу машине;Вашего машину;Вашем машине|Fem.: ваша → вашей + машине.
По ___ (ваши парки) гуляют дети.|вашим паркам|ваших парков;вашими парками;ваши парки|Plural: ваши → вашим + -ам.
Она покупает платье ___ (ваша девочка).|вашей девочке|вашу девочке;вашего девочку;вашем девочке|Fem.: ваша → вашей + девочке.
Мы читаем сказки ___ (ваши дочери).|вашим дочерям|ваших дочерей;вашими дочерьми;ваши дочери|Fem. plural irregular: ваши → вашим + дочерям.`).items},

{t:'Ej 15 · Construye la pregunta',k:'ask',items:P('ask',`
Я дарю книгу другу. (a quién)|Кому ты даришь книгу?|Что ты даришь?;Где ты даришь?;Когда ты даришь?|Objeto indirecto → Кому?
Актёру нравится фильм. (qué cosa)|Что нравится актёру?|Кому нравится?;Где нравится?;Как нравится?|La cosa gustada es el sujeto → Что?
Дедушке 86 лет. (cuántos años)|Сколько лет дедушке?|Кто дедушке?;Что дедушке?;Где дедушке?|Edad → Сколько лет + dativo?
Мы дарим футболку брату. (a quién)|Кому вы дарите футболку?|Что вы дарите?;Где вы дарите?;Когда вы дарите?|Objeto indirecto → Кому?
Мальчик гуляет по парку. (dónde)|Где мальчик гуляет?|Куда мальчик гуляет?;Что мальчик гуляет?;Кто гуляет?|Lugar (sin movimiento) → Где?
Детям нравится шоколад. (a quién)|Кому нравится шоколад?|Что нравится?;Где нравится?;Как нравится?|Persona que gusta → Кому?
Они идут к подруге. (hacia dónde)|Куда они идут?|Где они идут?;Что они идут?;Кто идут?|Movimiento a ver a persona → Куда?
Нам нужен новый шкаф. (qué cosa)|Что нам нужно?|Кому нужно?;Где нужно?;Как нужно?|Cosa necesitada → Что?`).items},

{t:'Ej 16 · Caza el error',k:'fix',items:P('fix',`
Кто вы па профессии?|по|па;к;в|Expresión fija: по профессии (no "па").
Я дарю шапку сестру.|сестре|сестру;сестра;сестрой|Dativo: сестра → сестре (no acusativo "сестру").
Нам нравятся чай.|нравится|нравятся;нравиться;нравят|Singular "чай" → нравится (no plural).
Моему дядю 47 лет.|дяде|дядю;дядя;дяди|Masc. en -я: дядя → дяде (dativo).
Им нужен машина.|нужна|нужен;нужно;нужны|машина (f) → нужна (no нужен).
Завтра я иду по брату.|к|по;в;на|Ir a ver a persona: к + dativo (no по).
Во сколько тебе лет?|Сколько|Во;Что;Как|Pregunta de edad: Сколько лет (no "во сколько").
Я гуляю по площаде.|площади|площаде;площадь;площадью|Fem. -ь → -и (no -е).
Нам нужна зеркало.|нужно|нужна;нужен;нужны|зеркало (n) → нужно (no нужна).
Мне нравится зиму.|зима|зиму;зимы;зимой|нравиться exige nominativo (no acusativo): зима.`).items}
];


const A1INS=[
{t:'Ej 1 · Compañía (с + instr.)',k:'fill',items:P('fill',`
Она идёт в кино с ___ (друг).|другом|друг;друга;другу|Masc.: cons.+ом. с + instrumental = compañía.
Он всегда пьёт кофе с ___ (молоко).|молоком|молоко;молока;молоку|Neutro -о: +ом (acento fijo).
Я смотрю фильм с ___ (подруга).|подругой|подруга;подругу;подруге|Fem. -а → -ой.
Повар готовит мясо с ___ (картошка).|картошкой|картошка;картошку;картошке|Fem. -а → -ой. ⚠️ Tras ш → ой (no ом).
Утром они пьют кофе с ___ (печенье).|печеньем|печенье;печенья;печенью|Neutro -е → -ем.
Я гуляю в парке с ___ (племянник).|племянником|племянник;племянника;племяннику|Masc.: cons.+ом.
Директор говорит с ___ (инженер).|инженером|инженер;инженера;инженеру|Masc.: cons.+ом.
Студент разговаривает с ___ (преподаватель).|преподавателем|преподаватель;преподавателя;преподавателю|Masc. -ь → -ем.
Я готовлю рыбу с ___ (рис).|рисом|рис;риса;рису|Masc.: cons.+ом.
Ты пьёшь чай с ___ (сахар)?|сахаром|сахар;сахара;сахару|Masc.: cons.+ом.`).items},

{t:'Ej 2 · Más compañía (с + instr.)',k:'fill',items:P('fill',`
Туристы гуляют с ___ (гид).|гидом|гид;гида;гиду|Masc.: cons.+ом.
На завтрак мы едим хлеб с ___ (колбаса).|колбасой|колбаса;колбасу;колбасе|Fem. -а → -ой (acento desplazado).
Я делаю салат с ___ (помидор).|помидором|помидор;помидора;помидору|Masc.: cons.+ом.
Она любит бутерброды с ___ (сыр).|сыром|сыр;сыра;сыру|Masc.: cons.+ом.
Ты часто разговариваешь с ___ (дедушка)?|дедушкой|дедушка;дедушку;дедушке|Masc. en -а: -ой (como fem.).
Вы хотите салат с ___ (ветчина)?|ветчиной|ветчина;ветчину;ветчине|Fem. -а → -ой.
Я иду на выставку с ___ (брат).|братом|брат;брата;брату|Masc.: cons.+ом.
Мы разговариваем с ___ (дядя).|дядей|дядя;дядю;дяде|Masc. -я → -ей.
Девочка гуляет с ___ (собака).|собакой|собака;собаку;собаке|Fem. -а → -ой.
Я не разговариваю с ___ (сосед).|соседом|сосед;соседа;соседу|Masc.: cons.+ом.`).items},

{t:'Ej 3 · Instrumento y tiempo',k:'fill',items:P('fill',`
Я пишу ___ (ручка).|ручкой|ручка;ручку;ручке|Fem. -а → -ой. SIN preposición (instrumento).
Художник рисует ___ (карандаш).|карандашом|карандаш;карандаша;карандашу|Masc. -ш: +ом (acento final).
Он ест суп ___ (ложка).|ложкой|ложка;ложку;ложке|Fem. -а → -ой. SIN preposición (uso la cuchara).
Мы едим спагетти ___ (вилка).|вилкой|вилка;вилку;вилке|Fem. -а → -ой.
___ (Утро) я завтракаю и иду на работу.|Утром|Утро;Утру;Утре|Neutro -о → -ом. Tiempo: Когда?
Что ты делаешь ___ (вечер)?|вечером|вечер;вечера;вечеру|Masc.: +ом. Tiempo.
___ (Ночь) мы спим.|Ночью|Ночь;Ночи|Fem. -ь → +ью. ⚠️ Irregular acento.
Он занимается спортом ___ (день).|днём|день;дня;дню|Masc. -ь → +ём (acento). Irregular.
___ (Зима) в Москве холодная погода.|Зимой|Зима;Зиму;Зиме|Fem. -а → -ой. Estación.
Мы едем в отпуск ___ (лето).|летом|лето;лета;лету|Neutro -о → -ом.
___ (Весна) часто идёт дождь.|Весной|Весна;Весну;Весне|Fem. -а → -ой (acento desplazado).
___ (Осень) будет экзамен.|Осенью|Осень;Осени|Fem. -ь → +ью.`).items},

{t:'Ej 4 · Profesión (быть / стать)',k:'fill',items:P('fill',`
Мой дедушка был ___ (инженер).|инженером|инженер;инженера;инженеру|Masc.: +ом. Ser/profesión.
Наша бабушка была ___ (медсестра).|медсестрой|медсестра;медсестру;медсестре|Fem. -а → -ой.
Этот мужчина был ___ (врач).|врачом|врач;врача;врачу|Masc. -ч: +ом (acento final).
Скоро я буду ___ (студентка).|студенткой|студентка;студентку;студентке|Fem. -а → -ой.
Мой дядя был ___ (секретарь).|секретарём|секретарь;секретаря;секретарю|Masc. -ь → +ём (acento final).
Лев Толстой был ___ (писатель).|писателем|писатель;писателя;писателю|Masc. -ь → -ем.
Раньше она была ___ (официантка).|официанткой|официантка;официантку;официантке|Fem. -а → -ой.
Я хочу быть ___ (почтальон).|почтальоном|почтальон;почтальона;почтальону|Masc.: +ом.`).items},

{t:'Ej 5 · Preposiciones (под/над/перед/за/рядом)',k:'fill',items:P('fill',`
Собака сидит под ___ (кресло).|креслом|кресло;кресла;креслу|Neutro -о → -ом. под = debajo de.
Перед ___ (завтрак) я принимаю душ.|завтраком|завтрак;завтрака;завтраку|Masc.: +ом. перед = antes de.
Твоя сумка лежит за ___ (шкаф).|шкафом|шкаф;шкафа;шкафу|Masc. -ф: +ом. за = detrás de.
Рядом с ___ (аптека) есть магазин.|аптекой|аптека;аптеку;аптеке|Fem. -а → -ой. рядом с = al lado de.
Перед ___ (вокзал) есть ресторан.|вокзалом|вокзал;вокзала;вокзалу|Masc.: +ом.
Под ___ (диван) лежит чемодан.|диваном|диван;дивана;дивану|Masc.: +ом.
Он стоит за ___ (дверь).|дверью|дверь;двери;дверю|Fem. -ь → +ью. за = detrás de.
Рядом с ___ (деревня) есть озеро.|деревней|деревня;деревню;деревне|Fem. -я → -ей.
Дети часто разговаривают с ___ (мать).|матерью|мать;матери|Irregular: мать → матерью + ью.
Стул стоит под ___ (стол).|столом|стол;стола;столу|Masc.: +ом (acento final).`).items},

{t:'Ej 6 · Plural (todas las formas)',k:'fill',items:P('fill',`
дочь → с ___|дочерьми|дочери;дочерями;дочерью|Irregular: дочь → дочери → дочерьми.
овощ → с ___|овощами|овощи;овощей;овощах|Masc. -щ: +ами (acento final).
ресторан → с ___|ресторанами|рестораны;ресторанов;ресторанах|Masc.: +ами.
брат → с ___|братьями|братами;братьев;братьях|Irregular: брат → братья → братьями.
секретарь → с ___|секретарями|секретари;секретарей;секретарях|Masc. -ь → -ями.
актёр → с ___|актёрами|актёров;актёрах;актёрам|Masc.: +ами.
друг → с ___|друзьями|другами;друзей;друзьях|Irregular: друг → друзья → друзьями.
мужчина → с ___|мужчинами|мужчин;мужчинов;мужчинах|Masc. en -а: +ами.
человек → с ___|людьми|человеками;людей;людях|Irregular: человек → люди → людьми.
подруга → с ___|подругами|подруг;подругам;подругах|Fem. -а → +ами.
мать → с ___|матерями|матери;матерей;матерях|Irregular: мать → матери → матерями.
море → над ___|морями|моря;морей;морях|Neutro -е → -ями.
помидор → с ___|помидорами|помидоры;помидоров;помидорах|Masc.: +ами.
журналист → с ___|журналистами|журналистов;журналистам;журналистах|Masc.: +ами.
учитель → с ___|учителями|учители;учителей;учителях|Masc. -ь → -ями.
кошка → с ___|кошками|кошек;кошкам;кошках|Fem. -а → +ами.
словарь → с ___|словарями|словари;словарей;словарях|Masc. -ь → -ями.
дядя → с ___|дядями|дядей;дядях;дядям|Masc. en -я → -ями.
сын → с ___|сыновьями|сынами;сыновей;сыновьях|Irregular: сын → сыновья → сыновьями.
деревня → с ___|деревнями|деревень;деревнях|Fem. -я → -ями.`).items},

{t:'Ej 7 · Plural en contexto',k:'fill',items:P('fill',`
Я люблю салат с ___ (овощи).|овощами|овощи;овощей;овощах|Masc. -щ: +ами.
Она идёт в кино с ___ (подруги).|подругами|подруг;подругам;подругах|Fem. -а → +ами.
Он часто обедает с ___ (коллеги).|коллегами|коллег;коллегам;коллегах|Masc.: +ами.
Студент говорит с ___ (преподаватели).|преподавателями|преподавателей;преподавателям;преподавателях|Masc. -ь → -ями.
Под ___ (столы) стоят стулья.|столами|столы;столов;столах|Masc.: +ами.
Дети рисуют ___ (карандаши).|карандашами|карандаши;карандашей;карандашах|Masc. -ш: +ами.
Она любит разговаривать с ___ (сыновья).|сыновьями|сынами;сыновей;сыновьях|Irregular.
Перед ___ (рестораны) стоят красивые машины.|ресторанами|ресторанов;ресторанам;ресторанах|Masc.: +ами.
Дедушка играет с ___ (внуки).|внуками|внуков;внукам;внуках|Masc.: +ами.
Рядом с ___ (книги) лежат журналы.|книгами|книг;книгам;книгах|Fem. -а → +ами.
Перед ___ (экзамены) я сплю плохо.|экзаменами|экзаменов;экзаменам;экзаменах|Masc.: +ами.
Мальчики хотят быть ___ (космонавты).|космонавтами|космонавтов;космонавтам;космонавтах|Masc.: +ами.
За ___ (деревья) есть река.|деревьями|деревья;деревьев;деревьях|Irregular: дерево → деревья → деревьями.
Мы пьём чай с ___ (конфеты).|конфетами|конфет;конфетам;конфетах|Fem. -а → +ами.
Отец гуляет в парке с ___ (дочери).|дочерьми|дочери;дочерей;дочерях|Irregular.
Она едет в отпуск с ___ (родители).|родителями|родителей;родителям;родителях|Masc. -ь → -ями.
Бизнесмен говорит с ___ (юристы).|юристами|юристов;юристам;юристах|Masc.: +ами.
Твоя ручка лежит под ___ (газеты).|газетами|газет;газетам;газетах|Fem. -а → +ами.
Я иду в театр с ___ (друзья).|друзьями|другами;друзей;друзьях|Irregular.
Повар готовит блюдо с ___ (яйца).|яйцами|яйц;яйцам;яйцах|Neutro -о → +ами.
Рядом с ___ (киоски) есть станция метро.|киосками|киосков;киоскам;киосках|Masc.: +ами.
Дядя читает книгу с ___ (племянники).|племянниками|племянников;племянникам;племянниках|Masc.: +ами.
Я не люблю десерт с ___ (яблоки).|яблоками|яблок;яблокам;яблоках|Neutro -о → +ами.`).items},

{t:'Ej 8 · Pronombres personales',k:'fill',items:P('fill',`
Я люблю играть с ___ (ты).|тобой|ты;тебе;тебя|ты → тобой (instrumental).
Наш сын не хочет жить с ___ (мы).|нами|мы;нам;нас|мы → нами.
Это театр. Перед ___ (он) есть музей.|ним|он;его;нему|он → им → ним (tras preposición).
Это моя подруга. Я учусь с ___ (она) в школе.|ней|она;её;ей|она → ей → ней (tras preposición).
Ты хочешь работать со ___ (я)?|мной|я;мне;меня|я → мной → мной (tras "со"). ⚠️ Acento.
Мы идём на выставку с ___ (вы).|вами|вы;вам;вас|вы → вами.
Вот мои друзья. Я часто ужинаю с ___ (они).|ними|они;их;им|они → ими → ними (tras preposición).
Это моя ложка. Я ___ (она) ем.|ей|она;её;ней|она → ей (sin preposición).
Это его карандаш. Он ___ (он) рисует.|им|он;его;ним|он → им (sin preposición).
Это наши ручки. Мы ___ (они) пишем.|ими|они;их;им|они → ими (sin preposición).`).items},

{t:'Ej 9 · ¿Lleva "с" o no?',k:'pick',items:P('pick',`
Он рисует ___ карандашом.|(sin с)|с;со;за|Instrumento (uso el lápiz): SIN preposición.
Отец играет ___ сыном.|с|со;за;по|Compañía (juega con el hijo): CON с.
Мы переводим текст ___ словарём.|(sin с)|с;со;со с|Instrumento (uso el diccionario): SIN preposición.
Я редко разговариваю ___ сестрой.|с|со;за;(sin с)|Compañía: CON с.
Рядом ___ аптекой есть магазин.|с|со;за;(sin с)|"рядом с" = locución fija.
Мальчик пишет упражнение ___ ручкой.|(sin с)|с;со;за|Instrumento: SIN preposición.
Она очень любит кофе ___ молоком.|с|со;за;(sin с)|"con leche" = compañía/ingredientes: CON с.
Они едут в Москву ___ осенью.|(sin с)|с;со;за|"en otoño" = tiempo: SIN preposición.
Наша дочь хочет быть ___ врачом.|(sin с)|с;со;за|Profesión: SIN preposición.
Мы едим рис ___ вилкой.|(sin с)|с;со;за|Instrumento: SIN preposición.`).items},

{t:'Ej 10 · Construye la pregunta',k:'ask',items:P('ask',`
Мы едим суп ложкой. (con qué)|Чем вы едите суп?|С чем вы едите?;Что вы едите?;Как вы едите?|Instrumento → Чем?
Она была в России зимой. (cuándo)|Когда она была в России?|Где она была?;Что она была?;Как она была?|Tiempo → Когда?
Я иду в кино с другом. (con quién)|С кем ты идёшь в кино?|Кто идёт?;Где идёт?;Что идёт?|Compañía → С кем?
Сумка лежит за шкафом. (dónde)|Где лежит сумка?|Что лежит?;Как лежит?;Когда лежит?|Lugar → Где?
Он пьёт чай с печеньем. (con qué)|С чем он пьёт чай?|Чем он пьёт?;Что он пьёт?;Как он пьёт?|Compañía → С чем?
Я хочу быть инженером. (qué profesión)|Кем ты хочешь быть?|Что ты хочешь быть?;Где ты хочешь быть?;Как ты хочешь быть?|Profesión → Кем?
Стул стоит под столом. (dónde)|Где стоит стул?|Что стоит?;Как стоит?;Когда стоит?|Lugar → Где?
Он бегает в парке утром. (cuándo)|Когда он бегает в парке?|Где он бегает?;Что он бегает?;Как он бегает?|Tiempo → Когда?
Я чищу зубы щёткой. (con qué)|Чем ты чистишь зубы?|С чем ты чистишь?;Что ты чистишь?;Как ты чистишь?|Instrumento → Чем?`).items},

{t:'Ej 11 · Posesivo + sustantivo (1)',k:'fill',items:P('fill',`
Я смотрю телевизор с ___ (моя подруга).|моей подругой|мою подругу;моего подругу|Fem.: моя → моей + подругой.
Почему ты пишешь ___ (моя ручка).|моей ручкой|мою ручку;моего ручку|Fem.: моя → моей + ручкой. ⚠️ Instrumento SIN с.
Ваши дети играют с ___ (мои дочери).|моими дочерьми|моих дочерей;моим дочерям;мои дочери|Fem. plural irregular: мои → моими + дочерьми.
Под ___ (моя кровать) лежит чемодан.|моей кроватью|мою кровать;моего кровать|Fem. -ь: моя → моей + кроватью.
Я часто разговариваю с ___ (мой отец).|моим отцом|мой отцом;моего отца;моём отце|Masc. irregular: мой → моим + отцом.
За ___ (мой дом) есть гараж.|моим домом|мой домом;моего дома;моём доме|Masc.: мой → моим + домом.
Художник рисует ___ (мои карандаши).|моими карандашами|моих карандашей;моим карандашам;мои карандаши|Plural: мои → моими + карандашами. ⚠️ SIN с (instrumento).
Она идёт в театр с ___ (мой брат).|моим братом|мой братом;моего брата;моём брате|Masc.: мой → моим + братом.
Рядом с ___ (моя фирма) есть станция метро.|моей фирмой|мою фирму;моего фирму|Fem.: моя → моей + фирмой.
Перед ___ (мой концерт) будет конференция.|моим концертом|мой концертом;моего концерта;моём концерте|Masc.: мой → моим + концертом.`).items},

{t:'Ej 12 · Posesivo + sustantivo (2)',k:'fill',items:P('fill',`
Ты часто говоришь с ___ (твоя мать)?|твоей матерью|твою матерь;твоего матерь|Fem. irregular: твоя → твоей + матерью.
Я не могу есть ___ (твоя вилка).|твоей вилкой|твою вилку;твоего вилку|Fem.: твоя → твоей + вилкой. ⚠️ SIN с (instrumento).
Рядом с ___ (твой магазин) будет киоск.|твоим магазином|твой магазином;твоего магазина;твоём магазине|Masc.: твой → твоим + магазином.
Мы хотим быть ___ (твои друзья).|твоими друзьями|твоих друзей;твоим друзьям;твои друзья|Plural irregular: твои → твоими + друзьями.
За ___ (твоё кресло) лежит рюкзак.|твоим креслом|твоё креслом;твоего кресла;твоём кресле|Neutro: твоё → твоим + креслом.
Перед ___ (твой спектакль) мы были в ресторане.|твоим спектаклем|твой спектаклем;твоего спектакля;твоём спектакле|Masc. -ь: твой → твоим + спектаклем.
Вчера я обедал с ___ (твои сыновья).|твоими сыновьями|твоих сыновей;твоим сыновьям;твои сыновья|Plural irregular: твои → твоими + сыновьями.
Можно играть с ___ (твоя собака)?|твоей собакой|твою собаку;твоего собаку|Fem.: твоя → твоей + собакой.
Он не хочет быть ___ (твой сосед).|твоим соседом|твой соседом;твоего соседа;твоём соседе|Masc.: твой → твоим + соседом.
Я бегаю в парке с ___ (твоя сестра).|твоей сестрой|твою сестру;твоего сестру|Fem. -а: твоя → твоей + сестрой.`).items},

{t:'Ej 13 · Posesivo + sustantivo (3)',k:'fill',items:P('fill',`
Рядом с ___ (наш город) есть большое озеро.|нашим городом|наш городом;нашего города;нашем городе|Masc.: наш → нашим + городом.
Они хотят быть ___ (наши партнёры).|нашими партнёрами|наших партнёров;нашим партнёрам;наши партнёры|Plural: наши → нашими + партнёрами.
Ты говорил с ___ (наш преподаватель)?|нашим преподавателем|наш преподавателем;нашего преподавателя;нашем преподавателе|Masc. -ь: наш → нашим + преподавателем.
Вы любите макароны с ___ (наш соус)?|нашим соусом|наш соусом;нашего соуса;нашем соусе|Masc.: наш → нашим + соусом.
Под ___ (наш холодильник) очень грязно.|нашим холодильником|наш холодильником;нашего холодильника;нашем холодильнике|Masc.: наш → нашим + холодильником.
Мы гуляем в парке с ___ (наши дети).|нашими детьми|наших детей;нашим детям;наши дети|Plural irregular: наши → нашими + детьми.
Перед ___ (наша выставка) будет концерт.|нашей выставкой|нашу выставку;нашего выставку|Fem.: наша → нашей + выставкой.
За ___ (наше зеркало) есть сейф.|нашим зеркалом|наше зеркалом;нашего зеркала;нашем зеркале|Neutro: наше → нашим + зеркалом.
Ты можешь делать это ___ (наши инструменты).|нашими инструментами|наших инструментов;нашим инструментам;наши инструменты|Plural: наши → нашими + инструментами. ⚠️ SIN с (instrumento).
Он работает с ___ (наш дядя).|нашим дядей|наш дядей;нашего дядю;нашем дяде|Masc. en -я: наш → нашим + дядей.`).items},

{t:'Ej 14 · Posesivo + sustantivo (4)',k:'fill',items:P('fill',`
Я давно не ужинал с ___ (ваш дедушка).|вашим дедушкой|ваш дедушкой;вашего дедушку;вашем дедушке|Masc. en -а: ваш → вашим + дедушкой.
Этот мужчина будет ___ (ваш гид).|вашим гидом|ваш гидом;вашего гида;вашем гиде|Masc.: ваш → вашим + гидом.
За ___ (ваша картина) белая стена.|вашей картиной|вашу картину;вашего картину|Fem.: ваша → вашей + картиной.
Мы уже говорили с ___ (ваш секретарь).|вашим секретарём|ваш секретарём;вашего секретаря;вашем секретаре|Masc. -ь: ваш → вашим + секретарём.
Моя машина стоит рядом с ___ (ваши мотоциклы).|вашими мотоциклами|ваших мотоциклов;вашим мотоциклам;ваши мотоциклы|Plural: ваши → вашими + мотоциклами.
Я люблю играть с ___ (ваша дочь).|вашей дочерью|вашу дочерю;вашего дочерю|Fem. irregular: ваша → вашей + дочерью.
Под ___ (ваша газета) лежит моя тетрадь.|вашей газетой|вашу газету;вашего газету|Fem.: ваша → вашей + газетой.
Они пишут ___ (ваши ручки).|вашими ручками|ваших ручек;вашим ручкам;ваши ручки|Fem. plural: ваши → вашими + ручками. ⚠️ SIN с (instrumento).
Я учусь в университете с ___ (ваш племянник).|вашим племянником|ваш племянником;вашего племянника;вашем племяннике|Masc.: ваш → вашим + племянником.
Эти люди были ___ (ваши переводчики).|вашими переводчиками|ваших переводчиков;вашим переводчикам;ваши переводчики|Plural: ваши → вашими + переводчиками.`).items},

{t:'Ej 15 · Posesivo + sustantivo (5)',k:'fill',items:P('fill',`
Вы уже говорили с ___ (его врач)?|его врачом|её врачом;ему врачом;нем врачом|его invariable + Masc. -ч: врачом.
Она работает ___ (день и ночь).|днём и ночью|день и ночь;дня и ночи;дню и ночи|Tiempo: ambos en instrumental. день → днём, ночь → ночью.
Рядом с ___ (её школа) есть библиотека.|её школой|ей школой;неё школой;её школу|её invariable + Fem. -а → -ой.
В пятницу мы обедали с ___ (их юристы).|их юристами|их юристов;их юристам;их юристы|их invariable + plural +ами.
Он чистит зубы ___ (утро и вечер).|утром и вечером|утро и вечер;утра и вечера;утру и вечеру|Tiempo: ambos en instrumental.
Я не хочу разговаривать с ___ (вы).|вами|вы;вам;вас|вы → вами (instrumental).
Этот человек был ___ (её отец).|её отцом|ей отцом;неё отцом;её отца|её invariable + Masc. irregular: отцом.
Что ты хочешь делать с ___ (твой велосипед)?|твоим велосипедом|твой велосипедом;твоего велосипеда;твоём велосипеде|Masc.: твой → твоим + велосипедом.
Вы будете работать с ___ (мы).|нами|мы;нам;нас|мы → нами.
Это дети. Учитель говорит с ___ (их матери).|их матерями|их матерей;их матерях|их invariable + fem. plural irregular: матерями.`).items}
];


const A1GEN=[
{t:'Ej 1 · Posesión (Чей? Чья? Чьё? Чьи?)',k:'fill',items:P('fill',`
Это машина ___ (брат).|брата|брат;брату;брате|Posesión: masc. cons.+а. Pregunta: Чья это машина?
Это ручка ___ (преподаватель).|преподавателя|преподаватель;преподавателю;преподавателе|Masc. -ь → я. Pregunta: Чья это ручка?
Это дом ___ (сестра).|сестры|сестра;сестру;сестре|Fem. -а → ы (acento final). Pregunta: Чей это дом?
Это велосипед ___ (мальчик).|мальчика|мальчик;мальчику;мальчике|Masc.: +а. Pregunta: Чей это велосипед?
Это документы ___ (секретарь).|секретаря|секретарь;секретарю;секретаре|Masc. -ь → я. Pregunta: Чьи это документы?
Это ресторан ___ (дядя).|дяди|дядя;дядю;дяде|Masc. en -я → и. Pregunta: Чей это ресторан?
Это часы ___ (дедушка).|дедушки|дедушка;дедушку;дедушке|Masc. en -а → и. Pregunta: Чьи это часы?
Это платье ___ (мать).|матери|мать;матерью|Irregular: мать → матери. Pregunta: Чьё это платье?
Это картина ___ (художник).|художника|художник;художнику;художнике|Masc.: +а. Pregunta: Чья это картина?
Это библиотека ___ (университет).|университета|университет;университету;университете|Masc.: +а. Pregunta: Чья это библиотека?
Это зеркало ___ (актриса).|актрисы|актриса;актрису;актрисе|Fem. -а → ы. Pregunta: Чьё это зеркало?
Это сапоги ___ (дочь).|дочери|дочь;дочерью|Irregular: дочь → дочери. Pregunta: Чьи это сапоги?`).items},

{t:'Ej 2 · Ausencia (нет / не было / не будет)',k:'fill',items:P('fill',`
У меня нет ___ (ручка).|ручки|ручка;ручку;ручке|Fem. -а → и. Tras ч → и.
У него нет ___ (переводчик).|переводчика|переводчик;переводчику;переводчике|Masc.: +а.
У них не было ___ (лампа).|лампы|лампа;лампу;лампе|Fem. -а → ы.
У неё нет ___ (машина).|машины|машина;машину;машине|Fem. -а → ы.
В городе нет ___ (музей).|музея|музей;музею;музее|Masc. -й → я.
У вас не будет ___ (экзамен).|экзамена|экзамен;экзамену;экзамене|Masc.: +а.
У тебя нет ___ (словарь)?|словаря|словарь;словарю;словаре|Masc. -ь → я.
У них не было ___ (печенье).|печенья|печенье;печенью;печеньем|Neutro -е → я.
У неё не будет ___ (отпуск).|отпуска|отпуск;отпуску;отпуске|Masc.: +а.
У нас нет ___ (соль).|соли|соль;солью|Fem. -ь → и.`).items},

{t:'Ej 3 · Cantidad (много / мало / сколько...)',k:'fill',items:P('fill',`
На столе стоит бутылка ___ (вино).|вина|вино;вину;вине|Neutro -о → а (acento final).
Я покупаю килограмм ___ (картошка).|картошки|картошка;картошку;картошке|Fem. -а → и. Tras ш → и.
Утром она пьёт чашку ___ (чай).|чая|чай;чаю;чае|Masc. -й → я.
Я ем много ___ (шоколад).|шоколада|шоколад;шоколаду;шоколаде|Masc.: +а.
У нас было немного ___ (лук).|лука|лук;луку;луке|Masc.: +а.
Я хочу килограмм ___ (сыр).|сыра|сыр;сыру;сыре|Masc.: +а.
У нас очень мало ___ (вода).|воды|вода;воду;воде|Fem. -а → ы (acento final).
Он пьёт стакан ___ (молоко) каждый день.|молока|молоко;молоку;молоке|Neutro -о → а.
На ужин я всегда ем тарелку ___ (суп).|супа|суп;супу;супе|Masc.: +а.
Сколько ___ (сахар) ты ешь?|сахара|сахар;сахару;сахаре|Masc.: +а.`).items},

{t:'Ej 4 · Después de números (1)',k:'fill',items:P('fill',`
В комнате есть 2 ___ (стол).|стола|стол;столов;столу|Num. en 2,3,4 → gen. SINGULAR.
В комнате есть 3 ___ (стул).|стула|стул;стульев;стулу|Masc.: cons.+а.
В комнате есть 7 ___ (диван).|диванов|диван;дивана;дивану|Num. en 5-9,0 → gen. PLURAL.
У дедушки есть 3 ___ (внучка).|внучки|внучка;внучек;внучке|Fem. -а → и.
У дедушки есть 5 ___ (внук).|внуков|внук;внука;внуку|Masc. plural: +ов.
Мы работаем 2 ___ (час).|часа|час;часов;часу|Num. en 2 → gen. singular.
Мы работаем 35 ___ (минута).|минут|минута;минуты;минуте|Fem. -а → ∅ (gen. plural).
Она готовит 3 ___ (суп).|супа|суп;супов;супу|Masc.: +а (gen. sing. tras 3).
Она готовит 2 ___ (салат).|салата|салат;салатов;салату|Masc.: +а (gen. sing. tras 2).
Он отдыхает 2 ___ (год).|года|год;лет;году|Num. en 2 → gen. sing. ⚠️ Irregular acento.
Он отдыхает 4 ___ (неделя).|недели|неделя;недель;неделе|Fem. -я → и (gen. sing. tras 4).
В доме 5 ___ (квартира).|квартир|квартира;квартиры;квартире|Fem. -а → ∅ (gen. plural tras 5).
В доме 1 ___ (спортзал).|спортзал|спортзала;спортзалу;спортзале|Num. en 1 → NOMINATIVO.
В книге 14 ___ (рассказ).|рассказов|рассказ;рассказа;рассказу|Masc. plural: +ов.
В книге 1 ___ (сказка).|сказка|сказки;сказке;сказку|Num. en 1 → NOMINATIVO.
На полке 7 ___ (газета).|газет|газета;газеты;газете|Fem. -а → ∅ (gen. plural).
На полке 3 ___ (книга).|книги|книга;книг;книге|Fem. -а → и (gen. sing. tras 3).
В квартире 3 ___ (спальня).|спальни|спальня;спален;спальне|Fem. -я → и.
В квартире 1 ___ (кухня).|кухня|кухни;кухне;кухню|Num. en 1 → NOMINATIVO.
На улице 2 ___ (автобус).|автобуса|автобус;автобусов;автобусу|Masc.: +а (gen. sing.).
На улице 5 ___ (машина).|машин|машина;машины;машине|Fem. -а → ∅ (gen. plural).
В городе 7 ___ (магазин).|магазинов|магазин;магазина;магазину|Masc. plural: +ов.
В городе 5 ___ (аптека).|аптек|аптека;аптеки;аптеке|Fem. -а → ∅ (gen. plural).`).items},

{t:'Ej 5 · Después de números (2)',k:'fill',items:P('fill',`
В спальне 2 ___ (кровать).|кровати|кровать;кроватей;кроватью|Fem. -ь → и (gen. sing. tras 2).
В спальне 3 ___ (кресло).|кресла|кресло;кресел;креслу|Neutro -о → а (gen. sing.).
На столе 2 ___ (яблоко).|яблока|яблоко;яблок;яблоку|Neutro -о → а (gen. sing.).
На столе 5 ___ (конфета).|конфет|конфета;конфеты;конфете|Fem. -а → ∅ (gen. plural).
Я покупаю 3 ___ (помидор).|помидора|помидор;помидоров;помидору|Masc.: +а (gen. sing.).
Я покупаю 5 ___ (яйцо).|яиц|яйцо;яйца;яйцу|Neutro -о → ∅ (gen. plural irregular).
Мы хотим 3 ___ (нож).|ножа|нож;ножей;ножу|Masc. -ж: +а (gen. sing.).
Мы хотим 5 ___ (стакан).|стаканов|стакан;стакана;стакану|Masc. plural: +ов.
На кровати 3 ___ (подушка).|подушки|подушка;подушек;подушке|Fem. -а → и (gen. sing.).
На кровати 2 ___ (одеяло).|одеяла|одеяло;одеял;одеялу|Neutro -о → а (gen. sing.).
В парке 5 ___ (мальчик).|мальчиков|мальчик;мальчика;мальчику|Masc. plural: +ов.
В парке 2 ___ (девочка).|девочки|девочка;девочек;девочке|Fem. -а → и (gen. sing.).
Он берет 3 ___ (карандаш).|карандаша|карандаш;карандашей;карандашу|Masc. -ш: +а (gen. sing.).
Он берет 2 ___ (тетрадь).|тетради|тетрадь;тетрадей;тетрадью|Fem. -ь → и (gen. sing.).
В музее 17 ___ (турист).|туристов|турист;туриста;туристу|Masc. plural: +ов.
В музее 3 ___ (гид).|гида|гид;гидов;гиду|Masc.: +а (gen. sing.).
На фабрике 7 ___ (инженер).|инженеров|инженер;инженера;инженеру|Masc. plural: +ов.
На фабрике 2 ___ (секретарь).|секретаря|секретарь;секретарей;секретарю|Masc. -ь → я (gen. sing.).
Он смотрел 3 ___ (фильм).|фильма|фильм;фильмов;фильму|Masc.: +а (gen. sing.).
Он смотрел 5 ___ (программа).|программ|программа;программы;программе|Fem. -а → ∅ (gen. plural). ⚠️ Doble мм.
В деревне 1 ___ (больница).|больница|больницы;больнице;больницу|Num. en 1 → NOMINATIVO.
В деревне 2 ___ (школа).|школы|школа;школ;школе|Fem. -а → ы (gen. sing.).
В шкафу 3 ___ (рубашка).|рубашки|рубашка;рубашек;рубашке|Fem. -а → и (gen. sing.).
В шкафу 5 ___ (костюм).|костюмов|костюм;костюма;костюму|Masc. plural: +ов.`).items},

{t:'Ej 6 · У + pronombre',k:'fill',items:P('fill',`
Это мой друг. У ___ (он) есть велосипед.|него|его;он;нему|3ª persona + preposición: его → него.
У ___ (я) есть семья и дети.|меня|я;мне;мной|я → меня.
Сейчас в театре опера. После ___ (она) будет концерт.|неё|её;она;ней|3ª persona + preposición: её → неё.
В лесу есть волки? Да, ___ (они) там очень много.|их|они;им;ними|3ª persona + preposición: их → них. ⚠️ Pero aquí sin "у".
У ___ (ты) есть деньги?|тебя|ты;тебе;тобой|ты → тебя.
Где моя футболка? Я смотрел в шкафу. ___ (Она) там нет.|Её|Она;ней|Tras нет: ella → её (genitivo).
Мы инженеры. У ___ (мы) есть интересные проекты.|нас|мы;нам;нами|мы → нас.
Это странное животное. У ___ (оно) есть большие уши.|него|его;оно;нему|3ª persona + preposición: его → него.
Мы можем начинать без ___ (вы)?|вас|вы;вам;вами|вы → вас.
Там аптека. Около ___ (она) есть ресторан.|неё|её;она;ней|3ª persona + preposición: её → неё.
Я не могу жить без ___ (ты)!|тебя|ты;тебе;тобой|ты → тебя.
У ___ (я) есть хорошие новости.|меня|я;мне;мной|я → меня.
У тебя есть карандаш? Нет, у меня ___ (он) нет.|его|он;нему;им|Tras нет: él → его.
Почему вы ужинаете без ___ (мы)?|нас|мы;нам;нами|мы → нас.
Это мои студенты. У ___ (они) сегодня экзамен.|них|они;им;ними|3ª persona + preposición: их → них.
Там озеро. Недалеко от ___ (оно) есть деревня.|него|его;оно;нему|3ª persona + preposición: его → него.
Я не хочу смотреть этот фильм без ___ (вы).|вас|вы;вам;вами|вы → вас.
У меня есть дочь. Я покупаю подарок для ___ (она).|неё|её;она;ней|3ª persona + preposición: её → неё.
В центре стоит стол. Вокруг ___ (он) стоят стулья.|него|его;он;нему|3ª persona + preposición: его → него.
Ты получала письма от ___ (я)?|меня|я;мне;мной|я → меня.
Это большое дерево. Я могу сделать стол из ___ (оно).|него|его;оно;нему|3ª persona + preposición: его → него.
Почему ___ (ты) не было на работе сегодня?|тебя|ты;тебе;тобой|Tras не было: ты → тебя.
У нас есть суп? Да, у нас ___ (он) очень много.|его|он;нему;им|Tras "много": él → его.`).items},

{t:'Ej 7 · Preposiciones (без/для/из/до/после/у/около/от/вокруг)',k:'fill',items:P('fill',`
Мои студенты из ___ (Италия).|Италии|Италия;Италию;Италие|Fem. -ия → -ии (trampa: no -ие).
Я не могу переводить без ___ (словарь).|словаря|словарь;словарю;словаре|Masc. -ь → я.
Он покупает подарок для ___ (родители).|родителей|родители;родителям;родителях|Masc. plural -ь → -ей.
Наша школа около ___ (станция метро).|станции метро|станция метро;станцию метро;станцией метро|Fem. -ия → -ии.
У ___ (журналисты) есть вопросы.|журналистов|журналисты;журналистам;журналистах|Masc. plural: +ов.
Я еду в отпуск после ___ (экзамены).|экзаменов|экзамены;экзаменам;экзаменах|Masc. plural: +ов.
Люди не могут жить без ___ (интернет).|интернета|интернет;интернету;интернете|Masc.: +а.
У ___ (учитель) есть книги.|учителя|учитель;учителю;учителе|Masc. -ь → я.
Мой муж делает мебель из ___ (дерево).|дерева|дерево;дереву;дереве|Neutro -о → а.
Я готовлю торт для ___ (дочь).|дочери|дочь;дочерью|Irregular: дочь → дочери.`).items},

{t:'Ej 8 · У + sustantivo + нет + sustantivo',k:'fill',items:P('fill',`
У ___ (девушка) есть много ___ (обувь).|девушки;обуви|девушка;обувь|Fem. -а → и (gen. sing.) + Fem. -ь → и.
У ___ (студентка) есть много ___ (учебники).|студентки;учебников|студентка;учебники|Fem. -а → и + Masc. plural +ов.
У ___ (официантка) есть много ___ (клиенты).|официантки;клиентов|официантка;клиенты|Fem. -а → и + Masc. plural +ов.
У ___ (бабушка) есть много ___ (внуки).|бабушки;внуков|бабушка;внуки|Fem. -а → и + Masc. plural +ов.
У ___ (внучка) есть много ___ (подарки).|внучки;подарков|внучка;подарки|Fem. -а → и + Masc. plural +ов.
У ___ (кошка) есть много ___ (рыба).|кошки;рыбы|кошка;рыба|Fem. -а → и (ambas).
У ___ (дедушка) есть много ___ (время).|дедушки;времени|дедушка;время|Masc. en -а → и + Irregular: время → времени.
У ___ (девочка) есть много ___ (игрушки).|девочки;игрушек|девочка;игрушки|Fem. -а → и + Fem. plural: inserta -е- tras ш.
У ___ (соседка) есть много ___ (новости).|соседки;новостей|соседка;новости|Fem. -а → и + Fem. plural -ь → -ей.
У ___ (мужчина) есть много ___ (машины).|мужчины;машин|мужчина;машины|Masc. en -а → и + Fem. plural: ∅.`).items},

{t:'Ej 9 · Construye la pregunta',k:'ask',items:P('ask',`
Это собака брата. (de quién)|Чья это собака?|Чей это собака?;Чьё это собака?;Кто это собака?|Concuerda con "собака" (f) → Чья?
Я готовлю суп для сына. (para quién)|Для кого ты готовишь суп?|Что ты готовишь?;Где ты готовишь?;Когда ты готовишь?|Para quién → Для кого?
В городе есть 5 театров. (cuántos)|Сколько театров есть в городе?|Что есть в городе?;Где есть театры?;Как есть театры?|Cantidad → Сколько?
Это компьютер инженера. (de quién)|Чей это компьютер?|Чья это компьютер?;Чьё это компьютер?;Кто это компьютер?|Concuerda con "компьютер" (m) → Чей?
У меня нет кошки. (qué cosa)|Чего у тебя нет?|Что у тебя нет?;Кого у тебя нет?;Где у тебя нет?|Ausencia → Чего?
Это зеркало дочери. (de quién)|Чьё это зеркало?|Чей это зеркало?;Чья это зеркало?;Кто это зеркало?|Concuerda con "зеркало" (n) → Чьё?
В деревне нет больницы. (qué cosa)|Чего нет в деревне?|Что нет в деревне?;Где нет больницы?;Как нет в деревне?|Ausencia → Чего?
У дяди нет сыновей. (qué cosa)|Чего нет у дяди?|Что нет у дяди?;Кого нет у дяди?;Где нет у дяди?|Ausencia (animado plural masculino) → Чего?
Это туфли моей сестры. (de quién)|Чьи это туфли?|Чей это туфли?;Чья это туфли?;Чьё это туфли?|Concuerda con "туфли" (pl) → Чьи?`).items},

{t:'Ej 10 · Сколько + genitivo',k:'fill',items:P('fill',`
Сколько ___ (картошка) вы хотите?|картошки|картошка;картошку;картошке|Fem. -а → и. Сколько + gen.
Сколько ___ (газеты) ты читал?|газет|газеты;газета;газете|Fem. plural -ы → ∅ (gen. plural).
Сколько ___ (чай) он пьёт каждый день?|чая|чай;чаю;чае|Masc. -й → я.
Сколько ___ (деньги) ты хочешь?|денег|деньги;деньга;деньгам|Irregular: деньги → денег.
Сколько ___ (шоколад) она ест?|шоколада|шоколад;шоколаду;шоколаде|Masc.: +а.
Сколько ___ (больницы) есть в городе?|больниц|больница;больницы;больнице|Fem. plural -ы → ∅ (gen. plural). Tras ц.
Сколько ___ (фрукты) ты покупаешь?|фруктов|фрукты;фрукта;фрукту|Masc. plural: +ов.
Сколько ___ (люди) вы знаете?|людей|люди;людя;людям|Irregular: люди → людей.
Сколько ___ (братья) у него есть?|братьев|братья;братов;братев|Irregular: братья → братьев.
Сколько ___ (врачи) здесь работает?|врачей|врачи;врачиов;врач|Masc. -ч: plural -ей.`).items},

{t:'Ej 11 · Posesivo + sustantivo (genitivo plural)',k:'fill',items:P('fill',`
У ___ (твои студенты) будет экзамен?|твоих студентов|твои студенты;твоим студентам;твоими студентами|Plural: твои → твоих + Masc. plural +ов.
Эта девушка из ___ (наш город)!|нашего города|наш города;нашему городу;нашем городе|Masc.: наш → нашего + города.
Около ___ (моё дерево) гуляет собака.|моего дерева|моё дерева;моему дереву;моём дереве|Neutro: моё → моего + дерева.
Мы идём в кино без ___ (твой муж).|твоего мужа|твой мужа;твоему мужу;твоём муже|Masc. irregular: твой → твоего + мужа.
Я готовлю обед для ___ (его друзья).|его друзей|его друзья;ему друзей;ним друзей|его invariable + plural irregular: друзей.
У ___ (наши соседки) есть кошки.|наших соседок|наши соседки;нашим соседкам;нашими соседками|Fem. plural: наши → наших + соседок.
У нас нет ___ (ваш адрес).|вашего адреса|ваш адреса;вашему адресу;вашем адресе|Masc.: ваш → вашего + адреса.
Я беру машину ___ (моя жена).|моей жены|мою жену;моего жену|Fem.: моя → моей + жены.
Повар готовит блюдо из ___ (наши продукты).|наших продуктов|наши продукты;нашим продуктам;нашими продуктами|Plural: наши → наших + +ов.
У ___ (ваш преподаватель) есть вопросы.|вашего преподавателя|ваш преподавателя;вашему преподавателю;вашем преподавателе|Masc. -ь: ваш → вашего + -я.
Около ___ (его деревня) есть река и озеро.|его деревни|его деревню;ему деревни;нем деревни|его invariable + Fem. -я → и.
Это столы ___ (наши секретари).|наших секретарей|наши секретари;нашим секретарям;нашими секретарями|Masc. plural -ь: наши → наших + секретарей.
У ___ (мои дети) есть велосипед.|моих детей|мои дети;моим детям;моими детьми|Plural irregular: мои → моих + детей.
После ___ (его спектакль) мы идём домой.|его спектакля|его спектакль;ему спектакля;нем спектакля|его invariable + Masc. -ь → я.
Бабушка покупает часы для ___ (наш отец).|нашего отца|наш отца;нашему отцу;нашем отце|Masc. irregular: наш → нашего + отца.
Я могу переводить текст без ___ (ваш словарь).|вашего словаря|ваш словаря;вашему словарю;вашем словаре|Masc. -ь: ваш → вашего + словаря.
Здесь много ___ (мои книги).|моих книг|мои книги;моим книгам;моими книгами|Fem. plural: мои → моих + книг.
Я делаю салат из ___ (твои помидоры).|твоих помидоров|твои помидоры;твоим помидорам;твоими помидорами|Masc. plural: твои → твоих + +ов.
У меня нет ___ (твой телефон).|твоего телефона|твой телефона;твоему телефону;твоём телефоне|Masc.: твой → твоего + телефона.
Около ___ (их гараж) есть парк.|их гаража|их гараж;их гаражу;их гараже|их invariable + Masc.: +а.
Мы читали несколько ___ (его рассказы).|его рассказов|его рассказы;ему рассказов;нем рассказов|его invariable + Masc. plural +ов.
У ___ (наш врач) есть много пациентов.|нашего врача|наш врача;нашему врачу;нашем враче|Masc. -ч: наш → нашего + врача.
У нас нет ___ (ваши документы).|ваших документов|ваши документы;вашим документам;вашими документами|Masc. plural: ваши → ваших + +ов.`).items},

{t:'Ej 12 · Construye frases',k:'ask',items:P('ask',`
У / твой друг / нет / моя ручка|У твоего друга нет моей ручки?|У твой друг нет моя ручка;У твоего друга нет мою ручку;У твоему другу нет моей ручки|"У" + gen + "нет" + gen.
Сколько / словари / есть / у / ваш переводчик?|Сколько словарей есть у вашего переводчика?|Сколько словари есть у ваш переводчик;Сколько словарей есть у вашему переводчику;Сколько словаря есть у вашего переводчика|Сколько + gen.pl + у + gen.
У / мои родители / есть / много / друзья и подруги|У моих родителей есть много друзей и подруг.|У мои родители есть много друзья и подруги;У моих родителей есть много другов и подруг;У моих родителей есть много друзей и подругой|"У" + gen.pl + "есть" + "много" + gen.pl.
Сколько / бутылки / вино / ты / обычно / покупать?|Сколько бутылок вина ты обычно покупаешь?|Сколько бутылки вино ты покупаешь;Сколько бутылок вино ты покупаешь;Сколько бутылка вина ты покупаешь|Сколько + gen.pl + gen.sg (sustancia).
Это деревня / наш бабушка и наш дедушка|Это деревня нашей бабушки и нашего дедушки.|Это деревня наш бабушка и наш дедушка;Это деревня нашу бабушку и нашего дедушку;Это деревня нашей бабушке и нашем дедушке|Posesión: "de" = genitivo.`).items},

{t:'Ej 13 · Caza el error',k:'fix',items:P('fix',`
У неё есть 2 сыновей и 5 дочерей.|сына|сыновей;сынов;сыновья|Tras 2 → gen. SINGULAR: сына (no plural).
У их есть много детей.|них|их;они;им|Tras preposición "у": их → них.
Я не ем мясо без соля.|соли|соля;соль;солью|Fem. -ь → -и (genitivo). "соля" no existe.
Чей это часы?|Чьи|Чей;Чья;Чьё|"часы" es solo plural → Чьи? (no Чей).
У него есть много кошк.|кошек|кошк;кошки|Fem. animado plural: quita -а → inserta -е- tras ш.
Это дом моей дедушки.|моего|моей;мою;моё|"дедушка" es MASCULINO → моего (no моей).
Сколько врачов ты знаешь?|врачей|врачиов;врачов;врач|Masc. -ч: plural -ей (no -ов).
У меня есть подруг.|подруга|подруги;подруг;подругу|Tras 1 (implícito) → nominativo. Si es "una amiga" → подруга.
У нас нет собакы.|собаки|собакы;собака;собаку|Fem. -а → -и (genitivo). Tras к → и (no ы).
В городе есть 7 аптеки.|аптек|аптеки;аптека;аптеку|Tras 7 → gen. PLURAL: аптек (no singular аптеки).`).items}
];


const A1REVIEW=[
{t:'Repaso 1 · Pronombres (todos los casos)',k:'fill',items:P('fill',`
Это мой друг. Я разговариваю с ___ (он).|ним|он;его;им|Instrumental con preposición: он → им → ним.
Вы помните ___ (мы)?|нас|мы;нам;нами|Acusativo: мы → нас.
Это наши дети. ___ (Они) зовут Антон и Катя.|Их|Они;Им;Ними|Acusativo: они → их (sin preposición).
Моя бабушка - пенсионерка. ___ (Она) 75 лет.|Ей|Она;Её;Неё|Dativo (edad): она → ей.
Ты хочешь работать со ___ (я)?|мной|я;мне;меня|Instrumental con preposición: я → мной → мной (acento).
Как ___ (вы) зовут?|вас|вы;вам;вами|Acusativo (зовут): вы → вас.
Сколько ___ (ты) лет?|тебе|ты;тебя;тобой|Dativo (edad): ты → тебе.
Это известный актёр. Я читал о ___ (он).|нём|он;его;им|Preposicional con preposición: он → нём.
Извините, я не знаю ___ (вы).|вас|вы;вам;вами|Acusativo: вы → вас.
У ___ (он) есть новая машина.|него|его;он;нему|Genitivo con preposición: его → него.
Это мои внуки. ___ (Они) 5 лет.|Им|Они;Их;Ними|Dativo (edad): они → им.
Я готовлю обед для ___ (вы).|вас|вы;вам;вами|Genitivo con preposición: вы → вас.
Бабушка дарит ___ (я) красивый шарф.|мне|я;меня;мной|Dativo: я → мне.
Это твоя собака? Как ___ (она) зовут?|её|она;ей;неё|Acusativo (зовут): она → её.
Они хотят играть с ___ (мы)?|нами|мы;нам;нас|Instrumental con preposición: мы → нами.
Я часто думаю о ___ (ты).|тебе|ты;тебя;тобой|Preposicional: ты → тебе.
Это мой карандаш. Я ___ (он) рисую.|им|он;его;ним|Instrumental SIN preposición: он → им.
У ___ (мы) есть большой дом.|нас|мы;нам;нами|Genitivo con preposición: мы → нас.
Мы ужинаем с ___ (вы).|вами|вы;вам;вас|Instrumental con preposición: вы → вами.
___ (Ты) нравится танцевать?|Тебе|Ты;Тебя;Тобой|Dativo (нравится): ты → тебе.
Это мой сын. ___ (Он) нужен новый велосипед.|Ему|Он;Его;Нему|Dativo (нужен): он → ему.
Что ты знаешь обо ___ (я)?|мне|я;меня;мной|Preposicional con "обо": я → мне.`).items},

{t:'Repaso 2 · Sustantivos (todos los casos)',k:'fill',items:P('fill',`
Около ___ (аптека) есть магазин.|аптеки|аптека;аптеку;аптеке|Genitivo (около): Fem. -а → и.
Мы часто едим ___ (рыба).|рыбу|рыба;рыбы;рыбе|Acusativo: Fem. -а → у.
Мать думает о ___ (сын).|сыне|сын;сына;сыну|Preposicional: Masc. cons.+е.
___ (Туристка) нравится гулять в городе.|Туристке|Туристка;Туристку;Туристкой|Dativo (нравится): Fem. -а → е.
В ___ (суббота) мы идём в театр.|субботу|суббота;субботы;субботе|Acusativo (día): -а → у.
Моя бабушка живёт в ___ (деревня).|деревне|деревня;деревню;деревней|Preposicional: Fem. -я → е.
Учитель читает ___ (журнал).|журнал|журнала;журналу;журнале|Acusativo: Masc. inanimado = Nom.
Сколько лет ___ (дочь)?|дочери|дочь;дочерью|Dativo: Irregular дочь → дочери.
Я делаю бутерброд с ___ (сыр).|сыром|сыр;сыра;сыру|Instrumental: Masc. +ом.
Завтра она идёт к ___ (подруга).|подруге|подруга;подругу;подругой|Dativo (к): Fem. -а → е.
Я еду на работу на ___ (трамвай).|трамвае|трамвай;трамваю;трамваем|Preposicional (transporte): -й → е.
Ты любишь ___ (брат)?|брата|брат;брату;брате|Acusativo: Masc. animado +а.
У ___ (преподаватель) есть вопрос.|преподавателя|преподаватель;преподавателю;преподавателе|Genitivo (у): Masc. -ь → я.
___ (Мать) нужно новое пальто.|Матери|Мать;Матерью|Dativo: Irregular мать → матери.
Мы смотрим программу о ___ (Россия).|России|Россия;Россию;Россией|Preposicional: Fem. -ия → -ии.
Дети гуляют по ___ (парк).|парку|парк;парка;парке|Dativo (по): Masc. +у.
Я покупаю подарок для ___ (племянник).|племянника|племянник;племяннику;племяннике|Genitivo (для): Masc. +а.
Ты идёшь в пятницу на ___ (выставка)?|выставку|выставка;выставки;выставке|Acusativo (movimiento): -а → у.
Она готовит курицу с ___ (картошка).|картошкой|картошка;картошку;картошке|Instrumental (с): Fem. -а → ой.
Я не могу переводить без ___ (словарь).|словаря|словарь;словарю;словаре|Genitivo (без): Masc. -ь → я.
У меня нет ___ (собака).|собаки|собака;собаку;собаке|Genitivo (нет): Fem. -а → и.
___ (Лето) мы едем в отпуск.|Летом|Лето;Лету;Лете|Instrumental (tiempo): Neutro +ом.
Художник рисует ___ (ручка).|ручкой|ручка;ручку;ручке|Instrumental (instrumento): Fem. -а → ой. SIN preposición.
Мой дедушка был ___ (писатель).|писателем|писатель;писателя;писателю|Instrumental (быть): Masc. -ь → ем.`).items},

{t:'Repaso 3 · Plural (todos los casos)',k:'fill',items:P('fill',`
Я дарю подарок ___ (дети).|детям|дети;детей;детях|Dativo plural irregular: дети → детям.
В ___ (города) есть театры и музеи.|городах|города;городов;городам|Preposicional plural: +ах.
У ___ (переводчики) есть словари.|переводчиков|переводчики;переводчикам;переводчиках|Genitivo plural: +ов.
Она делает салат с ___ (помидоры).|помидорами|помидоры;помидоров;помидорах|Instrumental plural: +ами.
На дороге много ___ (машины).|машин|машины;машина;машине|Genitivo plural: Fem. -ы → ∅.
У меня есть пять ___ (братья).|братьев|братья;братов;братев|Genitivo plural irregular: братья → братьев.
___ (Девушки) нравятся красивые туфли.|Девушкам|Девушки;Девушек;Девушках|Dativo plural: Fem. -а → ам.
Писатель пишет о ___ (люди).|людях|люди;людей;людям|Preposicional plural irregular: люди → людях.
Завтра она идёт в гости к ___ (родители).|родителям|родители;родителей;родителях|Dativo plural: Masc. -ь → ям.
Я покупаю ___ (фрукты) на рынке.|фрукты|фруктов;фруктам;фруктах|Acusativo plural inanimado = Nom.
У неё нет ___ (кошки).|кошек|кошки;кошка;кошке|Genitivo plural: Fem. animado → inserta -е- tras ш.
Сыновья пишут письма ___ (матери).|матерям|матери;матерей;матерях|Dativo plural irregular: матери → матерям.
Музыканты играют на ___ (скрипки).|скрипках|скрипки;скрипок;скрипкам|Preposicional plural: Fem. -и → ах.
В ___ (упражнения) есть ошибки.|упражнениях|упражнения;упражнений;упражнениям|Preposicional plural: Neutro -ия → иях.
Я не хочу идти в кино без ___ (друзья).|друзей|друзья;другов;друг|Genitivo plural irregular: друзья → друзей.
___ (Врачи) нужны хорошие лекарства.|Врачам|Врачи;Врачей;Врачах|Dativo plural: Masc. -ч → +ам (acento final).
В музее гид рассказывает о ___ (картины).|картинах|картины;картин;картинам|Preposicional plural: Fem. -ы → ах.
Бизнесмен разговаривает с ___ (клиенты).|клиентами|клиентов;клиентам;клиентах|Instrumental plural: +ами.
Переводчик знает много ___ (слова).|слов|слова;словам;словах|Genitivo plural: Neutro -а → ∅.
У ___ (официанты) нет работы.|официантов|официанты;официантам;официантах|Genitivo plural (у): +ов.
На столе нет ___ (конфеты).|конфет|конфеты;конфета;конфете|Genitivo plural: Fem. -ы → ∅.
Я мало сплю перед ___ (экзамены).|экзаменами|экзаменов;экзаменам;экзаменах|Instrumental plural (перед): +ами.
___ (Мальчики) нравится играть.|Мальчикам|Мальчики;Мальчиков;Мальчиках|Dativo plural: +ам.
Сколько ___ (квартиры) у тебя есть?|квартир|квартиры;квартира;квартире|Genitivo plural (сколько): Fem. -ы → ∅.`).items},

{t:'Repaso 4 · Posesivo + sustantivo (todos los casos)',k:'fill',items:P('fill',`
Я часто вижу здесь ___ (мои друзья).|моих друзей|мои друзья;моим друзьям;моими друзьями|Acusativo plural animado irregular: моих + друзей.
У ___ (твой брат) есть дети?|твоего брата|твой брата;твоему брату;твоём брате|Genitivo: твой → твоего + брата.
Как зовут ___ (ваш дедушка)?|вашего дедушку|ваш дедушку;вашему дедушке;вашем дедушке|Acusativo animado: ваш → вашего + дедушку.
Это подарок для ___ (его мать).|его матери|ему матери;нем матери|Genitivo: его invariable + матери (irregular).
Я всё знаю об ___ (их проблемы).|их проблемах|их проблемы;их проблемам;их проблемами|Preposicional plural: их invariable + ах.
___ (Наши юристы) нужны эти документы.|Нашим юристам|Наши юристы;Наших юристов;Нашими юристами|Dativo plural: нашим + ам.
Завтра я иду к ___ (ваш врач).|вашему врачу|ваш врачу;вашего врача;вашем враче|Dativo: ваш → вашему + врачу.
В ___ (её деревня) есть больница?|её деревне|её деревню;её деревной|Preposicional: её invariable + деревне.
У меня нет ___ (твоя ручка).|твоей ручки|твою ручку;твоего ручку|Genitivo: твоя → твоей + ручки.
Я работаю без ___ (мой компьютер).|моего компьютера|мой компьютера;моему компьютеру;моём компьютере|Genitivo: мой → моего + компьютера.
На ___ (наша улица) есть магазин?|нашей улице|нашу улицу;нашего улицу|Preposicional: наша → нашей + улице.
___ (Её дочь) 17 лет.|Её дочери|Её дочь;Её дочерью|Dativo (edad): её invariable + дочери (irregular).
Мы разговариваем с ___ (наш преподаватель).|нашим преподавателем|наш преподавателем;нашего преподавателя;нашем преподавателе|Instrumental: наш → нашим + ем.
Я читал много ___ (ваши книги).|ваших книг|ваши книги;вашим книгам;вашими книгами|Genitivo plural: ваших + книг.
___ (Её сыновья) нравится петь.|Её сыновьям|Её сыновья;Её сыновей;Её сыновьями|Dativo plural irregular: её invariable + сыновьям.
___ (Мой муж) зовут Дмитрий.|Моего мужа|Мой мужа;Моему мужу;Моём муже|Acusativo (зовут): мой → моего + мужа.
Я иду в кино с ___ (твоя сестра).|твоей сестрой|твою сестру;твоего сестру|Instrumental: твоя → твоей + сестрой.
Под ___ (ваш стол) лежит газета.|вашим столом|ваш столом;вашего стола;вашем столе|Instrumental: ваш → вашим + столом.
Мы часто гуляем по ___ (наш город).|нашему городу|наш городу;нашего города;нашем городе|Dativo: наш → нашему + городу.
В ___ (его квартира) нет холодильника.|его квартире|его квартиру;его квартирой|Preposicional: его invariable + квартире.
Я никогда не видел ___ (её подруги).|её подруг|её подруги;её подругам;её подругами|Acusativo plural animado: её invariable + подруг.
Мы даём подарки ___ (ваши внуки).|вашим внукам|ваших внуков;вашими внуками;ваши внуки|Dativo plural: вашим + ам.
Почему ты ешь ___ (моя ложка)?|моей ложкой|мою ложку;моего ложку|Instrumental (instrumento): моя → моей + ложкой. SIN preposición.
Это машина ___ (ваш экономист)?|вашего экономиста|ваш экономиста;вашему экономисту;вашем экономисте|Genitivo: ваш → вашего + экономиста.`).items}
];


const B1PREP=[
{t:'Ej 1 · Sustantivos en preposicional',k:'fill',items:P('fill',`
Мы живём в ___ (город).|городе|город;городу;городом|Masc. cons.+е. Lugar (Где?).
Дедушка гуляет в ___ (парк).|парке|парк;парку;парком|Masc. cons.+е.
Я покупаю журналы в ___ (киоск).|киоске|киоск;киоску;киоском|Masc. cons.+е. ⚠️ Tras к → е (no ы).
Картина висит на ___ (стена).|стене|стена;стену;стеной|Fem. -а → -е (acento desplazado).
Дети играют на ___ (улица).|улице|улица;улицу;улицей|Fem. -а → -е. Excepción: SIEMPRE на улице.
Люди отдыхают на ___ (пляж).|пляже|пляж;пляжу;пляжом|Masc. -ж: +е (no о átona).
Мы обедаем на ___ (кухня).|кухне|кухня;кухню;кухней|Fem. -я → -е.
Кошка лежит на ___ (диван).|диване|диван;дивану;диваном|Masc. cons.+е.
Друзья ужинают в ___ (ресторан).|ресторане|ресторан;ресторану;рестораном|Masc. cons.+е.
Моя сестра работает в ___ (больница).|больнице|больница;больницу;больницей|Fem. -а → -е. Tras ц → е.`).items},

{t:'Ej 2 · ¿в o на?',k:'pick',items:P('pick',`
Я покупаю хлеб ___ рынке.|на|в|рынок siempre con на: на рынке.
Повар работает ___ ресторане.|в|на|Espacio cerrado → в.
Нож лежит ___ столе.|на|в|Superficie → на.
Инженер работает ___ заводе.|на|в|Excepción fija: SIEMPRE на заводе.
Мои родители живут ___ деревне.|в|на|деревня → в деревне.
Люди гуляют ___ парке.|в|на|Espacio cerrado → в.
Дети играют ___ улице.|на|в|Excepción fija: SIEMPRE на улице.
___ площади есть театр.|На|В|Excepción fija: SIEMPRE на площади.
Посол работает ___ посольстве.|в|на|Edificio → в.
Почтальон работает ___ почте.|на|в|Excepción fija: SIEMPRE на почте.`).items},

{t:'Ej 3 · Forma correcta (-у vs -е)',k:'fill',items:P('fill',`
Медведь живёт в ___ (лесу / лесе).|лесу|лесе;лес|в + lugar (Где?) → 2º preposicional -у. "о лесе" sería -е.
Вчера я читал статью о ___ (порту / порте).|порте|порту;порт|о + tema (О чём?) → -е normal. Solo в/на + lugar usa -у.
Одежда лежит в ___ (шкафу / шкафе).|шкафу|шкафе;шкаф|в + lugar → -у.
Сын часто думает о ___ (матери / мате / мати).|матери|мате;мати;матерью|Irregular: мать → матери (prep/dat/gen).
Телевизор стоит в ___ (углу / угле / уголе).|углу|угле;уголе;угол|в + lugar → углу.
Мы смотрим новые слова в ___ (словаре / словари / словаре).|словаре|словари;словарю;словарём|Masc. -ь → -е (no -и).
Раньше он жил в ___ (России / Россие).|России|Россие;Россию;Россией|Fem. -ия → -ии (trampa: no -ие).
Строители говорят о ___ (мосту / мосте).|мосте|мосту;мост|о + tema → -е normal (no -у).
В ___ (упражнении / упражнение) есть ошибка.|упражнении|упражнение;упражненью;упражненьем|Neutro -ие → -ии.
В письме отец спрашивает о ___ (дочери / дочи / доче).|дочери|дочи;доче;дочерью|Irregular: дочь → дочери.`).items},

{t:'Ej 4 · Tema (О чём? О ком?)',k:'fill',items:P('fill',`
Мои родители часто спорят о ___ (политика).|политике|политика;политику;политикой|Fem. -а → -е. о + tema.
Инженер мечтает об ___ (отпуск).|отпуске|отпуск;отпуску;отпуском|Masc. cons.+е. "об" ante vocal.
Люди мало думают об ___ (экология).|экологии|экологие;экологию;экологией|Fem. -ия → -ии (trampa).
Учитель рассказывает о ___ (музей).|музее|музей;музею;музеем|Masc. -й → -е (doble е).
Он спрашивал меня об ___ (история).|истории|историе;историю;историей|Fem. -ия → -ии.
Философ думает о ___ (жизнь).|жизни|жизнь;жизнью;жизне|Fem. -ь → -и (no -е).
Я часто вспоминаю о ___ (мать).|матери|мате;мати;матерью|Irregular: мать → матери.
Мы любим фильмы о ___ (природа).|природе|природа;природу;природой|Fem. -а → -е.
Студент спрашивает о ___ (задание).|задании|задание;заданью;заданием|Neutro -ие → -ии.
Журналист пишет об ___ (аэропорт).|аэропорте|аэропорту;аэропорт;аэропортом|Masc. cons.+е.`).items},

{t:'Ej 5 · Transporte, instrumentos, ropa, meses',k:'fill',items:P('fill',`
Наташа едет на работу на ___ (трамвай).|трамвае|трамвай;трамваю;трамваем|Masc. -й → -е. Transporte.
Мой дядя хорошо играет на ___ (пианино).|пианино|пианине;пианину;пианиным|⚠️ пианино es INVARIABLE.
Они едут в отпуск в ___ (ноябрь).|ноябре|ноябрь;ноябрю;ноябрём|Masc. -ь → -е. Mes.
Мальчик хочет играть на ___ (гитара).|гитаре|гитара;гитару;гитарой|Instrumento musical → prep. con на.
На углу стоит человек в ___ (костюм).|костюме|костюм;костюму;костюмом|Ropa → prep. con в.
Где ты отдыхал в ___ (май)?|мае|май;маю;маем|Masc. -й → -е (acento en la raíz: мае).
Почему ты в ___ (пижама)?|пижаме|пижама;пижаму;пижамой|Ropa → prep.
Бизнесмен часто летает на ___ (самолёт).|самолёте|самолёт;самолёту;самолётом|Transporte → -е.
Мы не любим плавать на ___ (корабль).|корабле|корабль;кораблю;кораблём|Masc. -ь → -е. Transporte.
Гости едут домой на ___ (такси).|такси|таксине;таксину;таксим|⚠️ такси es INVARIABLE.`).items},

{t:'Ej 6 · Construye la pregunta',k:'ask',items:P('ask',`
Я читаю книги в библиотеке. (dónde)|Где ты читаешь книги?|Что ты читаешь?;На чём ты читаешь?;Когда ты читаешь?|Lugar → Где?
Иван едет в театр на машине. (en qué transporte)|На чём Иван едет в театр?|Где Иван едет?;Что Иван едет?;Когда Иван едет?|Transporte → На чём?
Мы были в Москве в июле. (cuándo)|Когда вы были в Москве?|Где вы были?;Что вы были?;Как вы были?|Mes → Когда?
Турист спрашивает о городе. (sobre qué)|О чём спрашивает турист?|Где спрашивает?;Что спрашивает?;Как спрашивает?|Tema → О чём?
Моя дочь играет на скрипке. (en qué instrumento)|На чём играет твоя дочь?|Где играет?;Что играет?;Как играет?|Instrumento → На чём?
Я иду на вечеринку в платье. (con qué ropa)|В чём ты идёшь на вечеринку?|Где ты идёшь?;Что ты идёшь?;Когда ты идёшь?|Ropa → В чём?
Дети играют в саду. (dónde)|Где играют дети?|Что играют?;На чём играют?;Когда играют?|Lugar → Где?
Катя катается на велосипеде. (en qué)|На чём катается Катя?|Где катается?;Что катается?;Как катается?|Transporte/juego → На чём?
Журналист пишет об актёре. (sobre quién)|О ком пишет журналист?|О чём пишет?;Где пишет?;Когда пишет?|Tema persona → О ком?
Музыкант играет на флейте. (en qué)|На чём играет музыкант?|Где играет?;Что играет?;Как играет?|Instrumento → На чём?`).items},

{t:'Ej 7 · Pronombres personales',k:'fill',items:P('fill',`
Это её муж. Она часто думает о ___ (он).|нём|он;его;им|Prep. con prep.: он → нём.
Ты тоже думаешь обо ___ (я)?|мне|меня;мной|Prep. con "обо": я → мне.
Это поезд. Завтра ты едешь на ___ (он) в Москву.|нём|он;его;им|Prep. con prep.: он → нём.
Это мои родители. Я часто говорю о ___ (они).|них|они;им;ними|Prep. con prep.: они → них.
Наша родина – Россия. Мы всегда думаем о ___ (она).|ней|она;её;ей|Prep. con prep.: она → ней.
Это новое платье. Я иду в ___ (оно) в театр.|нём|оно;его;им|Prep. con prep.: оно → нём.
Это его родной город. В ___ (он) живут его родители.|нём|он;его;им|Prep. con prep.: он → нём.
Ты никогда не думаешь о ___ (мы).|нас|мы;нам;нами|Prep.: мы → нас.
Мы часто думаем о ___ (вы).|вас|вы;вам;вами|Prep.: вы → вас.
Это моя машина. На ___ (она) я еду на работу.|ней|она;её;ей|Prep. con prep.: она → ней.
Это столы. На ___ (они) стоят красивые вазы.|них|они;им;ними|Prep. con prep.: они → них.
Это наша улица. На ___ (она) мы живём.|ней|она;её;ей|Prep. con prep.: она → ней.
Мы спортсмены. В газете пишут о ___ (мы).|нас|мы;нам;нами|Prep.: мы → нас.
Ты новый студент. Мы слышали о ___ (ты).|тебе|ты;тебя;тобой|Prep.: ты → тебе.
Вы известный писатель. Мы читали о ___ (вы).|вас|вы;вам;вами|Prep.: вы → вас.
Это озеро. В ___ (оно) плавают рыбы.|нём|оно;его;им|Prep. con prep.: оно → нём.
Это наши велосипеды. Мы катаемся на ___ (они) в парке.|них|они;им;ними|Prep. con prep.: они → них.
Ты известный врач. Я слышала о ___ (ты).|тебе|ты;тебя;тобой|Prep.: ты → тебе.
Мы ничего не знаем о ___ (вы).|вас|вы;вам;вами|Prep.: вы → вас.
Это гитара. Твой брат играет на ___ (она)?|ней|она;её;ей|Prep. con prep.: она → ней.
Что ты думаешь обо ___ (я)?|мне|я;меня;мной|Prep. con "обо": я → мне.
Это мои ботинки. Я иду в ___ (они) на вечеринку.|них|они;им;ними|Prep. con prep.: они → них.
Где твоя гитара? Почему ты не играешь на ___ (она)?|ней|она;её;ей|Prep. con prep.: она → ней.`).items},

{t:'Ej 8 · Preposicional plural',k:'fill',items:P('fill',`
Студенты говорят о ___ (преподаватели).|преподавателях|преподавателяхь;преподавателям;преподавателей|Masc. plural -ь → -ях.
Дети играют на ___ (скрипки).|скрипках|скрипкахь;скрипкам;скрипок|Fem. plural -и → -ах.
Цветы растут в ___ (сады).|садах|садам;садов|Masc. plural +ах (acento final).
Спортсмен бегает в парке в ___ (кроссовки).|кроссовках|кроссовкахь;кроссовкам;кроссовок|Masc. plural +ах.
Ветеринар рассказывает о ___ (кошки).|кошках|кошкахь;кошкам;кошек|Fem. plural +ах.
Она часто думает о ___ (родители).|родителях|родителяхь;родителям;родителей|Masc. plural -ь → -ях.
В ___ (музеи) гуляют туристы.|музеях|музеяхь;музеям;музеев|Masc. plural -й → -ях.
Моя подруга не летает на ___ (самолёты).|самолётах|самолётахь;самолётам;самолётов|Masc. plural +ах.
Учитель спрашивает о ___ (писатели).|писателях|писателяхь;писателям;писателей|Masc. plural -ь → -ях.
Зимой люди ходят в ___ (шапки).|шапках|шапкахь;шапкам;шапок|Fem. plural +ах.
В ___ (упражнения) есть трудные слова.|упражнениях|упражненияхь;упражнениям;упражнений|Neutro plural -ия → -иях.
Раньше люди ездили на ___ (лошади).|лошадях|лошадяхь;лошадям;лошадей|Fem. plural -ь → -ях.`).items},

{t:'Ej 9 · Clasifica por función',k:'sort',cols:['Где?','Когда?','О ком?','О чём?','В чём?','На чём?'],items:P('sort',`
в марте|1|Mes → Cuando?
на поездах|5|Transporte → На чём?
в мае|1|Mes → Cuando?
на мосту|0|Lugar → Где?
в августе|1|Mes → Cuando?
в этом году|1|Tiempo → Cuando?
на такси|5|Transporte invariable → На чём?
о природе|3|Tema → О чём?
на флейте|5|Instrumento → На чём?
о еде|3|Tema → О чём?
о кошке|2|Tema persona/animal → О ком?
в пальто|4|Ropa invariable → В чём?
в юбке|4|Ropa → В чём?
в углу|0|Lugar → Где?
в сапогах|4|Ropa → В чём?
в гостиной|0|Lugar → Где?
о матери|2|Tema persona → О ком?
на родине|0|Lugar → Где?
на корабле|5|Transporte → На чём?`).items},

{t:'Ej 10 · Posesivo + sustantivo (masc./neutro)',k:'fill',items:P('fill',`
В ___ (моя квартира) есть большой балкон.|моей квартире|мою квартиру;моего квартиру|Fem.: моя → моей + квартире.
Этот человек живёт на ___ (наш этаж).|нашем этаже|наш этаже;нашего этажа|Masc.: наш → нашем + этаже. ⚠️ Acento этаже.
Что ты думаешь о ___ (наше предложение)?|нашем предложении|нашем предложение;нашего предложения;нашим предложением|Neutro -ие: нашем + предложении.
Можешь идти в театр в ___ (моё платье).|моём платье|мою платье;моего платья;моим платьем|Neutro: моё → моём + платье.
Мой брат - музыкант. Я играю на ___ (его гитара).|его гитаре|его гитара;ему гитаре;нем гитаре|его invariable + гитаре.
Мы ничего не знаем об ___ (их жизнь).|их жизни|их жизнь;их жизнью;них жизни|их invariable + жизни (Fem. -ь → -и).
Я еду в деревню на ___ (твоя машина).|твоей машине|твою машину;твоего машину|Fem.: твоя → твоей + машине.
Что вы говорили о ___ (её сестра)?|её сестре|её сестра;её сестру;ней сестре|её invariable + сестре.
Кто играет на ___ (ваша скрипка)?|вашей скрипке|вашу скрипку;вашего скрипку|Fem.: ваша → вашей + скрипке.
Мои вещи лежат в ___ (твой шкаф).|твоём шкафу|твой шкафу;твоего шкафа;твоём шкафе|Masc. -ф: твой → твоём + шкафу (2º prep. -у).`).items},

{t:'Ej 11 · Posesivo + sustantivo (plural)',k:'fill',items:P('fill',`
В ___ (ваши магазины) есть всё!|ваших магазинах|ваши магазины;вашим магазинам;вашими магазинами|Plural: ваши → ваших + магазинах.
Он часто спрашивает о ___ (мои братья).|моих братьях|моим братьях;моих братьяхь;моих братьев|Plural irregular: моих + братьях.
На ___ (наши пианино) играли известные люди.|наших пианино|наших пианинах;нашим пианино;нашими пианинами|⚠️ пианино invariable: solo el posesivo cambia.
Я иду в гости в ___ (твои туфли).|твоих туфлях|твои туфли;твоим туфлям;твоими туфлями|Plural: твои → твоих + туфлях.
Мы не летаем на ___ (их самолёты).|их самолётах|их самолёты;их самолётам;их самолётами|их invariable + самолётах.
Повар много знает о ___ (наши блюда).|наших блюдах|наши блюда;нашим блюдам;нашими блюдами|Plural: наших + блюдах.
Я рассказываю о ___ (его сыновья).|его сыновьях|его сыновья;ему сыновьях;нем сыновьях|его invariable + plural irregular: сыновьях.
На ___ (её уроки) всегда интересно.|её уроках|её уроки;ей уроках;неё уроках|её invariable + уроках.
Врачи разговаривают об ___ (их пациенты).|их пациентах|их пациенты;их пациентам;их пациентами|их invariable + пациентах.
Журналист пишет о ___ (ваши газеты).|ваших газетах|ваши газеты;вашим газетам;вашими газетами|Plural: ваших + газетах.`).items},

{t:'Ej 12 · Этот + sustantivo',k:'fill',items:P('fill',`
Я не хочу идти в кино в ___ (это платье).|этом платье|эту платье;этого платья;этим платьем|Neutro: это → этом + платье.
Моя сестра раньше играла на ___ (эта гитара).|этой гитаре|эту гитару;этого гитару|Fem.: эта → этой + гитаре.
Они едут в отпуск на ___ (эта неделя).|этой неделе|эту неделю;этого неделю|Fem.: эта → этой + неделе.
Его родители живут в ___ (эта деревня).|этой деревне|эту деревню;этого деревню|Fem.: эта → этой + деревне.
Машины стоят на ___ (этот мост).|этом мосту|этот мосту;этого моста;этом мосте|Masc.: этот → этом + мосту (2º prep.).
Я читал в газете об ___ (эти актёры).|этих актёрах|эти актёры;этим актёрам;этими актёрами|Plural: эти → этих + актёрах.
Он давно мечтал об ___ (это путешествие).|этом путешествии|это путешествие;этого путешествия;этим путешествием|Neutro -ие: этом + путешествии.
Я занимаюсь спортом в ___ (эта одежда).|этой одежде|эту одежду;этого одежду|Fem.: эта → этой + одежде.
Полиция летает на ___ (эти вертолёты).|этих вертолётах|эти вертолёты;этим вертолётам;этими вертолётами|Plural: эти → этих + вертолётах.
Наши дети были в Москве в ___ (этот год).|этом году|этот год;этого года;этом годе|Masc.: этот → этом + году (2º prep.).`).items},

{t:'Ej 13 · Adjetivo + sustantivo',k:'fill',items:P('fill',`
Семья отдыхает на ___ (экзотический остров).|экзотическом острове|экзотический острове;экзотического острова;экзотическим островом|Masc.: ый→ом, cons.+е.
Мы хотим жить в ___ (тихий район).|тихом районе|тихий районе;тихого района;тихим районом|Masc. -ий: ий→ем (tras ш/ж/ч/щ), cons.+е.
Он смотрел передачу об ___ (умные слоны).|умных слонах|умные слонах;умным слонам;умными слонами|Plural: ые→ых + ах.
Ребёнок катается на ___ (новый велосипед).|новом велосипеде|новый велосипеде;нового велосипеда;новым велосипедом|Masc.: ый→ом + е.
Я смотрел этот фильм на ___ (прошлая неделя).|прошлой неделе|прошлую неделю;прошлого неделю|Fem.: ая→ой + е.
Моя сестра мечтает о ___ (дорогое пальто).|дорогом пальто|дорогое пальто;дорогого пальто|⚠️ Neutro invariable: adjetivo ый→ом, пальто no cambia.
Врач работает в ___ (белый халат).|белом халате|белый халате;белого халата;белым халатом|Masc.: ый→ом + е.
В ___ (следующий октябрь) я буду в Москве.|следующем октябре|следующий октябре;следующего октября;следующим октябрём|Masc. -ий: ий→ем + е.
Мы ищем слова в ___ (большие словари).|больших словарях|большие словарях;большим словарям;большими словарями|Plural: ие→их + ях.
Бизнесмен думает о ___ (важные контракты).|важных контрактах|важные контракты;важным контрактам;важными контрактами|Plural: ые→ых + ах.`).items},

{t:'Ej 14 · Crea frases',k:'ask',items:P('ask',`
Я / ехать / работа / новая машина|Я еду на работу на новой машине.|Я ехать работа новая машина;Я еду на работу на новую машину;Я еду на работа на новой машине|Transporte: на + prep. Fem. ая→ой.
Инженер / работать / большой завод|Инженер работает на большом заводе.|Инженер работает в большом заводе;Инженер работает на большого завода;Инженер работает на большом заводом|Lugar: на + prep. Masc. ый→ом + е. Excepción: на заводе.
Девушка / думать / сложный экзамен|Девушка думает о сложном экзамене.|Девушка думает о сложного экзамена;Девушка думает о сложном экзамен;Девушка думает сложном экзамене|Tema: о + prep. Masc. ый→ом + е.
Мы / быть / Россия / прошлый год|Мы были в России в прошлом году.|Мы были в России в прошлый год;Мы были в Россие в прошлом году;Мы были в России в прошлом годе|Tiempo: в + prep. Masc. ый→ом + году (2º prep.).
Музыканты / играть / дорогие скрипки|Музыканты играют на дорогих скрипках.|Музыканты играют на дорогие скрипки;Музыканты играют на дорогих скрипке;Музыканты играют на дорогим скрипках|Instrumento: на + prep. Plural ие→их + ах.`).items},

{t:'Ej 15 · Texto: la historia de Tom',k:'fill',items:P('fill',`
Том жил в ___ (Англия).|Англии|Англие;Англию;Англией|Fem. -ия → -ии.
...в ___ (маленький город).|маленьком городе|маленький городе;маленького города;маленьким городом|Masc. ый→ом + е.
...а сейчас он живёт в ___ (Москва).|Москве|Москва;Москву;Москвой|Fem. -а → -е.
...в ___ (хороший и тихий район).|хорошем и тихом районе|хороший и тихий районе;хорошего и тихого района;хорошим и тихим районом|Masc. ий→ем (tras ш/ж/ч/щ) + е.
...учится в ___ (университет) на ___ (исторический факультет).|университете;историческом факультете|университет;исторический факультет|Masc. cons.+е; Masc. ий→ем + е.
На ___ (следующая неделя) у него есть экзамен.|следующей неделе|следующую неделю;следующего неделю|Fem. ая→ой + е.
Том читает книги о ___ (русская история).|русской истории|русскую историю;русской историе|Fem. ая→ой + -ии (trampa).
В ___ (Россия) Том часто думает о ___ (друзья, родители, братья и сёстры).|России;друзьях, родителях, братьях и сёстрах|Россие;друзьях, родителях, братьях и сёстрах|Fem. -ия→-ии; plurales irregulares -ьях, -ях, -ах.
Они тоже часто думают о ___ (он).|нём|он;его;им|Prep. con prep.: он → нём.
Сегодня в ___ (Большой театр) есть интересный концерт.|Большом театре|Большой театре;Большого театра;Большом театр|Masc. ой→ом + е.
Музыкант будет играть на ___ (скрипка).|скрипке|скрипка;скрипку;скрипкой|Fem. -а → -е. Instrumento.
Том идёт в театр в ___ (красивый костюм).|красивом костюме|красивый костюме;красивого костюма;красивым костюмом|Masc. ый→ом + е. Ropa.
Он едет в театр на ___ (автобус).|автобусе|автобус;автобусу;автобусом|Masc. cons.+е. Transporte.`).items}
];


const B1ACC=[
{t:'Ej 1 · Sustantivos en acusativo',k:'fill',items:P('fill',`
Вечером он всегда читает ___ (газета).|газету|газета;газеты;газете|Fem. -а → -у. Objeto directo.
Завтра иностранцы идут на ___ (экскурсия).|экскурсию|экскурсия;экскурсии;экскурсие|Fem. -ия → -ию (trampa: no -ие).
Он занимается спортом в ___ (воскресенье).|воскресенье|воскресенья;воскресенью;воскресеньи|Neutro -е: Ac = Nom.
Мы смотрим передачу про ___ (актёр).|актёра|актёр;актёру;актёре|Masc. animado: +а.
Девушка покупает ___ (юбка).|юбку|юбка;юбки;юбке|Fem. -а → -у.
Вчера я видел ___ (брат).|брата|брат;брату;брате|Masc. animado: +а.
Большое спасибо за ___ (подарок).|подарок|подарка;подарку;подарке|Masc. inanimado: Ac = Nom. "за" + Ac.
Наш друг играет в ___ (теннис).|теннис|тенниса;теннису;теннисе|Deporte (m inanim): Ac = Nom.
Рабочие идут на ___ (фабрика).|фабрику|фабрика;фабрики;фабрике|Movimiento: Fem. -а → -у.
Как зовут ___ (учитель)?|учителя|учитель;учителю;учителе|Masc. animado -ь → я.`).items},

{t:'Ej 2 · Preposiciones (про/за/в/во/на)',k:'pick',items:P('pick',`
Он изучает русский ___ вторник.|во|в;на;про|Día con consonante cluster: во вторник.
Завтра мы едем ___ деревню.|в|на;за;про|Movimiento a lugar: в + Ac.
Туристы платят ___ билет в музей.|за|в;на;про|"pagar por" → за + Ac.
В выходные мы летим ___ Германию.|в|на;за;про|Movimiento a país: в + Ac.
Дедушка любит рассказывать ___ молодость.|про|за;в;на|"sobre" (coloquial) → про + Ac.
Их сын отлично играет ___ шахматы.|в|на;за;про|Deporte/juego: в + Ac.
Он был в университете ___ четверг.|в|во;на;про|Día: в + Ac.
Мы всегда должны говорить спасибо ___ помощь.|за|в;на;про|"gracias por" → за + Ac.
Ваши друзья тоже идут ___ оперу?|на|в;за;про|Movimiento a evento: на + Ac.
Её муж не любит говорить ___ работу.|про|за;в;на|"sobre" → про + Ac.`).items},

{t:'Ej 3 · Pronombres personales',k:'fill',items:P('fill',`
Это мой муж. ___ (Он) зовут Антон.|Его|Он;Нему;Им|Acusativo (зовут): он → его.
Это известная певица. Я читал про ___ (она).|неё|она;её;ей|"про" + prep.: она → её → неё.
Это трудное упражнение. Я делаю ___ (оно) целый час.|его|оно;ним;ему|Acusativo: оно → его.
Это мои друзья. ___ (Они) зовут Иван и Дима.|Их|Они;Ним;Ими|Acusativo: они → их.
Извините, я ___ (вы) не знаю.|вас|вы;вам;вами|Acusativo: вы → вас.
Вы уже платили за чай? Да, я уже платил за ___ (он).|него|он;его;ним|"за" + prep.: он → его → него.
Как ___ (ты) зовут?|тебя|ты;тебе;тобой|Acusativo (зовут): ты → тебя.
Здравствуйте, ___ (я) зовут Николай.|меня|я;мне;мной|Acusativo (зовут): я → меня.
Завтра я иду на выставку. Вы тоже идёте на ___ (она)?|неё|она;её;ей|"на" + prep. (movimiento): она → её → неё.
Я ___ (вы) никогда не видел здесь раньше.|вас|вы;вам;вами|Acusativo: вы → вас.
У меня есть дети. Я люблю ___ (они).|их|они;им;ними|Acusativo: они → их.
Это хорошая игра, но я не умею в ___ (она) играть.|неё|она;её;ей|"в" + prep.: она → её → неё.
Мы известные актёры. Все любят ___ (мы).|нас|мы;нам;нами|Acusativo: мы → нас.
Это мои родители. Ты ___ (они) знаешь?|их|они;им;ними|Acusativo: они → их.
Это вкусное мороженое. Дети любят ___ (оно).|его|оно;ним;ему|Acusativo: оно → его.
Ты слушаешь ___ (я)?|меня|я;мне;мной|Acusativo: я → меня.
Красивая рубашка! Где ты купила ___ (она)?|её|она;ней;ей|Acusativo sin prep.: она → её.
Это иностранцы. Я не понимаю ___ (они).|их|они;им;ними|Acusativo: они → их.
Вчера мы видели ___ (ты) на улице.|тебя|ты;тебе;тобой|Acusativo: ты → тебя.
Ты уже смотрел фильм? Нет, я иду на ___ (он) завтра.|него|он;его;ним|"на" + prep.: он → его → него.
Я думаю, вы уже слышали о ___ (мы) по телевизору.|нас|мы;нам;нами|Prep.: мы → нас.
Это старый художник. Я смотрел фильм про ___ (он).|него|он;его;ним|"про" + prep.: он → его → него.`).items},

{t:'Ej 4 · Encuentra la pregunta correcta',k:'sort',cols:['Куда?','За что?','Про кого?','Когда?','Как часто?','Кого?','Как долго?','Во что?'],items:P('sort',`
Вечером люди идут домой.|0|Movimiento → Куда?
Мы говорим спасибо за вкусный ужин.|1|"gracias por" → За что?
Учитель рассказывает про президента.|2|"sobre" persona → Про кого?
Он начинает работать в субботу.|3|Día → Когда?
Пациент принимает лекарство каждый час.|4|Frecuencia → Как часто?
Вчера я видел бабушку в магазине.|5|Objeto directo animado → Кого?
Мы катались на велосипеде целый день.|6|Duración → Как долго?
Мальчик любит играть в видеоигры.|7|Juego → Во что?`).items},

{t:'Ej 5 · каждый / целый / весь + tiempo',k:'fill',items:P('fill',`
Мы занимаемся спортом в ___ (пятница).|пятницу|пятница;пятницы;пятнице|Día → Ac. -а → -у.
Дедушка гуляет в парке ___ (каждое утро).|каждое утро|каждая утро;каждый утро;каждый утра|Neutro: каждое + утро (Ac = Nom).
Они были в отпуске ___ (вся неделя).|всю неделю|вся неделя;всю недели;всей неделе|Fem.: вся → всю + неделю.
Девушка ждала автобус ___ (целый час).|целый час|целая час;целую час;целым часом|Masc.: целый + час (Ac = Nom).
В ___ (среда) начинаются каникулы.|среду|среда;среды;среде|Día → Ac. -а → -у.
Он смотрит на часы ___ (каждая минута).|каждую минуту|каждая минуту;каждая минута;каждой минуте|Fem.: каждая → каждую + минуту.
Я не был на родине ___ (целый год).|целый год|целая год;целую год;целым годом|Masc.: целый + год (Ac = Nom).
Он ___ (всё время) сидит в интернете.|всё время|вся время;всем временем|Neutro: всё + время (Ac = Nom).
Друзья встречаются в ___ (воскресенье).|воскресенье|воскресенья;воскресенью;воскресеньи|Día neutro: Ac = Nom.
Мы не видели друг друга ___ (целый месяц)!|целый месяц|целая месяц;целую месяц;целым месяцем|Masc.: целый + месяц (Ac = Nom).`).items},

{t:'Ej 6 · Forma correcta (irregulares)',k:'fill',items:P('fill',`
Я приглашаю ___ (врачов / врачей) на конференцию.|врачей|врачов;врачи;врач|Masc. -ч: plural -ей (no -ов).
Она давно не видела ___ (братьев / братей).|братьев|братей;братов;братев|Irregular: братья → братьев.
Он много знает про русских ___ (царев / царей).|царей|царев;цар|Masc. -й: plural -ей.
Как зовут твою ___ (матю / мать / матери)?|мать|матю;матери;матерью|Fem. -ь: Ac = Nom (мать).
Ты знаешь моих ___ (тётей / тёт / тёть)?|тёть|тётей;тёт|Masc.-like fem. -я: plural -ь (no -ей).
Ребёнок хочет новую ___ (игрушку / игрушек).|игрушку|игрушек;игрушка;игрушки|Fem. -а → -у (singular).
Жёны любят ___ (мужьёв / мужей / мужов).|мужей|мужьёв;мужов;муж|Masc. -ж: plural -ей.
Мальчики ждут ___ (девочк / девочок / девочек).|девочек|девочк;девочок;девочка|Fem. animado plural: inserta -о-.
Как зовут твоего ___ (отца / отеца / отеця)?|отца|отеца;отеця;отец|Irregular: отец → отца.
Она носит удобную ___ (обувью / обувю / обувь).|обувь|обувью;обувю;обувя|Fem. -ь: Ac = Nom (обувь).`).items},

{t:'Ej 7 · Plural animado',k:'fill',items:P('fill',`
Директор встречает ___ (клиенты).|клиентов|клиенты;клиентам;клиентах|Masc. animado plural: +ов.
Врач спрашивает про ___ (пациенты).|пациентов|пациенты;пациентам;пациентах|Masc. animado plural: +ов.
Мы приглашаем ___ (гости).|гостей|гости;гостям|Masc. -ь: plural -ей.
Девушка редко ходит на ___ (дискотеки).|дискотеки|дискотек;дискотекам;дискотеках|Fem. plural inanimado: Ac = Nom.
Все уважают ___ (врачи).|врачей|врачи;врачов;врач|Masc. -ч: plural -ей.
Президент поздравляет ___ (герои).|героев|герои;героям|Masc. -й: plural -ев.
На улице я вижу ___ (дети).|детей|дети;детям|Irregular: дети → детей.
На уроке мы говорим про ___ (писатели).|писателей|писатели;писателов;писатель|Masc. -ь: plural -ей.
Преподаватель хорошо знает ___ (студенты).|студентов|студенты;студентам;студентах|Masc. animado plural: +ов.
В школе дети делают ___ (упражнения).|упражнения|упражнений;упражнениям;упражнениях|Neutro plural inanimado: Ac = Nom.`).items},

{t:'Ej 8 · Femenino plural animado',k:'fill',items:P('fill',`
Ветеринар лечит ___ (собаки).|собак|собаки;собакам;собаках|Fem. animado plural: quita -а.
Она часто встречает ___ (подруги).|подруг|подруги;подругам;подругах|Fem. animado plural: quita -а.
Он приглашает ___ (девушки) в кино.|девушек|девушки;девушкам;девушках|Fem. animado plural: inserta -е- tras ш.
Маленькая девочка любит ___ (кошки).|кошек|кошки;кошкам;кошках|Fem. animado plural: inserta -е- tras ш.
Мы читаем статью про ___ (актрисы).|актрис|актрисы;актрисам;актрисах|Fem. animado plural: quita -а.
Родители платят за ___ (дочери).|дочерей|дочери;дочерям|Irregular: дочери → дочерей.
___ (Мужчины) зовут Иван и Дмитрий.|Мужчин|Мужчины;Мужчинам;Мужчинах|Masc. en -а (como fem. animado): quita -а.
Внуки не забывают про ___ (бабушки).|бабушек|бабушки;бабушкам;бабушках|Fem. animado plural: inserta -е- tras ш.
Она спрашивает про ___ (студентки).|студенток|студентки;студенткам;студентках|Fem. animado plural: inserta -о-.
Вечером я часто ем ___ (конфеты).|конфеты|конфет;конфетам;конфетах|Fem. plural inanimado: Ac = Nom.`).items},

{t:'Ej 9 · Posesivo + sustantivo',k:'fill',items:P('fill',`
Я не помню, как зовут ___ (твой брат).|твоего брата|твой брата;твоему брату;твоём брате|Masc. animado: твой → твоего + брата.
Они спрашивают про ___ (наш переводчик).|нашего переводчика|наш переводчика;нашему переводчику;нашем переводчике|Masc. animado: наш → нашего + переводчика.
Я уважаю ___ (твоё мнение).|твоё мнение|твоего мнения;твоему мнению;твоём мнении|Neutro: Ac = Nom.
В выходные мы идём на ___ (ваша выставка).|вашу выставку|ваша выставка;вашей выставки;вашей выставке|Fem.: ваша → вашу + выставку.
Она никогда не видела ___ (мой внук).|моего внука|мой внука;моему внуку;моём внуке|Masc. animado: мой → моего + внука.
Вы хотите играть в ___ (наша игра)?|нашу игру|наша игра;нашей игры;нашей игре|Fem.: наша → нашу + игру.
Мы читали про ___ (её дочь) в газете.|её дочь|её дочерю;её дочери;её дочерью|Fem. irregular -ь: Ac = Nom (дочь). её invariable.
Как зовут ___ (их племянник)?|их племянника|их племяннику;их племяннике|Masc. animado: их invariable + племянника.
Большое спасибо за ___ (твой совет).|твой совет|твоего совета;твоему совету;твоём совете|Masc. inanimado: Ac = Nom.
Их сын - актёр. Мы идём на ___ (его спектакль).|его спектакль|его спектакля;ему спектаклю;нем спектакле|Masc. inanimado -ь: Ac = Nom. его invariable.`).items},

{t:'Ej 10 · Posesivo + sustantivo plural',k:'fill',items:P('fill',`
Вся страна знает про ___ (наши спортсмены).|наших спортсменов|наши спортсмены;нашим спортсменам;нашими спортсменами|Masc. plural animado: наших + +ов.
Я не хочу платить за ___ (ваши друзья).|ваших друзей|ваши друзья;вашим друзьям;вашими друзьями|Plural irregular: ваших + друзей.
Мы знаем ___ (её сыновья).|её сыновей|её сыновья;её сынов;её сыновьям|Plural irregular: её + сыновей.
Я часто вижу здесь ___ (мои подруги).|моих подруг|мои подруги;моим подругам;моими подругами|Fem. plural animado: моих + подруг.
Этот врач лечит ___ (наши дети).|наших детей|наши дети;нашим детям;нашими детьми|Plural irregular: наших + детей.
Я никогда не слышал про ___ (ваши художники).|ваших художников|ваши художники;вашим художникам;вашими художниками|Masc. plural animado: ваших + +ов.
Она плохо понимает ___ (твои студенты).|твоих студентов|твои студенты;твоим студентам;твоими студентами|Masc. plural animado: твоих + +ов.
Вы помните ___ (мои братья)?|моих братьев|мои братья;моим братьям;моими братьями|Plural irregular: моих + братьев.
Я люблю ходить на ___ (его концерты).|его концерты|его концертов;ему концертам;нем концертами|Masc. plural inanimado: Ac = Nom. его invariable.
Мы хорошо знаем ___ (их матери).|их матерей|их матери;их матерям;их матерями|Irregular: их + матерей.`).items},

{t:'Ej 11 · Этот + sustantivo',k:'fill',items:P('fill',`
В ___ (эта суббота) я буду отдыхать.|эту субботу|эта суббота;этой субботы;этой субботе|Fem.: эта → эту + субботу.
Я читал про ___ (этот пилот).|этого пилота|этот пилота;этому пилоту;этом пилоте|Masc. animado: этот → этого + пилота.
В ___ (эти выходные) мы едем в деревню.|эти выходные|этих выходных;этим выходным;этими выходными|Plural inanimado: Ac = Nom.
Он редко ходит в ___ (эта библиотека).|эту библиотеку|эта библиотека;этой библиотеки;этой библиотеке|Fem.: эта → эту + библиотеку.
Туристы любят ___ (этот гид).|этого гида|этот гида;этому гиду;этом гиде|Masc. animado: этот → этого + гида.
Ты знаешь ___ (эти люди)?|этих людей|эти люди;этим людям;этими людьми|Plural animado irregular: этих + людей.
Мы не хотим есть ___ (это блюдо).|это блюдо|этого блюда;этому блюду;этом блюде|Neutro: Ac = Nom.
Где она покупает ___ (эта одежда)?|эту одежду|эта одежда;этой одежды;этой одежде|Fem.: эта → эту + одежду.
Как зовут ___ (этот мужчина)?|этого мужчину|этот мужчину;этому мужчине;этом мужчине|Masc. animado en -а: этот → этого + мужчину.
Ты знаешь, как играть в ___ (эта игра)?|эту игру|эта игра;этой игры;этой игре|Fem.: эта → эту + игру.`).items},

{t:'Ej 12 · Adjetivo + sustantivo',k:'fill',items:P('fill',`
Гид рассказывает про ___ (русский царь).|русского царя|русский царя;русскому царю;русском царе|Masc. animado: ый→ого + царя.
Переводчик не знает ___ (трудное слово).|трудное слово|трудного слова;трудному слову;трудном слове|Neutro: Ac = Nom.
Девушка покупает ___ (синяя юбка).|синюю юбку|синяя юбка;синей юбки;синей юбке|Fem.: яя→юю + -у.
Мы слушаем ___ (умный человек).|умного человека|умный человека;умному человеку;умном человеке|Masc. animado: ый→ого + человека.
Ресторан ищет ___ (хороший повар).|хорошего повара|хороший повара;хорошему повару;хорошем поваре|Masc. animado: ий→его + повара.
Завтра они едут в ___ (родная деревня).|родную деревню|родная деревня;родной деревни;родной деревне|Fem.: ая→ую + я→ю.
Полиция ищет ___ (опасный преступник).|опасного преступника|опасный преступника;опасному преступнику;опасном преступнике|Masc. animado: ый→ого + преступника.
Ветеринар лечит ___ (старый кот).|старого кота|старый кота;старому коту;старом коте|Masc. animado: ый→ого + кота.
Дети играют в ___ (интересная игра).|интересную игру|интересная игра;интересной игры;интересной игре|Fem.: ая→ую + -у.
Туристы фотографируют ___ (красивое место).|красивое место|красивого места;красивому месту;красивом месте|Neutro: Ac = Nom.`).items},

{t:'Ej 13 · Plural con adjetivos',k:'fill',items:P('fill',`
Художник рисует ___ (незнакомые люди).|незнакомых людей|незнакомые люди;незнакомым людям;незнакомыми людьми|Plural animado irregular: ые→ых + людей.
Я смотрю передачу про ___ (белые медведи).|белых медведей|белые медведи;белым медведям;белыми медведями|Plural animado: ые→ых + -ей.
Мы платим деньги за ___ (свежие продукты).|свежие продукты|свежих продуктов;свежим продуктам;свежими продуктами|Plural inanimado: Ac = Nom.
Как зовут ___ (новые инженеры)?|новых инженеров|новые инженеры;новым инженерам;новыми инженерами|Plural animado: ые→ых + +ов.
На пляже я вижу ___ (красивые девушки).|красивых девушек|красивые девушки;красивым девушкам;красивыми девушками|Fem. plural animado: ые→ых + девушек.
Больница ищет ___ (опытные врачи).|опытных врачей|опытные врачи;опытным врачам;опытными врачами|Masc. -ч: ые→ых + врачей.
Студенты читают про ___ (известные писатели).|известных писателей|известные писатели;известным писателям;известными писателями|Masc. -ь: ые→ых + писателей.
Он давно не видел ___ (старшие братья).|старших братьев|старшие братья;старшим братьям;старшими братьями|Plural irregular: ые→ых + братьев.
Мы любим слушать ___ (современные песни).|современные песни|современных песен;современным песням;современными песнями|Fem. plural inanimado: Ac = Nom.
Спасибо за ___ (добрые слова).|добрые слова|добрых слов;добрым словам;добрыми словами|Neutro plural inanimado: Ac = Nom.`).items},

{t:'Ej 14 · Crea frases',k:'ask',items:P('ask',`
Мой лучший друг / звать / Антон|Моего лучшего друга зовут Антон.|Мой лучший друг зовут Антон;Моего лучшего друга зовут Антона;Моему лучшему другу зовут Антон|зовут + Acus. Masc. animado: ый→ого + друга.
Он / ехать / родная страна / следующая суббота|Он едет в родную страну в следующую субботу.|Он едет в родная страна в следующая суббота;Он едет в родную страну в следующая суббота;Он едет в родной страну в следующую субботу|Movimiento: Fem. ая→ую + -у.
Учитель / рассказывать / известный поэт / целый час|Учитель рассказывает про известного поэта целый час.|Учитель рассказывает про известный поэт целый час;Учитель рассказывает про известного поэта целая час;Учитель рассказывает известного поэта целый час|про + Acus. Masc. animado: ый→ого.
Гид / приглашать / иностранные туристы / выставка|Гид приглашает иностранных туристов на выставку.|Гид приглашает иностранные туристы на выставка;Гид приглашает иностранных туристов на выставка;Гид приглашает иностранных туристам на выставку|Plural animado: ые→ых + +ов. Movimiento: на + Acus.
Наш сын / играть / футбол / каждая пятница|Наш сын играет в футбол каждую пятницу.|Наш сын играет в футбол каждая пятница;Наш сын играет в футбол каждой пятницы;Наш сын играет в футбол каждую пятница|Deporte: Ac = Nom. Frecuencia: Fem. ая→ую + -у.`).items},

{t:'Ej 15 · Texto: Andrei y su semana',k:'fill',items:P('fill',`
___ (Мой младший брат) зовут Андрей.|Моего младшего брата|Мой младший брат;Моему младшему брату;Моём младшем брате|Masc. animado: ый→ого + брата. зовут + Ac.
___ (Каждое утро) он встаёт рано.|Каждое утро|Каждая утро;Каждый утро;Каждой утро|Neutro: каждое + утро (Ac = Nom).
...и идёт на ___ (фабрика).|фабрику|фабрика;фабрики;фабрике|Movimiento: Fem. -а → -у.
Но в ___ (суббота) и в ___ (воскресенье) он не работает.|субботу;воскресенье|суббота;воскресенья|Días → Ac.
___ (Каждые выходные) Андрей идёт в ___ (спортклуб).|Каждые выходные;спортклуб|Каждые выходных;спортклуба|Plural: Ac = Nom. Masc. inanim: Ac = Nom.
...встречает ___ (его старые друзья).|его старых друзей|его старые друзья;ему старых друзей;нем старых друзей|Plural animado irregular: ые→ых + друзей.
...играют в ___ (баскетбол).|баскетбол|баскетбола;баскетболу;баскетболе|Deporte: Ac = Nom.
...идут в ___ (столовая).|столовую|столовая;столовой;столовые|Fem. -ая → -ую (movimiento).
...разговаривают про ___ (работа, семья и дети).|работу, семью и детей|работа, семья и дети;работы, семьи и детей|Fem. -а→-у; -я→-ю; irregular: детей.
...обедают. Андрей обычно заказывает ___ (рыба и жареная картошка).|рыбу и жареную картошку|рыба и жареная картошка;рыбы и жареной картошки|Fem. -а→-у; ая→ую.
Вечером Андрей и его жена идут в ___ (театр) на ___ (опера).|театр;оперу|театра;опера|Masc. inanim: Ac = Nom. Fem. -а → -у.
Его жена очень любит ___ (классические композиторы).|классических композиторов|классические композиторы;классическим композиторам;классическими композиторами|Plural animado: ые→ых + +ов.`).items}
];


const B1DAT=[
{t:'Ej 1 · Objeto indirecto (Кому?)',k:'fill',items:P('fill',`
Бабушка рассказывает ___ (внучка) сказку.|внучке|внучка;внучку;внучкой|Fem. -а → -е. Objeto indirecto.
Анна помогает ___ (сестра) изучать английский.|сестре|сестра;сестру;сестрой|Fem. -а → -е (acento desplazado).
Врач говорит ___ (пациент), что всё хорошо.|пациенту|пациент;пациента;пациенте|Masc.: cons.+у.
Мать не разрешает ___ (сын) есть сладкое.|сыну|сын;сына;сыне|Masc.: cons.+у.
Художник показывает картину ___ (подруга).|подруге|подруга;подругу;подругой|Fem. -а → -е. Tras г → е.
Муж обещает ___ (жена) новую квартиру.|жене|жена;жену;женой|Fem. -а → -е (acento desplazado).
Продавец даёт ___ (покупатель) свежий хлеб.|покупателю|покупатель;покупателя;покупателе|Masc. -ь → -ю.
Мужчина дарит ___ (женщина) цветы.|женщине|женщина;женщину;женщиной|Fem. -а → -е.
Мы разрешаем ___ (собака) спать на диване.|собаке|собака;собаку;собакой|Fem. -а → -е.`).items},

{t:'Ej 2 · Rellena con la palabra correcta',k:'pick',items:P('pick',`
Я изучаю языки. Мне очень ___ испанский язык.|нравится|нельзя;нужна;скучно|Gusto → нравится (singular sujeto).
Мой брат болеет. Ему ___ есть мороженое.|нельзя|нравится;нужна;скучно|Prohibición → нельзя + infinitivo.
Я ничего не вижу. Мне ___ очки.|нужны|нужен;нужна;нужно|"очки" (pl) → нужны (plural).
Детям ___ на уроке. Они не хотят учиться.|скучно|нравится;нельзя;нужно|Estado emocional → скучно.
Можешь открыть окно? Мне очень ___.|жарко|нравится;нельзя;скучно|Estado físico → жарко.
Эта ручка не пишет. Мне ___ новая ручка.|нужна|нужен;нужно;нужны|"ручка" (f) → нужна.
Их друзья по ___ американцы.|национальности|профессии;нравится;скучно|Expresión fija: по + dat.
Сколько девочке ___ ?|лет|год;нужно;нравится|Edad: Сколько + dat + лет?`).items},

{t:'Ej 3 · к / по + dativo singular',k:'fill',items:P('fill',`
Мы смотрим новости по ___ (телевизор).|телевизору|телевизор;телевизора;телевизоре|Masc.: cons.+у. по + dat.
Сколько лет ___ (мальчик)?|мальчику|мальчик;мальчика;мальчике|Masc.: cons.+у. Edad.
Сегодня я иду в гости к ___ (дядя).|дяде|дядя;дядю;дядей|Masc. en -я → -е. к + dat.
___ (Переводчик) нужен новый словарь.|Переводчику|Переводчик;Переводчика;Переводчике|Masc.: cons.+у. нужен + dat.
Она показывает фотографии ___ (мать).|матери|мать;матерью|Irregular: мать → матери.
___ (Водитель) нравится новая машина.|Водителю|Водитель;Водителя;Водителе|Masc. -ь → -ю.
Продавец советует ___ (девушка) хорошую книгу.|девушке|девушка;девушку;девушкой|Fem. -а → -е. Tras ш → е.
___ (Кошка) нравится свежая рыба.|Кошке|Кошка;Кошку;Кошкой|Fem. -а → -е.
Отец помогает ___ (дочь) делать упражнение.|дочери|дочь;дочерью|Irregular: дочь → дочери.
Корабль плывёт по ___ (море).|морю|море;моря;морем|Neutro -е → -ю.`).items},

{t:'Ej 4 · Dativo plural',k:'fill',items:P('fill',`
Машины и автобусы едут по ___ (улицы).|улицам|улицы;улиц;улицах|Fem. -ы → -ам.
Моя сестра идёт в гости к ___ (подруги).|подругам|подруги;подруг;подругах|Fem. -и → -ам.
___ (Пилоты) нравится летать.|Пилотам|Пилоты;Пилотов;Пилотах|Masc.: +ам.
Преподаватель объясняет правило ___ (студенты).|студентам|студенты;студентов;студентах|Masc.: +ам.
___ (Девушки) 20 лет.|Девушкам|Девушки;Девушек;Девушках|Fem. -и → -ам. Edad.
Дети дают хлеб ___ (птицы) в парке.|птицам|птицы;птиц;птицах|Fem. -ы → -ам.
Я не работаю по ___ (субботы).|субботам|субботы;суббот;субботах|Fem. -ы → -ам. по + días.
Мы любим дарить подарки ___ (родители).|родителям|родители;родителей;родителях|Masc. -ь → -ям.
Они дают чаевые ___ (официанты).|официантам|официанты;официантов;официантах|Masc.: +ам.
Мы предлагаем ___ (гости) вкусный салат.|гостям|гости;гостей;гостях|Masc. -ь → -ям.`).items},

{t:'Ej 5 · Más dativo plural',k:'fill',items:P('fill',`
Они помогают ___ (друзья) делать покупки.|друзьям|другам;друзей;друзьях|Irregular: друзья → друзьям.
Иностранцы ходят по ___ (музеи).|музеям|музеи;музеев;музеях|Masc. -й → -ям.
___ (Братья) нравится работать вместе.|Братьям|Братья;Братов;Братьях|Irregular: братья → братьям.
Иногда мой отец не может спать по ___ (ночи).|ночам|ночи;ноч;ночах|Fem. -и → -ам.
___ (Дети) нельзя долго играть в видеоигры.|Детям|Дети;Детей;Детях|Irregular: дети → детям.
Врач ездит по ___ (деревни) и лечит людей.|деревням|деревни;деревень;деревнях|Fem. -и → -ям (acento final).
Политики обещают ___ (люди) хорошую жизнь.|людям|люди;людей;людях|Irregular: люди → людям.
По ___ (вечера) девушка изучает китайский язык.|вечерам|вечера;вечеров;вечерах|Masc.: +ам (acento final).
Солдаты пишут письма ___ (матери).|матерям|матери;матерей;матерях|Irregular: матери → матерям.
Я часто занимаются спортом по ___ (утра).|утрам|утра;утро;утрах|Neutro plural: +ам (acento final).`).items},

{t:'Ej 6 · Construye la pregunta',k:'ask',items:P('ask',`
Моему мужу 36 лет. (cuántos años)|Сколько лет твоему мужу?|Что твоему мужу?;Где твоему мужу?;Кто твоему мужу?|Edad → Сколько лет + dat?
Повару нужны свежие овощи. (a quién)|Кому нужны свежие овощи?|Что нужны?;Где нужны?;Как нужны?|Necesidad → Кому?
Завтра мы идём к бабушке. (hacia dónde)|Куда вы идёте завтра?|Где вы идёте?;Что вы идёте?;Как вы идёте?|Movimiento a ver persona → Куда?
Отец читает сказку дочерям. (a quién)|Кому отец читает сказку?|Что отец читает?;Где отец читает?;Как отец читает?|Objeto indirecto → Кому?
Мы гуляем по зоопарку. (dónde)|Где вы гуляете?|Куда вы гуляете?;Что вы гуляете?;Как вы гуляете?|Lugar (sin movimiento) → Где?
Мальчику нравится теннис. (qué cosa)|Что нравится мальчику?|Кому нравится?;Где нравится?;Как нравится?|La cosa gustada es el sujeto → Что?
Он по профессии почтальон. (qué prof.)|Кто он по профессии?|Что он по профессии?;Где он по профессии?;Как он по профессии?|Expresión fija: Кто по профессии?
Спортсменам нужны новые лыжи. (a quién)|Кому нужны новые лыжи?|Что нужны;Где нужны;Как нужны|Necesidad → Кому?
Этому дому уже 1000 лет. (cuántos años)|Сколько лет этому дому?|Что этому дому?;Где этому дому?;Кто этому дому?|Edad → Сколько лет + dat?
Пациенту больно смотреть на свет. (a quién)|Кому больно смотреть на свет?|Что больно;Где больно;Как больно|Estado físico → Кому?`).items},

{t:'Ej 7 · Pronombres personales',k:'fill',items:P('fill',`
Меня зовут Саша. ___ (Я) 25 лет.|Мне|Я;Меня;Мной|Dativo (edad): я → мне.
Мой брат - музыкант. ___ (Он) нравится играть на гитаре.|Ему|Он;Его;Нему|Dativo: он → ему.
Это река. По ___ (она) плывут корабли.|ней|она;её;ей|Prep. con prep.: она → ней.
Мой друг живёт далеко. Завтра я еду к ___ (он) в гости.|нему|он;его;им|Dativo con prep.: он → ему → нему.
___ (Вы) интересно на уроке?|Вам|Вы;Вас;Вами|Dativo: вы → вам.
Это хорошие дороги. По ___ (они) ездят машины.|ним|они;их;ними|Dativo con prep.: они → им → ним.
Сегодня будет дождь. ___ (Мы) нужен зонт.|Нам|Мы;Нас;Нами|Dativo: мы → нам.
Я разрешаю ___ (ты) брать мою машину, когда хочешь.|тебе|ты;тебя;тобой|Dativo: ты → тебе.
Катя - балерина. ___ (Она) нравится танцевать.|Ей|Она;Её;Неё|Dativo: она → ей.
Родители покупают ___ (я) новый велосипед.|мне|я;меня;мной|Dativo: я → мне.
Дети играют в парке. ___ (Они) очень весело.|Им|Они;Их;Ними|Dativo (estado): они → им.
Преподаватель даёт ___ (мы) сложное задание.|нам|мы;нас;нами|Dativo: мы → нам.
Что ___ (ты) обычно дарят твои сёстры?|тебе|ты;тебя;тобой|Dativo: ты → тебе.
Это главная площадь. По ___ (она) гуляют туристы.|ней|она;её;ей|Dativo con prep.: она → ней.
Извините, сколько ___ (вы) лет?|вам|вы;вас;вами|Dativo (edad): вы → вам.
___ (Мы) нельзя пить пиво.|Нам|Мы;Нас;Нами|Dativo (нельзя): мы → нам.
Что ___ (ты) нравится?|тебе|ты;тебя;тобой|Dativo (нравится): ты → тебе.
Где живёт твоя бабушка? Ты часто ходишь к ___ (она)?|ней|она;её;ей|Dativo con prep.: она → ней.
Это ленивые студенты. ___ (Они) не нравится учиться.|Им|Они;Их;Ними|Dativo: они → им.
___ (Вы) можно смотреть телевизор каждый вечер?|Вам|Вы;Вас;Вами|Dativo (можно): вы → вам.
Я советую ___ (ты) принимать это лекарство по утрам.|тебе|ты;тебя;тобой|Dativo: ты → тебе.
Эти часы не идут. ___ (Я) нужны новые часы.|Мне|Я;Меня;Мной|Dativo (нужны): я → мне.`).items},

{t:'Ej 8 · Posesivo + sustantivo',k:'fill',items:P('fill',`
Сколько лет ___ (твой сын)?|твоему сыну|твой сыну;твоего сына;твоём сыне|Masc.: твой → твоему + сыну.
___ (Мой отец) не нравится работать на заводе.|Моему отцу|Мой отцу;Моего отца;Моём отце|Masc. irregular: мой → моему + отцу.
Мы любим гулять по ___ (наш город).|нашему городу|наш городу;нашего города;нашем городе|Masc.: наш → нашему + городу.
___ (Его дочь) грустно сидеть дома по вечерам.|Его дочери|Его дочь;Его дочерью|Fem. irregular: его invariable + дочери.
___ (Наша семья) нравится отдыхать на юге.|Нашей семье|Нашу семью;Нашего семью|Fem.: наша → нашей + семье.
Студенты идут в гости к ___ (их преподаватель).|их преподавателю|их преподаватель;их преподавателя;их преподавателе|Masc. -ь: их invariable + преподавателю.
___ (Мой дедушка) холодно. Он надевает пальто.|Моему дедушке|Мой дедушке;Моего дедушку;Моём дедушке|Masc. en -а: мой → моему (no моей) + дедушке.
___ (Ваша квартира) нужен ремонт.|Вашей квартире|Вашу квартиру;Вашего квартиру|Fem.: ваша → вашей + квартире.
Что нравится делать ___ (её дядя)?|её дяде|её дядя;её дядю;её дядей|Masc. en -я: её invariable + дяде.
Я даю ___ (твоя собака) только свежую еду.|твоей собаке|твою собаку;твоего собаку|Fem.: твоя → твоей + собаке.`).items},

{t:'Ej 9 · Posesivo + sustantivo plural',k:'fill',items:P('fill',`
___ (Наши инженеры) надо работать в субботу.|Нашим инженерам|Наши инженеры;Наших инженеров;Нашими инженерами|Masc. plural: нашим + ам.
Он рассказывает ___ (мои внуки) о России.|моим внукам|моих внуков;моими внуками;мои внуки|Masc. plural: мои → моим + ам.
___ (Их официанты) нельзя курить.|Их официантам|Их официанты;Их официантов;Их официантами|Masc. plural: их invariable + официантам.
Что вы предлагаете ___ (ваши покупатели)?|вашим покупателям|ваших покупателей;вашими покупателями|Masc. plural: вашим + ам.
___ (Её сыновья) плохо. Они болеют.|Её сыновьям|Её сыновья;Её сыновей;Её сыновьями|Plural irregular: её + сыновьям.
Я не знаю, сколько лет ___ (его дочери).|его дочерям|его дочери;его дочерьми|Fem. plural irregular: его + дочерям.
Мы часто ходим по ___ (ваши рестораны).|вашим ресторанам|ваших ресторанов;вашими ресторанами|Masc. plural: вашим + ам.
Во сколько ты идёшь к ___ (твои подруги)?|твоим подругам|твоих подруг;твоими подругами|Fem. plural: твои → твоим + ам.
___ (Наши фирмы) уже много лет.|Нашим фирмам|Наши фирмы;Наших фирм;Нашими фирмами|Fem. plural: нашим + ам.
___ (Их магазины) нужны новые продавцы.|Их магазинам|Их магазины;Их магазинами|Masc. plural: их invariable + магазинам (acento final).`).items},

{t:'Ej 10 · Adjetivo + sustantivo (banco de palabras)',k:'pick',items:P('pick',`
Мне нравиться гулять по ___ улицам.|узким|русским;слабым;трудолюбивым|Fem. plural: ым + улицам.
Врач идёт домой к ___ пациентке.|больной|русской;младшей;смелой|Fem.: ой + пациентке.
___ студенту нравится делать упражнения.|Трудолюбивому|Русскому;Слабому;Младшему|Masc.: ому + студенту.
Сколько лет твоей ___ дочери?|младшей|русской;смелой;узкой|Fem.: ой + дочери.
Завтра начинаются уроки по ___ языку.|русскому|слабому;узкому;младшему|Masc.: ому + языку.
___ солдату ничего не страшно.|Смелому|Русскому;Слабому;Младшему|Masc.: ому + солдату.
___ ребёнку нужно больше заниматься спортом.|Слабому|Русскому;Смелому;Младшему|Masc.: ому + ребёнку.
Туристы ходят по ___ площади.|главной|Русской;Смелой;Узкой|Fem.: ой + площади.`).items},

{t:'Ej 11 · Adjetivo + sustantivo',k:'fill',items:P('fill',`
___ (Известный писатель) 50 лет.|Известному писателю|Известный писателю;Известного писателя;Известном писателе|Masc. animado: ый→ому + писателю.
Автобусы ездят по ___ (широкая улица).|широкой улице|широкую улицу;широкого улицу|Fem.: ая→ой + улице.
___ (Маленькая девочка) нравится петь.|Маленькой девочке|Маленькую девочку;Маленького девочку|Fem.: ая→ой + девочке.
В субботу они идут в гости к ___ (старый друг).|старому другу|старый другу;старого друга;старом друге|Masc.: ый→ому + другу.
___ (Белый медведь) скучно в зоопарке.|Белому медведю|Белый медведю;Белого медведя;Белом медведе|Masc.: ый→ому + медведю.
___ (Опытный инженер) легко работать.|Опытному инженеру|Опытный инженеру;Опытного инженера;Опытном инженере|Masc.: ый→ому + инженеру.
___ (Древний собор) тысяча лет.|Древнему собору|Древний собору;Древнего собора;Древнем соборе|Masc. -ий: ий→ему + собору.
Люди гуляют по ___ (высокий мост).|высокому мосту|высокий мосту;высокого моста;высоком мосте|Masc.: ый→ому + мосту.
Бизнесмен говорит по ___ (мобильный телефон).|мобильному телефону|мобильный телефону;мобильного телефона;мобильном телефоне|Masc.: ый→ому + телефону.
Вечером он звонит ___ (старый приятель).|старому приятелю|старый приятелю;старого приятеля;старом приятеле|Masc.: ый→ому + приятелю.`).items},

{t:'Ej 12 · Этот + sustantivo',k:'fill',items:P('fill',`
Я никогда не езжу по ___ (этот проспект).|этому проспекту|этот проспекту;этого проспекта;этом проспекте|Masc.: этот → этому + проспекту.
___ (Эта женщина) нужна наша помощь.|Этой женщине|Эту женщину;Этого женщину|Fem.: эта → этой + женщине.
По ___ (это озеро) плавают лодки.|этому озеру|это озеру;этого озера;этом озере|Neutro: это → этому + озеру.
___ (Эта деревня) нужны молодые специалисты.|Этой деревне|Эту деревню;Этого деревню|Fem.: эта → этой + деревне.
___ (Эти здания) уже много лет.|Этим зданиям|Эти здания;Этих зданий;Этими зданиями|Neutro plural: эти → этим + зданиям.
Какие блюда нравятся ___ (этот официант)?|этому официанту|этот официанту;этого официанта;этом официанте|Masc.: этот → этому + официанту.
___ (Эти люди) нужно есть овощи.|Этим людям|Эти люди;Этих людей;Этими людьми|Plural irregular: эти → этим + людям.
___ (Этот слон) нравится купаться в реке.|Этому слону|этот слону;этого слона;этом слоне|Masc.: этот → этому + слону.
___ (Это посольство) нужны переводчики.|Этому посольству|это посольству;этого посольства;этом посольстве|Neutro -о: это → этому + посольству.
Он часто ходит к ___ (этот юрист).|этому юристу|этот юристу;этого юриста;этом юристе|Masc.: этот → этому + юристу.`).items},

{t:'Ej 13 · Plural con adjetivos',k:'fill',items:P('fill',`
Он покупает подарки ___ (младшие братья).|младшим братьям|младшие братья;младших братьев;младшими братьями|Masc. plural irregular: ые→ым + братьям.
Сколько стоит учебник по ___ (русский язык)?|русскому языку|русский языку;русского языка;русском языке|Masc.: ый→ому + языку.
___ (Зелёный попугай) нравится говорить.|Зелёному попугаю|Зелёный попугаю;Зелёного попугая;Зелёном попугае|Masc.: ый→ому + попугаю.
Президент даёт медаль ___ (смелые герои).|смелым героям|смелые герои;смелых героев;смелыми героями|Masc. plural: ые→ым + героям.
___ (Строгий учитель) не нравится этот ученик.|Строгому учителю|Строгий учителю;Строгого учителя;Строгом учителе|Masc.: ий→ему + учителю.
Они показывают город ___ (иностранные гости).|иностранным гостям|иностранные гости;иностранных гостей;иностранными гостями|Masc. plural -ь: ые→ым + гостям.
___ (Маленькие дети) страшно смотреть фильм.|Маленьким детям|Маленькие дети;Маленьких детей;Маленькими детьми|Plural irregular: ые→ым + детям.
Мы гуляем по ___ (длинные аллеи).|длинным аллеям|длинные аллеи;длинных аллей;длинными аллеями|Fem. plural: ые→ым + аллеям.
Он много путешествовал по ___ (русские города).|русским городам|русские города;русских городов;русскими городами|Masc. plural: ые→ым + городам.
Туристы ходят по ___ (интересные музеи).|интересным музеям|интересные музеи;интересных музеев;интересными музеями|Masc. plural -й: ые→ым + музеям.`).items},

{t:'Ej 14 · Crea frases',k:'ask',items:P('ask',`
Наш старший сын / 27 / лет|Нашему старшему сыну 27 лет.|Наш старший сын 27 лет;Нашего старшего сына 27 лет;Нашем старшем сыне 27 лет|Edad: dat + Сколько лет. Masc. ий→ему.
Эти бедные люди / нужна / наша помощь|Этим бедным людям нужна наша помощь.|Эти бедные люди нужна помощь;Этих бедных людей нужна помощь;Этим бедным людям нужен помощь|Dat plural irregular: ым + людям. нужна (f).
Туристы / нравиться / гулять / по / главная площадь|Туристам нравится гулять по главной площади.|Туристы нравится гулять главная площадь;Туристам нравится гулять по главную площадь;Туристам нравится гулять главной площади|Dat plural: ам. по + dat. Fem. ая→ой.
Я / нужно / идти / к / мой лучший друг|Мне нужно идти к моему лучшему другу.|Я нужно идти к мой лучший друг;Мне нужно идти к моего лучшего друга;Мне нужно идти моему лучшему другу|нужно + dat. к + dat. Masc. ий→ему.
Его маленькие сыновья / нравиться / мультфильмы|Его маленьким сыновьям нравятся мультфильмы.|Его маленькие сыновья нравятся мультфильмы;Его маленьких сыновей нравятся мультфильмы;Его маленьким сыновьям нравится мультфильм|Dat plural irregular: ым + сыновьям. Plural sujeto: нравятся.`).items},

{t:'Ej 15 · Texto: compras de Año Nuevo',k:'fill',items:P('fill',`
Я гуляю по ___ (магазины).|магазинам|магазины;магазинов;магазинах|Masc. plural: +ам.
...и выбираю подарки ___ (мои родственники и друзья).|моим родственникам и друзьям|мои родственники и друзья;моих родственников и друзей;моими родственниками и друзьями|Dat plural: мои → моим + ам. Irregular: друзьям.
"Что ___ (вы) нужно?" - спрашивает продавец.|вам|вы;вас;вами|Dativo: вы → вам.
"___ (Я) нужна красивая футболка," - говорю я.|Мне|Я;Меня;Мной|Dativo: я → мне.
___ (Мой лучший друг) нравится модная одежда.|Моему лучшему другу|Мой лучший другу;Моего лучшего друга;Моём лучшем друге|Masc.: ый→ому + другу.
...хожу по ___ (книжный магазин).|книжному магазину|книжный магазину;книжного магазина;книжном магазине|Masc.: ый→ому + магазину.
___ (Моя хорошая подруга Таня) нравятся языки.|Моей хорошей подруге Тане|Мою хорошую подругу;Моей хорошей подруге;Моего хорошую подругу|Fem.: ая→ой + подруге.
...покупаю ___ (она) большой словарь.|ей|она;её;ней|Dativo: она → ей.
Я не знаю, что дарить ___ (мои родители).|моим родителям|мои родители;моих родителей;моими родителями|Dat plural: мои → моим + ям.
Интересно, что ___ (они) нужно?|им|они;их;ними|Dativo: они → им.
___ (Мой отец) нравится рисовать.|Моему отцу|Мой отцу;Моего отца;Моём отце|Masc. irregular: моему + отцу.
...покупаю ___ (он) краски.|ему|он;его;нему|Dativo sin prep.: он → ему.
А ___ (моя мать) нравится музыка.|моей матери|мою матерь;моего матерь|Fem. irregular: моя → моей + матери.
...покупаю ___ (она) музыкальный диск.|ей|она;её;ней|Dativo: она → ей.
Сегодня я иду к ___ (они) в гости.|ним|они;их;ними|Dativo con prep.: они → им → ним.`).items}
];


const B1INS=[
{t:'Ej 1 · Instrumento de la acción (Чем?)',k:'fill',items:P('fill',`
Студенты пишут ___ (ручка).|ручкой|ручка;ручку;ручке|Fem. -а → -ой. SIN preposición.
Журналист разговаривает с ___ (писатель).|писателем|писатель;писателя;писателю|Masc. -ь → -ем. CON с (compañía).
Дедушка ест суп ___ (ложка).|ложкой|ложка;ложку;ложке|Fem. -а → -ой. ⚠️ Instrumento SIN с.
Вечером мы всегда пьём чай с ___ (печенье).|печеньем|печенье;печенья;печенью|Neutro -е → -ем. CON с (ingrediente).
Повар режет овощи ___ (нож).|ножом|нож;ножей;ножу|Masc. -ж: +ом. SIN preposición.
Он готовит блюдо с ___ (мясо).|мясом|мясо;мяса;мясу|Neutro -о → -ом. CON с.
Я делаю бутерброды с ___ (ветчина).|ветчиной|ветчина;ветчину;ветчине|Fem. -а → -ой. CON с.
Ребёнок чистит зубы ___ (щётка).|щёткой|щётка;щётку;щётке|Fem. -а → -ой. SIN preposición.
Ученики идут в музей с ___ (учитель).|учителем|учитель;учителя;учителю|Masc. -ь → -ем. CON с.`).items},

{t:'Ej 2 · Tiempo (Когда?)',k:'fill',items:P('fill',`
___ (Осень) часто идёт дождь.|Осенью|Осень;Осени|Fem. -ь → +ью. Estación.
Мы смотрим телевизор ___ (вечер).|вечером|вечер;вечера;вечеру|Masc.: +ом. Tiempo.
Что ты обычно делаешь ___ (день)?|днём|день;дня;дню|Masc. -ь → +ём (acento). Irregular.
___ (Весна) всегда светит солнце.|Весной|Весна;Весну;Весне|Fem. -а → -ой (acento desplazado).
Они любят кататься на лыжах ___ (зима).|зимой|зима;зиму;зиме|Fem. -а → -ой.
___ (Утро) я встаю рано и принимаю душ.|Утром|Утро;Утру;Утре|Neutro -о → -ом.
Директор идёт в отпуск ___ (лето).|летом|лето;лета;лету|Neutro -о → -ом.
___ (Ночь) мы всегда спим.|Ночью|Ночь;Ночи|Fem. -ь → +ью. ⚠️ Irregular acento.
Отец идёт в зоопарк с ___ (дочь).|дочерью|дочь;дочери|Irregular: дочь → дочерью + ью.
Сын давно не разговаривал с ___ (мать).|матерью|мать;матери|Irregular: мать → матерью + ью.`).items},

{t:'Ej 3 · Preposiciones (под/над/перед/за/рядом)',k:'fill',items:P('fill',`
Под ___ (дерево) растут грибы.|деревом|дерево;дерева;дереву|Neutro -о → -ом. под = debajo.
Кто стоит за ___ (дверь)?|дверью|дверь;двери;дверю|Fem. -ь → +ью. за = detrás.
Кошка сидит под ___ (стол).|столом|стол;стола;столу|Masc.: +ом. под.
Над ___ (здание) висит русский флаг.|зданием|здание;здания;зданию|Neutro -ие → -ием. над.
Перед ___ (фабрика) есть новый торговый центр.|фабрикой|фабрика;фабрику;фабрике|Fem. -а → -ой. перед.
Он хочет работать вместе с ___ (брат).|братом|брат;брата;брату|Masc.: +ом. вместе с.
Моя подруга живёт рядом со ___ (стадион).|стадионом|стадион;стадиона;стадиону|Masc.: +ом. рядом со.
Между ___ (магазин) и аптекой есть ресторан.|магазином|магазин;магазина;магазину|Masc.: +ом. между.
Я люблю гулять под ___ (дождь).|дождём|дождь;дождя;дождю|Masc. -ь → +ём. под.
Я всегда плохо сплю перед ___ (путешествие).|путешествием|путешествие;путешествия;путешествию|Neutro -ие → -ием. перед.`).items},

{t:'Ej 4 · с + instrumental (en lugar de adverbio)',k:'fill',items:P('fill',`
Девушка гуляет по городу с ___ (грусть).|грустью|грусть;грусти|Fem. -ь → +ью. "con tristeza".
Мы с ___ (ужас) смотрим на большой пожар.|ужасом|ужас;ужаса;ужасу|Masc.: +ом. "con horror".
Этот человек делает всё с ___ (раздражение).|раздражением|раздражение;раздражения;раздражению|Neutro -ие → -ием.
Бабушка провожает нас со ___ (слёзы).|слезами|слёзы;слёз;слезам|Fem. plural -ы → +ами. "con lágrimas".
Мы встречаем гостей с ___ (радость).|радостью|радость;радости|Fem. -ь → +ью.
Дети открывают подарки с ___ (нетерпение).|нетерпением|нетерпение;нетерпения;нетерпению|Neutro -ие → -ием.
Он сдаёт экзамены с ___ (труд).|трудом|труд;труда;труду|Masc.: +ом. "con dificultad".
Водитель ведёт машину с ___ (осторожность).|осторожностью|осторожность;осторожности|Fem. -ь → +ью.
Мы читаем письмо с ___ (удивление).|удивлением|удивление;удивления;удивлению|Neutro -ие → -ием.
Она смотрит фотографии с ___ (улыбка).|улыбкой|улыбка;улыбку;улыбке|Fem. -а → -ой.`).items},

{t:'Ej 5 · Verbos (быть/стать/заниматься/гордиться/...)',k:'fill',items:P('fill',`
Мои сыновья хотят стать ___ (пилоты).|пилотами|пилоты;пилотов;пилотам|Masc. plural: +ами. стать + instr.
Повару нравится салат с ___ (овощи).|овощами|овощи;овощей;овощах|Masc. -щ: +ами.
Отец гордится ___ (дети).|детьми|дети;детей;детям|Irregular: дети → детьми.
Мальчик не умеет пользоваться ___ (ножницы).|ножницами|ножницы;ножниц;ножницам|Solo plural: +ами.
Их племянник занимается ___ (шахматы).|шахматами|шахматы;шахмат;шахматам|Solo plural: +ами.
Раньше эти люди были ___ (друзья).|друзьями|другами;друзей;друзьях|Irregular: друзья → друзьями.
Эти студенты хотят работать ___ (врачи).|врачами|врачи;врачей;врачах|Masc. -ч: +ами.
Девушка идёт в театр с ___ (подруги).|подругами|подруги;подруг;подругам|Fem. plural: +ами.
Этот ученик не интересуется ___ (науки).|науками|науки;наук;наукам|Fem. plural: +ами.
Художник рисует пейзаж ___ (краски).|красками|краски;красок;краскам|Fem. plural: +ами.`).items},

{t:'Ej 6 · ¿Lleva "с" o no?',k:'pick',items:P('pick',`
Мы едим суп ___ ложкой, а режем хлеб ___ ножом.|(sin с) / (sin с)|с / с;с / (sin с);(sin с) / с|Ambos son instrumentos: SIN с.
Максим занимается ___ физикой ___ учителем.|(sin с) / с|с / с;с / (sin с)|заниматься = instrumento (SIN с). учителем = compañía (CON с).
Он любит путешествовать ___ самолётом.|(sin с)|с;со;за|"en avión" = transporte (caso especial, SIN с). NOTA: en ruso "viajar en avión" no lleva с.
Сегодня я обедаю ___ директором.|с|(sin с);со;за|Compañía (como acompañante): CON с.
Бабушка плохо слышит ___ левым ухом.|(sin с)|с;со;за|Instrumento (parte del cuerpo): SIN с.
Ты хочешь бутерброд ___ сыром и ___ колбасой?|с / с|(sin с) / (sin с);с / (sin с);(sin с) / с|Ingredientes: CON с.
Дедушка любит играть ___ внуком.|с|(sin с);со;за|Compañía: CON с.
Это мальчик не хочет быть ___ моим другом.|(sin с)|с;со;за|Profesión/identidad (быть): SIN с.
Утром она учится, а вечером работает ___ официанткой.|(sin с)|с;со;за|Profesión (работать): SIN с.
Завтра Антон идёт ___ бабушкой к врачу.|с|(sin с);со;за|Compañía: CON с.`).items},

{t:'Ej 7 · Pronombres personales',k:'fill',items:P('fill',`
Что думает твой юрист? Ты уже говорил с ___ (он)?|ним|он;его;им|Instr. con prep.: он → им → ним.
Это новая фабрика. За ___ (она) есть стадион.|ней|она;её;ей|Instr. con prep.: она → ней.
Можно играть с ___ (вы)?|вами|вы;вам;вас|Instr. con prep.: вы → вами.
Мой дедушка очень гордится ___ (я).|мной|я;мне;меня|Instr. SIN prep.: я → мной → мной (acento).
Я хочу работать с ___ (ты).|тобой|ты;тебе;тебя|Instr. con prep.: ты → тобой.
Ты купила свежее молоко? Я пью с ___ (оно) кофе.|ним|оно;его;им|Instr. con prep.: оно → им → ним.
Завтра экзамены. Перед ___ (они) я плохо сплю.|ними|они;их;им|Instr. con prep.: они → ими → ними.
Это наша ручка. Мы ___ (она) пишем.|ей|она;её;ней|Instr. SIN prep.: она → ей.
Этот человек интересуется ___ (вы).|вами|вы;вам;вас|Instr. SIN prep.: вы → вами.
Вы хотите ужинать со ___ (я)?|мной|я;мне;меня|Instr. con "со": я → мной.
В комнате стоит кресло. Под ___ (оно) лежит кот.|ним|оно;его;им|Instr. con prep.: оно → ним.
Сейчас я не могу разговаривать с ___ (ты).|тобой|ты;тебе;тебя|Instr. con prep.: ты → тобой.
Там есть театр и аптека. Между ___ (они) мой дом.|ними|они;их;им|Instr. con prep.: они → ними.
Собака любит спать рядом со ___ (я).|мной|я;мне;меня|Instr. con "со": я → мной.
Моя дочь работает медсестрой. Я горжусь ___ (она).|ей|она;её;ней|Instr. SIN prep.: она → ей.
Эта студентка учится с ___ (мы).|нами|мы;нам;нас|Instr. con prep.: мы → нами.
Он певец. Журналисты интересуются ___ (он).|им|он;его;ним|Instr. SIN prep.: он → им.
На столе лежит пирожное. Над ___ (оно) летает муха.|ним|оно;его;им|Instr. con prep.: оно → ним.
Вы хотите кататься на лыжах вместе с ___ (мы)?|нами|мы;нам;нас|Instr. con prep.: мы → нами.
Почему ты не встречаешься с ___ (они)?|ними|они;их;им|Instr. con prep.: они → ними.
Ты герой! Я горжусь ___ (ты)!|тобой|ты;тебе;тебя|Instr. SIN prep.: ты → тобой.
Это мои часы. Я пользуюсь ___ (они) каждый день.|ими|они;их;им|Instr. SIN prep.: они → ими.`).items},

{t:'Ej 8 · Construye la pregunta',k:'ask',items:P('ask',`
Их дочь работает учителем. (qué profesión)|Кем работает их дочь?|Что работает;Где работает;Как работает|Profesión → Кем?
Мы готовим суп с капустой. (con qué)|С чем вы готовите суп?|Чем вы готовите;Что вы готовите;Где вы готовите|Ingrediente → С чем?
Наш сын хочет стать юристом. (qué profesión)|Кем хочет стать ваш сын?|Что хочет стать;Где хочет стать;Как хочет стать|Profesión → Кем?
Мы идём в кино с друзьями. (con quién)|С кем вы идёте в кино?|Кто идёт;Где идёт;Что идёт|Compañía → С кем?
Они гуляют в парке осенью. (cuándo)|Когда они гуляют в парке?|Где они гуляют;Что они гуляют;Как они гуляют|Tiempo → Когда?
Я интересуюсь историей. (de qué)|Чем ты интересуешься?|С чем ты интересуешься;Что ты интересуешься;Где ты интересуешься|Interés → Чем (SIN preposición).
За лесом есть деревня. (dónde)|Где есть деревня?|Что есть;Как есть;Когда есть|Lugar → Где?
Она пользуется интернетом. (qué cosa)|Чем она пользуется?|С чем она пользуется;Что она пользуется;Где она пользуется|Instrumento → Чем (SIN preposición).
Очки лежат под столом. (dónde)|Где лежат очки?|Что лежат;Как лежат;Когда лежат|Lugar → Где?
Я пишу по-русски с трудом. (cómo)|Как ты пишешь по-русски?|Что ты пишешь;Где ты пишешь;Когда ты пишешь|Modo (con dificultad) → Как?`).items},

{t:'Ej 9 · Posesivo + sustantivo',k:'fill',items:P('fill',`
Я учился вместе с ___ (твоя сестра).|твоей сестрой|твою сестру;твоего сестру|Fem.: твоя → твоей + сестрой.
Патриоты гордятся ___ (их страна).|их страной|их страну|их invariable + Fem. -а → -ой.
Ты пользовался ___ (мой компьютер)?|моим компьютером|мой компьютером;моего компьютера;моём компьютере|Masc.: мой → моим + компьютером.
Я часто встречаюсь с ___ (её родители).|её родителями|её родители;её родителей|Plural: её invariable + родителями.
Перед ___ (его школа) есть большой магазин.|его школой|его школу;ему школой|Masc. posesivo invariable + Fem. -а → -ой.
Мой брат работает с ___ (твой отец).|твоим отцом|твой отцом;твоего отца;твоём отце|Masc. irregular: твой → твоим + отцом.
Её сын не играет с ___ (наши дочери).|нашими дочерьми|наших дочерей;нашим дочерям;наши дочери|Fem. plural irregular: нашими + дочерьми.
Можно рисовать ___ (ваш карандаш)?|вашим карандашом|ваш карандашом;вашего карандаша;вашем карандаше|Masc. -ш: ваш → вашим + карандашом.
Над ___ (их деревня) летает вертолёт.|их деревней|их деревню|их invariable + Fem. -я → -ей.
Между ___ (наши дома) есть широкая улица.|нашими домами|наших домов;нашим домам;наши дома|Plural: нашими + домами.`).items},

{t:'Ej 10 · Responde con las palabras',k:'ask',items:P('ask',`
Чем вы гордитесь? (наша большая страна)|Мы гордимся нашей большой страной.|Мы гордимся нашу большую страну;Мы гордимся нашей большой страны;Мы гордимся нашего большую страну|гордиться + instr. Fem.: ая→ой.
С кем ты разговаривала? (моя младшая сестра)|Я разговаривала с моей младшей сестрой.|Я разговаривала с мою младшую сестру;Я разговаривала с моей младшей сестры;Я разговаривала моей младшей сестрой|с + instr. Fem.: ая→ой.
Кем работает твой друг? (главный инженер)|Мой друг работает главным инженером.|Мой друг работает главный инженер;Мой друг работает главного инженера;Мой друг работает главном инженере|работать + instr. Masc.: ый→ым.
Чем он режет мясо? (его острый нож)|Он режет мясо его острым ножном.|Он режет мясо его острый нож;Он режет мясо его острого ножа;Он режет мясо его остром ноже|Instr. (instrumento). Masc. -ж: ый→ым + ножом.
Чем ты пользуешься на кухне? (моя новая плита)|Я пользуюсь моей новой плитой.|Я пользуюсь мою новую плиту;Я пользуюсь моей новой плиты|пользоваться + instr. Fem.: ая→ой.
С чем она готовит салат? (наши свежие овощи)|Она готовит салат с нашими свежими овощами.|Она готовит салат с наши свежие овощи;Она готовит салат с наших свежих овощей;Она готовит салат нашими свежими овощами|с + instr. plural: ые→ыми + ами.`).items},

{t:'Ej 11 · Tiempo con adjetivos',k:'fill',items:P('fill',`
___ (Прошлая весна) мы были в отпуске.|Прошлой весной|Прошлую весну;Прошлого весну|Fem.: ая→ой + весной.
Я еду в Москву ___ (следующее лето).|следующим летом|следующее лето;следующего лета|Neutro: ое→ым + летом.
___ (Прошлая ночь) они слышали шум на улице.|Прошлой ночью|Прошлую ночь;Прошлого ночь|Fem. irregular: ая→ой + ночью.
Ей страшно идти домой ___ (поздний вечер).|поздним вечером|поздний вечер;позднего вечера|Masc.: ий→им + вечером.
___ (Эта зима) была очень холодная погода.|Этой зимой|Эту зиму;Этого зиму|Fem.: эта → этой + зимой.
Он идёт на работу ___ (раннее утро).|ранним утром|раннее утро;раннего утра|Neutro: ее→им + утром.
Она начинает учиться ___ (следующая осень).|следующей осенью|следующую осень;следующего осень|Fem. irregular: ая→ой + осенью.
Мы работаем ___ (дни и ночи)!|днями и ночами|дни и ночи;дней и ночей;дням и ночам|Plural: +ами (ambos irregulares).`).items},

{t:'Ej 12 · Этот + sustantivo',k:'fill',items:P('fill',`
Под ___ (это дерево) растут грибы.|этим деревом|это дерево;этого дерева;этом дереве|Neutro: это → этим + деревом.
Он редко разговаривает с ___ (эта женщина).|этой женщиной|эту женщину;этого женщину|Fem.: эта → этой + женщиной.
Ты хочешь ужинать с ___ (эти люди)?|этими людьми|эти люди;этих людей;этим людям|Plural irregular: эти → этими + людьми.
Над ___ (это море) летают чайки.|этим морем|это море;этого моря;этом море|Neutro: это → этим + морем.
Спортсмены гордятся ___ (эта победа).|этой победой|эту победу;этого победу|Fem.: эта → этой + победой.
Ты всегда готовишь суп с ___ (этот ингредиент)?|этим ингредиентом|этот ингредиент;этого ингредиента;этом ингредиенте|Masc.: этот → этим + ингредиентом.
___ (Эта зима) мы будем отдыхать на острове.|Этой зимой|Эту зиму;Этого зиму|Fem.: эта → этой + зимой.
Студент интересуется ___ (эти книги).|этими книгами|эти книги;этих книг;этим книгам|Fem. plural: эти → этими + книгами.
Перед ___ (этот театр) есть ресторан.|этим театром|этот театр;этого театра;этом театре|Masc.: этот → этим + театром.
За ___ (эта дверь) стоят гости.|этой дверью|эту дверь;этого дверь|Fem. irregular -ь: эта → этой + дверью.`).items},

{t:'Ej 13 · Adjetivo + sustantivo',k:'fill',items:P('fill',`
Преподаватель пишет ___ (красная ручка).|красной ручкой|красную ручку;красного ручку|Fem.: ая→ой + ручкой. SIN preposición (instrumento).
Я заказываю кофе с ___ (горячее молоко).|горячим молоком|горячее молоко;горячего молока|Neutro: ое→ым + молоком. CON с.
Её дочь хочет стать ___ (детский терапевт).|детским терапевтом|детский терапевт;детского терапевта;детском терапевте|Masc.: ий→им + терапевтом.
Девушка танцует с ___ (симпатичный мужчина).|симпатичным мужчиной|симпатичного мужчину;симпатичного мужчина|Masc. en -а: ий→им + мужчиной.
Я занимаюсь ___ (классический балет).|классическим балетом|классический балет;классического балета;классическом балете|Masc.: ий→им + балетом. SIN preposición.
Мой друг работает ___ (главный бухгалтер).|главным бухгалтером|главный бухгалтер;главного бухгалтера;главном бухгалтере|Masc.: ый→ым + бухгалтером. SIN preposición.
Перед ___ (торговые центры) есть парковки.|торговыми центрами|торговые центры;торговых центров;торговым центрам|Plural: ые→ыми + центрами.
Юрий Гагарин был ___ (первый космонавт).|первым космонавтом|первый космонавт;первого космонавта;первом космонавте|Masc.: ый→ым + космонавтом. быть + instr.
Я иду в магазин за ___ (свежий хлеб).|свежим хлебом|свежий хлеб;свежего хлеба|Masc.: ий→им + хлебом. ⚠️ "за + instr" = "a por".
Они гордятся ___ (хорошие университеты).|хорошими университетами|хорошие университеты;хороших университетов;хорошим университетам|Plural: ие→ими + университетами.`).items},

{t:'Ej 14 · Crea frases',k:'ask',items:P('ask',`
Ты / гордиться / наша успешная фирма?|Ты гордишься нашей успешной фирмой?|Ты гордишься нашу успешную фирму;Ты гордишься нашей успешной фирмы;Ты гордишься нашего успешную фирму|гордиться + instr. Fem.: ая→ой.
Мы / пользоваться / ваши английские словари|Мы пользуемся вашими английскими словарями.|Мы пользуемся ваши английские словари;Мы пользуемся ваших английских словарей;Мы пользуемся вашим английским словарями|пользоваться + instr. Plural: ие→ими + ями.
Он / интересоваться / трудные древние языки|Он интересуется трудными древними языками.|Он интересуется трудные древние языки;Он интересуется трудных древних языков;Он интересуется трудным древным языками|интересоваться + instr. Plural: ые→ыми + ями.
Я / заниматься / важное научное исследование|Я занимаюсь важным научным исследованием.|Я занимаюсь важное научное исследование;Я занимаюсь важного научного исследования;Я занимаюсь важном научном исследовании|заниматься + instr. Neutro: ое→ым + ем.
Его сын / мечтать / стать / великий русский писатель|Его сын мечтает стать великим русским писателем.|Его сын мечтает стать великий русский писатель;Его сын мечтает стать великого русского писателя;Его сын мечтает великим русским писателем|стать + instr. Masc.: ий→им + ем.`).items},

{t:'Ej 15 · Texto: mi amigo Sergéi',k:'fill',items:P('fill',`
Я часто встречаюсь с ___ (мой лучший друг Сергей).|моим лучшим другом Сергеем|мой лучший друг Сергей;моего лучшего друга Сергея;моём лучшем друге Сергее|Masc.: ый→ым + другом. Nombre: Сергеем (й→ем).
В субботу я всегда обедаю с ___ (он) в кафе перед ___ (мой дом).|ним;моим домом|он;мой дом|Masc. pronombre con prep.: ним. Masc.: моим + домом.
В кафе я обычно заказываю мясо с ___ (жареная картошка).|жареной картошкой|жареную картошку;жареной картошки|Fem.: ая→ой + картошкой.
...и кофе с ___ (молоко и сахар).|молоком и сахаром|молоко и сахар;молока и сахара|Neutro +ом; Masc. +ом.
Сергей очень любит пиццу с ___ (колбаса и сыр).|колбасой и сыром|колбаса и сыр;колбасы и сыра|Fem. ая→ой; Masc. +ом.
Сергей студент. Он учится со ___ (я) в институте.|мной|я;мне;меня|Instr. con "со": я → мной.
Сергей интересуется ___ (русская история).|русской историей|русскую историю;русской истории|Fem.: ая→ой + историей. SIN preposición.
...___ (экономика) и ___ (иностранные языки).|экономикой;иностранными языками|экономику;иностранные языки|Fem. а→ой; Plural ые→ыми + ями.
...занимается ___ (плавание).|плаванием|плавание;плавания;плаванию|Neutro -ие → -ием. SIN preposición.
Он хочет стать ___ (известный спортсмен).|известным спортсменом|известный спортсмен;известного спортсмена;известном спортсмене|Masc.: ый→ым + спортсменом.
Я думаю, что его родители очень гордятся ___ (он).|им|он;его;ним|Instr. SIN prep.: он → им.
___ (Это лето) Сергей хочет работать ___ (официант).|Этим летом;официантом|Это лето;официант|Neutro: это → этим + летом. Masc.: +ом. SIN preposición.`).items}
];


const B1GEN=[
{t:'Ej 1 · Ausencia (нет / не было / не будет)',k:'fill',items:P('fill',`
В комнате нет ___ (диван).|дивана|диван;дивану;диване|Masc.: +а. нет + gen.
В комнате нет ___ (кресло).|кресла|кресло;креслу;кресле|Neutro -о → а.
В городе не было ___ (кинотеатр).|кинотеатра|кинотеатр;кинотеатру;кинотеатере|Masc.: +а.
В городе не было ___ (библиотека).|библиотеки|библиотека;библиотеку;библиотеке|Fem. -а → и.
На кухне нет ___ (плита).|плиты|плита;плиту;плите|Fem. -а → ы.
На кухне нет ___ (холодильник).|холодильника|холодильник;холодильнику;холодильнике|Masc.: +а.
В магазине не будет ___ (хлеб).|хлеба|хлеб;хлебу;хлебе|Masc.: +а.
В магазине не будет ___ (молоко).|молока|молоко;молоку;молоке|Neutro -о → а.
В гараже нет ___ (машина).|машины|машина;машину;машине|Fem. -а → ы.
В гараже нет ___ (мотоцикл).|мотоцикла|мотоцикл;мотоциклу;мотоцикле|Masc.: +а.
В ресторане не было ___ (повар).|повара|повар;повару;поваре|Masc.: +а.
В ресторане не было ___ (официантка).|официантки|официантка;официантку;официантке|Fem. -а → и.
На столе нет ___ (сахар).|сахара|сахар;сахару;сахаре|Masc.: +а.
На столе нет ___ (соль).|соли|соль;солью|Fem. -ь → и.
На заводе нет ___ (инженер).|инженера|инженер;инженеру;инженере|Masc.: +а.
На заводе нет ___ (секретарь).|секретаря|секретарь;секретарю;секретаре|Masc. -ь → я.
В супе не будет ___ (картофель).|картофеля|картофель;картофелю;картофеле|Masc. -ь → я.
В супе не будет ___ (капуста).|капусты|капуста;капусту;капусте|Fem. -а → ы.
В библиотеке нет ___ (словарь).|словаря|словарь;словарю;словаре|Masc. -ь → я.
В библиотеке нет ___ (журнал).|журнала|журнал;журналу;журнале|Masc.: +а.`).items},

{t:'Ej 2 · Cantidad (много / мало / несколько...)',k:'fill',items:P('fill',`
Он пьёт много ___ (вода).|воды|вода;воду;воде|Fem. -а → ы. много + gen.
Он пьёт много ___ (сок).|сока|сок;соку;соке|Masc.: +а.
У нас есть немного ___ (мука).|муки|мука;муку;маке|Fem. -а → ы.
У нас есть немного ___ (варенье).|варенья|варенье;варенью;вареньем|Neutro -е → я.
Извините, у меня сейчас мало ___ (время).|времени|время;временем|Irregular: время → времени.
Весной на улице много ___ (снег).|снега|снег;снегу;снеге|Masc.: +а.
Весной на улице много ___ (грязь).|грязи|грязь;грязью|Fem. -ь → и.
В этом регионе много ___ (золото).|золота|золото;золоту;золоте|Neutro -о → а.
В этом регионе много ___ (серебро).|серебра|серебро;серебру;серебре|Neutro -о → а.
Дайте, пожалуйста, бутылку ___ (пиво).|пива|пиво;пиву;пиве|Neutro -о → а.
На обед он ест тарелку ___ (суп).|супа|суп;супу;супе|Masc.: +а.
В интернете есть много ___ (информация).|информации|информация;информацию|Fem. -ия → -ии.
Она купила килограмм ___ (колбаса).|колбасы|колбаса;колбасу;колбасе|Fem. -а → ы.
На столе есть чашка ___ (чай).|чая|чай;чаю;чае|Masc. -й → я.
На столе есть пачка ___ (печенье).|печенья|печенье;печенью;печеньем|Neutro -е → я.`).items},

{t:'Ej 3 · Después de números',k:'fill',items:P('fill',`
В зале было 2 ___ (стол).|стола|стол;столов;столу|Num. en 2 → gen. SINGULAR.
В зале было 7 ___ (диван).|диванов|диван;дивана;дивану|Num. en 7 → gen. PLURAL.
У бабушки есть 3 ___ (внучка).|внучки|внучка;внучек;внучке|Fem. -а → и (gen. sing. tras 3).
У бабушки есть 5 ___ (внук).|внуков|внук;внука;внуку|Masc. plural: +ов.
Мы ждём уже 2 ___ (час).|часа|час;часов;часу|Num. en 2 → gen. sing.
Мы ждём уже 35 ___ (минута).|минут|минута;минуты;минуте|Fem. plural: ∅ (gen. pl.).
Книга стоит 67 ___ (рубль).|рублей|рубль;рубля;рублю|Masc. plural -ь → -ей.
Книга стоит 62 ___ (рубль)?|рубля|рубль;рублей;рублю|Num. en 2 → gen. sing. -ь → я.
Она живёт здесь 3 ___ (месяц).|месяца|месяц;месяцев;месяцу|Num. en 3 → gen. sing.
Она живёт здесь 16 ___ (день).|дней|день;дня;дню|Masc. plural -ь → -ей. ⚠️ Irregular: день → дней.
Он работает там уже 2 ___ (год).|года|год;лет;году|Num. en 2 → gen. sing. ⚠️ Irregular acento.
Он работает там уже 3 ___ (неделя).|недели|неделя;недель;неделе|Fem. -я → и (gen. sing.).
В этой квартире 5 ___ (комната).|комнат|комната;комнаты;комнате|Fem. plural: ∅.
В этой квартире 1 ___ (кухня).|кухня|кухни;кухне;кухню|Num. en 1 → NOMINATIVO.
В журнале 34 ___ (страница).|страницы|страница;страниц;странице|Fem. -а → ы (gen. sing.).
В журнале 15 ___ (фотография).|фотографий|фотография;фотографии|Fem. -ия → -ий (gen. plural).
Мы купили в киоске 7 ___ (газета).|газет|газета;газеты;газете|Fem. plural: ∅.
Мы купили в киоске 3 ___ (книга).|книги|книга;книг;книге|Fem. -а → и (gen. sing.).
В парке гуляют 11 ___ (мальчик).|мальчиков|мальчик;мальчика;мальчику|⚠️ 11-14 → gen. PLURAL.
В парке гуляют 4 ___ (девочка).|девочки|девочка;девочек;девочке|Fem. -а → и (gen. sing. tras 4).
На улице я вижу 2 ___ (автобус).|автобуса|автобус;автобусов;автобусу|Masc.: +а (gen. sing.).
На улице я вижу 4 ___ (трамвай).|трамвая|трамвай;трамваев;трамваю|Masc. -й → я (gen. sing.).
В её районе есть 3 ___ (магазин).|магазина|магазин;магазинов;магазину|Masc.: +а (gen. sing.).
В её районе есть 5 ___ (аптека).|аптек|аптека;аптеки;аптеке|Fem. plural: ∅ (gen. pl.).

В гараже есть 4 ___ (велосипед).|велосипеда|велосипед;велосипедов;велосипеду|Masc.: +а (gen. sing.).
В гараже есть 1 ___ (машина).|машина|машины;машине;машину|Num. en 1 → NOMINATIVO.
В сумке есть 33 ___ (лимон).|лимона|лимон;лимонов;лимону|Num. en 3 → gen. sing.
В сумке есть 12 ___ (яблоко).|яблок|яблоко;яблока;яблоку|⚠️ 12 → gen. PLURAL: яблок.
На столе стоят 5 ___ (стакан).|стаканов|стакан;стакана;стакану|Masc. plural: +ов.
На столе стоят 3 ___ (бутылка).|бутылки|бутылка;бутылок;бутылке|Fem. -а → и (gen. sing.).
Официант несёт 2 ___ (вилка).|вилки|вилка;вилок;вилке|Fem. -а → и (gen. sing.).
Официант несёт 6 ___ (салфетка).|салфеток|салфетка;салфетки;салфетке|Fem. plural: inserta -о- (gen. pl.).
Она покупает 7 ___ (чашка).|чашек|чашка;чашки;чашке|Fem. plural: inserta -е- tras ш.
Она покупает 4 ___ (тарелка).|тарелки|тарелка;тарелок;тарелке|Fem. -а → и (gen. sing.).
У мальчика было 20 ___ (карандаш).|карандашей|карандаш;карандаша;карандашу|Masc. -ш: plural -ей.
У мальчика было 13 ___ (ручка).|ручек|ручка;ручке|⚠️ 13 → gen. PLURAL: inserta -е- tras ч.
В холодильнике есть 5 ___ (помидор).|помидоров|помидор;помидора;помидору|Masc. plural: +ов.
В холодильнике есть 11 ___ (груша).|груш|груша;груши;груше|⚠️ 11 → gen. PLURAL: ∅.
В офисе есть 9 ___ (компьютер).|компьютеров|компьютер;компьютера;компьютеру|Masc. plural: +ов.
В офисе есть 2 ___ (принтер).|принтера|принтер;принтеров;принтеру|Masc.: +а (gen. sing.).
В доме должно быть 3 ___ (дверь).|двери|дверь;дверей;дверю|Fem. -ь → и (gen. sing.).
В доме должно быть 5 ___ (окно).|окон|окно;окна;окну|Neutro plural: ∅ (irregular). ⚠️ окон.
На выставке есть 23 ___ (картина).|картины|картина;картин;картине|Fem. -а → ы (gen. sing. tras 3).
На выставке есть 8 ___ (скульптура).|скульптур|скульптура;скульптуры;скульптуре|Fem. plural: ∅.
Они строят 3 ___ (театр).|театра|театр;театров;театру|Masc.: +а (gen. sing.).
Они строят 5 ___ (больница).|больниц|больница;больницы;больнице|Fem. plural: ∅. Tras ц.`).items},

{t:'Ej 4 · У + sustantivo + нет/много + sustantivo',k:'fill',items:P('fill',`
У ___ (мой отец) нет ___ (братья).|моего отца;братьев|мой отец;братья|Gen. Masc. irregular: моего + отца. Gen. plural irregular: братьев.
У ___ (моя мать) много ___ (подруги).|моей матери;подруг|моя мать;подруги|Gen. Fem. irregular: моей + матери. Gen. plural: подруг.
У ___ (наша тётя) нет ___ (дети).|нашей тёти;детей|наша тётя;дети|Gen. Fem.: нашей + тёти. Gen. plural irregular: детей.
У ___ (твой сын) мало ___ (друзья).|твоего сына;друзей|твой сын;друзья|Gen. Masc.: твоего + сына. Gen. plural irregular: друзей.
У ___ (ваш дедушка) нет ___ (сёстры).|вашего дедушки;сестёр|ваш дедушка;сёстры|Gen. Masc. en -а: вашего + дедушки. Gen. plural irregular: сестёр.
У ___ (его бухгалтер) мало ___ (деньги).|его бухгалтера;денег|его бухгалтер;деньги|Gen. Masc.: его + бухгалтера. Gen. plural irregular: денег.
У ___ (наши студенты) много ___ (вопросы).|наших студентов;вопросов|наши студенты;вопросы|Gen. plural: наших + +ов. Gen. plural: +ов.
У ___ (их переводчик) много ___ (словари).|их переводчика;словарей|их переводчик;словари|Gen. Masc.: их + переводчика. Gen. plural -ь → -ей.
У ___ (её дочери) нет ___ (кошки).|её дочери;кошек|её дочери;кошки|Gen. Fem. irregular: её + дочери. Gen. plural: inserta -е- tras ш.
У ___ (твоя соседка) нет ___ (яблоки).|твоей соседки;яблок|твоя соседка;яблоки|Gen. Fem.: твоей + соседки. Gen. plural neutro: ∅.`).items},

{t:'Ej 5 · Posesión con adjetivo',k:'fill',items:P('fill',`
Это дом ___ (мой старший брат).|моего старшего брата|мой старший брат;моему старшему брату;моём старшем брате|Masc.: ый→ого + брата.
Это машина ___ (наш хороший друг).|нашего хорошего друга|наш хороший друг;нашему хорошему другу;нашем хорошем друге|Masc.: ий→его + друга.
Это дочь ___ (ваш новый сосед).|вашего нового соседа|ваш новый сосед;вашему новому соседу;вашем новом соседе|Masc.: ый→ого + соседа.
Это проект ___ (их главный инженер).|их главного инженера|их главный инженер;их главному инженеру;их главном инженере|Masc.: ый→ого + инженера. их invariable.
Это квартира ___ (её младшая сестра).|её младшей сестры|её младшая сестра;её младшую сестру;её младшей сестре|Fem.: ая→ой + сестры.
Это фотография ___ (наша большая семья).|нашей большой семьи|наша большая семья;нашу большую семью;нашей большой семье|Fem.: ая→ой + семьи.
Это игрушки ___ (твой маленький сын).|твоего маленького сына|твой маленький сын;твоему маленькому сыну;твоём маленьком сыне|Masc.: ый→ого + сына.
Это просьба ___ (мой строгий начальник).|моего строгого начальника|мой строгий начальник;моему строгому начальнику;моём строгом начальнике|Masc.: ий→ого + начальника.
Это ошибка ___ (твой ленивый студент).|твоего ленивого студента|твой ленивый студент;твоему ленивому студенту;твоём ленивом студенте|Masc.: ый→ого + студента.
Это больница ___ (наша родная деревня).|нашей родной деревни|наша родная деревня;нашу родную деревню;нашей родной деревне|Fem.: ая→ой + деревни.`).items},

{t:'Ej 6 · Pronombres personales',k:'fill',items:P('fill',`
У нас есть суп? Да, у нас ___ (он) очень много.|его|он;нему;им|Gen. tras много: él → его.
У ___ (я) нет времени сегодня.|меня|я;мне;мной|Genitivo (нет): я → меня.
У ___ (ты) есть вопросы?|тебя|ты;тебе;тобой|Genitivo (у + есть): ты → тебя.
У ___ (мы) сегодня экзамен.|нас|мы;нам;нами|Genitivo (у): мы → нас.
У ___ (вы) очень красивый дом.|вас|вы;вам;вами|Genitivo (у): вы → вас.
У ___ (они) родился сын.|них|они;их;ими|Genitivo con preposición: они → их → них.
У ___ (я) болит голова.|меня|я;мне;мной|Genitivo (у + estado): я → меня.
У ___ (она) вчера была встреча.|неё|она;её;ей|Genitivo con preposición: она → её → неё.
У ___ (он) новая машина.|него|он;его;им|Genitivo con preposición: он → его → него.
Этот подарок для ___ (она).|неё|она;её;ей|Genitivo (para): она → её → неё.
Около ___ (мы) остановилась машина.|нас|мы;нам;нами|Genitivo (около): мы → нас.
Это старый стул. У ___ (он) сломалась ножка.|него|он;его;им|Genitivo con preposición: он → его → него.
Без ___ (вы) мы не справимся.|вас|вы;вам;вами|Genitivo (без): вы → вас.
Дети скучают без ___ (они).|них|они;их;ими|Genitivo con preposición (без): они → их → них.
У ___ (ты) красные глаза. Ты плакал?|тебя|ты;тебе;тобой|Genitivo (у + estado): ты → тебя.
Для ___ (они) это не проблема.|них|они;их;ими|Genitivo con preposición (для): они → их → них.
Завтра мы играем против ___ (вы).|вас|вы;вам;вами|Genitivo (против): вы → вас.
Мне не хватает ___ (ты).|тебя|ты;тебе;тобой|Genitivo tras не хватать: ты → тебя.
Он боится ___ (они)?|их|они;им;ними|Genitivo tras бояться: они → их (sin preposición).
У ___ (мы) не было времени.|нас|мы;нам;нами|Genitivo (не было): мы → нас.
У ___ (она) хороший вкус.|неё|она;её;ей|Genitivo con preposición: она → её → неё.
`).items},

{t:'Ej 7 · Construye la pregunta',k:'ask',items:P('ask',`
Это телефон моей жены. (de quién)|Чей это телефон?|Чья это телефон;Чьё это телефон;Кто это телефон|Concuerda con "телефон" (m) → Чей?
Мы купили два журнала. (cuántos)|Сколько журналов вы купили?|Что вы купили;Где вы купили;Как вы купили|Cantidad → Сколько?
Рубашка отца лежит в шкафу. (de quién)|Чья рубашка лежит в шкафу?|Чей рубашка;Чьё рубашка;Кто рубашка|Concuerda con "рубашка" (f) → Чья?
В городе нет стадиона. (qué cosa)|Чего нет в городе?|Что нет;Где нет;Как нет|Ausencia → Чего?
Этот подарок от бабушки. (de quién)|От кого этот подарок?|От что;От где;От как|Origen persona → От кого?
На уроке не было студентки. (a quién)|Кого не было на уроке?|Что не было;Где не было;Как не было|Ausencia persona → Кого?
В гараже есть пять машин. (cuántos)|Сколько машин есть в гараже?|Что есть;Где есть;Как есть|Cantidad → Сколько?
Платье этой актрисы дорогое. (de quién)|Чьё платье дорогое?|Чей платье;Чья платье;Кто платье|Concuerda con "платье" (n) → Чьё?
Он готовит суп без лука. (sin qué)|Без чего он готовит суп?|Без кто;Без где;Без как|Ausencia/ingrediente → Без чего?
Я ношу часы брата. (de quién)|Чьи часы ты носишь?|Чей часы;Чья часы;Чьё часы|Concuerda con "часы" (pl) → Чьи?`).items},

{t:'Ej 8 · Preposiciones (без/для/из/до/после/у/около/от/вокруг)',k:'fill',items:P('fill',`
Около ___ (детская больница) есть магазин.|детской больницы|детскую больницу;детской больнице|Fem.: ая→ой + больницы. около + gen.
Я не ем салат без ___ (оливковое масло).|оливкового масла|оливковое масло;оливковому маслу;оливковом масле|Neutro: ое→ого + масла. без + gen.
Она будет здесь жить до ___ (следующая осень).|следующей осени|следующую осень|Fem. irregular: ая→ой + осени. до + gen.
Вокруг ___ (красивый парк) строят забор.|красивого парка|красивый парк;красивом парке|Masc.: ый→ого + парка. вокруг + gen.
Недалеко от ___ (торговый центр) есть театр.|торгового центра|торговый центр;торговом центре|Masc.: ый→ого + центра. недалеко от + gen.
Мы покупаем свитер для ___ (любимая тётя).|любимой тёти|любимую тётю;любимой тёте|Fem.: ая→ой + тёти. для + gen.
Он делает картины из ___ (сухие листья).|сухих листьев|сухие листья;сухим листьям;сухими листьями|Plural irregular: ые→ых + листьев. из + gen.
После ___ (сложный экзамен) студенты едут домой.|сложного экзамена|сложный экзамен;сложном экзамене|Masc.: ый→ого + экзамена. после + gen.
Она получает посылки от ___ (старый приятель).|старого приятеля|старый приятель;старом приятеле|Masc.: ый→ого + приятеля. от + gen.
Я буду ждать тебя у ___ (белый мост).|белого моста|белый мост;белом мосте|Masc.: ый→ого + моста. у + gen.`).items},

{t:'Ej 9 · Responde con las palabras',k:'ask',items:P('ask',`
Кого нет на уроке? (эта умная студентка)|На уроке нет этой умной студентки.|На уроке нет эта умная студентка;На уроке нет эту умную студентку;На уроке нет этой умной студентке|Gen. Fem.: ая→ой + студентки.
Кого не было на концерте? (этот известный музыкант)|На концерте не было этого известного музыканта.|На концерте не было этот известный музыкант;На концерте не было этому известному музыканту|Gen. Masc.: ый→ого + музыканта.
Кого не было в зоопарке? (эти экзотические животные)|В зоопарке не было этих экзотических животных.|В зоопарке не было эти экзотические животные;В зоопарке не было этим экзотическим животным|Gen. plural: ые→ых + животных.
Чего не было на столе? (это вкусное блюдо)|На столе не было этого вкусного блюда.|На столе не было это вкусное блюдо;На столе не было этому вкусному блюду|Gen. Neutro: ое→ого + блюда.
Чего нет в библиотеке? (этот интересный журнал)|В библиотеке нет этого интересного журнала.|В библиотеке нет этот интересный журнал;В библиотеке нет этому интересному журналу|Gen. Masc.: ый→ого + журнала.`).items},

{t:'Ej 10 · Completa pregunta + respuesta',k:'ask',items:P('ask',`
Сколько ___ (русские слова) ты знаешь? (34)|Сколько русских слов ты знаешь? Я знаю 34 русских слова.|Сколько русский слова;Сколько русских словы;Сколько русских слов|Gen. plural: ые→ых + слов. Tras 4 → gen. sing.
Сколько ___ (свежие яйца) ты купил? (21)|Сколько свежих яиц ты купил? Я купил 21 свежее яйцо.|Сколько свежие яйца;Сколько свежих яиц;Сколько свежих яйца|Gen. plural: ые→ых + яиц (irregular). Tras 1 → nominativo.
Сколько ___ (красивые девушки) ты видел? (23)|Сколько красивых девушек ты видел? Я видел 23 красивых девушки.|Сколько красивые девушки;Сколько красивых девушек;Сколько красивых девушки|Gen. plural: ые→ых + девушек. Tras 3 → gen. sing.
Сколько ___ (скучные книги) ты читал? (16)|Сколько скучных книг ты читал? Я читал 16 скучных книг.|Сколько скучные книги;Сколько скучных книги;Сколько скучных книг|Gen. plural: ые→ых + книг. Tras 6 → gen. plural.
Сколько ___ (хорошие спектакли) ты смотрел? (4)|Сколько хороших спектаклей ты смотрел? Я смотрел 4 хороших спектакля.|Сколько хорошие спектакли;Сколько хороших спектакли;Сколько хороших спектаклей|Gen. plural: ие→их + спектаклей. Tras 4 → gen. sing.`).items},

{t:'Ej 11 · Plural con adjetivos',k:'fill',items:P('fill',`
В России есть много ___ (большие города).|больших городов|большие города;большим городам;большими городами|Gen. plural: ие→их + +ов.
Я не могу переводить без ___ (специальные словари).|специальных словарей|специальные словари;специальным словарям;специальными словарями|Gen. plural: ые→ых + словарей.
Повар готовит несколько ___ (солёные закуски).|солёных закусок|солёные закуски;солёным закускам;солёными закусками|Gen. plural: ые→ых + закусок.
Вокруг ___ (высокие деревья) гуляют люди.|высоких деревьев|высокие деревья;высоким деревьям;высокими деревьями|Gen. plural irregular: ые→ых + деревьев.
Я смотрю фильмы ___ (известные режиссёры).|известных режиссёров|известные режиссёры;известным режиссёрам;известными режиссёрами|"de" = gen. sin prep. ые→ых + +ов.
Сколько ___ (книжные шкафы) вам нужно?|книжных шкафов|книжные шкафы;книжным шкафам;книжными шкафами|Gen. plural: ые→ых + +ов.
Это подарки для ___ (маленькие дети).|маленьких детей|маленькие дети;маленьким детям;маленькими детьми|Gen. plural irregular: ые→ых + детей.
У меня нет ___ (дорогие картины).|дорогих картин|дорогие картины;дорогим картинам;дорогими картинами|Gen. plural: ие→их + картин.
Турист купил много ___ (дешёвые сувениры).|дешёвых сувениров|дешёвые сувениры;дешёвым сувенирам;дешёвыми сувенирами|Gen. plural: ые→ых + +ов.
В доме есть несколько ___ (красивые двери).|красивых дверей|красивые двери;красивым дверям;красивыми дверьми|Gen. plural: ые→ых + дверей.
В нашем городе мало ___ (опытные няни).|опытных нянь|опытные няни;опытным няням;опытными нянями|Gen. plural: ые→ых + нянь (Fem. -я → ∅, inserta -ь-).
Он делает много ___ (скучные упражнения).|скучных упражнений|скучные упражнения;скучным упражнениям;скучными упражнениями|Gen. plural: ые→ых + упражнений.
Я покупаю килограмм ___ (шоколадные конфеты).|шоколадных конфет|шоколадные конфеты;шоколадным конфетам;шоколадными конфетами|Gen. plural: ые→ых + конфет.
Сколько ___ (интересные музеи) ты видел?|интересных музеев|интересные музеи;интересным музеям;интересными музеями|Gen. plural: ые→ых + музеев.
Он не может резать мясо без ___ (острые ножи).|острых ножей|острые ножи;острым ножам;острыми ножами|Gen. plural: ые→ых + ножей.
После ___ (трудные дни) будет отпуск.|трудных дней|трудные дни;трудным дням;трудными днями|Gen. plural: ые→ых + дней (irregular).
Я жду документы от ___ (иностранные клиенты).|иностранных клиентов|иностранные клиенты;иностранным клиентам;иностранными клиентами|Gen. plural: ые→ых + +ов.
В городе мало ___ (широкие улицы).|широких улиц|широкие улицы;широким улицам;широкими улицами|Gen. plural: ие→их + улиц.
У художника много ___ (яркие краски).|ярких красок|яркие краски;ярким краскам;яркими красками|Gen. plural: ие→их + красок.
Они возвращаются домой из ___ (ночные клубы).|ночных клубов|ночные клубы;ночным клубам;ночными клубами|Gen. plural: ые→ых + +ов.
В музее есть несколько ___ (известные скульптуры).|известных скульптур|известные скульптуры;известным скульптурам;известными скульптурами|Gen. plural: ые→ых + скульптур.
Я читаю книги ___ (русские писатели).|русских писателей|русские писатели;русским писателям;русскими писателями|"de" = gen. sin prep. ые→ых + писателей.
У ___ (молодые девушки) есть много подруг.|молодых девушек|молодые девушки;молодым девушкам;молодыми девушками|Gen. plural: ые→ых + девушек.`).items},

{t:'Ej 12 · Crea frases',k:'ask',items:P('ask',`
У / известная актриса / нет / новые хорошие роли|У известной актрисы нет новых хороших ролей.|У известная актриса нет новые хорошие роли;У известную актрису нет новых хороших ролей;У известной актрисы нет новые хорошие роли|Gen. Fem.: ая→ой + актрисы. Gen. plural: ые→ых + ролей.
Она / должен / читать / 24 / сложные тексты / без / словарь|Она должна читать 24 сложных текста без словаря.|Она должна читать 24 сложные тексты без словарь;Она должна читать 24 сложных тексты без словаря|Tras 4 → gen. sing: ые→ых + текста. sin + gen: словарь → словаря.
У / молодой учитель / есть / 32 / трудолюбивые ученики|У молодого учителя есть 32 трудолюбивых ученика.|У молодой учитель есть 32 трудолюбивые ученики;У молодого учителя есть 32 трудолюбивых ученики;У молодого учителю есть 32 трудолюбивых ученика|Gen. Masc.: ый→ого + учителя. Tras 2 → gen. sing: ые→ых + ученика.
Сколько / чашки / чёрный кофе / ты / пить / в день?|Сколько чашек чёрного кофе ты пьёшь в день?|Сколько чашки чёрный кофе ты пьёшь;Сколько чашек чёрного кофе ты пьёшь;Сколько чашек чёрный кофе ты пьёшь|Gen. plural: чашек. Gen. Masc.: ый→ого + кофе.
У / талантливые художники / много / красивые картины|У талантливых художников много красивых картин.|У талантливые художники много красивые картины;У талантливым художникам много красивых картин|Gen. plural: ые→ых + +ов. Gen. plural: ые→ых + картин.`).items},

{t:'Ej 13 · Texto: la granja de los abuelos',k:'fill',items:P('fill',`
У ___ (мои бабушка и дедушка) есть дом в деревне.|моих бабушки и дедушки|мои бабушка и дедушка;моим бабушке и дедушке|Gen. plural: моих + (en -а → и).
У ___ (они) есть пять ___ (большие курица).|них;больших куриц|они;большие курица|Gen. con prep.: них. Gen. plural: ые→ых + куриц.
...три ___ (белые утки)...|белых уток|белые утки;белым уткам;белыми утками|Gen. plural: ые→ых + уток.
...и одна ___ (корова).|корова|коровы;корове;корову|Nominativo (una).
Около ___ (их дом) есть сад.|их дома|их дом;их дому;их доме|Gen.: их invariable + дома.
Летом у ___ (мы) всегда есть много ___ (вкусные яблоки).|нас;вкусных яблок|мы;вкусные яблоки|Gen.: нас. Gen. plural: ые→ых + яблок.
...и ___ (сладкие груши).|сладких груш|сладкие груши;сладким грушам;сладкими грушами|Gen. plural: ые→ых + груш.
Недалеко от ___ (фруктовый сад) есть огород.|фруктового сада|фруктовый сад;фруктовом саде|Gen. Masc.: ый→ого + сада.
Там есть много ___ (лук, морковь, помидоры, картошка и чеснок).|лука, моркови, помидоров, картошки и чеснока|лук, морковь, помидоры, картошка и чеснок|Gen.: лука, моркови (-ь→и), помидоров (+ов), картошки (-а→и), чеснока (-о→а).
Бабушка берёт 2 ___ (красный помидор)...|красных помидора|красный помидор;красных помидоров;красным помидорам|Tras 2 → gen. sing: ый→ых + помидора.
...и делает салат. Еда ___ (моя бабушка) самая вкусная.|моей бабушки|моя бабушка;мою бабушку;моей бабушке|Gen. Fem.: ая→ой + бабушки. Posesión.
Она часто готовит для ___ (я) мой любимый суп из ___ (овощи)...|меня;овощей|я;овощи|Gen.: меня. Gen. plural: овощей (-щ→+ей).
...и пирог из ___ (фрукты).|фруктов|фрукты;фрукта;фрукту|Gen. plural: +ов.`).items}
];


const B1REV=[
{t:'Repaso 1 · Mezcla (todos los casos)',k:'fill',items:P('fill',`
Я ем мясо с ___ (жареная картошка).|жареной картошкой|жареную картошку;жареной картошки;жареной картошке|Instr. (с + ingrediente). Fem. ая→ой.
Гид рассказывал о ___ (большие слоны).|больших слонах|большие слонах;большим слонам;большими слонами|Prep. plural (о + tema). ие→их + ах.
Учитель объясняет правило ___ (ленивый ученик).|ленивому ученику|ленивый ученику;ленивого ученика;ленивом ученике|Dat. (objeto indirecto). ый→ому + у.
Мой дом недалеко от ___ (торговый центр).|торгового центра|торговый центр;торговом центре|Gen. (недалеко от). ый→ого + а.
На ___ (следующая неделя) мы едем в деревню.|следующей неделе|следующую неделю;следующей недели|Prep. (tiempo). ая→ой + е.
Рядом с ___ (модные магазины) есть ресторан.|модными магазинами|модные магазины;модных магазинов;модным магазинам|Instr. (рядом с). ые→ыми + ами.
___ (Больная девочка) нельзя есть мороженое.|Больной девочке|Больноя девочка;Больною девочку|Dat. (нельзя). ая→ой + е.
Мы купили килограмм ___ (вкусные груши).|вкусных груш|вкусные груши;вкусным грушам;вкусными грушами|Gen. (cantidad). ые→ых + груш.
Студенты не любят ___ (строгая учительница).|строгую учительницу|строгая учительница;строгой учительницы;строгой учительнице|Acus. (objeto directo animado). ая→ую + у.
Отец гордится ___ (его старший сын).|его старшим сыном|его старший сын;его старшего сына;его старшем сыне|Instr. (гордиться). ый→ым + ом. его invariable.
Моя тётя живёт в ___ (красивый город).|красивом городе|красивый городе;красивого города;красивым городом|Prep. (lugar). ый→ом + е.
Он купил бутылку ___ (дорогое вино).|дорогого вина|дорогое вино;дорогом вине|Gen. (cantidad). ое→ого + а.
Моя подруга носит ___ (синяя юбка).|синюю юбку|синяя юбка;синей юбки;синей юбке|Acus. (objeto directo). яя→юю + у.
Мы идём на ___ (интересная выставка).|интересную выставку|интересная выставка;интересной выставки;интересной выставке|Acus. (movimiento). ая→ую + у.
Под ___ (это большое дерево) спит собака.|этим большим деревом|это большое дерево;этого большиго дерева;этом большиом дереве|Instr. (под). это→этим + ым + ом.
После ___ (сложные экзамены) будут каникулы.|сложных экзаменов|сложные экзамены;сложным экзаменам;сложными экзаменами|Gen. (после). ые→ых + +ов.
На ___ (центральные улицы) всегда есть люди.|центральных улицах|центральные улицы;центральным улицам;центральными улицами|Prep. (lugar). ые→ых + ах.
Мой брат идёт к ___ (зубной врач).|зубному врачу|зубной врач;зубного врача;зубном враче|Dat. (к + persona). ой→ому + у.
Мы разговариваем о ___ (первом упражнение).|первом упражнении|первое упражнение;первого упражнения;первым упражнением|Prep. (о + tema). Neutro -ие → -ии.
Что нравится ___ (богатые бизнесмены)?|богатым бизнесменам|богатые бизнесмены;богатых бизнесменов;богатыми бизнесменами|Dat. (нравится). ые→ым + ам.
Мои дочери хотят стать ___ (известные актрисы).|известными актрисами|известные актрисы;известных актрис;известным актрисам|Instr. (стать). ые→ыми + ами.
Я не был в России ___ (целый год).|целый год|целая год;целую год;целым годом|Acus. (duración). Masc. inanim: Ac = Nom.`).items},

{t:'Repaso 2 · Mezcla (todos los casos)',k:'fill',items:P('fill',`
Твоя шляпа лежала за ___ (старое кресло).|старым креслом|старое кресло;старого кресла;старом кресле|Instr. (за). ое→ым + ом.
Он купил два килограмма ___ (разные фрукты).|разных фруктов|разные фрукты;разным фруктам;разными фруктами|Gen. (cantidad). ые→ых + +ов.
Инженер думает об ___ (интересная работа).|интересной работе|интересную работу;интересной работы|Prep. (об + tema). ая→ой + е.
___ (Молодая туристка) трудно говорить по-русски.|Молодой туристке|Молодоя туристка;Молодою туристку|Dat. (estado). ая→ой + е.
В ___ (следующая пятница) мы идём в ресторан.|следующую пятницу|следующая пятница;следующей пятницы;следующей пятнице|Acus. (día). ая→ую + у.
В ___ (прошлый год) мы были на острове.|прошлом году|прошлый год;прошлого года;прошлом годе|Prep. (tiempo). ый→ом + году (2º prep.).
Тренер тренирует ___ (талантливые спортсмены).|талантливых спортсменов|талантливые спортсмены;талантливым спортсменам;талантливыми спортсменами|Acus. plural animado. ые→ых + +ов.
Девочка рисует ___ (красный карандаш).|красным карандашом|красный карандаш;красного карандаша;красном карандаше|Instr. (instrumento). ый→ым + карандашом. SIN preposición.
Сколько лет ___ (твоя младшая дочь)?|твоей младшей дочери|твою младшую дочерю|Dat. (edad). ая→ой + дочери (irregular).
Я жду тебя около ___ (большой фонтан).|большого фонтана|большой фонтан;большом фонтане|Gen. (около). ой→ого + а.
Бабушка рассказывает ___ (длинная история).|длинную историю|длинная история;длинной истории;длиной истории|Acus. (objeto directo). ая→ую + ю.
На ___ (зелёное дерево) сидит попугай.|зелёном дереве|зелёное дерево;зелёного дерева|Prep. (lugar). ое→ом + е.
Они заказывают много ___ (вкусные блюда).|вкусных блюд|вкусные блюда;вкусным блюдам;вкусными блюдами|Gen. (cantidad). ые→ых + блюд.
Учёный изучает ___ (новая теория).|новую теорию|новая теория;новой теории|Acus. (objeto directo). ая→ую + ю.
Девушки думают о ___ (романтичный фильм).|романтичном фильме|романтичный фильм;романтичного фильма|Prep. (о + tema). ый→ом + е.
Я путешествую по ___ (маленькие деревни).|маленьким деревням|маленькие деревни;маленьких деревень;маленькими деревнями|Dat. (по + lugar). ые→ым + ям.
Одежда висит в ___ (старый шкаф).|старом шкафу|старый шкаф;старого шкафа;старом шкафе|Prep. (lugar). ый→ом + шкафу (2º prep.).
Дайте одну бутылку ___ (светлое пиво).|светлого пива|светлое пиво;светлом пиве|Gen. (cantidad). ое→ого + а.
Мой дядя знает ___ (опытный врач).|опытного врача|опытный врач;опытному врачу;опытном враче|Acus. animado. ый→ого + врача.
Я читаю книгу ___ (известный писатель).|известного писателя|известный писатель;известному писателю;известном писателе|Gen. (posesión "de"). ый→ого + я.
У ___ (хороший переводчик) нет словаря.|хорошего переводчика|хороший переводчик;хорошему переводчику;хорошем переводчике|Gen. (у + persona). ий→его + а.
___ (Следующее лето) мы едем в Сибирь.|Следующим летом|Следующее лето;Следующего лета;Следующем лете|Instr. (tiempo). ое→ым + ом.
___ (Эта новая официантка) зовут Анна.|Эту новую официантку|Эта новая официантка;Этой новой официантки;Этой новой официантке|Acus. (зовут). Fem. ая→ую + у.
Студент интересуется ___ (русская история).|русской историей|русскую историю;русской истории|Instr. (интересуется). ая→ой + ей. SIN preposición.`).items},

{t:'Repaso 3 · Mezcla (todos los casos)',k:'fill',items:P('fill',`
___ (Слабые мальчики) надо заниматься спортом.|Слабым мальчикам|Слабые мальчики;Слабых мальчиков;Слабыми мальчиками|Dat. (надо). ые→ым + ам.
Он любит отдыхать в ___ (жаркие страны).|жарких странах|жаркие страны;жарким странам;жаркими странами|Prep. (lugar). ые→ых + ах.
После ___ (эта широкая улица) будет поворот.|этой широкой улицы|эту широкую улицу;этой широкой улице|Gen. (после). ая→ой + ы.
Мой дедушка работал ___ (главный инженер).|главным инженером|главный инженер;главного инженера;главном инженере|Instr. (работать). ый→ым + ом. SIN preposición.
Я беру в киоске несколько ___ (научные журналы).|научных журналов|научные журналы;научным журналам;научными журналами|Gen. (cantidad). ые→ых + +ов.
Туристы гуляют по ___ (узкие улицы).|узким улицам|узкие улицы;узких улиц;узкими улицами|Dat. (по + lugar). ые→ым + ам.
Мы должны помогать ___ (эти бедные люди).|этим бедным людям|эти бедные люди;этих бедных людей;этими бедными людьми|Dat. (помогать). Plural irregular: этим + ым + людям.
Поэт пишет стихи о ___ (его любимый город).|его любимом городе|его любимый город;его любимого города|Prep. (о + tema). ый→ом + е. его invariable.
Самолёт летит над ___ (длинная река).|длинной рекой|длинную реку;длинной реки|Instr. (над). ая→ой + ой.
Около ___ (старая аптека) есть остановка.|старой аптеки|старую аптеку;старой аптеке|Gen. (около). ая→ой + и.
Она работает в ___ (международный аэропорт).|международном аэропорту|международный аэропорт;международного аэропорта;международном аэропорте|Prep. (lugar). ый→ом + аэропорту (2º prep.).
Журналист пишет про ___ (известные певицы).|известных певиц|известные певицы;известным певицам;известными певицами|Acus. plural animado. ые→ых + певиц.
Я не завтракаю без ___ (свежий хлеб).|свежего хлеба|свежий хлеб;свежем хлебе|Gen. (без). ий→его + а.
Бабушка дарит ___ (маленькая внучка) игрушку.|маленькой внучке|маленькую внучку;маленькой внучки|Dat. (objeto indirecto). ая→ой + е.
Музей ___ (современное искусство) очень дорогой.|современного искусства|современное искусство;современном искусстве|Gen. (posesión "de"). ое→ого + а.
Туристы фотографируют ___ (Красная площадь).|Красную площадь|Красная площадь;Красной площади|Acus. (objeto directo inanimado). ая→ую + площадь (-ь no cambia).
___ (Наш дорогой дедушка) уже 85 лет.|Нашему дорогому дедушке|Наш дорогой дедушке;Нашего дорогого дедушку;Нашем дорогом дедушке|Dat. (edad). ой→ому + е. ⚠️ Masc. en -а: posesivo masc.
Мальчик катается на ___ (красный велосипед).|красном велосипеде|красный велосипед;красного велосипеда|Prep. (transporte). ый→ом + е.
В этом тексте много ___ (сложные слова).|сложных слов|сложные слова;сложным словам;сложными словами|Gen. (cantidad). ые→ых + слов.
Директор обедает в ___ (дорогие рестораны).|дорогих ресторанах|дорогие рестораны;дорогим ресторанам;дорогими ресторанами|Prep. (lugar). ие→их + ах.
Отец вспоминает о ___ (счастливое детство).|счастливом детстве|счастливое детство;счастливого детства|Prep. (о + tema). ое→ом + е.
Студенты пользуются ___ (новые компьютеры).|новыми компьютерами|новые компьютеры;новых компьютеров;новым компьютерам|Instr. (пользоваться). ые→ыми + ами. SIN preposición.
Мы пьём чай с ___ (шоколадное печенье).|шоколадным печеньем|шоколадное печенье;шоколадного печенья;шоколадном печенье|Instr. (с + ingrediente). ое→ым + ем.
Кто эта девушка в ___ (серое пальто)?|сером пальто|серое пальто;серого пальто|Prep. (ropa). ое→ом + ⚠️ пальто invariable.`).items},

{t:'Repaso 4 · Mezcla (todos los casos)',k:'fill',items:P('fill',`
___ (Моя маленькая дочь) нравится печенье.|Моей маленькой дочери|Мою маленькую дочерю|Dat. (нравится). ая→ой + дочери (irregular).
Студентка думает о ___ (трудный экзамен).|трудном экзамене|трудный экзамен;трудного экзамена|Prep. (о + tema). ый→ом + е.
___ (Прошлая весна) шёл дождь каждый день.|Прошлой весной|Прошлую весну;Прошлой весны|Instr. (tiempo). ая→ой + весной.
Мы видели в ресторане ___ (известный политик).|известного политика|известный политик;известному политику;известном политике|Acus. animado. ый→ого + а.
Сколько ___ (апельсиновый сок) вы хотите?|апельсинового сока|апельсиновый сок;апельсиновом соке|Gen. (cantidad). ый→ого + а.
Она разговаривает по ___ (мобильный телефон).|мобильному телефону|мобильный телефон;мобильного телефона;мобильном телефоне|Dat. (по + comunicación). ый→ому + у.
Между ___ (большие города) есть железная дорога.|большими городами|большие города;больших городов;большим городам|Instr. (между). ие→ими + ами.
В ___ (ваше последнее упражнение) есть ошибка.|вашем последнем упражнении|ваше последнее упражнение;вашего последнего упражнения|Prep. (lugar). ое→ом + -ии (trampa).
___ (Каждый четверг) в театре новый спектакль.|Каждый четверг|Каждая четверг;Каждую четверг;Каждым четвергом|Acus. (frecuencia). Masc.: Ac = Nom.
На ___ (прошлая неделя) мы были на балете.|прошлой неделе|прошлую неделю;прошлой недели|Prep. (tiempo). ая→ой + е.
Где ты купил ___ (дешёвые билеты) на оперу?|дешёвые билеты|дешёвых билетов;дешёвым билетам;дешёвыми билетами|Acus. plural inanimado: Ac = Nom.
У ___ (этот бездомный кот) нет хозяина.|этого бездомного кота|этот бездомный кот;этом бездомном коте|Gen. (у + persona/animal). ый→ого + а.
Я не люблю заниматься ___ (домашние дела).|домашними делами|домашние дела;домашних дел;домашним делам|Instr. (заниматься). ие→ими + ами. SIN preposición.
У меня есть три ___ (старшие сёстры).|старшие сёстры|старших сестёр;старшим сёстрам;старшими сёстрами|Acus. plural inanimado... ⚠️ NO: animado pero irregular. Tras 3 → gen. sing: ые→их + сёстры.
Вечером я иду к ___ (опытный адвокат).|опытному адвокату|опытный адвокат;опытного адвоката;опытном адвокате|Dat. (к + persona). ый→ому + у.
Певец знает много ___ (весёлые песни).|весёлых песен|весёлые песни;весёлым песням;весёлыми песнями|Gen. (cantidad). ые→ых + песен (irregular).
Мы смотрим телевизор в ___ (уютная гостиная).|уютной гостиной|уютную гостиную|Prep. (lugar). ая→ой + ой.
___ (Белый медведь) нравится свежая рыба.|Белому медведю|Белый медведь;Белого медведя;Белом медведе|Dat. (нравится). ый→ому + ю.
Мы едим суп ___ (большая ложка).|большой ложкой|большую ложку;большой ложки|Instr. (instrumento). ая→ой + ой. SIN preposición.
Летом девушки носят ___ (короткие платья).|короткие платья|коротких платьев;коротким платьям;короткими платьями|Acus. plural inanimado: Ac = Nom.
Перед ___ (новый музей) есть станция метро.|новым музеем|новый музей;нового музея;новом музее|Instr. (перед). ый→ым + ем.
Врач работает в ___ (маленькие деревни).|маленьких деревнях|маленькие деревни;маленьким деревням;маленькими деревнями|Prep. (lugar). ые→ых + ях.
Мы даём чаевые ___ (дружелюбные официантки).|дружелюбным официанткам|дружелюбные официантки;дружелюбных официанток;дружелюбными официантками|Dat. (objeto indirecto). ые→ым + ам.
Я часто встречаю здесь ___ (старые подруги).|старых подруг|старые подруги;старым подругам;старыми подругами|Acus. plural animado. ые→ых + подруг.`).items}
];


/* ══════════════════════════════════════════════════════════
   REGISTRO DE CONTENIDO
   ══════════════════════════════════════════════════════════ */
const DB={
 a1:{label:'A1–A2',cases:{
   nom:{...THEORY.nom,ex:A1NOM},
   prep:{...THEORY.prep,ex:A1PREP},
   acc:{...THEORY.acc,ex:A1ACC},
   dat:{...THEORY.dat,ex:A1DAT},
   ins:{...THEORY.ins,ex:A1INS},
   gen:{...THEORY.gen,ex:A1GEN},
   rev:{...THEORY.rev,ex:A1REVIEW}
 }},
 b1:{label:'B1–B2',cases:{
   prep:{...THEORY.prep,ex:B1PREP},
   acc:{...THEORY.acc,ex:B1ACC},
   dat:{...THEORY.dat,ex:B1DAT},
   ins:{...THEORY.ins,ex:B1INS},
   gen:{...THEORY.gen,ex:B1GEN},
   rev:{...THEORY.rev,ex:B1REV}
 }}
};
const ORDER=['nom','prep','acc','dat','ins','gen','rev'];
const I18N={
es:{
  home_title:'Domina los casos rusos',
  home_sub:'Nivel <b>${lvl}</b> · Modo <b>${mode}</b>',
  stat_items:'Items dominados',
  stat_acc:'Precision',
  stat_streak:'Racha actual',
  stat_best:'Mejor racha',
  review_mistakes:'Repasar fallos',
  review_sub:'${n} item${s} que se te resisten',
  review_pri:'Prioridad alta',
  theory_exam:'Examen de teoria',
  theory_exam_sub:'${n} preguntas de concepto',
  theory_full:'Teoria completa',
  theory_full_sub:'Tablas + funciones de los 6 casos',
  theory_full_q:'Consulta rapida',
  soon:'Proximamente',
  back_home:'← Inicio',
  view_theory:'📖 Ver teoria',
  start_first:'▶ Empezar por el 1',
  ex_exercises:'${n} ejercicios · ${m} items',
  ex_progress:'${d} de ${t} items dominados · ${n} ejercicios',
  exit:'← Salir',
  check:'Comprobar',
  next:'Siguiente →',
  see_results:'Ver resultados →',
  skip:'Saltar →',
  item_of:'Item ${i} de ${n} · ${ok} correctas',
  correct:'✓ Correcto',
  incorrect:'✕ Incorrecto',
  repeat:'↻ Repetir',
  review_btn:'🔁 Repasar fallos (${n})',
  back_to:'Volver',
  start:'Inicio',
  type_fill:'Rellenar hueco',
  type_pick:'Eleccion',
  type_sort:'Clasificacion',
  type_ask:'Construir pregunta',
  type_fix:'Cazar el error',
  easy_mode:'· Escritura',
  hint_fill:'Escribe la forma correcta',
  hint_pick:'Elige la opcion correcta',
  hint_ask:'Escribe la pregunta completa',
  hint_fix:'Escribe SOLO la palabra corregida',
  hint_sort:'Clasifica',
  kbd_enter:'<b>Enter</b> comprobar',
  kbd_nums:'<b>1-4</b> responder',
  kbd_esc:'<b>Esc</b> salir',
  kbd_cont:'<b>Enter</b> continuar',
  exam_title:'🧠 Examen de teoria',
  exam_sub:'Conceptos, no formas: demuestra que entiendes el sistema',
  exam_how:'Como funciona',
  exam_desc:'Se sortean <b>25 preguntas</b> de un banco de <b>${n}</b>. Cubren los 6 casos: funciones, preguntas clave, preposiciones, reglas ortograficas, animacidad, formacion de plurales, numeros y excepciones.',
  exam_easy:'En <b>Facil</b> eliges entre 4 conceptos con distractores reales.',
  exam_hard:'En <b>Dificil</b> escribes el concepto (se aceptan variantes sin tilde).',
  exam_why:'Cada respuesta explica el <b>porque</b>.',
  exam_rec:'Recomendacion',
  exam_rec_txt:'Hazlo antes de practicar cada caso y otra vez al final. Si sacas <80%, vuelve a la teoria.',
  exam_start:'▶ Empezar examen (25 preguntas)',
  trap_warn:'⚠️ <b>${w}</b> es la trampa tipica: parece correcta pero no lo es.',
  res_perfect:'Perfecto. Dominado.',
  res_great:'Muy bien. Casi lo tienes.',
  res_ok:'Vas por buen camino.',
  res_bad:'Repasa la teoria y vuelve.',
  of_correct:'${ok} de ${t} correctas · ${msg}',
  case_exercises:'${n} ejercicios',
  case_items:'${m} items',
  done:'${d}/${t}',
  level_a1:'A1–A2',
  level_b1:'B1–B2',
  mode_easy:'🎯 Facil',
  mode_hard:'✍️ Dificil',
  curriculum_title:'Curriculum CAF',
  curriculum_sub:'Aprendizaje espiralado por capas',
  caf_c:'Complejidad',
  caf_a:'Precision',
  caf_f:'Fluidez',
  caf_avg:'Tiempo medio',
  caf_unlocked:'Desbloqueada',
  caf_locked:'Bloqueada',
},
en:{
  home_title:'Master Russian cases',
  home_sub:'Level <b>${lvl}</b> · Mode <b>${mode}</b>',
  stat_items:'Items mastered',
  stat_acc:'Accuracy',
  stat_streak:'Current streak',
  stat_best:'Best streak',
  review_mistakes:'Review mistakes',
  review_sub:'${n} item${s} you struggle with',
  review_pri:'High priority',
  theory_exam:'Theory exam',
  theory_exam_sub:'${n} concept questions',
  theory_full:'Full theory',
  theory_full_sub:'Tables + functions of all 6 cases',
  theory_full_q:'Quick reference',
  soon:'Coming soon',
  back_home:'← Home',
  view_theory:'📖 View theory',
  start_first:'▶ Start from #1',
  ex_exercises:'${n} exercises · ${m} items',
  ex_progress:'${d} of ${t} items mastered · ${n} exercises',
  exit:'← Exit',
  check:'Check',
  next:'Next →',
  see_results:'See results →',
  skip:'Skip →',
  item_of:'Item ${i} of ${n} · ${ok} correct',
  correct:'✓ Correct',
  incorrect:'✕ Wrong',
  repeat:'↻ Retry',
  review_btn:'🔁 Review mistakes (${n})',
  back_to:'Back',
  start:'Home',
  type_fill:'Fill the gap',
  type_pick:'Multiple choice',
  type_sort:'Sort',
  type_ask:'Build question',
  type_fix:'Spot the error',
  easy_mode:'· Typing',
  hint_fill:'Type the correct form',
  hint_pick:'Choose the correct option',
  hint_ask:'Type the full question',
  hint_fix:'Type ONLY the corrected word',
  hint_sort:'Classify',
  kbd_enter:'<b>Enter</b> check',
  kbd_nums:'<b>1-4</b> answer',
  kbd_esc:'<b>Esc</b> exit',
  kbd_cont:'<b>Enter</b> continue',
  exam_title:'🧠 Theory exam',
  exam_sub:'Concepts, not forms: show you understand the system',
  exam_how:'How it works',
  exam_desc:'<b>25 questions</b> drawn from a bank of <b>${n}</b>. They cover all 6 cases: functions, key questions, prepositions, spelling rules, animacy, plural formation, numbers and exceptions.',
  exam_easy:'In <b>Easy</b> mode you pick from 4 options with real distractors.',
  exam_hard:'In <b>Hard</b> mode you type the concept (stress marks accepted).',
  exam_why:'Each answer explains <b>why</b>.',
  exam_rec:'Recommendation',
  exam_rec_txt:'Take it before practicing each case and again at the end. If you score <80%, go back to theory.',
  exam_start:'▶ Start exam (25 questions)',
  trap_warn:'⚠️ <b>${w}</b> is a typical trap: looks right but isn\'t.',
  res_perfect:'Perfect. Mastered.',
  res_great:'Great. Almost there.',
  res_ok:'On the right track.',
  res_bad:'Review the theory and try again.',
  of_correct:'${ok} of ${t} correct · ${msg}',
  case_exercises:'${n} exercises',
  case_items:'${m} items',
  done:'${d}/${t}',
  level_a1:'A1–A2',
  level_b1:'B1–B2',
  mode_easy:'🎯 Easy',
  mode_hard:'✍️ Hard',
  curriculum_title:'CAF Curriculum',
  curriculum_sub:'Spiral learning by layers',
  caf_c:'Complexity',
  caf_a:'Accuracy',
  caf_f:'Fluency',
  caf_avg:'Avg time',
  caf_unlocked:'Unlocked',
  caf_locked:'Locked',
},
ru:{
  home_title:'Освойте падежи русского',
  home_sub:'Уровень <b>${lvl}</b> · Режим <b>${mode}</b>',
  stat_items:'Освоено',
  stat_acc:'Точность',
  stat_streak:'Текущая серия',
  stat_best:'Лучшая серия',
  review_mistakes:'Повторить ошибки',
  review_sub:'${n} задани${s}, которые даются с трудом',
  review_pri:'Высокий приоритет',
  theory_exam:'Экзамен по теории',
  theory_exam_sub:'${n} вопросов по концепциям',
  theory_full:'Полная теория',
  theory_full_sub:'Таблицы + функции всех 6 падежей',
  theory_full_q:'Быстрый справочник',
  soon:'Скоро',
  back_home:'← Главная',
  view_theory:'📖 Смотреть теорию',
  start_first:'▶ Начать с 1-го',
  ex_exercises:'${n} упражнений · ${m} заданий',
  ex_progress:'${d} из ${t} заданий освоено · ${n} упражнений',
  exit:'← Выйти',
  check:'Проверить',
  next:'Далее →',
  see_results:'Результаты →',
  skip:'Пропустить →',
  item_of:'Задание ${i} из ${n} · ${ok} верно',
  correct:'✓ Верно',
  incorrect:'✕ Неверно',
  repeat:'↻ Повторить',
  review_btn:'🔁 Повторить ошибки (${n})',
  back_to:'Назад',
  start:'Главная',
  type_fill:'Заполнить пропуск',
  type_pick:'Выбор',
  type_sort:'Классификация',
  type_ask:'Составить вопрос',
  type_fix:'Найти ошибку',
  easy_mode:'· Письменный',
  hint_fill:'Введите правильную форму',
  hint_pick:'Выберите правильный вариант',
  hint_ask:'Введите полный вопрос',
  hint_fix:'Введите ТОЛЬКО исправленное слово',
  hint_sort:'Классифицируйте',
  kbd_enter:'<b>Enter</b> проверить',
  kbd_nums:'<b>1-4</b> ответ',
  kbd_esc:'<b>Esc</b> выход',
  kbd_cont:'<b>Enter</b> продолжить',
  exam_title:'🧠 Экзамен по теории',
  exam_sub:'Концепции, а не формы: покажите, что понимаете систему',
  exam_how:'Как это работает',
  exam_desc:'<b>25 вопросов</b> из банка <b>${n}</b>. охватывают все 6 падежей: функции, ключевые вопросы, предлоги, правила орфографии, одушевлённость, образование множественного числа, числительные и исключения.',
  exam_easy:'В режиме <b>Лёгкий</b> выбираете из 4 вариантов с реальными дистракторами.',
  exam_hard:'В режиме <b>Сложный</b> пишете концепцию (стресс-знаки допустимы).',
  exam_why:'Каждый ответ объясняет <b>почему</b>.',
  exam_rec:'Рекомендация',
  exam_rec_txt:'Пройдите до практики каждого падежа и в конце. Если результат <80%, вернитесь к теории.',
  exam_start:'▶ Начать экзамен (25 вопросов)',
  trap_warn:'⚠️ <b>${w}</b> — типичная ловушка: кажется правильным, но нет.',
  res_perfect:'Отлично. Освоено.',
  res_great:'Очень хорошо. Почти получилось.',
  res_ok:'Вы на верном пути.',
  res_bad:'Повторите теорию и попробуйте снова.',
  of_correct:'${ok} из ${t} верно · ${msg}',
  case_exercises:'${n} упражнений',
  case_items:'${m} заданий',
  done:'${d}/${t}',
  level_a1:'A1–A2',
  level_b1:'B1–B2',
  mode_easy:'🎯 Лёгкий',
  mode_hard:'✍️ Сложный',
  curriculum_title:'CAF Учебный план',
  curriculum_sub:'Спиральное обучение по слоям',
  caf_c:'Сложность',
  caf_a:'Точность',
  caf_f:'Беглость',
  caf_avg:'Ср. время',
  caf_unlocked:'Открыто',
  caf_locked:'Закрыто'
}
};
function t(key,vars){
  let s=(I18N[S.lang]||I18N.es)[key]||(I18N.es[key])||key;
  if(vars)for(const[k,v]of Object.entries(vars))s=s.split('${'+k+'}').join(v);
  return s;
}
function setLang(l){S.lang=l;save();render()}

/* Traduccion de nombres de casos y etiquetas de clasificacion */
const CASE_TR={
  es:{nom:'Nominativo',prep:'Preposicional',acc:'Acusativo',dat:'Dativo',ins:'Instrumental',gen:'Genitivo',rev:'Repaso'},
  en:{nom:'Nominative',prep:'Prepositional',acc:'Accusative',dat:'Dative',ins:'Instrumental',gen:'Genitive',rev:'Review'},
  ru:{nom:'Именительный',prep:'Предложный',acc:'Винительный',dat:'Дательный',ins:'Творительный',gen:'Родительный',rev:'Повторение'}
};
function tn(cid){return((CASE_TR[S.lang]||CASE_TR.es)[cid])||THEORY[cid].n}

const COL_TR={
  es:{Masculino:'Masculino',Femenino:'Femenino',Neutro:'Neutro',Animado:'Animado',Inanimado:'Inanimado'},
  en:{Masculino:'Masculine',Femenino:'Feminine',Neutro:'Neuter',Animado:'Animate',Inanimado:'Inanimate'},
  ru:{Masculino:'Мужской',Femenino:'Женский',Neutro:'Средний',Animado:'Одушевл.',Inanimado:'Неодушевл.'}
};
function tc(label){return(COL_TR[S.lang]||COL_TR.es)[label]||label}
Object.assign(I18N.es,{mode_easy:'🔘 Opciones',mode_hard:'✍️ Escribir'});Object.assign(I18N.en,{mode_easy:'🔘 Choices',mode_hard:'✍️ Typing'});Object.assign(I18N.ru,{mode_easy:'🔘 Варианты',mode_hard:'✍️ Ввод'});
I18N.ar={home_title:'أتقن الحالات الإعرابية الروسية',home_sub:'المستوى <b>${lvl}</b> · الوضع <b>${mode}</b>',stat_items:'عناصر متقنة',stat_acc:'الدقة',stat_streak:'السلسلة الحالية',stat_best:'أفضل سلسلة',review_mistakes:'مراجعة الأخطاء',review_sub:'${n} عنصر يصعب عليك',review_pri:'أولوية عالية',theory_exam:'اختبار النظرية',theory_exam_sub:'${n} سؤال مفاهيمي',theory_full:'النظرية الكاملة',theory_full_sub:'جداول ووظائف الحالات الست',theory_full_q:'مرجع سريع',soon:'قريبًا',back_home:'→ الرئيسية',view_theory:'📖 عرض النظرية',start_first:'▶ ابدأ من الأول',ex_exercises:'${n} تمرين · ${m} عنصر',ex_progress:'${d} من ${t} عنصر متقن · ${n} تمرين',exit:'→ خروج',check:'تحقق',next:'التالي ←',see_results:'عرض النتائج ←',skip:'تخطَّ ←',item_of:'العنصر ${i} من ${n} · ${ok} صحيحة',correct:'✓ صحيح',incorrect:'✕ خطأ',repeat:'↻ إعادة',review_btn:'🔁 مراجعة الأخطاء (${n})',back_to:'رجوع',start:'الرئيسية',type_fill:'املأ الفراغ',type_pick:'اختيار',type_sort:'تصنيف',type_ask:'ابنِ السؤال',type_fix:'اكتشف الخطأ',easy_mode:'· كتابة',hint_fill:'اكتب الصيغة الصحيحة',hint_pick:'اختر الإجابة الصحيحة',hint_ask:'اكتب السؤال كاملًا',hint_fix:'اكتب الكلمة المصحّحة فقط',hint_sort:'صنِّف',kbd_enter:'<b>Enter</b> تحقق',kbd_nums:'<b>1-4</b> إجابة',kbd_esc:'<b>Esc</b> خروج',kbd_cont:'<b>Enter</b> متابعة',exam_title:'🧠 اختبار النظرية',exam_sub:'مفاهيم لا صيغ: أثبت أنك تفهم النظام',exam_how:'كيف يعمل',exam_desc:'يُسحب <b>25 سؤالًا</b> من بنك يضم <b>${n}</b> سؤالًا تغطي الحالات الست.',exam_easy:'في وضع <b>الاختيار</b> تختار من 4 إجابات.',exam_hard:'في وضع <b>الكتابة</b> تكتب الإجابة.',exam_why:'كل إجابة تشرح <b>السبب</b>.',exam_rec:'نصيحة',exam_rec_txt:'جرّبه قبل التدرب على كل حالة ومرة أخرى في النهاية. إن حصلت على أقل من 80% فارجع إلى النظرية.',exam_start:'▶ ابدأ الاختبار (25 سؤالًا)',trap_warn:'⚠️ <b>${w}</b> فخ شائع: يبدو صحيحًا لكنه ليس كذلك.',res_perfect:'ممتاز. أتقنته.',res_great:'جيد جدًا. قريب من الإتقان.',res_ok:'أنت على الطريق الصحيح.',res_bad:'راجع النظرية وحاول مجددًا.',of_correct:'${ok} من ${t} صحيحة · ${msg}',case_exercises:'${n} تمرين',case_items:'${m} عنصر',done:'${d}/${t}',level_a1:'A1–A2',level_b1:'B1–B2',mode_easy:'🔘 اختيار',mode_hard:'✍️ كتابة',curriculum_title:'المنهج',curriculum_sub:'تعلّم لولبي على طبقات',caf_c:'التعقيد',caf_a:'الدقة',caf_f:'الطلاقة',caf_avg:'متوسط الزمن',caf_unlocked:'مفتوح',caf_locked:'مغلق'};
CASE_TR.ar={nom:'الاسمي',prep:'الجاري (المكاني)',acc:'المفعولي',dat:'الإهدائي',ins:'الأدواتي',gen:'الإضافي',rev:'مراجعة'};
COL_TR.ar={Masculino:'مذكر',Femenino:'مؤنث',Neutro:'محايد',Animado:'حي',Inanimado:'غير حي'};
/* Generado por tools/merge.js: traducciones del contenido, alineadas con TXSRC */
const TXSRC=["Ej 1 · Clasifica por género","Ej 2 · Elige el plural correcto","Ej 3 · ¿Animado o inanimado?","Ej 4 · Escribe el plural","Ej 5 · Pronombre personal","Ej 6 · Forma el posesivo","Ej 7 · Elige la forma de «этот»","Ej 8 · Pon «этот» en la forma correcta","Ej 9 · Construye la pregunta","Ej 10 · Encuentra y corrige el error","Ej 11 · Concuerda el adjetivo","Ej 12 · Combina posesivo + adjetivo + sustantivo","Ej 1 · Sustantivos masculinos","Ej 2 · Femeninos y neutros","Ej 3 · ¿в o на?","Ej 4 · Meses (Cuando?)","Ej 5 · Tema (О чём?)","Ej 6 · Elige la forma correcta","Ej 7 · Transporte e instrumentos","Ej 8 · Pronombres personales","Ej 9 · Preposicional plural","Ej 10 · Plural en contexto","Ej 11 · Ingeniería inversa → nominativo singular","Ej 12 · Construye la pregunta","Ej 13 · Formas de pronombres","Ej 14 · Posesivo + sustantivo (masc./neutro)","Ej 15 · Posesivo + sustantivo (femenino)","Ej 16 · Posesivo + sustantivo (plural)","Ej 1 · Objeto directo (femenino e inanimado)","Ej 2 · Animado (persona o animal)","Ej 3 · Dirección (movimiento)","Ej 4 · Días de la semana y deportes","Ej 5 · Construye la pregunta","Ej 6 · Pronombres personales","Ej 7 · Plural animado","Ej 8 · Plural (todas las formas)","Ej 9 · Mixto (singular y plural)","Ej 10 · Posesivo + sustantivo (1)","Ej 11 · Posesivo + sustantivo (2)","Ej 12 · Posesivo + sustantivo (3)","Ej 13 · Posesivo + sustantivo (4)","Ej 14 · Posesivo + sustantivo (5)","Ej 15 · Caza el error","Ej 1 · Objeto indirecto (Кому?)","Ej 2 · Preposiciones по / к","Ej 3 · Gustos (нравится)","Ej 4 · нужен / нужна / нужно / нужны","Ej 5 · Plural (todas las formas)","Ej 6 · Plural en contexto","Ej 7 · Pronombres personales","Ej 8 · Construye frases con нравиться","Ej 9 · Preposiciones по / к","Ej 10 · Forma dativa de pronombres","Ej 11 · Posesivo + sustantivo (1)","Ej 12 · Posesivo + sustantivo (2)","Ej 13 · Posesivo + sustantivo (3)","Ej 14 · Posesivo + sustantivo (4)","Ej 15 · Construye la pregunta","Ej 16 · Caza el error","Ej 1 · Compañía (с + instr.)","Ej 2 · Más compañía (с + instr.)","Ej 3 · Instrumento y tiempo","Ej 4 · Profesión (быть / стать)","Ej 5 · Preposiciones (под/над/перед/за/рядом)","Ej 6 · Plural (todas las formas)","Ej 7 · Plural en contexto","Ej 9 · ¿Lleva \"с\" o no?","Ej 10 · Construye la pregunta","Ej 15 · Posesivo + sustantivo (5)","Ej 1 · Posesión (Чей? Чья? Чьё? Чьи?)","Ej 2 · Ausencia (нет / не было / не будет)","Ej 3 · Cantidad (много / мало / сколько...)","Ej 4 · Después de números (1)","Ej 5 · Después de números (2)","Ej 6 · У + pronombre","Ej 7 · Preposiciones (без/для/из/до/после/у/около/от/вокруг)","Ej 8 · У + sustantivo + нет + sustantivo","Ej 10 · Сколько + genitivo","Ej 11 · Posesivo + sustantivo (genitivo plural)","Ej 12 · Construye frases","Ej 13 · Caza el error","Repaso 1 · Pronombres (todos los casos)","Repaso 2 · Sustantivos (todos los casos)","Repaso 3 · Plural (todos los casos)","Repaso 4 · Posesivo + sustantivo (todos los casos)","Ej 1 · Sustantivos en preposicional","Ej 2 · ¿в o на?","Ej 3 · Forma correcta (-у vs -е)","Ej 4 · Tema (О чём? О ком?)","Ej 5 · Transporte, instrumentos, ropa, meses","Ej 6 · Construye la pregunta","Ej 8 · Preposicional plural","Ej 9 · Clasifica por función","Ej 10 · Posesivo + sustantivo (masc./neutro)","Ej 11 · Posesivo + sustantivo (plural)","Ej 12 · Этот + sustantivo","Ej 13 · Adjetivo + sustantivo","Ej 14 · Crea frases","Ej 15 · Texto: la historia de Tom","Ej 1 · Sustantivos en acusativo","Ej 2 · Preposiciones (про/за/в/во/на)","Ej 3 · Pronombres personales","Ej 4 · Encuentra la pregunta correcta","Ej 5 · каждый / целый / весь + tiempo","Ej 6 · Forma correcta (irregulares)","Ej 8 · Femenino plural animado","Ej 9 · Posesivo + sustantivo","Ej 10 · Posesivo + sustantivo plural","Ej 11 · Этот + sustantivo","Ej 12 · Adjetivo + sustantivo","Ej 13 · Plural con adjetivos","Ej 15 · Texto: Andrei y su semana","Ej 2 · Rellena con la palabra correcta","Ej 3 · к / по + dativo singular","Ej 4 · Dativo plural","Ej 5 · Más dativo plural","Ej 8 · Posesivo + sustantivo","Ej 9 · Posesivo + sustantivo plural","Ej 10 · Adjetivo + sustantivo (banco de palabras)","Ej 11 · Adjetivo + sustantivo","Ej 15 · Texto: compras de Año Nuevo","Ej 1 · Instrumento de la acción (Чем?)","Ej 2 · Tiempo (Когда?)","Ej 3 · Preposiciones (под/над/перед/за/рядом)","Ej 4 · с + instrumental (en lugar de adverbio)","Ej 5 · Verbos (быть/стать/заниматься/гордиться/...)","Ej 6 · ¿Lleva \"с\" o no?","Ej 8 · Construye la pregunta","Ej 10 · Responde con las palabras","Ej 11 · Tiempo con adjetivos","Ej 15 · Texto: mi amigo Sergéi","Ej 1 · Ausencia (нет / не было / не будет)","Ej 2 · Cantidad (много / мало / несколько...)","Ej 3 · Después de números","Ej 4 · У + sustantivo + нет/много + sustantivo","Ej 5 · Posesión con adjetivo","Ej 7 · Construye la pregunta","Ej 8 · Preposiciones (без/для/из/до/после/у/около/от/вокруг)","Ej 9 · Responde con las palabras","Ej 10 · Completa pregunta + respuesta","Ej 11 · Plural con adjetivos","Ej 12 · Crea frases","Ej 13 · Texto: la granja de los abuelos","Repaso 1 · Mezcla (todos los casos)","Repaso 2 · Mezcla (todos los casos)","Repaso 3 · Mezcla (todos los casos)","Repaso 4 · Mezcla (todos los casos)","Género: masculino, femenino y neutro","Plural de los sustantivos","Animado e inanimado","Pronombres personales","Este / esta / esto / estos","Posesivos (mi, tu, nuestro…)","Adjetivos y concordancia","Preguntas: Кто? Что? Какой?","Caza el error","Sustantivos masculinos en -е","Femeninos y neutros (-ия → -ии)","Lugar: в o на (Где?)","Meses y tiempo (Когда?)","Tema: о / об / обо (О чём?)","Excepciones en -у (в лесу / о лесе)","Transporte, instrumentos y ropa","Plural preposicional","Posesivo + sustantivo","Objeto directo (Кого? Что?)","Animado vs inanimado","Dirección: в/на + acusativo (Куда?)","Días de la semana y deportes","Plural animado y formas especiales","Preguntas y «зовут»","Objeto indirecto (Кому?)","Preposiciones по / к","Gustos con нравиться","Necesidad: нужен / нужна / нужно / нужны","Plural dativo","Edad, estados y errores","Compañía: с + instrumental","Instrumento y tiempo (Чем? Когда?)","Profesiones y verbos con instrumental","Preposiciones de lugar (под, над, перед…)","¿Lleva с o no?","Plural instrumental","Preguntas","Posesión (Чей?)","Ausencia: нет / не было / не будет","Cantidad: много, мало, сколько…","Después de números","У + pronombre / sustantivo","Preposiciones (без, для, из, до…)","Preguntas y errores","Repaso: pronombres en todos los casos","Repaso: sustantivos en todos los casos","Repaso: plurales en todos los casos","Repaso: posesivo + sustantivo","Formas, lugar y excepciones","Funciones: tema, transporte, ropa, meses","Plural y clasificación","Posesivos y «этот»","Adjetivos","Frases y texto","Objeto directo y preposiciones","Irregulares y plural animado","Objeto indirecto, estados y к/по","Instrumento, tiempo y preposiciones","с + sustantivo y verbos","Pronombres y preguntas","Adjetivos y tiempo","Ausencia y cantidad","Números","Posesión y У + sustantivo","Pronombres","Preposiciones y preguntas","Plural con adjetivos","Repaso mixto 1","Repaso mixto 2","Repaso mixto 3","Repaso mixto 4","¿Cuántos casos tiene el ruso?","Nominativo, genitivo, dativo, acusativo, instrumental y preposicional.","¿Qué caso expresa el SUJETO de la frase?","Nominativo","Acusativo","Preposicional","Dativo","El sujeto siempre va en nominativo: es la forma del diccionario.","¿Qué caso es la forma que encuentras en el diccionario?","Genitivo","Instrumental","El nominativo es la forma base de toda palabra.","¿A qué pregunta responde el lugar donde algo ESTÁ (Где?)?","Где? = ubicación estática → preposicional con в/на.","¿A qué pregunta responde la dirección HACIA donde algo va (Куда?)?","Куда? = movimiento → acusativo con в/на.","\"Я иду на завод\" — ¿qué caso es \"завод\"?","Hay movimiento (иду) → acusativo. Compáralo con \"Я работаю на заводе\" (preposicional).","¿Qué preposición usan SIEMPRE \"улица\", \"площадь\" y \"работа\"?","на улице, на площади, на работе. Son excepciones fijas que hay que memorizar.","¿Qué caso usan los MESES del año con \"в\"?","в январе, в мае, в декабре → preposicional (Когда?).","¿Qué caso usan los DÍAS de la semana con \"в\"?","в субботу, в пятницу, во вторник → acusativo (Когда?).","¿Qué caso usan las ESTACIONES y \"утро/вечер/ночь/день\" sin preposición?","зимой, летом, утром, ночью → instrumental (Когда?).","\"Я говорю о фильме\" — ¿qué función del preposicional es?","Tema (О чём?)","Lugar (Где?)","Transporte (На чём?)","Tiempo (Когда?)","El tema sobre el que se habla/piensa/pregunta va en preposicional con о.","¿Cuándo la preposición \"о\" se convierte en \"об\"?","Delante de vocal","Delante de consonante","Siempre en plural","Delante de ж","об экономике, об опере, об актёре.","¿Cuándo \"о\" se convierte en \"обо\"?","Delante de \"мне\"","Delante de \"тебе\"","Delante de \"нём\"","Delante de plural","обо мне. Es la única forma.","\"Я играю на гитаре\" — ¿qué función del preposicional?","Instrumento musical (На чём?)","Instrumento de acción","Tema","Ropa","Los instrumentos musicales van en PREPOSICIONAL con на, no en instrumental.","¿Qué palabra musical es INVARIABLE en preposicional?","пианино no cambia: играю на пианино.","¿Qué medios de transporte son invariables en preposicional?","метро y такси","Son palabras extranjeras invariables: на метро, на такси.","¿Qué prenda de ropa es INVARIABLE?","в пальто (no cambia). También метро, такси, кафе, пианино.","\"в лесу\" vs \"о лесе\" — ¿por qué cambian?","Где? usa -у / О чём? usa -е","Es un error del libro","Depende del plural","Depende del acento","Con в/на + lugar → -у acentuado. Con о + tema → -е regular. Igual: в саду/о саде, в шкафу/о шкафе.","¿Desde qué forma se construye el PLURAL de todos los casos oblicuos?","Nominativo SINGULAR","Nominativo plural","Genitivo singular","La raíz del plural","Siempre: город → в городах, студент → студентам.","¿Qué significa que un sustantivo sea ANIMADO en ruso?","Persona o animal","Cualquier ser vivo","Solo personas","Cualquier cosa que se mueve","Todas las personas y animales. Pero ojo: животное y насекомое son gramaticalmente INANIMADOS.","\"животное\" (animal) — ¿animado o inanimado gramaticalmente?","Inanimado","Animado","Depende del contexto","Solo en plural","Trampa clásica de examen: significa ser vivo pero es gramaticalmente inanimado. Igual насекомое.","En acusativo, ¿qué le pasa a un masculino INANIMADO?","Acusativo = Nominativo","Añade -а","Añade -ов","Cambia a -у","Я вижу стол, Я вижу дом. No cambia nada.","En acusativo, ¿qué le pasa a un masculino ANIMADO?","Añade -а (como el genitivo)","Se queda igual","Añade -у","Añade -ом","Я вижу студента, Я вижу брата.","¿Cómo se forma el acusativo/genitivo plural femenino de \"девушка\"?","Quitas -а → девушк → queda grupo consonántico → insertas -е- tras ш.","¿Y el de \"студентка\"?","Aquí se inserta -о- porque no hay ш/ж/ч/щ.","¿Qué terminación de plural acusativo lleva \"врач\"?","Masculinos en ж/ч/ш/щ → -ей, no -ов.","\"Меня зовут Наташа\" — ¿en qué caso está \"Наташа\"?","Меня es acusativo (objeto directo), pero el nombre va en NOMINATIVO.","¿Qué caso rige la construcción \"зовут\"?","Моего друга зовут Иван — \"a mi amigo le llaman Iván\".","¿Qué caso usa \"играть в футбол\"?","Deportes y juegos: играть в + acusativo (Во что?).","¿Qué caso usan \"каждый / целый / весь\" + tiempo?","каждую неделю, целый час, всю неделю.","\"Спасибо за помощь\" — ¿qué caso rige \"за\" aquí?","за + acus = \"por / a cambio de\". за + instr = \"detrás de\".","\"Очки лежали за креслом\" — ¿qué caso rige \"за\" aquí?","за + instrumental = posición detrás de algo (estático).","¿Qué caso expresa el OBJETO INDIRECTO (Кому?)?","Я дарю подарок брату — el destinatario va en dativo.","¿Qué caso usa la EDAD en ruso?","Моему сыну 12 лет. La persona en dativo.","¿Qué caso rige \"нравиться\"?","Мне нравится футбол — literalmente \"el fútbol me agrada a mí\".","En \"Мне нравится футбол\", ¿cuál es el SUJETO gramatical?","No hay sujeto","футбол es el sujeto (nominativo); мне es objeto indirecto (dativo).","¿Con qué concuerda \"нужен / нужна / нужно / нужны\"?","Con la cosa necesitada","Con la persona","Siempre en masculino","Con el verbo","Мне нужен зонт (m), мне нужна вода (f), мне нужны друзья (pl).","\"Мне нужно есть фрукты\" — ¿por qué \"нужно\" y no \"нужен\"?","Va seguido de infinitivo","Porque фрукты es plural","Porque мне es dativo","Es una excepción","Con infinitivo se usa siempre la forma neutra нужно.","¿Qué preposición de dativo se usa para ir a ver a una PERSONA?","Я иду к врачу, к подруге. Para lugares se usa в/на + acusativo.","\"Кто вы по профессии?\" — ¿qué caso rige \"по\"?","по + dativo. También: по национальности, по телефону, по улице.","¿Qué caso expresa el INSTRUMENTO con el que haces algo?","Instrumental SIN preposición","Instrumental con \"с\"","Acusativo con \"с\"","Preposicional con \"на\"","Я пишу ручкой. En ruso NO se añade preposición.","\"Я ем суп ложкой\" vs \"Я иду с ложкой\" — ¿cuál es la diferencia?","Herramienta vs compañía","Singular vs plural","Presente vs pasado","No hay diferencia","Sin с = instrumento. Con с = lo llevas contigo (compañía).","¿Qué caso rige el verbo \"быть\" con un sustantivo (profesión)?","Он был писателем. Мой муж работает инженером.","¿Qué verbos rigen instrumental además de быть?","Los 7 verbos clave del instrumental.","¿Qué le pasa a \"им / ей / ими\" tras una preposición?","Se quedan igual","Я им пишу (sin prep) vs Я с ним говорю (con prep). Igual en genitivo, dativo y acusativo.","¿Por qué se escribe \"с курицей\" y no \"с курицой\"?","Nunca о átona tras ц/ш/ж/ч/щ","Es una excepción lexical","Porque es femenino","Porque lleva с","Regla ortográfica: tras ж ч ш щ ц, si la о no es acentuada, se escribe е.","¿Qué letras NUNCA se escriben tras г к х ж ч ш щ?","Se escriben и, у, а. Por eso: врачи (no врачы), подруги (no подругы).","¿Qué caso expresa POSESIÓN (Чей?)?","Это машина моего брата.","¿Qué caso va después de \"нет / не было / не будет\"?","У меня нет карандаша. La ausencia siempre en genitivo.","Después de un número acabado en 2, 3 o 4, ¿qué caso lleva el sustantivo?","Genitivo SINGULAR","Genitivo plural","два стола, три стола, сорок два стола.","Después de un número acabado en 5–9 o 0, ¿qué caso lleva el sustantivo?","Genitivo PLURAL","пять столов, шестьдесят столов.","¿Y los ADJETIVOS tras un número acabado en 2, 3, 4?","Nominativo singular","два новых стола — el adjetivo va en genitivo plural aunque el sustantivo sea singular.","\"11 мальчиков\" — ¿por qué genitivo plural si acaba en 1?","11–14 son excepción","Es un error","Porque мальчик es animado","Porque es plural","Los números 11, 12, 13, 14 llevan siempre genitivo plural.","¿Qué caso llevan \"много / мало / несколько / сколько\"?","много воды, мало времени, сколько друзей.","\"Это платье матери\" — ¿qué pregunta corresponde?","La pregunta concuerda con la cosa poseída: платье es neutro → Чьё?","¿Qué significa \"у\" + genitivo en \"У моего брата есть дом\"?","Posesión (\"mi hermano tiene\")","Ubicación (\"cerca de\")","Origen (\"desde\")","Ausencia","Literalmente \"junto a mi hermano hay una casa\" = mi hermano tiene una casa.","persona","cosa","cualidad m.","cualidad f.","cualidad n.","cualidad pl.","hacia dónde","a qué juego","qué cosa","cuándo","a quién","cómo se llama","cuántos años","dónde","(sin с)","con qué","con quién","qué profesión","de quién","para quién","cuántos","en qué transporte","sobre qué","en qué instrumento","con qué ropa","en qué","sobre quién","qué prof.","(sin с) / (sin с)","с / (sin с)","(sin с) / с","de qué","cómo","sin qué","-ье → neutro (no femenino aunque parezca).","Femenino en -ь. ¡Ojo con день (m)!","Consonante final → masculino.","-я → femenino.","-ье → NEUTRO. Trampa clásica.","-а → femenino.","Extranjera invariable → neutro.","-мя → neutro (grupo especial).","-ие → neutro.","-ия → femenino.","-мя → neutro.","-о → neutro.","Femenino en -ь (excepción a memorizar).","-а → femenino (persona femenina).","Femenino en -ь.","-а pero MASCULINO: es una persona masculina.","-й → masculino.","Masculino en -ь (contraste con ночь, f).","Masculino en -ь.","-я pero MASCULINO: persona masculina.","Tras г nunca se escribe ы → и. \"друзья\" es el plural de друг.","Neutro -о → -а con acento desplazado.","Plural irregular con sufijo -овь-.","Palabra extranjera INVARIABLE.","Plural irregular en -ья.","Tras д sí puede ы, pero -я → -и.","Irregular: ё y acento en la raíz.","Tras к → и. Acento al final.","Irregular con sufijo -ер-.","-мя → -мена.","Persona → animado.","Animal → animado.","⚠️ Significa \"animal\" pero gramaticalmente es INANIMADO.","Insecto real (mosca) → animado.","Objeto → inanimado.","Planta → inanimado.","Personas → animado.","⚠️ Significa \"insecto\" pero gramaticalmente es INANIMADO.","Insecto real (escarabajo) → animado.","Concepto/objeto → inanimado.","Objeto/lugar → inanimado.","Animal → animado (aunque también sea \"ratón de ordenador\").","-я → -и.","-мя → -мена, acento final.","Irregular: -а acentuado, no -ы.","Tras ч → и. \"врачей\" es acus/gen plural.","Consonante + ы.","Tras к → и. \"кошек\" es gen/ac plural.","Irregular con -ер-.","Irregular. \"друзей\" es gen/ac plural.","Regular con -ы.","-й → -и.","-а → -ы.","Tras к → и, acento en la raíz.","-ия → -ии.","-о → -а.","Masculino -ь → -и acentuado.","Tras ш → и (nunca ы).","-а → -ы tras ц (aquí sí, la regla de и es tras г к х ж ч ш щ).","Extranjera INVARIABLE.","Irregular: -а acentuado.","друг es masculino singular → он.","платье es NEUTRO → оно.","\"учусь\" es 1ª persona singular → я.","\"работаешь\" es 2ª persona singular → ты.","Trato formal (nombre+patronímico) → вы.","\"работаем\" es 1ª plural → мы.","дети es plural → они.","тетрадь es FEMENINO en -ь → она.","платье es neutro → моё.","квартира femenino → наша.","его/её/их son SIEMPRE invariables.","их invariable, sin н- inicial (no hay preposición).","упражнение neutro → твоё.","отчество neutro → ваше.","парк masculino → мой.","дети plural → твои.","книга femenino → наша.","его invariable, no cambia con el género.","их invariable. Sin preposición → sin н-.","газета femenino → ваша.","ручка femenino → твоя.","его invariable.","вино neutro → наше.","её invariable incluso en plural.","работа femenino → ваша.","их invariable.","школа femenino → моя.","трамвай masculino → наш (sin acento).","зеркало neutro → твоё.","семья femenino singular.","дом masculino singular.","тексты plural.","дети plural (¡no es singular!).","блюдо neutro.","студент masculino.","джинсы siempre plural.","машина femenino.","женщина femenino.","озеро neutro.","гитара femenino.","⚠️ мужчина termina en -а pero es MASCULINO.","перчатки plural.","пиво neutro.","диалоги plural.","журналист masculino.","девушка femenino.","дерево neutro.","переводчики plural.","собака femenino.","язык masculino.","Антон es persona → Кто?","книга es cosa → Что? (no Какая, porque preguntamos por el sujeto).","город masculino → Какой?","улица femenino → Какая?","Музыкант es persona → Кто?","озеро neutro → Какое?","книги plural → Какие?","Телевизор es inanimado → Что?","словарь es MASCULINO en -ь → мой.","пианино es INVARIABLE.","кухня es femenino → наша.","дверь es FEMENINO en -ь → новая.","Tras г nunca ы → и.","имя es NEUTRO (-мя) → твоё.","El plural de мать es матери (con -ер-).","ночь es FEMENINO en -ь → эта.","профессия es femenino SINGULAR → какая.","дедушка es MASCULINO aunque acabe en -а.","завод masculino.","книга femenino.","море neutro.","пальто neutro (invariable el sustantivo, no el adjetivo).","блюда plural.","фильм masculino.","песня femenino.","люди plural.","шапка femenino, ой→ая con acento desplazado.","вино neutro.","сапоги plural.","окно neutro.","кошка femenino.","дети plural.","парк masculino.","дни plural.","урок masculino.","ночь FEMENINO en -ь.","слова plural.","страна femenino.","студенты plural.","сын masculino.","салаты plural.","еда femenino.","печенье neutro.","юбка femenino.","улицы plural.","лицо neutro.","мальчик masculino.","братья plural.","дом masculino.","магазины plural.","скрипка femenino.","деревня femenino → todo en femenino.","друг masculino → todo en masculino.","театр masculino.","упражнение neutro.","его es invariable, pero el adjetivo concuerda con история (f).","её invariable; песня femenino → русская.","их invariable; урок masculino → длинный.","Lugar (Где?) con в → consonante + е.","Lugar → -е. \"парку\" es dativo.","-й → -е (музе-е, doble е).","Ciudad masculina → -е.","Lugar → -е.","⚠️ Tras ж se escribe е, nunca о átona.","Masculino -ь → -е acentuado.","Superficie con на → -е.","-а → -е.","⚠️ Tras ц se escribe е, no ы.","⚠️ -ия → -ии (¡no -ие!). Trampa nº1.","Neutro -е → -е (no cambia).","-я → -е.","-а → -е con acento desplazado.","⚠️ -ие → -ии.","рынок siempre con на: на рынке.","ресторан = espacio cerrado → в.","Superficie → на.","⚠️ Excepción fija: SIEMPRE на заводе.","деревня → в.","парк → в.","⚠️ Excepción fija: SIEMPRE на улице.","⚠️ Excepción fija: SIEMPRE на площади.","посольство → в.","⚠️ Excepción fija: SIEMPRE на почте.","Mes con в → preposicional -е (masculino -ь).","-ь → -е acentuado.","-ь → -е.","Consonante + е.","⚠️ -й → -е con acento en la raíz: мае.","Consonante + е, acento марте.","Consonante + е. \"об\" porque empieza por vocal.","-ие → -ии.","⚠️ Femenino en -ь → -и (no -е).","⚠️ г→з en la raíz: друге.","⚠️ г→з: книге.","⚠️ в + lugar (Где?) → 2º preposicional en -у. \"о лесе\" sí sería -е.","в + lugar → шкафу. Pero: о шкафе.","дочь es irregular: дочери en prep/dat/gen.","площадь es FEMENINO en -ь → -и.","в + lugar → углу. Pero: об угле.","словарь es MASCULINO → -е (no -и).","мать es irregular: матери.","на + superficie → полу. Pero: о поле (sobre el campo).","в + lugar → саду. Pero: о саде.","Transporte (На чём?) → preposicional -е.","-й → -е.","Instrumento musical → PREPOSICIONAL con на.","Transporte → -е.","Instrumento → -е.","⚠️ метро es INVARIABLE.","⚠️ пианино es INVARIABLE.","⚠️ Acento fijo: поезде (no поезде).","Preposicional de она = ней (con о ya hay preposición).","Preposicional de я = мне. \"обо\" es obligatorio ante мне.","Preposicional de ты = тебе.","Preposicional de они = них (tras preposición).","Preposicional de он = нём (con н- tras preposición).","Preposicional de мы = нас.","Preposicional = тебе.","Preposicional de вы = вас.","ней tras preposición.","них tras preposición.","Plural desde nominativo SINGULAR: город + ах.","страна + ах, acento se desplaza: странах.","-я → -ях, acento al final.","Consonante base + ах.","+ ах.","Masculino -ь → -ях.","⚠️ Irregular: mantiene el -овь- del plural.","-а → -ах.","Femenino -ь → -ях.","⚠️ Irregular: друзья → друзьях.","+ ах, acento окнах.","+ ах, acento зимах.","+ ах, acento al final.","⚠️ En PLURAL es regular: лесах (el -у solo es singular).","-я → -ях.","Lugar plural → -ах.","Tema plural → -ах.","⚠️ -ь → -ях: писателях.","⚠️ Irregular: братья → братьях.","⚠️ Tras к → ах, y acento внуках.","-ях → -я (femenino).","-ях → -ь (masculino).","Quitas -ах.","Quitas -ах → -а.","Femenino en -ь → -ях.","Neutro -о → -ах.","-ях → -я.","⚠️ Irregular: матерях viene de мать.","⚠️ людях es el plural de ЧЕЛОВЕК, no de \"люди\".","⚠️ Irregular: дочерях viene de дочь.","Femenino -ь → -ах (no -ях).","⚠️ Irregular: сёстры → сёстрах, de сестра.","Neutro -е → -ях.","⚠️ -ие → -иях en plural.","Tema con о → О чём?","Transporte → На чём?","Lugar con в → Где?","Instrumento musical → На чём?","Mes → Когда?","⚠️ родители son PERSONAS → О ком? (no О чём?)","Tema (aunque \"работа\" también sea lugar, aquí о → tema).","Preposicional de я.","Masculino/neutro → моём.","Masculino → нашем.","⚠️ его es SIEMPRE invariable.","Tras preposición → нём.","Femenino → вашей.","⚠️ её posesivo es SIEMPRE invariable.","Plural → наших.","Femenino → моей.","Preposicional de ты.","⚠️ их es SIEMPRE invariable.","Neutro → моём (igual que masculino).","Plural → твоих.","Neutro → вашем.","Plural → моих.","Tras preposición → них.","Femenino → твоей.","Preposicional de вы.","Neutro → твоём.","Tras preposición → ней.","город masculino singular → моём + -е.","дом masculino → твоём + -е.","Masculino → нашем + -е.","⚠️ их es invariable, NO lleva н- (solo los personales la llevan).","её invariable.","⚠️ El posesivo SÍ declina; пианино NO.","⚠️ дедушка es MASCULINO → нашем, aunque el sustantivo lleve -е.","театр masculino → вашем.","Transporte → preposicional, no instrumental.","страна femenino → нашей + -е.","Femenino → моей + -е.","Transporte femenino → preposicional.","его invariable + скрипке.","Femenino → -е (сумке, г→з).","⚠️ мать irregular → матери; их invariable.","Femenino → вашей + -е.","его invariable + деревне.","Plural preposicional → наших + -ах.","Plural → моих + -ах.","Plural → твоих + -ях.","его invariable + -ах.","Plural → наших + -ах.","⚠️ братья → братьях (irregular).","Plural → ваших + -ах.","их invariable (sin н-) + словах.","⚠️ дети → детях (irregular).","Femenino -а → -у. Objeto directo: Что?","Masc. inanimado: Acusativo = Nominativo.","Femenino -а → -у.","Neutro -ие: Acusativo = Nominativo.","Neutro -о: Acusativo = Nominativo.","Masc. animado: cons.+а (como genitivo).","Masc. animado: cons.+я.","Masc. animado: cons.+а. ⚠️ г→з en la raíz.","Masc. animado -ь → я.","Masc. en -а (como fem.): -у.","Masc. animado: cons.+а.","Masc. animado -я → ю.","Masc. animado: cons.+а. ⚠️ ж→ж.","Movimiento (Куда?) + на → acusativo -у.","Movimiento → acusativo -у.","Masc. inanimado: Ac = Nom.","Femenino -а → -у, acento final.","-ия → -ию (trampa: no -ие).","Femenino -я → -ю.","Femenino -а → -у. Tras ц → у (no ы).","Neutro: Ac = Nom.","Día de la semana → acusativo (Когда?). -а → -у.","⚠️ во + vocal. Ac = Nom.","Deporte (Во что?) → Ac = Nom.","Neutro -е: Ac = Nom.","Solo plural (выходные) → Ac = Nom.","Día → acusativo -у.","Solo plural → Ac = Nom.","Movimiento → Куда?","Deportes/juegos → Во что?","Objeto directo inanimado → Что?","Día → Когда?","Objeto directo animado → Кого?","Nombre → Как зовут?","Pronombre personal: ты → тебя (como genitivo).","Pronombre personal: мы → нас.","Pronombre personal: он → его.","Pronombre personal: вы → вас.","Pronombre personal: они → их.","Pronombre personal: я → меня.","Pronombre personal: она → её.","Pronombre personal: ты → тебя.","Masc. inanimado plural: Ac = Nom.","Masc. animado plural: +ов.","Fem. animado plural: quita -а.","Neutro inanimado plural: Ac = Nom.","Masc. inanimado plural en -и: Ac = Nom.","Fem. animado plural: quita -а (nada que insertar).","Fem. animado: quita -а → queda grupo consonántico → inserta -е- tras ш.","Irregular: мать → матери → матерей.","Irregular: брат → братья → братьев.","Fem.-like animado: quita -а → inserta -е-.","Masc. animado regular: +ов.","Irregular: дочь → дочери → дочерей.","Masc. en -ч: plural -ей (no -ов).","Fem. animado: quita -а → inserta -о- (no hay ш/ж/ч/щ).","Fem. animado: quita -а → inserta -е- tras ш.","Irregular: сын → сыновья → сыновей.","Irregular: друг → друзья → друзей.","Irregular: ребёнок → дети → детей.","Fem. animado: quita -а → inserta -о-.","Irregular: человек → люди → людей.","Masc. animado -ь → -ей.","Fem. animado: quita -а → inserta -е- tras ч.","Masc. animado singular: +а.","Masc. animado plural -ь → -ей.","Fem. animado plural: inserta -е- tras ш.","Movimiento → -у.","Solo plural (inanimado): Ac = Nom.","Masc. animado singular -ь → -я.","Masc. animado en -а: plural como fem. → inserta -е-.","Fem. -ия → -ию.","Deporte (m inanim): Ac = Nom.","Día → -у.","Masc. animado: +а.","Irregular: друзья → друзей.","Fem. -а → -у.","Irregular: братья → братьев.","Masc. en -ч: plural -ей.","Fem. animado plural: inserta -о-.","Masc. animado: мой → моего + брат → брата.","Masc. inanimado: Ac = Nom (no cambia).","Fem.: моя → мою + сестра → сестру.","Plural inanimado: Ac = Nom.","Plural animado: мои → моих + -ов.","Masc. animado: мой → моего.","Masc. animado en -а: мой → моего + дедушку.","Fem.: моя → мою + -у.","Plural animado irregular: мои → моих + друзей.","Masc. animado: твой → твоего.","Plural animado fem.: твои → твоих + подруг.","Fem.: твоя → твою + -у.","Plural animado: твои → твоих.","Fem.: -ая → -ую.","Masc. animado en -я: твой → твоего + дядю.","Fem. plural animado: твои → твоих + -ок.","Masc. animado -ь: твой → твоего + -я.","Masc. animado: наш → нашего + -а.","Fem.: наша → нашу + -у.","Plural animado irregular: наши → наших + сыновей.","Fem. en -ь: наша → нашу + обувь (no cambia).","Plural animado irregular: наши → наших + детей.","Masc. animado: ваш → вашего + -а.","Fem. -ия: ваша → вашу + -ию.","Masc. inanimado -ь: Ac = Nom.","Plural animado irregular: ваши → ваших + дочерей.","Masc. animado -ч: ваш → вашего + врача (acentuado).","Fem.: ваша → вашу + -у.","его invariable + fem. -я → -ю.","их invariable + m inanim: Ac = Nom.","её invariable + plural animado irregular: друзей.","его invariable + fem. -а → -у.","её invariable + plural animado: +ов.","их invariable + plural animado: -ей.","её invariable + fem. -а → -у.","Fem. en -ь: наша → нашу + мебель.","его invariable + masc. animado: +а.","Masc. animado en -а: posesivo моего + дедушку (no дедушка). ⚠️ \"зовут\" exige acusativo.","Fem. en -ь: acusativo = nominativo (обувь). \"-ью\" es instrumental.","Fem. animado plural: quita -а → inserta -е- tras ч.","Masc. animado: твой → твоего (no твою que es fem.).","Neutro -е: Ac = Nom (воскресенье). \"-ью\" no existe.","Deportes: играть В + acusativo (no на).","Irregular: сын → сыновья → сыновей (acusativo plural).","Fem.: моё (neutro) → мою (fem. acusativo).","Ante consonante sorda clusters: во вторник (no в).","Fem. irregular en -ь: acusativo = nominativo (дочь).","Masc.: cons.+у. Objeto indirecto: Кому?","Masc.: cons.+у.","Fem. -а → -е. ⚠️ Tras ш → е (no ы).","Fem. -а → -е. Tras г → е (no ы).","Fem. -а → -е (acento desplazado).","Fem. -я → -е.","Masc.: cons.+у. по + dativo (Где?).","Masc. -ч: +у. к + dativo (Куда?).","Fem. -ия → -ии (trampa: no -ие).","Fem. -ь → -и.","Masc.: cons.+у. ⚠️ г→з en la raíz.","Fem. -а → -е.","Masc.: +у. La persona que gusta va en dativo.","Masc. -ь → -ю.","Masc.: +у.","Fem. -а → -е. ⚠️ Plural \"нравятся\".","словарь (m) → нужен (masc.).","футболка (f) → нужна (fem.).","клиенты (pl) → нужны (plural).","пальто (n) → нужно (neutro).","лекарства (pl) → нужны.","шапка (f) → нужна.","компьютер (m) → нужен.","билеты (pl) → нужны.","платье (n) → нужно.","машина (f) → нужна.","Irregular: мать → матери → матерям.","Fem. -а → -ам.","Masc.: +ам.","Irregular: друг → друзья → друзьям.","Masc. -ь → -ям.","Irregular: брат → братья → братьям.","Irregular: человек → люди → людям.","Fem. -я → -ям, acento final.","Irregular: ребёнок → дети → детям.","Fem. -я → -ям.","Neutro -о → -ам.","Irregular: дети → детям (dativo plural).","ты → тебе (dativo).","я → мне (dativo).","вы → вам (dativo).","ты → тебе. к + dativo.","она → ей (dativo).","мы → нам (dativo).","он → ему (dativo).","она → ей (sin preposición).","они → им (sin preposición).","вы → вам.","La persona va en dativo: Бабушке + нравится + infinitivo.","Masc.: отец → отцу (irregular).","Irregular: мать → матери. Plural: нравятся.","Irregular: дочь → дочери.","Fem. -а → -е (tras ш).","Masc. en -я → -е. Plural: нравятся.","Masc.: +у. Plural: нравятся.","Movimiento distributivo: по + dativo plural.","Ir a ver a una persona: к + dativo.","Expresión fija: по профессии.","Comunicación: по телефону.","Expresión fija: по национальности.","Por el televisor: по + dativo.","Masc./neutro: моему.","Masc./neutro: нашему.","⚠️ Posesivo de 3ª persona: SIEMPRE invariable.","он → ему (sin preposición).","Fem.: ваша → вашей.","⚠️ Posesivo: SIEMPRE invariable.","Plural: наши → нашим.","Fem.: моя → моей.","ты → тебе.","Masc.: мой → моему + друг → другу.","Plural: мои → моим + -ам.","Fem.: моя → моей + -е.","Masc. en -а: моему (no моей) + дедушке.","Plural irregular: мои → моим + сыновьям.","Fem. irregular: моя → моей + дочери.","Masc.: мой → моему + саду.","Fem.: моя → моей + фирме.","Plural irregular: мои → моим + друзьям.","Fem.: твоя → твоей + бабушке.","Masc.: твой → твоему + -у.","Fem. plural: твои → твоим + -ам.","Plural: твои → твоим + -ам.","Fem.: твоя → твоей + жене.","Fem.: твоя → твоей + улице.","Neutro -ие: твой → твоему + зданию.","Fem.: наша → нашей + собаке.","Fem. plural: наши → нашим + -ам.","Plural: наши → нашим + -ам.","Masc.: наш → нашему + -у.","Fem.: наша → нашей + деревне.","Masc. -ь: наш → нашему + -ю.","Neutro: наш → нашему + вину.","Masc. en -я: наш → нашему (no нашей) + дяде.","Fem. irregular: наша → нашей + матери.","Fem.: ваша → вашей + стране.","Masc.: ваш → вашему + -у.","Plural: ваши → вашим + -ям.","Fem.: ваша → вашей + внучке.","Masc. -ч: ваш → вашему + врачу.","Fem.: ваша → вашей + машине.","Plural: ваши → вашим + -ам.","Fem.: ваша → вашей + девочке.","Fem. plural irregular: ваши → вашим + дочерям.","Objeto indirecto → Кому?","La cosa gustada es el sujeto → Что?","Edad → Сколько лет + dativo?","Lugar (sin movimiento) → Где?","Persona que gusta → Кому?","Movimiento a ver a persona → Куда?","Cosa necesitada → Что?","Expresión fija: по профессии (no \"па\").","Dativo: сестра → сестре (no acusativo \"сестру\").","Singular \"чай\" → нравится (no plural).","Masc. en -я: дядя → дяде (dativo).","машина (f) → нужна (no нужен).","Ir a ver a persona: к + dativo (no по).","Pregunta de edad: Сколько лет (no \"во сколько\").","Fem. -ь → -и (no -е).","зеркало (n) → нужно (no нужна).","нравиться exige nominativo (no acusativo): зима.","Masc.: cons.+ом. с + instrumental = compañía.","Neutro -о: +ом (acento fijo).","Fem. -а → -ой.","Fem. -а → -ой. ⚠️ Tras ш → ой (no ом).","Neutro -е → -ем.","Masc.: cons.+ом.","Masc. -ь → -ем.","Fem. -а → -ой (acento desplazado).","Masc. en -а: -ой (como fem.).","Masc. -я → -ей.","Fem. -а → -ой. SIN preposición (instrumento).","Masc. -ш: +ом (acento final).","Fem. -а → -ой. SIN preposición (uso la cuchara).","Neutro -о → -ом. Tiempo: Когда?","Masc.: +ом. Tiempo.","Fem. -ь → +ью. ⚠️ Irregular acento.","Masc. -ь → +ём (acento). Irregular.","Fem. -а → -ой. Estación.","Neutro -о → -ом.","Fem. -ь → +ью.","Masc.: +ом. Ser/profesión.","Masc. -ч: +ом (acento final).","Masc. -ь → +ём (acento final).","Masc.: +ом.","Neutro -о → -ом. под = debajo de.","Masc.: +ом. перед = antes de.","Masc. -ф: +ом. за = detrás de.","Fem. -а → -ой. рядом с = al lado de.","Fem. -ь → +ью. за = detrás de.","Fem. -я → -ей.","Irregular: мать → матерью + ью.","Masc.: +ом (acento final).","Irregular: дочь → дочери → дочерьми.","Masc. -щ: +ами (acento final).","Masc.: +ами.","Irregular: брат → братья → братьями.","Masc. -ь → -ями.","Irregular: друг → друзья → друзьями.","Masc. en -а: +ами.","Irregular: человек → люди → людьми.","Fem. -а → +ами.","Irregular: мать → матери → матерями.","Neutro -е → -ями.","Masc. en -я → -ями.","Irregular: сын → сыновья → сыновьями.","Fem. -я → -ями.","Masc. -щ: +ами.","Masc. -ш: +ами.","Irregular.","Irregular: дерево → деревья → деревьями.","Neutro -о → +ами.","ты → тобой (instrumental).","мы → нами.","он → им → ним (tras preposición).","она → ей → ней (tras preposición).","я → мной → мной (tras \"со\"). ⚠️ Acento.","вы → вами.","они → ими → ними (tras preposición).","он → им (sin preposición).","они → ими (sin preposición).","Instrumento (uso el lápiz): SIN preposición.","Compañía (juega con el hijo): CON с.","Instrumento (uso el diccionario): SIN preposición.","Compañía: CON с.","\"рядом с\" = locución fija.","Instrumento: SIN preposición.","\"con leche\" = compañía/ingredientes: CON с.","\"en otoño\" = tiempo: SIN preposición.","Profesión: SIN preposición.","Instrumento → Чем?","Tiempo → Когда?","Compañía → С кем?","Lugar → Где?","Compañía → С чем?","Profesión → Кем?","Fem.: моя → моей + подругой.","Fem.: моя → моей + ручкой. ⚠️ Instrumento SIN с.","Fem. plural irregular: мои → моими + дочерьми.","Fem. -ь: моя → моей + кроватью.","Masc. irregular: мой → моим + отцом.","Masc.: мой → моим + домом.","Plural: мои → моими + карандашами. ⚠️ SIN с (instrumento).","Masc.: мой → моим + братом.","Fem.: моя → моей + фирмой.","Masc.: мой → моим + концертом.","Fem. irregular: твоя → твоей + матерью.","Fem.: твоя → твоей + вилкой. ⚠️ SIN с (instrumento).","Masc.: твой → твоим + магазином.","Plural irregular: твои → твоими + друзьями.","Neutro: твоё → твоим + креслом.","Masc. -ь: твой → твоим + спектаклем.","Plural irregular: твои → твоими + сыновьями.","Fem.: твоя → твоей + собакой.","Masc.: твой → твоим + соседом.","Fem. -а: твоя → твоей + сестрой.","Masc.: наш → нашим + городом.","Plural: наши → нашими + партнёрами.","Masc. -ь: наш → нашим + преподавателем.","Masc.: наш → нашим + соусом.","Masc.: наш → нашим + холодильником.","Plural irregular: наши → нашими + детьми.","Fem.: наша → нашей + выставкой.","Neutro: наше → нашим + зеркалом.","Plural: наши → нашими + инструментами. ⚠️ SIN с (instrumento).","Masc. en -я: наш → нашим + дядей.","Masc. en -а: ваш → вашим + дедушкой.","Masc.: ваш → вашим + гидом.","Fem.: ваша → вашей + картиной.","Masc. -ь: ваш → вашим + секретарём.","Plural: ваши → вашими + мотоциклами.","Fem. irregular: ваша → вашей + дочерью.","Fem.: ваша → вашей + газетой.","Fem. plural: ваши → вашими + ручками. ⚠️ SIN с (instrumento).","Masc.: ваш → вашим + племянником.","Plural: ваши → вашими + переводчиками.","его invariable + Masc. -ч: врачом.","Tiempo: ambos en instrumental. день → днём, ночь → ночью.","её invariable + Fem. -а → -ой.","их invariable + plural +ами.","Tiempo: ambos en instrumental.","вы → вами (instrumental).","её invariable + Masc. irregular: отцом.","Masc.: твой → твоим + велосипедом.","их invariable + fem. plural irregular: матерями.","Posesión: masc. cons.+а. Pregunta: Чья это машина?","Masc. -ь → я. Pregunta: Чья это ручка?","Fem. -а → ы (acento final). Pregunta: Чей это дом?","Masc.: +а. Pregunta: Чей это велосипед?","Masc. -ь → я. Pregunta: Чьи это документы?","Masc. en -я → и. Pregunta: Чей это ресторан?","Masc. en -а → и. Pregunta: Чьи это часы?","Irregular: мать → матери. Pregunta: Чьё это платье?","Masc.: +а. Pregunta: Чья это картина?","Masc.: +а. Pregunta: Чья это библиотека?","Fem. -а → ы. Pregunta: Чьё это зеркало?","Irregular: дочь → дочери. Pregunta: Чьи это сапоги?","Fem. -а → и. Tras ч → и.","Masc.: +а.","Fem. -а → ы.","Masc. -й → я.","Masc. -ь → я.","Neutro -е → я.","Fem. -ь → и.","Neutro -о → а (acento final).","Fem. -а → и. Tras ш → и.","Fem. -а → ы (acento final).","Neutro -о → а.","Num. en 2,3,4 → gen. SINGULAR.","Masc.: cons.+а.","Num. en 5-9,0 → gen. PLURAL.","Fem. -а → и.","Masc. plural: +ов.","Num. en 2 → gen. singular.","Fem. -а → ∅ (gen. plural).","Masc.: +а (gen. sing. tras 3).","Masc.: +а (gen. sing. tras 2).","Num. en 2 → gen. sing. ⚠️ Irregular acento.","Fem. -я → и (gen. sing. tras 4).","Fem. -а → ∅ (gen. plural tras 5).","Num. en 1 → NOMINATIVO.","Fem. -а → и (gen. sing. tras 3).","Fem. -я → и.","Masc.: +а (gen. sing.).","Fem. -ь → и (gen. sing. tras 2).","Neutro -о → а (gen. sing.).","Neutro -о → ∅ (gen. plural irregular).","Masc. -ж: +а (gen. sing.).","Fem. -а → и (gen. sing.).","Masc. -ш: +а (gen. sing.).","Fem. -ь → и (gen. sing.).","Masc. -ь → я (gen. sing.).","Fem. -а → ∅ (gen. plural). ⚠️ Doble мм.","Fem. -а → ы (gen. sing.).","3ª persona + preposición: его → него.","я → меня.","3ª persona + preposición: её → неё.","3ª persona + preposición: их → них. ⚠️ Pero aquí sin \"у\".","ты → тебя.","Tras нет: ella → её (genitivo).","мы → нас.","вы → вас.","Tras нет: él → его.","3ª persona + preposición: их → них.","Tras не было: ты → тебя.","Tras \"много\": él → его.","Masc. plural -ь → -ей.","Fem. -ия → -ии.","Fem. -а → и (gen. sing.) + Fem. -ь → и.","Fem. -а → и + Masc. plural +ов.","Fem. -а → и (ambas).","Masc. en -а → и + Irregular: время → времени.","Fem. -а → и + Fem. plural: inserta -е- tras ш.","Fem. -а → и + Fem. plural -ь → -ей.","Masc. en -а → и + Fem. plural: ∅.","Concuerda con \"собака\" (f) → Чья?","Para quién → Для кого?","Cantidad → Сколько?","Concuerda con \"компьютер\" (m) → Чей?","Ausencia → Чего?","Concuerda con \"зеркало\" (n) → Чьё?","Ausencia (animado plural masculino) → Чего?","Concuerda con \"туфли\" (pl) → Чьи?","Fem. -а → и. Сколько + gen.","Fem. plural -ы → ∅ (gen. plural).","Irregular: деньги → денег.","Fem. plural -ы → ∅ (gen. plural). Tras ц.","Irregular: люди → людей.","Masc. -ч: plural -ей.","Plural: твои → твоих + Masc. plural +ов.","Masc.: наш → нашего + города.","Neutro: моё → моего + дерева.","Masc. irregular: твой → твоего + мужа.","его invariable + plural irregular: друзей.","Fem. plural: наши → наших + соседок.","Masc.: ваш → вашего + адреса.","Fem.: моя → моей + жены.","Plural: наши → наших + +ов.","Masc. -ь: ваш → вашего + -я.","его invariable + Fem. -я → и.","Masc. plural -ь: наши → наших + секретарей.","Plural irregular: мои → моих + детей.","его invariable + Masc. -ь → я.","Masc. irregular: наш → нашего + отца.","Masc. -ь: ваш → вашего + словаря.","Fem. plural: мои → моих + книг.","Masc. plural: твои → твоих + +ов.","Masc.: твой → твоего + телефона.","их invariable + Masc.: +а.","его invariable + Masc. plural +ов.","Masc. -ч: наш → нашего + врача.","Masc. plural: ваши → ваших + +ов.","\"У\" + gen + \"нет\" + gen.","Сколько + gen.pl + у + gen.","\"У\" + gen.pl + \"есть\" + \"много\" + gen.pl.","Сколько + gen.pl + gen.sg (sustancia).","Posesión: \"de\" = genitivo.","Tras 2 → gen. SINGULAR: сына (no plural).","Tras preposición \"у\": их → них.","Fem. -ь → -и (genitivo). \"соля\" no existe.","\"часы\" es solo plural → Чьи? (no Чей).","Fem. animado plural: quita -а → inserta -е- tras ш.","\"дедушка\" es MASCULINO → моего (no моей).","Masc. -ч: plural -ей (no -ов).","Tras 1 (implícito) → nominativo. Si es \"una amiga\" → подруга.","Fem. -а → -и (genitivo). Tras к → и (no ы).","Tras 7 → gen. PLURAL: аптек (no singular аптеки).","Instrumental con preposición: он → им → ним.","Acusativo: мы → нас.","Acusativo: они → их (sin preposición).","Dativo (edad): она → ей.","Instrumental con preposición: я → мной → мной (acento).","Acusativo (зовут): вы → вас.","Dativo (edad): ты → тебе.","Preposicional con preposición: он → нём.","Acusativo: вы → вас.","Genitivo con preposición: его → него.","Dativo (edad): они → им.","Genitivo con preposición: вы → вас.","Dativo: я → мне.","Acusativo (зовут): она → её.","Instrumental con preposición: мы → нами.","Preposicional: ты → тебе.","Instrumental SIN preposición: он → им.","Genitivo con preposición: мы → нас.","Instrumental con preposición: вы → вами.","Dativo (нравится): ты → тебе.","Dativo (нужен): он → ему.","Preposicional con \"обо\": я → мне.","Genitivo (около): Fem. -а → и.","Acusativo: Fem. -а → у.","Preposicional: Masc. cons.+е.","Dativo (нравится): Fem. -а → е.","Acusativo (día): -а → у.","Preposicional: Fem. -я → е.","Acusativo: Masc. inanimado = Nom.","Dativo: Irregular дочь → дочери.","Instrumental: Masc. +ом.","Dativo (к): Fem. -а → е.","Preposicional (transporte): -й → е.","Acusativo: Masc. animado +а.","Genitivo (у): Masc. -ь → я.","Dativo: Irregular мать → матери.","Preposicional: Fem. -ия → -ии.","Dativo (по): Masc. +у.","Genitivo (для): Masc. +а.","Acusativo (movimiento): -а → у.","Instrumental (с): Fem. -а → ой.","Genitivo (без): Masc. -ь → я.","Genitivo (нет): Fem. -а → и.","Instrumental (tiempo): Neutro +ом.","Instrumental (instrumento): Fem. -а → ой. SIN preposición.","Instrumental (быть): Masc. -ь → ем.","Dativo plural irregular: дети → детям.","Preposicional plural: +ах.","Genitivo plural: +ов.","Instrumental plural: +ами.","Genitivo plural: Fem. -ы → ∅.","Genitivo plural irregular: братья → братьев.","Dativo plural: Fem. -а → ам.","Preposicional plural irregular: люди → людях.","Dativo plural: Masc. -ь → ям.","Acusativo plural inanimado = Nom.","Genitivo plural: Fem. animado → inserta -е- tras ш.","Dativo plural irregular: матери → матерям.","Preposicional plural: Fem. -и → ах.","Preposicional plural: Neutro -ия → иях.","Genitivo plural irregular: друзья → друзей.","Dativo plural: Masc. -ч → +ам (acento final).","Preposicional plural: Fem. -ы → ах.","Genitivo plural: Neutro -а → ∅.","Genitivo plural (у): +ов.","Instrumental plural (перед): +ами.","Dativo plural: +ам.","Genitivo plural (сколько): Fem. -ы → ∅.","Acusativo plural animado irregular: моих + друзей.","Genitivo: твой → твоего + брата.","Acusativo animado: ваш → вашего + дедушку.","Genitivo: его invariable + матери (irregular).","Preposicional plural: их invariable + ах.","Dativo plural: нашим + ам.","Dativo: ваш → вашему + врачу.","Preposicional: её invariable + деревне.","Genitivo: твоя → твоей + ручки.","Genitivo: мой → моего + компьютера.","Preposicional: наша → нашей + улице.","Dativo (edad): её invariable + дочери (irregular).","Instrumental: наш → нашим + ем.","Genitivo plural: ваших + книг.","Dativo plural irregular: её invariable + сыновьям.","Acusativo (зовут): мой → моего + мужа.","Instrumental: твоя → твоей + сестрой.","Instrumental: ваш → вашим + столом.","Dativo: наш → нашему + городу.","Preposicional: его invariable + квартире.","Acusativo plural animado: её invariable + подруг.","Dativo plural: вашим + ам.","Instrumental (instrumento): моя → моей + ложкой. SIN preposición.","Genitivo: ваш → вашего + экономиста.","Masc. cons.+е. Lugar (Где?).","Masc. cons.+е.","Masc. cons.+е. ⚠️ Tras к → е (no ы).","Fem. -а → -е. Excepción: SIEMPRE на улице.","Masc. -ж: +е (no о átona).","Fem. -а → -е. Tras ц → е.","Espacio cerrado → в.","Excepción fija: SIEMPRE на заводе.","деревня → в деревне.","Excepción fija: SIEMPRE на улице.","Excepción fija: SIEMPRE на площади.","Edificio → в.","Excepción fija: SIEMPRE на почте.","в + lugar (Где?) → 2º preposicional -у. \"о лесе\" sería -е.","о + tema (О чём?) → -е normal. Solo в/на + lugar usa -у.","в + lugar → -у.","Irregular: мать → матери (prep/dat/gen).","в + lugar → углу.","Masc. -ь → -е (no -и).","о + tema → -е normal (no -у).","Neutro -ие → -ии.","Fem. -а → -е. о + tema.","Masc. cons.+е. \"об\" ante vocal.","Fem. -ия → -ии (trampa).","Masc. -й → -е (doble е).","Irregular: мать → матери.","Masc. -й → -е. Transporte.","Masc. -ь → -е. Mes.","Instrumento musical → prep. con на.","Ropa → prep. con в.","Masc. -й → -е (acento en la raíz: мае).","Ropa → prep.","Masc. -ь → -е. Transporte.","⚠️ такси es INVARIABLE.","Tema → О чём?","Instrumento → На чём?","Ropa → В чём?","Transporte/juego → На чём?","Tema persona → О ком?","Prep. con prep.: он → нём.","Prep. con \"обо\": я → мне.","Prep. con prep.: они → них.","Prep. con prep.: она → ней.","Prep. con prep.: оно → нём.","Prep.: мы → нас.","Prep.: вы → вас.","Prep.: ты → тебе.","Masc. plural -ь → -ях.","Fem. plural -и → -ах.","Masc. plural +ах (acento final).","Masc. plural +ах.","Fem. plural +ах.","Masc. plural -й → -ях.","Neutro plural -ия → -иях.","Fem. plural -ь → -ях.","Mes → Cuando?","Tiempo → Cuando?","Transporte invariable → На чём?","Tema persona/animal → О ком?","Ropa invariable → В чём?","Fem.: моя → моей + квартире.","Masc.: наш → нашем + этаже. ⚠️ Acento этаже.","Neutro -ие: нашем + предложении.","Neutro: моё → моём + платье.","его invariable + гитаре.","их invariable + жизни (Fem. -ь → -и).","Fem.: твоя → твоей + машине.","её invariable + сестре.","Fem.: ваша → вашей + скрипке.","Masc. -ф: твой → твоём + шкафу (2º prep. -у).","Plural: ваши → ваших + магазинах.","Plural irregular: моих + братьях.","⚠️ пианино invariable: solo el posesivo cambia.","Plural: твои → твоих + туфлях.","их invariable + самолётах.","Plural: наших + блюдах.","его invariable + plural irregular: сыновьях.","её invariable + уроках.","их invariable + пациентах.","Plural: ваших + газетах.","Neutro: это → этом + платье.","Fem.: эта → этой + гитаре.","Fem.: эта → этой + неделе.","Fem.: эта → этой + деревне.","Masc.: этот → этом + мосту (2º prep.).","Plural: эти → этих + актёрах.","Neutro -ие: этом + путешествии.","Fem.: эта → этой + одежде.","Plural: эти → этих + вертолётах.","Masc.: этот → этом + году (2º prep.).","Masc.: ый→ом, cons.+е.","Masc. -ий: ий→ем (tras ш/ж/ч/щ), cons.+е.","Plural: ые→ых + ах.","Masc.: ый→ом + е.","Fem.: ая→ой + е.","⚠️ Neutro invariable: adjetivo ый→ом, пальто no cambia.","Masc. -ий: ий→ем + е.","Plural: ие→их + ях.","Transporte: на + prep. Fem. ая→ой.","Lugar: на + prep. Masc. ый→ом + е. Excepción: на заводе.","Tema: о + prep. Masc. ый→ом + е.","Tiempo: в + prep. Masc. ый→ом + году (2º prep.).","Instrumento: на + prep. Plural ие→их + ах.","Masc. ый→ом + е.","Masc. ий→ем (tras ш/ж/ч/щ) + е.","Masc. cons.+е; Masc. ий→ем + е.","Fem. ая→ой + е.","Fem. ая→ой + -ии (trampa).","Fem. -ия→-ии; plurales irregulares -ьях, -ях, -ах.","Masc. ой→ом + е.","Fem. -а → -е. Instrumento.","Masc. ый→ом + е. Ropa.","Masc. cons.+е. Transporte.","Fem. -а → -у. Objeto directo.","Fem. -ия → -ию (trampa: no -ие).","Masc. inanimado: Ac = Nom. \"за\" + Ac.","Movimiento: Fem. -а → -у.","Día con consonante cluster: во вторник.","Movimiento a lugar: в + Ac.","\"pagar por\" → за + Ac.","Movimiento a país: в + Ac.","\"sobre\" (coloquial) → про + Ac.","Deporte/juego: в + Ac.","Día: в + Ac.","\"gracias por\" → за + Ac.","Movimiento a evento: на + Ac.","\"sobre\" → про + Ac.","Acusativo (зовут): он → его.","\"про\" + prep.: она → её → неё.","Acusativo: оно → его.","Acusativo: они → их.","\"за\" + prep.: он → его → него.","Acusativo (зовут): ты → тебя.","Acusativo (зовут): я → меня.","\"на\" + prep. (movimiento): она → её → неё.","\"в\" + prep.: она → её → неё.","Acusativo: я → меня.","Acusativo sin prep.: она → её.","Acusativo: ты → тебя.","\"на\" + prep.: он → его → него.","\"про\" + prep.: он → его → него.","\"gracias por\" → За что?","\"sobre\" persona → Про кого?","Frecuencia → Как часто?","Duración → Как долго?","Juego → Во что?","Día → Ac. -а → -у.","Neutro: каждое + утро (Ac = Nom).","Fem.: вся → всю + неделю.","Masc.: целый + час (Ac = Nom).","Fem.: каждая → каждую + минуту.","Masc.: целый + год (Ac = Nom).","Neutro: всё + время (Ac = Nom).","Día neutro: Ac = Nom.","Masc.: целый + месяц (Ac = Nom).","Masc. -й: plural -ей.","Fem. -ь: Ac = Nom (мать).","Masc.-like fem. -я: plural -ь (no -ей).","Fem. -а → -у (singular).","Masc. -ж: plural -ей.","Irregular: отец → отца.","Fem. -ь: Ac = Nom (обувь).","Masc. -ь: plural -ей.","Fem. plural inanimado: Ac = Nom.","Masc. -й: plural -ев.","Irregular: дети → детей.","Neutro plural inanimado: Ac = Nom.","Irregular: дочери → дочерей.","Masc. en -а (como fem. animado): quita -а.","Masc. animado: твой → твоего + брата.","Masc. animado: наш → нашего + переводчика.","Fem.: ваша → вашу + выставку.","Masc. animado: мой → моего + внука.","Fem.: наша → нашу + игру.","Fem. irregular -ь: Ac = Nom (дочь). её invariable.","Masc. animado: их invariable + племянника.","Masc. inanimado -ь: Ac = Nom. его invariable.","Masc. plural animado: наших + +ов.","Plural irregular: ваших + друзей.","Plural irregular: её + сыновей.","Fem. plural animado: моих + подруг.","Plural irregular: наших + детей.","Masc. plural animado: ваших + +ов.","Masc. plural animado: твоих + +ов.","Plural irregular: моих + братьев.","Masc. plural inanimado: Ac = Nom. его invariable.","Irregular: их + матерей.","Fem.: эта → эту + субботу.","Masc. animado: этот → этого + пилота.","Fem.: эта → эту + библиотеку.","Masc. animado: этот → этого + гида.","Plural animado irregular: этих + людей.","Fem.: эта → эту + одежду.","Masc. animado en -а: этот → этого + мужчину.","Fem.: эта → эту + игру.","Masc. animado: ый→ого + царя.","Fem.: яя→юю + -у.","Masc. animado: ый→ого + человека.","Masc. animado: ий→его + повара.","Fem.: ая→ую + я→ю.","Masc. animado: ый→ого + преступника.","Masc. animado: ый→ого + кота.","Fem.: ая→ую + -у.","Plural animado irregular: ые→ых + людей.","Plural animado: ые→ых + -ей.","Plural animado: ые→ых + +ов.","Fem. plural animado: ые→ых + девушек.","Masc. -ч: ые→ых + врачей.","Masc. -ь: ые→ых + писателей.","Plural irregular: ые→ых + братьев.","зовут + Acus. Masc. animado: ый→ого + друга.","Movimiento: Fem. ая→ую + -у.","про + Acus. Masc. animado: ый→ого.","Plural animado: ые→ых + +ов. Movimiento: на + Acus.","Deporte: Ac = Nom. Frecuencia: Fem. ая→ую + -у.","Masc. animado: ый→ого + брата. зовут + Ac.","Días → Ac.","Plural: Ac = Nom. Masc. inanim: Ac = Nom.","Plural animado irregular: ые→ых + друзей.","Deporte: Ac = Nom.","Fem. -ая → -ую (movimiento).","Fem. -а→-у; -я→-ю; irregular: детей.","Fem. -а→-у; ая→ую.","Masc. inanim: Ac = Nom. Fem. -а → -у.","Fem. -а → -е. Objeto indirecto.","Fem. -а → -е. Tras г → е.","Gusto → нравится (singular sujeto).","Prohibición → нельзя + infinitivo.","\"очки\" (pl) → нужны (plural).","Estado emocional → скучно.","Estado físico → жарко.","\"ручка\" (f) → нужна.","Expresión fija: по + dat.","Edad: Сколько + dat + лет?","Masc.: cons.+у. по + dat.","Masc.: cons.+у. Edad.","Masc. en -я → -е. к + dat.","Masc.: cons.+у. нужен + dat.","Fem. -а → -е. Tras ш → е.","Neutro -е → -ю.","Fem. -ы → -ам.","Fem. -и → -ам.","Fem. -и → -ам. Edad.","Fem. -ы → -ам. по + días.","Irregular: друзья → друзьям.","Masc. -й → -ям.","Irregular: братья → братьям.","Irregular: дети → детям.","Fem. -и → -ям (acento final).","Irregular: люди → людям.","Masc.: +ам (acento final).","Irregular: матери → матерям.","Neutro plural: +ам (acento final).","Edad → Сколько лет + dat?","Necesidad → Кому?","Movimiento a ver persona → Куда?","Expresión fija: Кто по профессии?","Estado físico → Кому?","Dativo (edad): я → мне.","Dativo: он → ему.","Dativo con prep.: он → ему → нему.","Dativo: вы → вам.","Dativo con prep.: они → им → ним.","Dativo: мы → нам.","Dativo: ты → тебе.","Dativo: она → ей.","Dativo (estado): они → им.","Dativo con prep.: она → ней.","Dativo (edad): вы → вам.","Dativo (нельзя): мы → нам.","Dativo: они → им.","Dativo (можно): вы → вам.","Dativo (нужны): я → мне.","Masc.: твой → твоему + сыну.","Masc. irregular: мой → моему + отцу.","Masc.: наш → нашему + городу.","Fem. irregular: его invariable + дочери.","Fem.: наша → нашей + семье.","Masc. -ь: их invariable + преподавателю.","Masc. en -а: мой → моему (no моей) + дедушке.","Fem.: ваша → вашей + квартире.","Masc. en -я: её invariable + дяде.","Fem.: твоя → твоей + собаке.","Masc. plural: нашим + ам.","Masc. plural: мои → моим + ам.","Masc. plural: их invariable + официантам.","Masc. plural: вашим + ам.","Plural irregular: её + сыновьям.","Fem. plural irregular: его + дочерям.","Fem. plural: твои → твоим + ам.","Fem. plural: нашим + ам.","Masc. plural: их invariable + магазинам (acento final).","Fem. plural: ым + улицам.","Fem.: ой + пациентке.","Masc.: ому + студенту.","Fem.: ой + дочери.","Masc.: ому + языку.","Masc.: ому + солдату.","Masc.: ому + ребёнку.","Fem.: ой + площади.","Masc. animado: ый→ому + писателю.","Fem.: ая→ой + улице.","Fem.: ая→ой + девочке.","Masc.: ый→ому + другу.","Masc.: ый→ому + медведю.","Masc.: ый→ому + инженеру.","Masc. -ий: ий→ему + собору.","Masc.: ый→ому + мосту.","Masc.: ый→ому + телефону.","Masc.: ый→ому + приятелю.","Masc.: этот → этому + проспекту.","Fem.: эта → этой + женщине.","Neutro: это → этому + озеру.","Neutro plural: эти → этим + зданиям.","Masc.: этот → этому + официанту.","Plural irregular: эти → этим + людям.","Masc.: этот → этому + слону.","Neutro -о: это → этому + посольству.","Masc.: этот → этому + юристу.","Masc. plural irregular: ые→ым + братьям.","Masc.: ый→ому + языку.","Masc.: ый→ому + попугаю.","Masc. plural: ые→ым + героям.","Masc.: ий→ему + учителю.","Masc. plural -ь: ые→ым + гостям.","Plural irregular: ые→ым + детям.","Fem. plural: ые→ым + аллеям.","Masc. plural: ые→ым + городам.","Masc. plural -й: ые→ым + музеям.","Edad: dat + Сколько лет. Masc. ий→ему.","Dat plural irregular: ым + людям. нужна (f).","Dat plural: ам. по + dat. Fem. ая→ой.","нужно + dat. к + dat. Masc. ий→ему.","Dat plural irregular: ым + сыновьям. Plural sujeto: нравятся.","Masc. plural: +ам.","Dat plural: мои → моим + ам. Irregular: друзьям.","Masc.: ый→ому + магазину.","Fem.: ая→ой + подруге.","Dat plural: мои → моим + ям.","Masc. irregular: моему + отцу.","Dativo sin prep.: он → ему.","Fem. irregular: моя → моей + матери.","Fem. -а → -ой. SIN preposición.","Masc. -ь → -ем. CON с (compañía).","Fem. -а → -ой. ⚠️ Instrumento SIN с.","Neutro -е → -ем. CON с (ingrediente).","Masc. -ж: +ом. SIN preposición.","Neutro -о → -ом. CON с.","Fem. -а → -ой. CON с.","Masc. -ь → -ем. CON с.","Fem. -ь → +ью. Estación.","Irregular: дочь → дочерью + ью.","Neutro -о → -ом. под = debajo.","Fem. -ь → +ью. за = detrás.","Masc.: +ом. под.","Neutro -ие → -ием. над.","Fem. -а → -ой. перед.","Masc.: +ом. вместе с.","Masc.: +ом. рядом со.","Masc.: +ом. между.","Masc. -ь → +ём. под.","Neutro -ие → -ием. перед.","Fem. -ь → +ью. \"con tristeza\".","Masc.: +ом. \"con horror\".","Neutro -ие → -ием.","Fem. plural -ы → +ами. \"con lágrimas\".","Masc.: +ом. \"con dificultad\".","Masc. plural: +ами. стать + instr.","Irregular: дети → детьми.","Solo plural: +ами.","Irregular: друзья → друзьями.","Masc. -ч: +ами.","Fem. plural: +ами.","Ambos son instrumentos: SIN с.","заниматься = instrumento (SIN с). учителем = compañía (CON с).","\"en avión\" = transporte (caso especial, SIN с). NOTA: en ruso \"viajar en avión\" no lleva с.","Compañía (como acompañante): CON с.","Instrumento (parte del cuerpo): SIN с.","Ingredientes: CON с.","Profesión/identidad (быть): SIN с.","Profesión (работать): SIN с.","Instr. con prep.: он → им → ним.","Instr. con prep.: она → ней.","Instr. con prep.: вы → вами.","Instr. SIN prep.: я → мной → мной (acento).","Instr. con prep.: ты → тобой.","Instr. con prep.: оно → им → ним.","Instr. con prep.: они → ими → ними.","Instr. SIN prep.: она → ей.","Instr. SIN prep.: вы → вами.","Instr. con \"со\": я → мной.","Instr. con prep.: оно → ним.","Instr. con prep.: они → ними.","Instr. con prep.: мы → нами.","Instr. SIN prep.: он → им.","Instr. SIN prep.: ты → тобой.","Instr. SIN prep.: они → ими.","Ingrediente → С чем?","Interés → Чем (SIN preposición).","Instrumento → Чем (SIN preposición).","Modo (con dificultad) → Как?","Fem.: твоя → твоей + сестрой.","их invariable + Fem. -а → -ой.","Masc.: мой → моим + компьютером.","Plural: её invariable + родителями.","Masc. posesivo invariable + Fem. -а → -ой.","Masc. irregular: твой → твоим + отцом.","Fem. plural irregular: нашими + дочерьми.","Masc. -ш: ваш → вашим + карандашом.","их invariable + Fem. -я → -ей.","Plural: нашими + домами.","гордиться + instr. Fem.: ая→ой.","с + instr. Fem.: ая→ой.","работать + instr. Masc.: ый→ым.","Instr. (instrumento). Masc. -ж: ый→ым + ножом.","пользоваться + instr. Fem.: ая→ой.","с + instr. plural: ые→ыми + ами.","Fem.: ая→ой + весной.","Neutro: ое→ым + летом.","Fem. irregular: ая→ой + ночью.","Masc.: ий→им + вечером.","Fem.: эта → этой + зимой.","Neutro: ее→им + утром.","Fem. irregular: ая→ой + осенью.","Plural: +ами (ambos irregulares).","Neutro: это → этим + деревом.","Fem.: эта → этой + женщиной.","Plural irregular: эти → этими + людьми.","Neutro: это → этим + морем.","Fem.: эта → этой + победой.","Masc.: этот → этим + ингредиентом.","Fem. plural: эти → этими + книгами.","Masc.: этот → этим + театром.","Fem. irregular -ь: эта → этой + дверью.","Fem.: ая→ой + ручкой. SIN preposición (instrumento).","Neutro: ое→ым + молоком. CON с.","Masc.: ий→им + терапевтом.","Masc. en -а: ий→им + мужчиной.","Masc.: ий→им + балетом. SIN preposición.","Masc.: ый→ым + бухгалтером. SIN preposición.","Plural: ые→ыми + центрами.","Masc.: ый→ым + космонавтом. быть + instr.","Masc.: ий→им + хлебом. ⚠️ \"за + instr\" = \"a por\".","Plural: ие→ими + университетами.","пользоваться + instr. Plural: ие→ими + ями.","интересоваться + instr. Plural: ые→ыми + ями.","заниматься + instr. Neutro: ое→ым + ем.","стать + instr. Masc.: ий→им + ем.","Masc.: ый→ым + другом. Nombre: Сергеем (й→ем).","Masc. pronombre con prep.: ним. Masc.: моим + домом.","Fem.: ая→ой + картошкой.","Neutro +ом; Masc. +ом.","Fem. ая→ой; Masc. +ом.","Fem.: ая→ой + историей. SIN preposición.","Fem. а→ой; Plural ые→ыми + ями.","Neutro -ие → -ием. SIN preposición.","Masc.: ый→ым + спортсменом.","Neutro: это → этим + летом. Masc.: +ом. SIN preposición.","Masc.: +а. нет + gen.","Fem. -а → ы. много + gen.","Irregular: время → времени.","Num. en 2 → gen. SINGULAR.","Num. en 7 → gen. PLURAL.","Num. en 2 → gen. sing.","Fem. plural: ∅ (gen. pl.).","Num. en 2 → gen. sing. -ь → я.","Num. en 3 → gen. sing.","Masc. plural -ь → -ей. ⚠️ Irregular: день → дней.","Fem. -я → и (gen. sing.).","Fem. plural: ∅.","Fem. -ия → -ий (gen. plural).","⚠️ 11-14 → gen. PLURAL.","Fem. -а → и (gen. sing. tras 4).","Masc. -й → я (gen. sing.).","⚠️ 12 → gen. PLURAL: яблок.","Fem. plural: inserta -о- (gen. pl.).","Fem. plural: inserta -е- tras ш.","Masc. -ш: plural -ей.","⚠️ 13 → gen. PLURAL: inserta -е- tras ч.","⚠️ 11 → gen. PLURAL: ∅.","Neutro plural: ∅ (irregular). ⚠️ окон.","Fem. -а → ы (gen. sing. tras 3).","Fem. plural: ∅. Tras ц.","Gen. Masc. irregular: моего + отца. Gen. plural irregular: братьев.","Gen. Fem. irregular: моей + матери. Gen. plural: подруг.","Gen. Fem.: нашей + тёти. Gen. plural irregular: детей.","Gen. Masc.: твоего + сына. Gen. plural irregular: друзей.","Gen. Masc. en -а: вашего + дедушки. Gen. plural irregular: сестёр.","Gen. Masc.: его + бухгалтера. Gen. plural irregular: денег.","Gen. plural: наших + +ов. Gen. plural: +ов.","Gen. Masc.: их + переводчика. Gen. plural -ь → -ей.","Gen. Fem. irregular: её + дочери. Gen. plural: inserta -е- tras ш.","Gen. Fem.: твоей + соседки. Gen. plural neutro: ∅.","Masc.: ый→ого + брата.","Masc.: ий→его + друга.","Masc.: ый→ого + соседа.","Masc.: ый→ого + инженера. их invariable.","Fem.: ая→ой + сестры.","Fem.: ая→ой + семьи.","Masc.: ый→ого + сына.","Masc.: ий→ого + начальника.","Masc.: ый→ого + студента.","Fem.: ая→ой + деревни.","Gen. tras много: él → его.","Concuerda con \"телефон\" (m) → Чей?","Concuerda con \"рубашка\" (f) → Чья?","Origen persona → От кого?","Ausencia persona → Кого?","Concuerda con \"платье\" (n) → Чьё?","Ausencia/ingrediente → Без чего?","Concuerda con \"часы\" (pl) → Чьи?","Fem.: ая→ой + больницы. около + gen.","Neutro: ое→ого + масла. без + gen.","Fem. irregular: ая→ой + осени. до + gen.","Masc.: ый→ого + парка. вокруг + gen.","Masc.: ый→ого + центра. недалеко от + gen.","Fem.: ая→ой + тёти. для + gen.","Plural irregular: ые→ых + листьев. из + gen.","Masc.: ый→ого + экзамена. после + gen.","Masc.: ый→ого + приятеля. от + gen.","Masc.: ый→ого + моста. у + gen.","Gen. Fem.: ая→ой + студентки.","Gen. Masc.: ый→ого + музыканта.","Gen. plural: ые→ых + животных.","Gen. Neutro: ое→ого + блюда.","Gen. Masc.: ый→ого + журнала.","Gen. plural: ые→ых + слов. Tras 4 → gen. sing.","Gen. plural: ые→ых + яиц (irregular). Tras 1 → nominativo.","Gen. plural: ые→ых + девушек. Tras 3 → gen. sing.","Gen. plural: ые→ых + книг. Tras 6 → gen. plural.","Gen. plural: ие→их + спектаклей. Tras 4 → gen. sing.","Gen. plural: ие→их + +ов.","Gen. plural: ые→ых + словарей.","Gen. plural: ые→ых + закусок.","Gen. plural irregular: ые→ых + деревьев.","\"de\" = gen. sin prep. ые→ых + +ов.","Gen. plural: ые→ых + +ов.","Gen. plural irregular: ые→ых + детей.","Gen. plural: ие→их + картин.","Gen. plural: ые→ых + дверей.","Gen. plural: ые→ых + нянь (Fem. -я → ∅, inserta -ь-).","Gen. plural: ые→ых + упражнений.","Gen. plural: ые→ых + конфет.","Gen. plural: ые→ых + музеев.","Gen. plural: ые→ых + ножей.","Gen. plural: ые→ых + дней (irregular).","Gen. plural: ие→их + улиц.","Gen. plural: ие→их + красок.","Gen. plural: ые→ых + скульптур.","\"de\" = gen. sin prep. ые→ых + писателей.","Gen. plural: ые→ых + девушек.","Gen. Fem.: ая→ой + актрисы. Gen. plural: ые→ых + ролей.","Tras 4 → gen. sing: ые→ых + текста. sin + gen: словарь → словаря.","Gen. Masc.: ый→ого + учителя. Tras 2 → gen. sing: ые→ых + ученика.","Gen. plural: чашек. Gen. Masc.: ый→ого + кофе.","Gen. plural: ые→ых + +ов. Gen. plural: ые→ых + картин.","Gen. plural: моих + (en -а → и).","Gen. con prep.: них. Gen. plural: ые→ых + куриц.","Gen. plural: ые→ых + уток.","Nominativo (una).","Gen.: их invariable + дома.","Gen.: нас. Gen. plural: ые→ых + яблок.","Gen. plural: ые→ых + груш.","Gen. Masc.: ый→ого + сада.","Gen.: лука, моркови (-ь→и), помидоров (+ов), картошки (-а→и), чеснока (-о→а).","Tras 2 → gen. sing: ый→ых + помидора.","Gen. Fem.: ая→ой + бабушки. Posesión.","Gen.: меня. Gen. plural: овощей (-щ→+ей).","Gen. plural: +ов.","Instr. (с + ingrediente). Fem. ая→ой.","Prep. plural (о + tema). ие→их + ах.","Dat. (objeto indirecto). ый→ому + у.","Gen. (недалеко от). ый→ого + а.","Prep. (tiempo). ая→ой + е.","Instr. (рядом с). ые→ыми + ами.","Dat. (нельзя). ая→ой + е.","Gen. (cantidad). ые→ых + груш.","Acus. (objeto directo animado). ая→ую + у.","Instr. (гордиться). ый→ым + ом. его invariable.","Prep. (lugar). ый→ом + е.","Gen. (cantidad). ое→ого + а.","Acus. (objeto directo). яя→юю + у.","Acus. (movimiento). ая→ую + у.","Instr. (под). это→этим + ым + ом.","Gen. (после). ые→ых + +ов.","Prep. (lugar). ые→ых + ах.","Dat. (к + persona). ой→ому + у.","Prep. (о + tema). Neutro -ие → -ии.","Dat. (нравится). ые→ым + ам.","Instr. (стать). ые→ыми + ами.","Acus. (duración). Masc. inanim: Ac = Nom.","Instr. (за). ое→ым + ом.","Gen. (cantidad). ые→ых + +ов.","Prep. (об + tema). ая→ой + е.","Dat. (estado). ая→ой + е.","Acus. (día). ая→ую + у.","Prep. (tiempo). ый→ом + году (2º prep.).","Acus. plural animado. ые→ых + +ов.","Instr. (instrumento). ый→ым + карандашом. SIN preposición.","Dat. (edad). ая→ой + дочери (irregular).","Gen. (около). ой→ого + а.","Acus. (objeto directo). ая→ую + ю.","Prep. (lugar). ое→ом + е.","Gen. (cantidad). ые→ых + блюд.","Prep. (о + tema). ый→ом + е.","Dat. (по + lugar). ые→ым + ям.","Prep. (lugar). ый→ом + шкафу (2º prep.).","Acus. animado. ый→ого + врача.","Gen. (posesión \"de\"). ый→ого + я.","Gen. (у + persona). ий→его + а.","Instr. (tiempo). ое→ым + ом.","Acus. (зовут). Fem. ая→ую + у.","Instr. (интересуется). ая→ой + ей. SIN preposición.","Dat. (надо). ые→ым + ам.","Gen. (после). ая→ой + ы.","Instr. (работать). ый→ым + ом. SIN preposición.","Dat. (по + lugar). ые→ым + ам.","Dat. (помогать). Plural irregular: этим + ым + людям.","Prep. (о + tema). ый→ом + е. его invariable.","Instr. (над). ая→ой + ой.","Gen. (около). ая→ой + и.","Prep. (lugar). ый→ом + аэропорту (2º prep.).","Acus. plural animado. ые→ых + певиц.","Gen. (без). ий→его + а.","Dat. (objeto indirecto). ая→ой + е.","Gen. (posesión \"de\"). ое→ого + а.","Acus. (objeto directo inanimado). ая→ую + площадь (-ь no cambia).","Dat. (edad). ой→ому + е. ⚠️ Masc. en -а: posesivo masc.","Prep. (transporte). ый→ом + е.","Gen. (cantidad). ые→ых + слов.","Prep. (lugar). ие→их + ах.","Prep. (о + tema). ое→ом + е.","Instr. (пользоваться). ые→ыми + ами. SIN preposición.","Instr. (с + ingrediente). ое→ым + ем.","Prep. (ropa). ое→ом + ⚠️ пальто invariable.","Dat. (нравится). ая→ой + дочери (irregular).","Instr. (tiempo). ая→ой + весной.","Acus. animado. ый→ого + а.","Gen. (cantidad). ый→ого + а.","Dat. (по + comunicación). ый→ому + у.","Instr. (между). ие→ими + ами.","Prep. (lugar). ое→ом + -ии (trampa).","Acus. (frecuencia). Masc.: Ac = Nom.","Acus. plural inanimado: Ac = Nom.","Gen. (у + persona/animal). ый→ого + а.","Instr. (заниматься). ие→ими + ами. SIN preposición.","Acus. plural inanimado... ⚠️ NO: animado pero irregular. Tras 3 → gen. sing: ые→их + сёстры.","Dat. (к + persona). ый→ому + у.","Gen. (cantidad). ые→ых + песен (irregular).","Prep. (lugar). ая→ой + ой.","Dat. (нравится). ый→ому + ю.","Instr. (instrumento). ая→ой + ой. SIN preposición.","Instr. (перед). ый→ым + ем.","Prep. (lugar). ые→ых + ях.","Dat. (objeto indirecto). ые→ым + ам.","Acus. plural animado. ые→ых + подруг.","Genitivo (нет): я → меня.","Genitivo (у + есть): ты → тебя.","Genitivo (у): мы → нас.","Genitivo (у): вы → вас.","Genitivo con preposición: они → их → них.","Genitivo (у + estado): я → меня.","Genitivo con preposición: она → её → неё.","Genitivo con preposición: он → его → него.","Genitivo (para): она → её → неё.","Genitivo (около): мы → нас.","Genitivo (без): вы → вас.","Genitivo con preposición (без): они → их → них.","Genitivo (у + estado): ты → тебя.","Genitivo con preposición (для): они → их → них.","Genitivo (против): вы → вас.","Genitivo tras не хватать: ты → тебя.","Genitivo tras бояться: они → их (sin preposición).","Genitivo (не было): мы → нас."];
const TX={"en":["Ex 1 · Sort by gender","Ex 2 · Pick the correct plural","Ex 3 · Animate or inanimate?","Ex 4 · Write the plural","Ex 5 · Personal pronoun","Ex 6 · Form the possessive","Ex 7 · Pick the form of «этот»","Ex 8 · Put «этот» in the correct form","Ex 9 · Build the question","Ex 10 · Find and correct the error","Ex 11 · Make the adjective agree","Ex 12 · Combine possessive + adjective + noun","Ex 1 · Masculine nouns","Ex 2 · Feminine and neuter","Ex 3 · в or на?","Ex 4 · Months (When?)","Ex 5 · Topic (О чём?)","Ex 6 · Pick the correct form","Ex 7 · Transport and instruments","Ex 8 · Personal pronouns","Ex 9 · Prepositional plural","Ex 10 · Plural in context","Ex 11 · Reverse engineering → nominative singular","Ex 12 · Build the question","Ex 13 · Pronoun forms","Ex 14 · Possessive + noun (masc./neut.)","Ex 15 · Possessive + noun (feminine)","Ex 16 · Possessive + noun (plural)","Ex 1 · Direct object (feminine and inanimate)","Ex 2 · Animate (person or animal)","Ex 3 · Direction (movement)","Ex 4 · Days of the week and sports","Ex 5 · Build the question","Ex 6 · Personal pronouns","Ex 7 · Animate plural","Ex 8 · Plural (all forms)","Ex 9 · Mixed (singular and plural)","Ex 10 · Possessive + noun (1)","Ex 11 · Possessive + noun (2)","Ex 12 · Possessive + noun (3)","Ex 13 · Possessive + noun (4)","Ex 14 · Possessive + noun (5)","Ex 15 · Spot the error","Ex 1 · Indirect object (Кому?)","Ex 2 · Prepositions по / к","Ex 3 · Likes (нравится)","Ex 4 · нужен / нужна / нужно / нужны","Ex 5 · Plural (all forms)","Ex 6 · Plural in context","Ex 7 · Personal pronouns","Ex 8 · Make sentences with нравиться","Ex 9 · Prepositions по / к","Ex 10 · Dative form of pronouns","Ex 11 · Possessive + noun (1)","Ex 12 · Possessive + noun (2)","Ex 13 · Possessive + noun (3)","Ex 14 · Possessive + noun (4)","Ex 15 · Build the question","Ex 16 · Spot the error","Ex 1 · Company (с + instr.)","Ex 2 · More company (с + instr.)","Ex 3 · Instrument and time","Ex 4 · Profession (быть / стать)","Ex 5 · Prepositions (под/над/перед/за/рядом)","Ex 6 · Plural (all forms)","Ex 7 · Plural in context","Ex 9 · With \"с\" or without?","Ex 10 · Build the question","Ex 15 · Possessive + noun (5)","Ex 1 · Possession (Чей? Чья? Чьё? Чьи?)","Ex 2 · Absence (нет / не было / не будет)","Ex 3 · Quantity (много / мало / сколько...)","Ex 4 · After numbers (1)","Ex 5 · After numbers (2)","Ex 6 · У + pronoun","Ex 7 · Prepositions (без/для/из/до/после/у/около/от/вокруг)","Ex 8 · У + noun + нет + noun","Ex 10 · Сколько + genitive","Ex 11 · Possessive + noun (genitive plural)","Ex 12 · Make sentences","Ex 13 · Spot the error","Review 1 · Pronouns (all cases)","Review 2 · Nouns (all cases)","Review 3 · Plural (all cases)","Review 4 · Possessive + noun (all cases)","Ex 1 · Nouns in the prepositional","Ex 2 · в or на?","Ex 3 · Correct form (-у vs -е)","Ex 4 · Topic (О чём? О ком?)","Ex 5 · Transport, instruments, clothes, months","Ex 6 · Build the question","Ex 8 · Prepositional plural","Ex 9 · Sort by function","Ex 10 · Possessive + noun (masc./neut.)","Ex 11 · Possessive + noun (plural)","Ex 12 · Этот + noun","Ex 13 · Adjective + noun","Ex 14 · Make sentences","Ex 15 · Text: Tom's story","Ex 1 · Nouns in the accusative","Ex 2 · Prepositions (про/за/в/во/на)","Ex 3 · Personal pronouns","Ex 4 · Find the right question","Ex 5 · каждый / целый / весь + time","Ex 6 · Correct form (irregulars)","Ex 8 · Feminine animate plural","Ex 9 · Possessive + noun","Ex 10 · Possessive + plural noun","Ex 11 · Этот + noun","Ex 12 · Adjective + noun","Ex 13 · Plural with adjectives","Ex 15 · Text: Andrei and his week","Ex 2 · Fill in with the correct word","Ex 3 · к / по + dative singular","Ex 4 · Dative plural","Ex 5 · More dative plural","Ex 8 · Possessive + noun","Ex 9 · Possessive + plural noun","Ex 10 · Adjective + noun (word bank)","Ex 11 · Adjective + noun","Ex 15 · Text: New Year shopping","Ex 1 · Instrument of the action (Чем?)","Ex 2 · Time (Когда?)","Ex 3 · Prepositions (под/над/перед/за/рядом)","Ex 4 · с + instrumental (instead of an adverb)","Ex 5 · Verbs (быть/стать/заниматься/гордиться/...)","Ex 6 · With \"с\" or without?","Ex 8 · Build the question","Ex 10 · Answer with the words","Ex 11 · Time with adjectives","Ex 15 · Text: my friend Sergei","Ex 1 · Absence (нет / не было / не будет)","Ex 2 · Quantity (много / мало / несколько...)","Ex 3 · After numbers","Ex 4 · У + noun + нет/много + noun","Ex 5 · Possession with an adjective","Ex 7 · Build the question","Ex 8 · Prepositions (без/для/из/до/после/у/около/от/вокруг)","Ex 9 · Answer with the words","Ex 10 · Complete question + answer","Ex 11 · Plural with adjectives","Ex 12 · Make sentences","Ex 13 · Text: the grandparents' farm","Review 1 · Mix (all cases)","Review 2 · Mix (all cases)","Review 3 · Mix (all cases)","Review 4 · Mix (all cases)","Gender: masculine, feminine and neuter","Plural of nouns","Animate and inanimate","Personal pronouns","This / this / this / these","Possessives (my, your, our…)","Adjectives and agreement","Questions: Кто? Что? Какой?","Spot the error","Masculine nouns in -е","Feminine and neuter (-ия → -ии)","Place: в or на (Где?)","Months and time (Когда?)","Topic: о / об / обо (О чём?)","Exceptions in -у (в лесу / о лесе)","Transport, instruments and clothes","Prepositional plural","Possessive + noun","Direct object (Кого? Что?)","Animate vs inanimate","Direction: в/на + accusative (Куда?)","Days of the week and sports","Animate plural and special forms","Questions and «зовут»","Indirect object (Кому?)","Prepositions по / к","Likes with нравиться","Need: нужен / нужна / нужно / нужны","Dative plural","Age, states and errors","Company: с + instrumental","Instrument and time (Чем? Когда?)","Professions and verbs with the instrumental","Prepositions of place (под, над, перед…)","With с or without?","Instrumental plural","Questions","Possession (Чей?)","Absence: нет / не было / не будет","Quantity: много, мало, сколько…","After numbers","У + pronoun / noun","Prepositions (без, для, из, до…)","Questions and errors","Review: pronouns in all cases","Review: nouns in all cases","Review: plurals in all cases","Review: possessive + noun","Forms, place and exceptions","Functions: topic, transport, clothes, months","Plural and classification","Possessives and «этот»","Adjectives","Sentences and text","Direct object and prepositions","Irregulars and animate plural","Indirect object, states and к/по","Instrument, time and prepositions","с + noun and verbs","Pronouns and questions","Adjectives and time","Absence and quantity","Numbers","Possession and У + noun","Pronouns","Prepositions and questions","Plural with adjectives","Mixed review 1","Mixed review 2","Mixed review 3","Mixed review 4","How many cases does Russian have?","Nominative, genitive, dative, accusative, instrumental and prepositional.","Which case expresses the SUBJECT of the sentence?","Nominative","Accusative","Prepositional","Dative","The subject is always in the nominative: it is the dictionary form.","Which case is the form you find in the dictionary?","Genitive","Instrumental","The nominative is the base form of every word.","Which question does the place where something IS (Где?) answer?","Где? = static location → prepositional with в/на.","Which question does the direction TO where something goes (Куда?) answer?","Куда? = movement → accusative with в/на.","\"Я иду на завод\" — which case is \"завод\"?","There is movement (иду) → accusative. Compare it with \"Я работаю на заводе\" (prepositional).","Which preposition do \"улица\", \"площадь\" and \"работа\" ALWAYS use?","на улице, на площади, на работе. They are fixed exceptions that must be memorized.","Which case do the MONTHS of the year use with \"в\"?","в январе, в мае, в декабре → prepositional (Когда?).","Which case do the DAYS of the week use with \"в\"?","в субботу, в пятницу, во вторник → accusative (Когда?).","Which case do the SEASONS and \"утро/вечер/ночь/день\" use without a preposition?","зимой, летом, утром, ночью → instrumental (Когда?).","\"Я говорю о фильме\" — which function of the prepositional is it?","Topic (О чём?)","Place (Где?)","Transport (На чём?)","Time (Когда?)","The topic that is talked/thought/asked about goes in the prepositional with о.","When does the preposition \"о\" become \"об\"?","Before a vowel","Before a consonant","Always in the plural","Before ж","об экономике, об опере, об актёре.","When does \"о\" become \"обо\"?","Before \"мне\"","Before \"тебе\"","Before \"нём\"","Before the plural","обо мне. It is the only form.","\"Я играю на гитаре\" — which function of the prepositional?","Musical instrument (На чём?)","Instrument of action","Topic","Clothes","Musical instruments go in the PREPOSITIONAL with на, not in the instrumental.","Which musical word is INVARIABLE in the prepositional?","пианино does not change: играю на пианино.","Which means of transport are invariable in the prepositional?","метро and такси","They are invariable foreign words: на метро, на такси.","Which item of clothing is INVARIABLE?","в пальто (it does not change). Also метро, такси, кафе, пианино.","\"в лесу\" vs \"о лесе\" — why do they change?","Где? uses -у / О чём? uses -е","It is a mistake in the book","It depends on the plural","It depends on the stress","With в/на + place → stressed -у. With о + topic → regular -е. Same: в саду/о саде, в шкафу/о шкафе.","From which form is the PLURAL of all oblique cases built?","Nominative SINGULAR","Nominative plural","Genitive singular","The root of the plural","Always: город → в городах, студент → студентам.","What does it mean for a noun to be ANIMATE in Russian?","Person or animal","Any living being","Only people","Anything that moves","All people and animals. But careful: животное and насекомое are grammatically INANIMATE.","\"животное\" (animal) — animate or grammatically inanimate?","Inanimate","Animate","Depends on the context","Only in the plural","Classic exam trap: it means a living being but is grammatically inanimate. Same as насекомое.","In the accusative, what happens to a masculine INANIMATE?","Accusative = Nominative","Add -а","Add -ов","Change to -у","Я вижу стол, Я вижу дом. Nothing changes.","In the accusative, what happens to a masculine ANIMATE?","Add -а (like the genitive)","Stays the same","Add -у","Add -ом","Я вижу студента, Я вижу брата.","How is the feminine accusative/genitive plural of \"девушка\" formed?","Drop -а → девушк → that leaves a consonant cluster → insert -е- after ш.","And for \"студентка\"?","Here -о- is inserted because there is no ш/ж/ч/щ.","Which accusative plural ending does \"врач\" take?","Masculines in ж/ч/ш/щ → -ей, not -ов.","\"Меня зовут Наташа\" — what case is \"Наташа\" in?","Меня is accusative (direct object), but the name is in the NOMINATIVE.","Which case governs the construction \"зовут\"?","Моего друга зовут Иван — \"my friend is called Ivan\".","Which case does \"играть в футбол\" use?","Sports and games: играть в + accusative (Во что?).","Which case do \"каждый / целый / весь\" + time take?","каждую неделю, целый час, всю неделю.","\"Спасибо за помощь\" — which case does \"за\" govern here?","за + acc = \"for / in exchange for\". за + instr = \"behind\".","\"Очки лежали за креслом\" — which case does \"за\" govern here?","за + instrumental = position behind something (static).","Which case expresses the INDIRECT OBJECT (Кому?)?","Я дарю подарок брату — the recipient goes in the dative.","Which case does AGE use in Russian?","Моему сыну 12 лет. The person in the dative.","Which case does \"нравиться\" govern?","Мне нравится футбол — literally \"football is pleasing to me\".","In \"Мне нравится футбол\", what is the grammatical SUBJECT?","There is no subject","футбол is the subject (nominative); мне is the indirect object (dative).","What does \"нужен / нужна / нужно / нужны\" agree with?","With the thing needed","With the person","Always masculine","With the verb","Мне нужен зонт (m), мне нужна вода (f), мне нужны друзья (pl).","\"Мне нужно есть фрукты\" — why \"нужно\" and not \"нужен\"?","It is followed by an infinitive","Because фрукты is plural","Because мне is dative","It is an exception","With an infinitive, the neuter form нужно is always used.","Which dative preposition is used to go see a PERSON?","Я иду к врачу, к подруге. For places, в/на + accusative is used.","\"Кто вы по профессии?\" — which case does \"по\" govern?","по + dative. Also: по национальности, по телефону, по улице.","Which case expresses the INSTRUMENT you do something with?","Instrumental WITHOUT a preposition","Instrumental with \"с\"","Accusative with \"с\"","Prepositional with \"на\"","Я пишу ручкой. In Russian NO preposition is added.","\"Я ем суп ложкой\" vs \"Я иду с ложкой\" — what is the difference?","Tool vs company","Singular vs plural","Present vs past","There is no difference","Without с = instrument. With с = you carry it with you (company).","Which case does the verb \"быть\" govern with a noun (profession)?","Он был писателем. Мой муж работает инженером.","Which verbs govern the instrumental besides быть?","The 7 key verbs of the instrumental.","What happens to \"им / ей / ими\" after a preposition?","They stay the same","Я им пишу (without prep) vs Я с ним говорю (with prep). Same in the genitive, dative and accusative.","Why is \"с курицей\" written and not \"с курицой\"?","Never unstressed о after ц/ш/ж/ч/щ","It is a lexical exception","Because it is feminine","Because it has с","Spelling rule: after ж ч ш щ ц, if о is unstressed, write е.","Which letters are NEVER written after г к х ж ч ш щ?","и, у, а are written. Hence: врачи (not врачы), подруги (not подругы).","Which case expresses POSSESSION (Чей?)?","Это машина моего брата.","Which case comes after \"нет / не было / не будет\"?","У меня нет карандаша. Absence always in the genitive.","After a number ending in 2, 3 or 4, which case does the noun take?","Genitive SINGULAR","Genitive plural","два стола, три стола, сорок два стола.","After a number ending in 5–9 or 0, which case does the noun take?","Genitive PLURAL","пять столов, шестьдесят столов.","And the ADJECTIVES after a number ending in 2, 3, 4?","Nominative singular","два новых стола — the adjective goes in the genitive plural even though the noun is singular.","\"11 мальчиков\" — why genitive plural if it ends in 1?","11–14 are the exception","It is an error","Because мальчик is animate","Because it is plural","Numbers 11, 12, 13, 14 always take the genitive plural.","Which case do \"много / мало / несколько / сколько\" take?","много воды, мало времени, сколько друзей.","\"Это платье матери\" — which question matches?","The question agrees with the thing possessed: платье is neuter → Чьё?","What does \"у\" + genitive mean in \"У моего брата есть дом\"?","Possession (\"my brother has\")","Location (\"near\")","Origin (\"from\")","Absence","Literally \"next to my brother there is a house\" = my brother has a house.","person","thing","quality masc.","quality fem.","quality neut.","quality pl.","where to","what game","what thing","when","to whom","what is his name","how old","where","(without с)","with what","with whom","what profession","whose","for whom","how many","by what transport","about what","on what instrument","wearing what","on what","about whom","what prof.","(without с) / (without с)","с / (without с)","(without с) / с","about what","how","without what","-ье → neuter (not feminine even though it looks like it).","Feminine in -ь. Careful with день (m)!","Final consonant → masculine.","-я → feminine.","-ье → NEUTER. Classic trap.","-а → feminine.","Invariable foreign word → neuter.","-мя → neuter (special group).","-ие → neuter.","-ия → feminine.","-мя → neuter.","-о → neuter.","Feminine in -ь (exception to memorize).","-а → feminine (female person).","Feminine in -ь.","-а but MASCULINE: it is a male person.","-й → masculine.","Masculine in -ь (contrast with ночь, f).","Masculine in -ь.","-я but MASCULINE: male person.","After г never write ы → и. \"друзья\" is the plural of друг.","Neuter -о → -а with the stress shifted.","Irregular plural with the suffix -овь-.","INVARIABLE foreign word.","Irregular plural in -ья.","After д ы is possible, but -я → -и.","Irregular: ё and stress on the root.","After к → и. Final stress.","Irregular with the suffix -ер-.","-мя → -мена.","Person → animate.","Animal → animate.","⚠️ It means \"animal\" but is grammatically INANIMATE.","Real insect (fly) → animate.","Object → inanimate.","Plant → inanimate.","People → animate.","⚠️ It means \"insect\" but is grammatically INANIMATE.","Real insect (beetle) → animate.","Concept/object → inanimate.","Object/place → inanimate.","Animal → animate (even if it is also a \"computer mouse\").","-я → -и.","-мя → -мена, final stress.","Irregular: stressed -а, not -ы.","After ч → и. \"врачей\" is acc/gen plural.","Consonant + ы.","After к → и. \"кошек\" is gen/acc plural.","Irregular with -ер-.","Irregular. \"друзей\" is gen/acc plural.","Regular with -ы.","-й → -и.","-а → -ы.","After к → и, stress on the root.","-ия → -ии.","-о → -а.","Masculine -ь → stressed -и.","After ш → и (never ы).","-а → -ы after ц (here it does, the и rule is after г к х ж ч ш щ).","INVARIABLE foreign word.","Irregular: stressed -а.","друг is masculine singular → он.","платье is NEUTER → оно.","\"учусь\" is 1st person singular → я.","\"работаешь\" is 2nd person singular → ты.","Formal address (name+patronymic) → вы.","\"работаем\" is 1st plural → мы.","дети is plural → они.","тетрадь is FEMININE in -ь → она.","платье is neuter → моё.","квартира feminine → наша.","его/её/их are ALWAYS invariable.","их invariable, no initial н- (there is no preposition).","упражнение neuter → твоё.","отчество neuter → ваше.","парк masculine → мой.","дети plural → твои.","книга feminine → наша.","его invariable, it does not change with gender.","их invariable. Without a preposition → without н-.","газета feminine → ваша.","ручка feminine → твоя.","его invariable.","вино neuter → наше.","её invariable even in the plural.","работа feminine → ваша.","их invariable.","школа feminine → моя.","трамвай masculine → наш (unstressed).","зеркало neuter → твоё.","семья feminine singular.","дом masculine singular.","тексты plural.","дети plural (not singular!).","блюдо neuter.","студент masculine.","джинсы always plural.","машина feminine.","женщина feminine.","озеро neuter.","гитара feminine.","⚠️ мужчина ends in -а but is MASCULINE.","перчатки plural.","пиво neuter.","диалоги plural.","журналист masculine.","девушка feminine.","дерево neuter.","переводчики plural.","собака feminine.","язык masculine.","Антон is a person → Кто?","книга is a thing → Что? (not Какая, because we ask about the subject).","город masculine → Какой?","улица feminine → Какая?","Музыкант is a person → Кто?","озеро neuter → Какое?","книги plural → Какие?","Телевизор is inanimate → Что?","словарь is MASCULINE in -ь → мой.","пианино is INVARIABLE.","кухня is feminine → наша.","дверь is FEMININE in -ь → новая.","After г never ы → и.","имя is NEUTER (-мя) → твоё.","The plural of мать is матери (with -ер-).","ночь is FEMININE in -ь → эта.","профессия is feminine SINGULAR → какая.","дедушка is MASCULINE even though it ends in -а.","завод masculine.","книга feminine.","море neuter.","пальто neuter (the noun is invariable, not the adjective).","блюда plural.","фильм masculine.","песня feminine.","люди plural.","шапка feminine, ой→ая with shifted stress.","вино neuter.","сапоги plural.","окно neuter.","кошка feminine.","дети plural.","парк masculine.","дни plural.","урок masculine.","ночь FEMININE in -ь.","слова plural.","страна feminine.","студенты plural.","сын masculine.","салаты plural.","еда feminine.","печенье neuter.","юбка feminine.","улицы plural.","лицо neuter.","мальчик masculine.","братья plural.","дом masculine.","магазины plural.","скрипка feminine.","деревня feminine → all feminine.","друг masculine → all masculine.","театр masculine.","упражнение neuter.","его is invariable, but the adjective agrees with история (f).","её invariable; песня feminine → русская.","их invariable; урок masculine → длинный.","Place (Где?) with в → consonant + е.","Place → -е. \"парку\" is dative.","-й → -е (музе-е, double е).","Masculine city → -е.","Place → -е.","⚠️ After ж write е, never unstressed о.","Masculine -ь → stressed -е.","Surface with на → -е.","-а → -е.","⚠️ After ц write е, not ы.","⚠️ -ия → -ии (not -ие!). Trap no. 1.","Neuter -е → -е (no change).","-я → -е.","-а → -е with shifted stress.","⚠️ -ие → -ии.","рынок always with на: на рынке.","ресторан = enclosed space → в.","Surface → на.","⚠️ Fixed exception: ALWAYS на заводе.","деревня → в.","парк → в.","⚠️ Fixed exception: ALWAYS на улице.","⚠️ Fixed exception: ALWAYS на площади.","посольство → в.","⚠️ Fixed exception: ALWAYS на почте.","Month with в → prepositional -е (masculine -ь).","-ь → stressed -е.","-ь → -е.","Consonant + е.","⚠️ -й → -е with stress on the root: мае.","Consonant + е, stress on марте.","Consonant + е. \"об\" because it starts with a vowel.","-ие → -ии.","⚠️ Feminine in -ь → -и (not -е).","⚠️ г→з in the root: друге.","⚠️ г→з: книге.","⚠️ в + place (Где?) → 2nd prepositional in -у. \"о лесе\" would indeed be -е.","в + place → шкафу. But: о шкафе.","дочь is irregular: дочери in prep/dat/gen.","площадь is FEMININE in -ь → -и.","в + place → углу. But: об угле.","словарь is MASCULINE → -е (not -и).","мать is irregular: матери.","на + surface → полу. But: о поле (about the field).","в + place → саду. But: о саде.","Transport (На чём?) → prepositional -е.","-й → -е.","Musical instrument → PREPOSITIONAL with на.","Transport → -е.","Instrument → -е.","⚠️ метро is INVARIABLE.","⚠️ пианино is INVARIABLE.","⚠️ Fixed stress: поезде (not поезде).","Prepositional of она = ней (with о there is already a preposition).","Prepositional of я = мне. \"обо\" is required before мне.","Prepositional of ты = тебе.","Prepositional of они = них (after a preposition).","Prepositional of он = нём (with н- after a preposition).","Prepositional of мы = нас.","Prepositional = тебе.","Prepositional of вы = вас.","ней after a preposition.","них after a preposition.","Plural from the SINGULAR nominative: город + ах.","страна + ах, the stress shifts: странах.","-я → -ях, final stress.","Base consonant + ах.","+ ах.","Masculine -ь → -ях.","⚠️ Irregular: keeps the -овь- of the plural.","-а → -ах.","Feminine -ь → -ях.","⚠️ Irregular: друзья → друзьях.","+ ах, stress on окнах.","+ ах, stress on зимах.","+ ах, final stress.","⚠️ In the PLURAL it is regular: лесах (the -у is only singular).","-я → -ях.","Place in the plural → -ах.","Topic in the plural → -ах.","⚠️ -ь → -ях: писателях.","⚠️ Irregular: братья → братьях.","⚠️ After к → ах, and stress on внуках.","-ях → -я (feminine).","-ях → -ь (masculine).","You drop -ах.","You drop -ах → -а.","Feminine in -ь → -ях.","Neuter -о → -ах.","-ях → -я.","⚠️ Irregular: матерях comes from мать.","⚠️ людях is the plural of ЧЕЛОВЕК, not of \"люди\".","⚠️ Irregular: дочерях comes from дочь.","Feminine -ь → -ах (not -ях).","⚠️ Irregular: сёстры → сёстрах, from сестра.","Neuter -е → -ях.","⚠️ -ие → -иях in the plural.","Topic with о → О чём?","Transport → На чём?","Place with в → Где?","Musical instrument → На чём?","Month → Когда?","⚠️ родители are PEOPLE → О ком? (not О чём?)","Topic (although \"работа\" is also a place, here о → topic).","Prepositional of я.","Masculine/neuter → моём.","Masculine → нашем.","⚠️ его is ALWAYS invariable.","After a preposition → нём.","Feminine → вашей.","⚠️ её possessive is ALWAYS invariable.","Plural → наших.","Feminine → моей.","Prepositional of ты.","⚠️ их is ALWAYS invariable.","Neuter → моём (same as masculine).","Plural → твоих.","Neuter → вашем.","Plural → моих.","After a preposition → них.","Feminine → твоей.","Prepositional of вы.","Neuter → твоём.","After a preposition → ней.","город masculine singular → моём + -е.","дом masculine → твоём + -е.","Masculine → нашем + -е.","⚠️ их is invariable, it does NOT take н- (only the personal ones take it).","её invariable.","⚠️ The possessive DOES decline; пианино does NOT.","⚠️ дедушка is MASCULINE → нашем, although the noun takes -е.","театр masculine → вашем.","Transport → prepositional, not instrumental.","страна feminine → нашей + -е.","Feminine → моей + -е.","Feminine transport → prepositional.","его invariable + скрипке.","Feminine → -е (сумке, г→з).","⚠️ мать irregular → матери; их invariable.","Feminine → вашей + -е.","его invariable + деревне.","Prepositional plural → наших + -ах.","Plural → моих + -ах.","Plural → твоих + -ях.","его invariable + -ах.","Plural → наших + -ах.","⚠️ братья → братьях (irregular).","Plural → ваших + -ах.","их invariable (without н-) + словах.","⚠️ дети → детях (irregular).","Feminine -а → -у. Direct object: Что?","Masc. inanimate: Accusative = Nominative.","Feminine -а → -у.","Neuter -ие: Accusative = Nominative.","Neuter -о: Accusative = Nominative.","Masc. animate: cons.+а (like the genitive).","Masc. animate: cons.+я.","Masc. animate: cons.+а. ⚠️ г→з in the root.","Masc. animate -ь → я.","Masc. in -а (like fem.): -у.","Masc. animate: cons.+а.","Masc. animate -я → ю.","Masc. animate: cons.+а. ⚠️ ж→ж.","Movement (Куда?) + на → accusative -у.","Movement → accusative -у.","Masc. inanimate: Acc = Nom.","Feminine -а → -у, final stress.","-ия → -ию (trap: not -ие).","Feminine -я → -ю.","Feminine -а → -у. After ц → у (not ы).","Neuter: Acc = Nom.","Day of the week → accusative (Когда?). -а → -у.","⚠️ во + vowel. Acc = Nom.","Sport (Во что?) → Acc = Nom.","Neuter -е: Acc = Nom.","Only plural (выходные) → Acc = Nom.","Day → accusative -у.","Only plural → Acc = Nom.","Movement → Куда?","Sports/games → Во что?","Inanimate direct object → Что?","Day → Когда?","Animate direct object → Кого?","Name → Как зовут?","Personal pronoun: ты → тебя (like the genitive).","Personal pronoun: мы → нас.","Personal pronoun: он → его.","Personal pronoun: вы → вас.","Personal pronoun: они → их.","Personal pronoun: я → меня.","Personal pronoun: она → её.","Personal pronoun: ты → тебя.","Masc. inanimate plural: Acc = Nom.","Masc. animate plural: +ов.","Fem. animate plural: drop -а.","Neuter inanimate plural: Acc = Nom.","Masc. inanimate plural in -и: Acc = Nom.","Fem. animate plural: drop -а (nothing to insert).","Fem. animate: drop -а → a consonant cluster remains → insert -е- after ш.","Irregular: мать → матери → матерей.","Irregular: брат → братья → братьев.","Fem.-like animate: drop -а → insert -е-.","Masc. animate regular: +ов.","Irregular: дочь → дочери → дочерей.","Masc. in -ч: plural -ей (not -ов).","Fem. animate: drop -а → insert -о- (no ш/ж/ч/щ).","Fem. animate: drop -а → insert -е- after ш.","Irregular: сын → сыновья → сыновей.","Irregular: друг → друзья → друзей.","Irregular: ребёнок → дети → детей.","Fem. animate: drop -а → insert -о-.","Irregular: человек → люди → людей.","Masc. animate -ь → -ей.","Fem. animate: drop -а → insert -е- after ч.","Masc. animate singular: +а.","Masc. animate plural -ь → -ей.","Fem. animate plural: insert -е- after ш.","Movement → -у.","Only plural (inanimate): Acc = Nom.","Masc. animate singular -ь → -я.","Masc. animate in -а: plural like fem. → insert -е-.","Fem. -ия → -ию.","Sport (masc. inanim.): Acc = Nom.","Day → -у.","Masc. animate: +а.","Irregular: друзья → друзей.","Fem. -а → -у.","Irregular: братья → братьев.","Masc. in -ч: plural -ей.","Fem. animate plural: insert -о-.","Masc. animate: мой → моего + брат → брата.","Masc. inanimate: Acc = Nom (no change).","Fem.: моя → мою + сестра → сестру.","Inanimate plural: Acc = Nom.","Animate plural: мои → моих + -ов.","Masc. animate: мой → моего.","Masc. animate in -а: мой → моего + дедушку.","Fem.: моя → мою + -у.","Animate plural irregular: мои → моих + друзей.","Masc. animate: твой → твоего.","Animate plural fem.: твои → твоих + подруг.","Fem.: твоя → твою + -у.","Animate plural: твои → твоих.","Fem.: -ая → -ую.","Masc. animate in -я: твой → твоего + дядю.","Fem. animate plural: твои → твоих + -ок.","Masc. animate -ь: твой → твоего + -я.","Masc. animate: наш → нашего + -а.","Fem.: наша → нашу + -у.","Animate plural irregular: наши → наших + сыновей.","Fem. in -ь: наша → нашу + обувь (no change).","Animate plural irregular: наши → наших + детей.","Masc. animate: ваш → вашего + -а.","Fem. -ия: ваша → вашу + -ию.","Masc. inanimate -ь: Acc = Nom.","Animate plural irregular: ваши → ваших + дочерей.","Masc. animate -ч: ваш → вашего + врача (stressed).","Fem.: ваша → вашу + -у.","его invariable + fem. -я → -ю.","их invariable + masc. inanim: Acc = Nom.","её invariable + irregular animate plural: друзей.","его invariable + fem. -а → -у.","её invariable + animate plural: +ов.","их invariable + animate plural: -ей.","её invariable + fem. -а → -у.","Fem. in -ь: наша → нашу + мебель.","его invariable + masc. animate: +а.","Masc. animate in -а: possessive моего + дедушку (not дедушка). ⚠️ \"зовут\" requires the accusative.","Fem. in -ь: accusative = nominative (обувь). \"-ью\" is instrumental.","Fem. animate plural: drop -а → insert -е- after ч.","Masc. animate: твой → твоего (not твою, which is fem.).","Neut. -е: Acc = Nom (воскресенье). \"-ью\" doesn't exist.","Sports: играть В + accusative (not на).","Irregular: сын → сыновья → сыновей (accusative plural).","Fem.: моё (neut.) → мою (fem. accusative).","Before voiceless consonant clusters: во вторник (not в).","Irregular fem. in -ь: accusative = nominative (дочь).","Masc.: cons.+у. Indirect object: Кому?","Masc.: cons.+у.","Fem. -а → -е. ⚠️ After ш → е (not ы).","Fem. -а → -е. After г → е (not ы).","Fem. -а → -е (the stress shifts).","Fem. -я → -е.","Masc.: cons.+у. по + dative (Где?).","Masc. -ч: +у. к + dative (Куда?).","Fem. -ия → -ии (trap: not -ие).","Fem. -ь → -и.","Masc.: cons.+у. ⚠️ г→з in the root.","Fem. -а → -е.","Masc.: +у. The person liked goes in the dative.","Masc. -ь → -ю.","Masc.: +у.","Fem. -а → -е. ⚠️ Plural \"нравятся\".","словарь (m) → нужен (masc.).","футболка (f) → нужна (fem.).","клиенты (pl) → нужны (plural).","пальто (n) → нужно (neut.).","лекарства (pl) → нужны.","шапка (f) → нужна.","компьютер (m) → нужен.","билеты (pl) → нужны.","платье (n) → нужно.","машина (f) → нужна.","Irregular: мать → матери → матерям.","Fem. -а → -ам.","Masc.: +ам.","Irregular: друг → друзья → друзьям.","Masc. -ь → -ям.","Irregular: брат → братья → братьям.","Irregular: человек → люди → людям.","Fem. -я → -ям, final stress.","Irregular: ребёнок → дети → детям.","Fem. -я → -ям.","Neut. -о → -ам.","Irregular: дети → детям (dative plural).","ты → тебе (dative).","я → мне (dative).","вы → вам (dative).","ты → тебе. к + dative.","она → ей (dative).","мы → нам (dative).","он → ему (dative).","она → ей (without a preposition).","они → им (without a preposition).","вы → вам.","The person goes in the dative: Бабушке + нравится + infinitive.","Masc.: отец → отцу (irregular).","Irregular: мать → матери. Plural: нравятся.","Irregular: дочь → дочери.","Fem. -а → -е (after ш).","Masc. in -я → -е. Plural: нравятся.","Masc.: +у. Plural: нравятся.","Distributive movement: по + dative plural.","Going to see a person: к + dative.","Fixed phrase: по профессии.","Communication: по телефону.","Fixed phrase: по национальности.","Through the TV: по + dative.","Masc./neut.: моему.","Masc./neut.: нашему.","⚠️ 3rd-person possessive: ALWAYS invariable.","он → ему (without a preposition).","Fem.: ваша → вашей.","⚠️ Possessive: ALWAYS invariable.","Plural: наши → нашим.","Fem.: моя → моей.","ты → тебе.","Masc.: мой → моему + друг → другу.","Plural: мои → моим + -ам.","Fem.: моя → моей + -е.","Masc. in -а: моему (not моей) + дедушке.","Irregular plural: мои → моим + сыновьям.","Irregular fem.: моя → моей + дочери.","Masc.: мой → моему + саду.","Fem.: моя → моей + фирме.","Irregular plural: мои → моим + друзьям.","Fem.: твоя → твоей + бабушке.","Masc.: твой → твоему + -у.","Fem. plural: твои → твоим + -ам.","Plural: твои → твоим + -ам.","Fem.: твоя → твоей + жене.","Fem.: твоя → твоей + улице.","Neut. -ие: твой → твоему + зданию.","Fem.: наша → нашей + собаке.","Fem. plural: наши → нашим + -ам.","Plural: наши → нашим + -ам.","Masc.: наш → нашему + -у.","Fem.: наша → нашей + деревне.","Masc. -ь: наш → нашему + -ю.","Neut.: наш → нашему + вину.","Masc. in -я: наш → нашему (not нашей) + дяде.","Irregular fem.: наша → нашей + матери.","Fem.: ваша → вашей + стране.","Masc.: ваш → вашему + -у.","Plural: ваши → вашим + -ям.","Fem.: ваша → вашей + внучке.","Masc. -ч: ваш → вашему + врачу.","Fem.: ваша → вашей + машине.","Plural: ваши → вашим + -ам.","Fem.: ваша → вашей + девочке.","Irregular fem. plural: ваши → вашим + дочерям.","Indirect object → Кому?","The liked thing is the subject → Что?","Age → Сколько лет + dative?","Place (without movement) → Где?","Liked person → Кому?","Movement to see a person → Куда?","Needed thing → Что?","Fixed phrase: по профессии (not \"па\").","Dative: сестра → сестре (not accusative \"сестру\").","Singular \"чай\" → нравится (not plural).","Masc. in -я: дядя → дяде (dative).","машина (f) → нужна (not нужен).","Going to see a person: к + dative (not по).","Age question: Сколько лет (not \"во сколько\").","Fem. -ь → -и (not -е).","зеркало (n) → нужно (not нужна).","нравиться requires the nominative (not the accusative): зима.","Masc.: cons.+ом. с + instrumental = company.","Neut. -о: +ом (fixed stress).","Fem. -а → -ой.","Fem. -а → -ой. ⚠️ After ш → ой (not ом).","Neut. -е → -ем.","Masc.: cons.+ом.","Masc. -ь → -ем.","Fem. -а → -ой (the stress shifts).","Masc. in -а: -ой (like fem.).","Masc. -я → -ей.","Fem. -а → -ой. WITHOUT a preposition (instrument).","Masc. -ш: +ом (final stress).","Fem. -а → -ой. WITHOUT a preposition (I use the spoon).","Neut. -о → -ом. Time: Когда?","Masc.: +ом. Time.","Fem. -ь → +ью. ⚠️ Irregular stress.","Masc. -ь → +ём (stress). Irregular.","Fem. -а → -ой. Season.","Neut. -о → -ом.","Fem. -ь → +ью.","Masc.: +ом. To be/profession.","Masc. -ч: +ом (final stress).","Masc. -ь → +ём (final stress).","Masc.: +ом.","Neut. -о → -ом. под = under.","Masc.: +ом. перед = in front of.","Masc. -ф: +ом. за = behind.","Fem. -а → -ой. рядом с = next to.","Fem. -ь → +ью. за = behind.","Fem. -я → -ей.","Irregular: мать → матерью + ью.","Masc.: +ом (final stress).","Irregular: дочь → дочери → дочерьми.","Masc. -щ: +ами (final stress).","Masc.: +ами.","Irregular: брат → братья → братьями.","Masc. -ь → -ями.","Irregular: друг → друзья → друзьями.","Masc. in -а: +ами.","Irregular: человек → люди → людьми.","Fem. -а → +ами.","Irregular: мать → матери → матерями.","Neut. -е → -ями.","Masc. in -я → -ями.","Irregular: сын → сыновья → сыновьями.","Fem. -я → -ями.","Masc. -щ: +ами.","Masc. -ш: +ами.","Irregular.","Irregular: дерево → деревья → деревьями.","Neut. -о → +ами.","ты → тобой (instrumental).","мы → нами.","он → им → ним (after a preposition).","она → ей → ней (after a preposition).","я → мной → мной (after \"со\"). ⚠️ Stress.","вы → вами.","они → ими → ними (after a preposition).","он → им (without a preposition).","они → ими (without a preposition).","Instrument (I use the pencil): WITHOUT a preposition.","Company (plays with the son): WITH с.","Instrument (I use the dictionary): WITHOUT a preposition.","Company: WITH с.","\"рядом с\" = fixed phrase.","Instrument: WITHOUT a preposition.","\"with milk\" = company/ingredients: WITH с.","\"in autumn\" = time: WITHOUT a preposition.","Profession: WITHOUT a preposition.","Instrument → Чем?","Time → Когда?","Company → С кем?","Place → Где?","Company → С чем?","Profession → Кем?","Fem.: моя → моей + подругой.","Fem.: моя → моей + ручкой. ⚠️ Instrument WITHOUT с.","Irregular fem. plural: мои → моими + дочерьми.","Fem. -ь: моя → моей + кроватью.","Irregular masc.: мой → моим + отцом.","Masc.: мой → моим + домом.","Plural: мои → моими + карандашами. ⚠️ WITHOUT с (instrument).","Masc.: мой → моим + братом.","Fem.: моя → моей + фирмой.","Masc.: мой → моим + концертом.","Irregular fem.: твоя → твоей + матерью.","Fem.: твоя → твоей + вилкой. ⚠️ WITHOUT с (instrument).","Masc.: твой → твоим + магазином.","Irregular plural: твои → твоими + друзьями.","Neut.: твоё → твоим + креслом.","Masc. -ь: твой → твоим + спектаклем.","Irregular plural: твои → твоими + сыновьями.","Fem.: твоя → твоей + собакой.","Masc.: твой → твоим + соседом.","Fem. -а: твоя → твоей + сестрой.","Masc.: наш → нашим + городом.","Plural: наши → нашими + партнёрами.","Masc. -ь: наш → нашим + преподавателем.","Masc.: наш → нашим + соусом.","Masc.: наш → нашим + холодильником.","Irregular plural: наши → нашими + детьми.","Fem.: наша → нашей + выставкой.","Neut.: наше → нашим + зеркалом.","Plural: наши → нашими + инструментами. ⚠️ WITHOUT с (instrument).","Masc. in -я: наш → нашим + дядей.","Masc. in -а: ваш → вашим + дедушкой.","Masc.: ваш → вашим + гидом.","Fem.: ваша → вашей + картиной.","Masc. -ь: ваш → вашим + секретарём.","Plural: ваши → вашими + мотоциклами.","Irregular fem.: ваша → вашей + дочерью.","Fem.: ваша → вашей + газетой.","Fem. plural: ваши → вашими + ручками. ⚠️ WITHOUT с (instrument).","Masc.: ваш → вашим + племянником.","Plural: ваши → вашими + переводчиками.","его invariable + Masc. -ч: врачом.","Time: both in the instrumental. день → днём, ночь → ночью.","её invariable + Fem. -а → -ой.","их invariable + plural +ами.","Time: both in the instrumental.","вы → вами (instrumental).","её invariable + irregular masc.: отцом.","Masc.: твой → твоим + велосипедом.","их invariable + irregular fem. plural: матерями.","Possession: masc. cons.+а. Question: Чья это машина?","Masc. -ь → я. Question: Чья это ручка?","Fem. -а → ы (final stress). Question: Чей это дом?","Masc.: +а. Question: Чей это велосипед?","Masc. -ь → я. Question: Чьи это документы?","Masc. in -я → и. Question: Чей это ресторан?","Masc. in -а → и. Question: Чьи это часы?","Irregular: мать → матери. Question: Чьё это платье?","Masc.: +а. Question: Чья это картина?","Masc.: +а. Question: Чья это библиотека?","Fem. -а → ы. Question: Чьё это зеркало?","Irregular: дочь → дочери. Question: Чьи это сапоги?","Fem. -а → и. After ч → и.","Masc.: +а.","Fem. -а → ы.","Masc. -й → я.","Masc. -ь → я.","Neut. -е → я.","Fem. -ь → и.","Neut. -о → а (final stress).","Fem. -а → и. After ш → и.","Fem. -а → ы (final stress).","Neut. -о → а.","Num. in 2,3,4 → gen. SINGULAR.","Masc.: cons.+а.","Num. ending in 5-9, 0 → gen. PLURAL.","Fem. -а → и.","Masc. plural: +ов.","Num. ending in 2 → gen. singular.","Fem. -а → ∅ (gen. pl.).","Masc.: +а (gen. sg. after 3).","Masc.: +а (gen. sg. after 2).","Num. ending in 2 → gen. sg. ⚠️ Irregular stress.","Fem. -я → и (gen. sg. after 4).","Fem. -а → ∅ (gen. pl. after 5).","Num. ending in 1 → NOMINATIVE.","Fem. -а → и (gen. sg. after 3).","Fem. -я → и.","Masc.: +а (gen. sg.).","Fem. -ь → и (gen. sg. after 2).","Neut. -о → а (gen. sg.).","Neut. -о → ∅ (irregular gen. pl.).","Masc. -ж: +а (gen. sg.).","Fem. -а → и (gen. sg.).","Masc. -ш: +а (gen. sg.).","Fem. -ь → и (gen. sg.).","Masc. -ь → я (gen. sg.).","Fem. -а → ∅ (gen. pl.). ⚠️ Double мм.","Fem. -а → ы (gen. sg.).","3rd person + preposition: его → него.","я → меня.","3rd person + preposition: её → неё.","3rd person + preposition: их → них. ⚠️ But here without \"у\".","ты → тебя.","After нет: she → её (genitive).","мы → нас.","вы → вас.","After нет: he → его.","3rd person + preposition: их → них.","After не было: ты → тебя.","After \"много\": he → его.","Masc. plural -ь → -ей.","Fem. -ия → -ии.","Fem. -а → и (gen. sg.) + Fem. -ь → и.","Fem. -а → и + Masc. plural +ов.","Fem. -а → и (both).","Masc. ending in -а → и + Irregular: время → времени.","Fem. -а → и + Fem. plural: insert -е- after ш.","Fem. -а → и + Fem. plural -ь → -ей.","Masc. ending in -а → и + Fem. plural: ∅.","Agrees with \"собака\" (f) → Чья?","For whom → Для кого?","Quantity → Сколько?","Agrees with \"компьютер\" (m) → Чей?","Absence → Чего?","Agrees with \"зеркало\" (n) → Чьё?","Absence (animate masculine plural) → Чего?","Agrees with \"туфли\" (pl) → Чьи?","Fem. -а → и. Сколько + gen.","Fem. plural -ы → ∅ (gen. pl.).","Irregular: деньги → денег.","Fem. plural -ы → ∅ (gen. pl.). After ц.","Irregular: люди → людей.","Masc. -ч: plural -ей.","Plural: твои → твоих + Masc. plural +ов.","Masc.: наш → нашего + города.","Neut.: моё → моего + дерева.","Masc. irregular: твой → твоего + мужа.","его invariable + irregular plural: друзей.","Fem. plural: наши → наших + соседок.","Masc.: ваш → вашего + адреса.","Fem.: моя → моей + жены.","Plural: наши → наших + +ов.","Masc. -ь: ваш → вашего + -я.","его invariable + Fem. -я → и.","Masc. plural -ь: наши → наших + секретарей.","Irregular plural: мои → моих + детей.","его invariable + Masc. -ь → я.","Masc. irregular: наш → нашего + отца.","Masc. -ь: ваш → вашего + словаря.","Fem. plural: мои → моих + книг.","Masc. plural: твои → твоих + +ов.","Masc.: твой → твоего + телефона.","их invariable + Masc.: +а.","его invariable + Masc. plural +ов.","Masc. -ч: наш → нашего + врача.","Masc. plural: ваши → ваших + +ов.","\"У\" + gen + \"нет\" + gen.","Сколько + gen.pl + у + gen.","\"У\" + gen.pl + \"есть\" + \"много\" + gen.pl.","Сколько + gen.pl + gen.sg (substance).","Possession: \"of\" = genitive.","After 2 → gen. SINGULAR: сына (not plural).","After preposition \"у\": их → них.","Fem. -ь → -и (genitive). \"соля\" doesn't exist.","\"часы\" is only plural → Чьи? (not Чей).","Fem. animate plural: drop -а → insert -е- after ш.","\"дедушка\" is MASCULINE → моего (not моей).","Masc. -ч: plural -ей (not -ов).","After 1 (implied) → nominative. If it is \"a friend\" → подруга.","Fem. -а → -и (genitive). After к → и (not ы).","After 7 → gen. PLURAL: аптек (not singular аптеки).","Instrumental with a preposition: он → им → ним.","Accusative: мы → нас.","Accusative: они → их (without a preposition).","Dative (age): она → ей.","Instrumental with a preposition: я → мной → мной (stress).","Accusative (зовут): вы → вас.","Dative (age): ты → тебе.","Prepositional with a preposition: он → нём.","Accusative: вы → вас.","Genitive with a preposition: его → него.","Dative (age): они → им.","Genitive with a preposition: вы → вас.","Dative: я → мне.","Accusative (зовут): она → её.","Instrumental with a preposition: мы → нами.","Prepositional: ты → тебе.","Instrumental WITHOUT a preposition: он → им.","Genitive with a preposition: мы → нас.","Instrumental with a preposition: вы → вами.","Dative (нравится): ты → тебе.","Dative (нужен): он → ему.","Prepositional with \"обо\": я → мне.","Genitive (около): Fem. -а → и.","Accusative: Fem. -а → у.","Prepositional: Masc. cons.+е.","Dative (нравится): Fem. -а → е.","Accusative (day): -а → у.","Prepositional: Fem. -я → е.","Accusative: Masc. inanimate = Nom.","Dative: Irregular дочь → дочери.","Instrumental: Masc. +ом.","Dative (к): Fem. -а → е.","Prepositional (transport): -й → е.","Accusative: Masc. animate +а.","Genitive (у): Masc. -ь → я.","Dative: Irregular мать → матери.","Prepositional: Fem. -ия → -ии.","Dative (по): Masc. +у.","Genitive (для): Masc. +а.","Accusative (movement): -а → у.","Instrumental (с): Fem. -а → ой.","Genitive (без): Masc. -ь → я.","Genitive (нет): Fem. -а → и.","Instrumental (time): Neut. +ом.","Instrumental (instrument): Fem. -а → ой. WITHOUT a preposition.","Instrumental (быть): Masc. -ь → ем.","Irregular dative plural: дети → детям.","Prepositional plural: +ах.","Genitive plural: +ов.","Instrumental plural: +ами.","Genitive plural: Fem. -ы → ∅.","Irregular genitive plural: братья → братьев.","Dative plural: Fem. -а → ам.","Irregular prepositional plural: люди → людях.","Dative plural: Masc. -ь → ям.","Accusative plural inanimate = Nom.","Genitive plural: Fem. animate → insert -е- after ш.","Irregular dative plural: матери → матерям.","Prepositional plural: Fem. -и → ах.","Prepositional plural: Neut. -ия → иях.","Irregular genitive plural: друзья → друзей.","Dative plural: Masc. -ч → +ам (final stress).","Prepositional plural: Fem. -ы → ах.","Genitive plural: Neut. -а → ∅.","Genitive plural (у): +ов.","Instrumental plural (перед): +ами.","Dative plural: +ам.","Genitive plural (сколько): Fem. -ы → ∅.","Irregular animate accusative plural: моих + друзей.","Genitive: твой → твоего + брата.","Accusative animate: ваш → вашего + дедушку.","Genitive: его invariable + матери (irregular).","Prepositional plural: их invariable + ах.","Dative plural: нашим + ам.","Dative: ваш → вашему + врачу.","Prepositional: её invariable + деревне.","Genitive: твоя → твоей + ручки.","Genitive: мой → моего + компьютера.","Prepositional: наша → нашей + улице.","Dative (age): её invariable + дочери (irregular).","Instrumental: наш → нашим + ем.","Genitive plural: ваших + книг.","Irregular dative plural: её invariable + сыновьям.","Accusative (зовут): мой → моего + мужа.","Instrumental: твоя → твоей + сестрой.","Instrumental: ваш → вашим + столом.","Dative: наш → нашему + городу.","Prepositional: его invariable + квартире.","Accusative plural animate: её invariable + подруг.","Dative plural: вашим + ам.","Instrumental (instrument): моя → моей + ложкой. WITHOUT a preposition.","Genitive: ваш → вашего + экономиста.","Masc. cons.+е. Place (Где?).","Masc. cons.+е.","Masc. cons.+е. ⚠️ After к → е (not ы).","Fem. -а → -е. Exception: ALWAYS на улице.","Masc. -ж: +е (not unstressed о).","Fem. -а → -е. After ц → е.","Enclosed space → в.","Fixed exception: ALWAYS на заводе.","деревня → в деревне.","Fixed exception: ALWAYS на улице.","Fixed exception: ALWAYS на площади.","Building → в.","Fixed exception: ALWAYS на почте.","в + place (Где?) → 2nd prepositional -у. \"о лесе\" would be -е.","о + topic (О чём?) → normal -е. Only в/на + place uses -у.","в + place → -у.","Irregular: мать → матери (prep/dat/gen).","в + place → углу.","Masc. -ь → -е (not -и).","о + topic → normal -е (not -у).","Neut. -ие → -ии.","Fem. -а → -е. о + topic.","Masc. cons.+е. \"об\" before a vowel.","Fem. -ия → -ии (trap).","Masc. -й → -е (double е).","Irregular: мать → матери.","Masc. -й → -е. Transport.","Masc. -ь → -е. Month.","Musical instrument → prep. with на.","Clothes → prep. with в.","Masc. -й → -е (stress on the root: мае).","Clothes → prep.","Masc. -ь → -е. Transport.","⚠️ такси is INVARIABLE.","Topic → О чём?","Instrument → На чём?","Clothes → В чём?","Transport/game → На чём?","Topic person → О ком?","Prep. with prep.: он → нём.","Prep. with \"обо\": я → мне.","Prep. with prep.: они → них.","Prep. with prep.: она → ней.","Prep. with prep.: оно → нём.","Prep.: мы → нас.","Prep.: вы → вас.","Prep.: ты → тебе.","Masc. plural -ь → -ях.","Fem. plural -и → -ах.","Masc. plural +ах (final stress).","Masc. plural +ах.","Fem. plural +ах.","Masc. plural -й → -ях.","Neut. plural -ия → -иях.","Fem. plural -ь → -ях.","Month → When?","Time → When?","Invariable transport → На чём?","Topic person/animal → О ком?","Invariable clothes → В чём?","Fem.: моя → моей + квартире.","Masc.: наш → нашем + этаже. ⚠️ Stress on этаже.","Neut. -ие: нашем + предложении.","Neut.: моё → моём + платье.","его invariable + гитаре.","их invariable + жизни (Fem. -ь → -и).","Fem.: твоя → твоей + машине.","её invariable + сестре.","Fem.: ваша → вашей + скрипке.","Masc. -ф: твой → твоём + шкафу (2nd prep. -у).","Plural: ваши → ваших + магазинах.","Irregular plural: моих + братьях.","⚠️ пианино invariable: only the possessive changes.","Plural: твои → твоих + туфлях.","их invariable + самолётах.","Plural: наших + блюдах.","его invariable + irregular plural: сыновьях.","её invariable + уроках.","их invariable + пациентах.","Plural: ваших + газетах.","Neut.: это → этом + платье.","Fem.: эта → этой + гитаре.","Fem.: эта → этой + неделе.","Fem.: эта → этой + деревне.","Masc.: этот → этом + мосту (2nd prep.).","Plural: эти → этих + актёрах.","Neut. -ие: этом + путешествии.","Fem.: эта → этой + одежде.","Plural: эти → этих + вертолётах.","Masc.: этот → этом + году (2nd prep.).","Masc.: ый→ом, cons.+е.","Masc. -ий: ий→ем (after ш/ж/ч/щ), cons.+е.","Plural: ые→ых + ах.","Masc.: ый→ом + е.","Fem.: ая→ой + е.","⚠️ Neut. invariable: adjective ый→ом, пальто doesn't change.","Masc. -ий: ий→ем + е.","Plural: ие→их + ях.","Transport: на + prep. Fem. ая→ой.","Place: на + prep. Masc. ый→ом + е. Exception: на заводе.","Topic: о + prep. Masc. ый→ом + е.","Time: в + prep. Masc. ый→ом + году (2nd prep.).","Instrumental: на + prep. Plural ие→их + ах.","Masc. ый→ом + е.","Masc. ий→ем (after ш/ж/ч/щ) + е.","Masc. cons.+е; Masc. ий→ем + е.","Fem. ая→ой + е.","Fem. ая→ой + -ии (trap).","Fem. -ия→-ии; irregular plurals -ьях, -ях, -ах.","Masc. ой→ом + е.","Fem. -а → -е. Instrumental.","Masc. ый→ом + е. Clothes.","Masc. cons.+е. Transport.","Fem. -а → -у. Direct object.","Fem. -ия → -ию (trap: not -ие).","Masc. inanimate: Acc = Nom. \"за\" + Acc.","Movement: Fem. -а → -у.","Day with consonant cluster: во вторник.","Movement to a place: в + Acc.","\"to pay for\" → за + Acc.","Movement to a country: в + Acc.","\"about\" (colloquial) → про + Acc.","Sport/game: в + Acc.","Day: в + Acc.","\"thanks for\" → за + Acc.","Movement to an event: на + Acc.","\"about\" → про + Acc.","Accusative (зовут): он → его.","\"про\" + prep.: она → её → неё.","Accusative: оно → его.","Accusative: они → их.","\"за\" + prep.: он → его → него.","Accusative (зовут): ты → тебя.","Accusative (зовут): я → меня.","\"на\" + prep. (movement): она → её → неё.","\"в\" + prep.: она → её → неё.","Accusative: я → меня.","Accusative without prep.: она → её.","Accusative: ты → тебя.","\"на\" + prep.: он → его → него.","\"про\" + prep.: он → его → него.","\"thanks for\" → За что?","\"about\" a person → Про кого?","Frequency → Как часто?","Duration → Как долго?","Game → Во что?","Day → Acc. -а → -у.","Neut.: каждое + утро (Acc = Nom).","Fem.: вся → всю + неделю.","Masc.: целый + час (Acc = Nom).","Fem.: каждая → каждую + минуту.","Masc.: целый + год (Acc = Nom).","Neut.: всё + время (Acc = Nom).","Neuter day: Acc = Nom.","Masc.: целый + месяц (Acc = Nom).","Masc. -й: plural -ей.","Fem. -ь: Acc = Nom (мать).","Masc.-like fem. -я: plural -ь (no -ей).","Fem. -а → -у (singular).","Masc. -ж: plural -ей.","Irregular: отец → отца.","Fem. -ь: Acc = Nom (обувь).","Masc. -ь: plural -ей.","Fem. plural inanimate: Acc = Nom.","Masc. -й: plural -ев.","Irregular: дети → детей.","Neut. plural inanimate: Acc = Nom.","Irregular: дочери → дочерей.","Masc. in -а (like fem. animate): drop -а.","Masc. animate: твой → твоего + брата.","Masc. animate: наш → нашего + переводчика.","Fem.: ваша → вашу + выставку.","Masc. animate: мой → моего + внука.","Fem.: наша → нашу + игру.","Fem. irregular -ь: Acc = Nom (дочь). её invariable.","Masc. animate: их invariable + племянника.","Masc. inanimate -ь: Acc = Nom. его invariable.","Masc. plural animate: наших + +ов.","Plural irregular: ваших + друзей.","Plural irregular: её + сыновей.","Fem. plural animate: моих + подруг.","Plural irregular: наших + детей.","Masc. plural animate: ваших + +ов.","Masc. plural animate: твоих + +ов.","Plural irregular: моих + братьев.","Masc. plural inanimate: Acc = Nom. его invariable.","Irregular: их + матерей.","Fem.: эта → эту + субботу.","Masc. animate: этот → этого + пилота.","Fem.: эта → эту + библиотеку.","Masc. animate: этот → этого + гида.","Plural animate irregular: этих + людей.","Fem.: эта → эту + одежду.","Masc. animate in -а: этот → этого + мужчину.","Fem.: эта → эту + игру.","Masc. animate: ый→ого + царя.","Fem.: яя→юю + -у.","Masc. animate: ый→ого + человека.","Masc. animate: ий→его + повара.","Fem.: ая→ую + я→ю.","Masc. animate: ый→ого + преступника.","Masc. animate: ый→ого + кота.","Fem.: ая→ую + -у.","Plural animate irregular: ые→ых + людей.","Plural animate: ые→ых + -ей.","Plural animate: ые→ых + +ов.","Fem. plural animate: ые→ых + девушек.","Masc. -ч: ые→ых + врачей.","Masc. -ь: ые→ых + писателей.","Plural irregular: ые→ых + братьев.","зовут + Acc. Masc. animate: ый→ого + друга.","Movement: Fem. ая→ую + -у.","про + Acc. Masc. animate: ый→ого.","Plural animate: ые→ых + +ов. Movement: на + Acc.","Sport: Acc = Nom. Frequency: Fem. ая→ую + -у.","Masc. animate: ый→ого + брата. зовут + Acc.","Days → Acc.","Plural: Acc = Nom. Masc. inanimate: Acc = Nom.","Plural animate irregular: ые→ых + друзей.","Sport: Acc = Nom.","Fem. -ая → -ую (movement).","Fem. -а→-у; -я→-ю; irregular: детей.","Fem. -а→-у; ая→ую.","Masc. inanimate: Acc = Nom. Fem. -а → -у.","Fem. -а → -е. Indirect object.","Fem. -а → -е. After г → е.","Liking → нравится (singular subject).","Prohibition → нельзя + infinitive.","\"очки\" (pl) → нужны (plural).","Emotional state → скучно.","Physical state → жарко.","\"ручка\" (f) → нужна.","Fixed phrase: по + dat.","Age: Сколько + dat + лет?","Masc.: cons.+у. по + dat.","Masc.: cons.+у. Age.","Masc. in -я → -е. к + dat.","Masc.: cons.+у. нужен + dat.","Fem. -а → -е. After ш → е.","Neut. -е → -ю.","Fem. -ы → -ам.","Fem. -и → -ам.","Fem. -и → -ам. Age.","Fem. -ы → -ам. по + days.","Irregular: друзья → друзьям.","Masc. -й → -ям.","Irregular: братья → братьям.","Irregular: дети → детям.","Fem. -и → -ям (final stress).","Irregular: люди → людям.","Masc.: +ам (final stress).","Irregular: матери → матерям.","Neut. plural: +ам (final stress).","Age → Сколько лет + dat?","Need → Кому?","Movement to see a person → Куда?","Fixed phrase: Кто по профессии?","Physical state → Кому?","Dative (age): я → мне.","Dative: он → ему.","Dative with prep.: он → ему → нему.","Dative: вы → вам.","Dative with prep.: они → им → ним.","Dative: мы → нам.","Dative: ты → тебе.","Dative: она → ей.","Dative (state): они → им.","Dative with prep.: она → ней.","Dative (age): вы → вам.","Dative (нельзя): мы → нам.","Dative: они → им.","Dative (можно): вы → вам.","Dative (нужны): я → мне.","Masc.: твой → твоему + сыну.","Masc. irregular: мой → моему + отцу.","Masc.: наш → нашему + городу.","Fem. irregular: его invariable + дочери.","Fem.: наша → нашей + семье.","Masc. -ь: их invariable + преподавателю.","Masc. in -а: мой → моему (not моей) + дедушке.","Fem.: ваша → вашей + квартире.","Masc. in -я: её invariable + дяде.","Fem.: твоя → твоей + собаке.","Masc. plural: нашим + ам.","Masc. plural: мои → моим + ам.","Masc. plural: их invariable + официантам.","Masc. plural: вашим + ам.","Plural irregular: её + сыновьям.","Fem. plural irregular: его + дочерям.","Fem. plural: твои → твоим + ам.","Fem. plural: нашим + ам.","Masc. plural: их invariable + магазинам (final stress).","Fem. plural: ым + улицам.","Fem.: ой + пациентке.","Masc.: ому + студенту.","Fem.: ой + дочери.","Masc.: ому + языку.","Masc.: ому + солдату.","Masc.: ому + ребёнку.","Fem.: ой + площади.","Masc. animate: ый→ому + писателю.","Fem.: ая→ой + улице.","Fem.: ая→ой + девочке.","Masc.: ый→ому + другу.","Masc.: ый→ому + медведю.","Masc.: ый→ому + инженеру.","Masc. -ий: ий→ему + собору.","Masc.: ый→ому + мосту.","Masc.: ый→ому + телефону.","Masc.: ый→ому + приятелю.","Masc.: этот → этому + проспекту.","Fem.: эта → этой + женщине.","Neut.: это → этому + озеру.","Neut. plural: эти → этим + зданиям.","Masc.: этот → этому + официанту.","Plural irregular: эти → этим + людям.","Masc.: этот → этому + слону.","Neut. -о: это → этому + посольству.","Masc.: этот → этому + юристу.","Masc. plural irregular: ые→ым + братьям.","Masc.: ый→ому + языку.","Masc.: ый→ому + попугаю.","Masc. plural: ые→ым + героям.","Masc.: ий→ему + учителю.","Masc. plural -ь: ые→ым + гостям.","Plural irregular: ые→ым + детям.","Fem. plural: ые→ым + аллеям.","Masc. plural: ые→ым + городам.","Masc. plural -й: ые→ым + музеям.","Age: dat + Сколько лет. Masc. ий→ему.","Dat plural irregular: ым + людям. нужна (f).","Dat plural: ам. по + dat. Fem. ая→ой.","нужно + dat. к + dat. Masc. ий→ему.","Dat plural irregular: ым + сыновьям. Subject in the plural: нравятся.","Masc. plural: +ам.","Dat plural: мои → моим + ам. Irregular: друзьям.","Masc.: ый→ому + магазину.","Fem.: ая→ой + подруге.","Dat plural: мои → моим + ям.","Masc. irregular: моему + отцу.","Dative without prep.: он → ему.","Fem. irregular: моя → моей + матери.","Fem. -а → -ой. WITHOUT a preposition.","Masc. -ь → -ем. WITH с (company).","Fem. -а → -ой. ⚠️ Instrumental WITHOUT с.","Neut. -е → -ем. WITH с (ingredient).","Masc. -ж: +ом. WITHOUT a preposition.","Neut. -о → -ом. WITH с.","Fem. -а → -ой. WITH с.","Masc. -ь → -ем. WITH с.","Fem. -ь → +ью. Season.","Irregular: дочь → дочерью + ью.","Neut. -о → -ом. под = under.","Fem. -ь → +ью. за = behind.","Masc.: +ом. под.","Neut. -ие → -ием. над.","Fem. -а → -ой. перед.","Masc.: +ом. вместе с.","Masc.: +ом. рядом со.","Masc.: +ом. между.","Masc. -ь → +ём. под.","Neut. -ие → -ием. перед.","Fem. -ь → +ью. \"with sadness\".","Masc.: +ом. \"with horror\".","Neut. -ие → -ием.","Fem. plural -ы → +ами. \"with tears\".","Masc.: +ом. \"with difficulty\".","Masc. plural: +ами. стать + instr.","Irregular: дети → детьми.","Plural only: +ами.","Irregular: друзья → друзьями.","Masc. -ч: +ами.","Fem. plural: +ами.","Both are instruments: WITHOUT с.","заниматься = instrument (WITHOUT с). учителем = company (WITH с).","\"by plane\" = transport (special case, WITHOUT с). NOTE: in Russian \"to travel by plane\" takes no с.","Company (as companion): WITH с.","Instrument (body part): WITHOUT с.","Ingredients: WITH с.","Profession/identity (быть): WITHOUT с.","Profession (работать): WITHOUT с.","Instr. with prep.: он → им → ним.","Instr. with prep.: она → ней.","Instr. with prep.: вы → вами.","Instr. WITHOUT prep.: я → мной → мной (stress).","Instr. with prep.: ты → тобой.","Instr. with prep.: оно → им → ним.","Instr. with prep.: они → ими → ними.","Instr. WITHOUT prep.: она → ей.","Instr. WITHOUT prep.: вы → вами.","Instr. with \"со\": я → мной.","Instr. with prep.: оно → ним.","Instr. with prep.: они → ними.","Instr. with prep.: мы → нами.","Instr. WITHOUT prep.: он → им.","Instr. WITHOUT prep.: ты → тобой.","Instr. WITHOUT prep.: они → ими.","Ingredient → С чем?","Interest → Чем (WITHOUT a preposition).","Instrument → Чем (WITHOUT a preposition).","Manner (with difficulty) → Как?","Fem.: твоя → твоей + сестрой.","их invariable + Fem. -а → -ой.","Masc.: мой → моим + компьютером.","Plural: её invariable + родителями.","Masc. possessive invariable + Fem. -а → -ой.","Masc. irregular: твой → твоим + отцом.","Fem. plural irregular: нашими + дочерьми.","Masc. -ш: ваш → вашим + карандашом.","их invariable + Fem. -я → -ей.","Plural: нашими + домами.","гордиться + instr. Fem.: ая→ой.","с + instr. Fem.: ая→ой.","работать + instr. Masc.: ый→ым.","Instr. (instrument). Masc. -ж: ый→ым + ножом.","пользоваться + instr. Fem.: ая→ой.","с + instr. plural: ые→ыми + ами.","Fem.: ая→ой + весной.","Neut.: ое→ым + летом.","Fem. irregular: ая→ой + ночью.","Masc.: ий→им + вечером.","Fem.: эта → этой + зимой.","Neut.: ее→им + утром.","Fem. irregular: ая→ой + осенью.","Plural: +ами (both irregular).","Neut.: это → этим + деревом.","Fem.: эта → этой + женщиной.","Plural irregular: эти → этими + людьми.","Neut.: это → этим + морем.","Fem.: эта → этой + победой.","Masc.: этот → этим + ингредиентом.","Fem. plural: эти → этими + книгами.","Masc.: этот → этим + театром.","Fem. irregular -ь: эта → этой + дверью.","Fem.: ая→ой + ручкой. WITHOUT a preposition (instrument).","Neut.: ое→ым + молоком. WITH с.","Masc.: ий→им + терапевтом.","Masc. in -а: ий→им + мужчиной.","Masc.: ий→им + балетом. WITHOUT a preposition.","Masc.: ый→ым + бухгалтером. WITHOUT a preposition.","Plural: ые→ыми + центрами.","Masc.: ый→ым + космонавтом. быть + instr.","Masc.: ий→им + хлебом. ⚠️ \"за + instr\" = \"to fetch\".","Plural: ие→ими + университетами.","пользоваться + instr. Plural: ие→ими + ями.","интересоваться + instr. Plural: ые→ыми + ями.","заниматься + instr. Neut.: ое→ым + ем.","стать + instr. Masc.: ий→им + ем.","Masc.: ый→ым + другом. Name: Сергеем (й→ем).","Masc. pronoun with prep.: ним. Masc.: моим + домом.","Fem.: ая→ой + картошкой.","Neut. +ом; Masc. +ом.","Fem. ая→ой; Masc. +ом.","Fem.: ая→ой + историей. WITHOUT a preposition.","Fem. а→ой; Plural ые→ыми + ями.","Neut. -ие → -ием. WITHOUT a preposition.","Masc.: ый→ым + спортсменом.","Neut.: это → этим + летом. Masc.: +ом. WITHOUT a preposition.","Masc.: +а. нет + gen.","Fem. -а → ы. много + gen.","Irregular: время → времени.","Num. in 2 → gen. SINGULAR.","Num. in 7 → gen. PLURAL.","Num. in 2 → gen. sg.","Fem. plural: ∅ (gen. pl.).","Num. in 2 → gen. sg. -ь → я.","Num. in 3 → gen. sg.","Masc. plural -ь → -ей. ⚠️ Irregular: день → дней.","Fem. -я → и (gen. sg.).","Fem. plural: ∅.","Fem. -ия → -ий (gen. pl.).","⚠️ 11-14 → gen. PLURAL.","Fem. -а → и (gen. sg. after 4).","Masc. -й → я (gen. sg.).","⚠️ 12 → gen. PLURAL: яблок.","Fem. plural: insert -о- (gen. pl.).","Fem. plural: insert -е- after ш.","Masc. -ш: plural -ей.","⚠️ 13 → gen. PLURAL: insert -е- after ч.","⚠️ 11 → gen. PLURAL: ∅.","Neut. plural: ∅ (irregular). ⚠️ окон.","Fem. -а → ы (gen. sg. after 3).","Fem. plural: ∅. After ц.","Gen. Masc. irregular: моего + отца. Gen. pl. irregular: братьев.","Gen. Fem. irregular: моей + матери. Gen. pl.: подруг.","Gen. Fem.: нашей + тёти. Gen. pl. irregular: детей.","Gen. Masc.: твоего + сына. Gen. pl. irregular: друзей.","Gen. Masc. in -а: вашего + дедушки. Gen. pl. irregular: сестёр.","Gen. Masc.: его + бухгалтера. Gen. pl. irregular: денег.","Gen. pl.: наших + +ов. Gen. pl.: +ов.","Gen. Masc.: их + переводчика. Gen. pl. -ь → -ей.","Gen. Fem. irregular: её + дочери. Gen. pl.: insert -е- after ш.","Gen. Fem.: твоей + соседки. Gen. pl. neuter: ∅.","Masc.: ый→ого + брата.","Masc.: ий→его + друга.","Masc.: ый→ого + соседа.","Masc.: ый→ого + инженера. их invariable.","Fem.: ая→ой + сестры.","Fem.: ая→ой + семьи.","Masc.: ый→ого + сына.","Masc.: ий→ого + начальника.","Masc.: ый→ого + студента.","Fem.: ая→ой + деревни.","Gen. after много: he → его.","Agrees with \"телефон\" (m) → Чей?","Agrees with \"рубашка\" (f) → Чья?","Origin person → От кого?","Absence person → Кого?","Agrees with \"платье\" (n) → Чьё?","Absence/ingredient → Без чего?","Agrees with \"часы\" (pl) → Чьи?","Fem.: ая→ой + больницы. около + gen.","Neut.: ое→ого + масла. без + gen.","Fem. irregular: ая→ой + осени. до + gen.","Masc.: ый→ого + парка. вокруг + gen.","Masc.: ый→ого + центра. недалеко от + gen.","Fem.: ая→ой + тёти. для + gen.","Plural irregular: ые→ых + листьев. из + gen.","Masc.: ый→ого + экзамена. после + gen.","Masc.: ый→ого + приятеля. от + gen.","Masc.: ый→ого + моста. у + gen.","Gen. Fem.: ая→ой + студентки.","Gen. Masc.: ый→ого + музыканта.","Gen. pl.: ые→ых + животных.","Gen. Neut.: ое→ого + блюда.","Gen. Masc.: ый→ого + журнала.","Gen. pl.: ые→ых + слов. After 4 → gen. sg.","Gen. pl.: ые→ых + яиц (irregular). After 1 → nominative.","Gen. pl.: ые→ых + девушек. After 3 → gen. sg.","Gen. pl.: ые→ых + книг. After 6 → gen. pl.","Gen. pl.: ие→их + спектаклей. After 4 → gen. sg.","Gen. pl.: ие→их + +ов.","Gen. pl.: ые→ых + словарей.","Gen. pl.: ые→ых + закусок.","Gen. pl. irregular: ые→ых + деревьев.","\"of\" = gen. without prep. ые→ых + +ов.","Gen. pl.: ые→ых + +ов.","Gen. pl. irregular: ые→ых + детей.","Gen. pl.: ие→их + картин.","Gen. pl.: ые→ых + дверей.","Gen. pl.: ые→ых + нянь (Fem. -я → ∅, insert -ь-).","Gen. pl.: ые→ых + упражнений.","Gen. pl.: ые→ых + конфет.","Gen. pl.: ые→ых + музеев.","Gen. pl.: ые→ых + ножей.","Gen. pl.: ые→ых + дней (irregular).","Gen. pl.: ие→их + улиц.","Gen. pl.: ие→их + красок.","Gen. pl.: ые→ых + скульптур.","\"of\" = gen. without prep. ые→ых + писателей.","Gen. pl.: ые→ых + девушек.","Gen. Fem.: ая→ой + актрисы. Gen. pl.: ые→ых + ролей.","After 4 → gen. sg: ые→ых + текста. without + gen: словарь → словаря.","Gen. Masc.: ый→ого + учителя. After 2 → gen. sg: ые→ых + ученика.","Gen. pl.: чашек. Gen. Masc.: ый→ого + кофе.","Gen. pl.: ые→ых + +ов. Gen. pl.: ые→ых + картин.","Gen. pl.: моих + (in -а → и).","Gen. with prep.: них. Gen. pl.: ые→ых + куриц.","Gen. pl.: ые→ых + уток.","Nominative (one).","Gen.: их invariable + дома.","Gen.: нас. Gen. pl.: ые→ых + яблок.","Gen. pl.: ые→ых + груш.","Gen. Masc.: ый→ого + сада.","Gen.: лука, моркови (-ь→и), помидоров (+ов), картошки (-а→и), чеснока (-о→а).","After 2 → gen. sg: ый→ых + помидора.","Gen. Fem.: ая→ой + бабушки. Possession.","Gen.: меня. Gen. pl.: овощей (-щ→+ей).","Gen. pl.: +ов.","Instr. (с + ingredient). Fem. ая→ой.","Prep. plural (о + topic). ие→их + ах.","Dat. (indirect object). ый→ому + у.","Gen. (недалеко от). ый→ого + а.","Prep. (time). ая→ой + е.","Instr. (рядом с). ые→ыми + ами.","Dat. (нельзя). ая→ой + е.","Gen. (quantity). ые→ых + груш.","Acc. (animate direct object). ая→ую + у.","Instr. (гордиться). ый→ым + ом. его invariable.","Prep. (place). ый→ом + е.","Gen. (quantity). ое→ого + а.","Acc. (direct object). яя→юю + у.","Acc. (movement). ая→ую + у.","Instr. (под). это→этим + ым + ом.","Gen. (после). ые→ых + +ов.","Prep. (place). ые→ых + ах.","Dat. (к + person). ой→ому + у.","Prep. (о + topic). Neut. -ие → -ии.","Dat. (нравится). ые→ым + ам.","Instr. (стать). ые→ыми + ами.","Acc. (duration). Masc. inanimate: Acc = Nom.","Instr. (за). ое→ым + ом.","Gen. (quantity). ые→ых + +ов.","Prep. (об + topic). ая→ой + е.","Dat. (state). ая→ой + е.","Acc. (day). ая→ую + у.","Prep. (time). ый→ом + году (2nd prep.).","Acc. plural animate. ые→ых + +ов.","Instr. (instrument). ый→ым + карандашом. WITHOUT a preposition.","Dat. (age). ая→ой + дочери (irregular).","Gen. (около). ой→ого + а.","Acc. (direct object). ая→ую + ю.","Prep. (place). ое→ом + е.","Gen. (quantity). ые→ых + блюд.","Prep. (о + topic). ый→ом + е.","Dat. (по + place). ые→ым + ям.","Prep. (place). ый→ом + шкафу (2nd prep.).","Acc. animate. ый→ого + врача.","Gen. (possession \"of\"). ый→ого + я.","Gen. (у + person). ий→его + а.","Instr. (time). ое→ым + ом.","Acc. (зовут). Fem. ая→ую + у.","Instr. (интересуется). ая→ой + ей. WITHOUT a preposition.","Dat. (надо). ые→ым + ам.","Gen. (после). ая→ой + ы.","Instr. (работать). ый→ым + ом. WITHOUT a preposition.","Dat. (по + place). ые→ым + ам.","Dat. (помогать). Plural irregular: этим + ым + людям.","Prep. (о + topic). ый→ом + е. его invariable.","Instr. (над). ая→ой + ой.","Gen. (около). ая→ой + и.","Prep. (place). ый→ом + аэропорту (2nd prep.).","Acc. plural animate. ые→ых + певиц.","Gen. (без). ий→его + а.","Dat. (indirect object). ая→ой + е.","Gen. (possession \"of\"). ое→ого + а.","Acc. (inanimate direct object). ая→ую + площадь (-ь does not change).","Dat. (age). ой→ому + е. ⚠️ Masc. in -а: possessive masc.","Prep. (transport). ый→ом + е.","Gen. (quantity). ые→ых + слов.","Prep. (place). ие→их + ах.","Prep. (о + topic). ое→ом + е.","Instr. (пользоваться). ые→ыми + ами. WITHOUT a preposition.","Instr. (с + ingredient). ое→ым + ем.","Prep. (clothes). ое→ом + ⚠️ пальто invariable.","Dat. (нравится). ая→ой + дочери (irregular).","Instr. (time). ая→ой + весной.","Acc. animate. ый→ого + а.","Gen. (quantity). ый→ого + а.","Dat. (по + communication). ый→ому + у.","Instr. (между). ие→ими + ами.","Prep. (place). ое→ом + -ии (trap).","Acc. (frequency). Masc.: Acc = Nom.","Acc. plural inanimate: Acc = Nom.","Gen. (у + person/animal). ый→ого + а.","Instr. (заниматься). ие→ими + ами. WITHOUT a preposition.","Acc. plural inanimate... ⚠️ NO: animate but irregular. After 3 → gen. sg: ые→их + сёстры.","Dat. (к + person). ый→ому + у.","Gen. (quantity). ые→ых + песен (irregular).","Prep. (place). ая→ой + ой.","Dat. (нравится). ый→ому + ю.","Instr. (instrument). ая→ой + ой. WITHOUT a preposition.","Instr. (перед). ый→ым + ем.","Prep. (place). ые→ых + ях.","Dat. (indirect object). ые→ым + ам.","Acc. plural animate. ые→ых + подруг.",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],"ru":["Упр. 1 · Распредели по роду","Упр. 2 · Выбери правильное мн. ч.","Упр. 3 · Одушевл. или неодушевл.?","Упр. 4 · Напиши мн. ч.","Упр. 5 · Личное местоимение","Упр. 6 · Образуй притяжательное местоимение","Упр. 7 · Выбери форму «этот»","Упр. 8 · Поставь «этот» в правильную форму","Упр. 9 · Составь вопрос","Упр. 10 · Найди и исправь ошибку","Упр. 11 · Согласуй прилагательное","Упр. 12 · Сочетай притяжательное + прилагательное + сущ.","Упр. 1 · Существительные мужского рода","Упр. 2 · Женского и среднего рода","Упр. 3 · в или на?","Упр. 4 · Месяцы (Когда?)","Упр. 5 · Тема (О чём?)","Упр. 6 · Выбери правильную форму","Упр. 7 · Транспорт и инструменты","Упр. 8 · Личные местоимения","Упр. 9 · Предложный мн. ч.","Упр. 10 · Мн. ч. в контексте","Упр. 11 · Обратный ход → именительный ед. ч.","Упр. 12 · Составь вопрос","Упр. 13 · Формы местоимений","Упр. 14 · Притяжательное + сущ. (м.р./ср.р.)","Упр. 15 · Притяжательное + сущ. (ж.р.)","Упр. 16 · Притяжательное + сущ. (мн. ч.)","Упр. 1 · Прямое дополнение (ж.р. и неодушевл.)","Упр. 2 · Одушевл. (человек или животное)","Упр. 3 · Направление (движение)","Упр. 4 · Дни недели и спорт","Упр. 5 · Составь вопрос","Упр. 6 · Личные местоимения","Упр. 7 · Мн. ч. одушевл.","Упр. 8 · Мн. ч. (все формы)","Упр. 9 · Смешанное (ед. ч. и мн. ч.)","Упр. 10 · Притяжательное + сущ. (1)","Упр. 11 · Притяжательное + сущ. (2)","Упр. 12 · Притяжательное + сущ. (3)","Упр. 13 · Притяжательное + сущ. (4)","Упр. 14 · Притяжательное + сущ. (5)","Упр. 15 · Найди ошибку","Упр. 1 · Косвенное дополнение (Кому?)","Упр. 2 · Предлоги по / к","Упр. 3 · Вкусы (нравится)","Упр. 4 · нужен / нужна / нужно / нужны","Упр. 5 · Мн. ч. (все формы)","Упр. 6 · Мн. ч. в контексте","Упр. 7 · Личные местоимения","Упр. 8 · Составь предложения с нравиться","Упр. 9 · Предлоги по / к","Упр. 10 · Дательная форма местоимений","Упр. 11 · Притяжательное + сущ. (1)","Упр. 12 · Притяжательное + сущ. (2)","Упр. 13 · Притяжательное + сущ. (3)","Упр. 14 · Притяжательное + сущ. (4)","Упр. 15 · Составь вопрос","Упр. 16 · Найди ошибку","Упр. 1 · Компания (с + Т. п.)","Упр. 2 · Ещё компания (с + Т. п.)","Упр. 3 · Инструмент и время","Упр. 4 · Профессия (быть / стать)","Упр. 5 · Предлоги (под/над/перед/за/рядом)","Упр. 6 · Мн. ч. (все формы)","Упр. 7 · Мн. ч. в контексте","Упр. 9 · С \"с\" или без?","Упр. 10 · Составь вопрос","Упр. 15 · Притяжательное + сущ. (5)","Упр. 1 · Принадлежность (Чей? Чья? Чьё? Чьи?)","Упр. 2 · Отсутствие (нет / не было / не будет)","Упр. 3 · Количество (много / мало / сколько...)","Упр. 4 · После числительных (1)","Упр. 5 · После числительных (2)","Упр. 6 · У + местоимение","Упр. 7 · Предлоги (без/для/из/до/после/у/около/от/вокруг)","Упр. 8 · У + сущ. + нет + сущ.","Упр. 10 · Сколько + родительный","Упр. 11 · Притяжательное + сущ. (Р. п. мн. ч.)","Упр. 12 · Составь предложения","Упр. 13 · Найди ошибку","Повторение 1 · Местоимения (все падежи)","Повторение 2 · Существительные (все падежи)","Повторение 3 · Мн. ч. (все падежи)","Повторение 4 · Притяжательное + сущ. (все падежи)","Упр. 1 · Существительные в предложном","Упр. 2 · в или на?","Упр. 3 · Правильная форма (-у vs -е)","Упр. 4 · Тема (О чём? О ком?)","Упр. 5 · Транспорт, инструменты, одежда, месяцы","Упр. 6 · Составь вопрос","Упр. 8 · Предложный мн. ч.","Упр. 9 · Распредели по значению","Упр. 10 · Притяжательное + сущ. (м.р./ср.р.)","Упр. 11 · Притяжательное + сущ. (мн. ч.)","Упр. 12 · Этот + сущ.","Упр. 13 · Прилагательное + сущ.","Упр. 14 · Составь предложения","Упр. 15 · Текст: история Тома","Упр. 1 · Существительные в винительном","Упр. 2 · Предлоги (про/за/в/во/на)","Упр. 3 · Личные местоимения","Упр. 4 · Найди правильный вопрос","Упр. 5 · каждый / целый / весь + время","Упр. 6 · Правильная форма (неправильные формы)","Упр. 8 · Мн. ч. одушевл. ж.р.","Упр. 9 · Притяжательное + сущ.","Упр. 10 · Притяжательное + сущ. во мн. ч.","Упр. 11 · Этот + сущ.","Упр. 12 · Прилагательное + сущ.","Упр. 13 · Мн. ч. с прилагательными","Упр. 15 · Текст: Андрей и его неделя","Упр. 2 · Вставь нужное слово","Упр. 3 · к / по + дательный ед. ч.","Упр. 4 · Дательный мн. ч.","Упр. 5 · Ещё дательный мн. ч.","Упр. 8 · Притяжательное + сущ.","Упр. 9 · Притяжательное + сущ. во мн. ч.","Упр. 10 · Прилагательное + сущ. (словарь)","Упр. 11 · Прилагательное + сущ.","Упр. 15 · Текст: покупки к Новому году","Упр. 1 · Инструмент действия (Чем?)","Упр. 2 · Время (Когда?)","Упр. 3 · Предлоги (под/над/перед/за/рядом)","Упр. 4 · с + Т. п. (вместо наречия)","Упр. 5 · Глаголы (быть/стать/заниматься/гордиться/...)","Упр. 6 · С \"с\" или без?","Упр. 8 · Составь вопрос","Упр. 10 · Ответь данными словами","Упр. 11 · Время с прилагательными","Упр. 15 · Текст: мой друг Сергей","Упр. 1 · Отсутствие (нет / не было / не будет)","Упр. 2 · Количество (много / мало / несколько...)","Упр. 3 · После числительных","Упр. 4 · У + сущ. + нет/много + сущ.","Упр. 5 · Принадлежность с прилагательным","Упр. 7 · Составь вопрос","Упр. 8 · Предлоги (без/для/из/до/после/у/около/от/вокруг)","Упр. 9 · Ответь данными словами","Упр. 10 · Дополни вопрос + ответ","Упр. 11 · Мн. ч. с прилагательными","Упр. 12 · Составь предложения","Упр. 13 · Текст: ферма бабушки и дедушки","Повторение 1 · Всё вперемешку (все падежи)","Повторение 2 · Всё вперемешку (все падежи)","Повторение 3 · Всё вперемешку (все падежи)","Повторение 4 · Всё вперемешку (все падежи)","Род: мужской, женский и средний","Множественное число существительных","Одушевл. и неодушевл.","Личные местоимения","Этот / эта / это / эти","Притяжательные (мой, твой, наш…)","Прилагательные и согласование","Вопросы: Кто? Что? Какой?","Найди ошибку","Существительные мужского рода на -е","Женского и среднего рода (-ия → -ии)","Место: в или на (Где?)","Месяцы и время (Когда?)","Тема: о / об / обо (О чём?)","Исключения на -у (в лесу / о лесе)","Транспорт, инструменты и одежда","Предложный мн. ч.","Притяжательное + сущ.","Прямое дополнение (Кого? Что?)","Одушевл. vs неодушевл.","Направление: в/на + винительный (Куда?)","Дни недели и спорт","Мн. ч. одушевл. и особые формы","Вопросы и «зовут»","Косвенное дополнение (Кому?)","Предлоги по / к","Вкусы с нравиться","Необходимость: нужен / нужна / нужно / нужны","Дательный мн. ч.","Возраст, состояния и ошибки","Компания: с + Т. п.","Инструмент и время (Чем? Когда?)","Профессии и глаголы с творительным","Предлоги места (под, над, перед…)","С с или без?","Творительный мн. ч.","Вопросы","Принадлежность (Чей?)","Отсутствие: нет / не было / не будет","Количество: много, мало, сколько…","После числительных","У + местоимение / сущ.","Предлоги (без, для, из, до…)","Вопросы и ошибки","Повторение: местоимения во всех падежах","Повторение: существительные во всех падежах","Повторение: мн. ч. во всех падежах","Повторение: притяжательное + сущ.","Формы, место и исключения","Значения: тема, транспорт, одежда, месяцы","Мн. ч. и классификация","Притяжательные и «этот»","Прилагательные","Предложения и текст","Прямое дополнение и предлоги","Неправильные формы и мн. ч. одушевл.","Косвенное дополнение, состояния и к/по","Инструмент, время и предлоги","с + сущ. и глаголы","Местоимения и вопросы","Прилагательные и время","Отсутствие и количество","Числительные","Принадлежность и У + сущ.","Местоимения","Предлоги и вопросы","Мн. ч. с прилагательными","Смешанное повторение 1","Смешанное повторение 2","Смешанное повторение 3","Смешанное повторение 4","Сколько падежей в русском языке?","Именительный, родительный, дательный, винительный, творительный и предложный.","Какой падеж выражает ПОДЛЕЖАЩЕЕ предложения?","Именительный","Винительный","Предложный","Дательный","Подлежащее всегда стоит в именительном: это словарная форма.","Какой падеж — форма из словаря?","Родительный","Творительный","Именительный — базовая форма любого слова.","На какой вопрос отвечает место, где что-то НАХОДИТСЯ (Где?)?","Где? = статичное местоположение → предложный с в/на.","На какой вопрос отвечает направление, КУДА что-то движется (Куда?)?","Куда? = движение → винительный с в/на.","\"Я иду на завод\" — какой падеж у слова \"завод\"?","Есть движение (иду) → винительный. Сравни с \"Я работаю на заводе\" (предложный).","Какой предлог ВСЕГДА используют \"улица\", \"площадь\" и \"работа\"?","на улице, на площади, на работе. Это фиксированные исключения, которые нужно запомнить.","Какой падеж используют МЕСЯЦЫ года с \"в\"?","в январе, в мае, в декабре → предложный (Когда?).","Какой падеж используют ДНИ недели с \"в\"?","в субботу, в пятницу, во вторник → винительный (Когда?).","Какой падеж используют ВРЕМЯ ГОДА и \"утро/вечер/ночь/день\" без предлога?","зимой, летом, утром, ночью → творительный (Когда?).","\"Я говорю о фильме\" — какое это значение предложного?","Тема (О чём?)","Место (Где?)","Транспорт (На чём?)","Время (Когда?)","Тема, о которой говорят/думают/спрашивают, стоит в предложном с о.","Когда предлог \"о\" превращается в \"об\"?","Перед гласной","Перед согласной","Всегда во мн. ч.","Перед ж","об экономике, об опере, об актёре.","Когда \"о\" превращается в \"обо\"?","Перед \"мне\"","Перед \"тебе\"","Перед \"нём\"","Перед мн. ч.","обо мне. Это единственная форма.","\"Я играю на гитаре\" — какое это значение предложного?","Музыкальный инструмент (На чём?)","Инструмент действия","Тема","Одежда","Музыкальные инструменты стоят в ПРЕДЛОЖНОМ с на, а не в творительном.","Какое музыкальное слово НЕИЗМЕНЯЕМО в предложном?","пианино не меняется: играю на пианино.","Какие виды транспорта неизменяемы в предложном?","метро и такси","Это неизменяемые иностранные слова: на метро, на такси.","Какой предмет одежды НЕИЗМЕНЯЕМ?","в пальто (не меняется). Также метро, такси, кафе, пианино.","\"в лесу\" vs \"о лесе\" — почему они меняются?","Где? использует -у / О чём? использует -е","Это ошибка в книге","Зависит от мн. ч.","Зависит от ударения","С в/на + место → -у под ударением. С о + тема → -е правильная. Так же: в саду/о саде, в шкафу/о шкафе.","От какой формы образуется МН. Ч. всех косвенных падежей?","Именительный ЕД. Ч.","Именительный мн. ч.","Родительный ед. ч.","Корень мн. ч.","Всегда: город → в городах, студент → студентам.","Что значит, что существительное в русском языке ОДУШЕВЛЁННОЕ?","Человек или животное","Любое живое существо","Только люди","Любой предмет, который движется","Все люди и животные. Но внимание: животное и насекомое грамматически НЕОДУШЕВЛ.","\"животное\" (животное) — одушевл. или неодушевл. грамматически?","Неодушевл.","Одушевл.","Зависит от контекста","Только во мн. ч.","Типичная ловушка на экзамене: означает живое существо, но грамматически неодушевл. Так же и насекомое.","Что происходит с существительным мужского рода НЕОДУШЕВЛ. в винительном падеже?","Винительный = Именительный","Добавьте -а","Добавьте -ов","Меняется на -у","Я вижу стол, Я вижу дом. Ничего не меняется.","Что происходит с существительным мужского рода ОДУШЕВЛ. в винительном падеже?","Добавьте -а (как в родительном)","Остаётся так же","Добавьте -у","Добавьте -ом","Я вижу студента, Я вижу брата.","Как образуется винительный/родительный падеж мн. ч. женского рода от \"девушка\"?","Уберите -а → девушк → остаётся группа согласных → вставьте -е- после ш.","А от \"студентка\"?","Здесь вставляется -о-, потому что нет ш/ж/ч/щ.","Какое окончание мн. ч. винительного падежа у \"врач\"?","Мужской род на ж/ч/ш/щ → -ей, не -ов.","\"Меня зовут Наташа\" — в каком падеже \"Наташа\"?","Меня — винительный (прямое дополнение), но имя стоит в ИМЕНИТЕЛЬНОМ.","Какой падеж требует конструкция \"зовут\"?","Моего друга зовут Иван — \"моего друга зовут Иван\".","Какой падеж использует \"играть в футбол\"?","Спорт и игры: играть в + винительный (Во что?).","Какой падеж используют \"каждый / целый / весь\" + время?","каждую неделю, целый час, всю неделю.","\"Спасибо за помощь\" — какой падеж требует \"за\" здесь?","за + В. п. = \"за / в обмен на\". за + Т. п. = \"позади\".","\"Очки лежали за креслом\" — какой падеж требует \"за\" здесь?","за + Т. п. = позиция позади чего-то (статично).","Какой падеж выражает КОСВЕННОЕ ДОПОЛНЕНИЕ (Кому?)?","Я дарю подарок брату — адресат стоит в дательном.","Какой падеж использует ВОЗРАСТ по-русски?","Моему сыну 12 лет. Человек стоит в дательном.","Какой падеж требует \"нравиться\"?","Мне нравится футбол — буквально \"футбол нравится мне\".","Что является грамматическим ПОДЛЕЖАЩИМ в \"Мне нравится футбол\"?","Подлежащего нет","футбол — подлежащее (именительный); мне — косвенное дополнение (дательный).","С чем согласуется \"нужен / нужна / нужно / нужны\"?","С нужным предметом","С человеком","Всегда в мужском роде","С глаголом","Мне нужен зонт (м.р.), мне нужна вода (ж.р.), мне нужны друзья (мн. ч.).","\"Мне нужно есть фрукты\" — почему \"нужно\", а не \"нужен\"?","После него идёт инфинитив","Потому что фрукты — мн. ч.","Потому что мне — дательный","Это исключение","С инфинитивом всегда используется форма среднего рода нужно.","Какой предлог дательного падежа используется, чтобы навестить ЧЕЛОВЕКА?","Я иду к врачу, к подруге. Для мест используется в/на + винительный.","\"Кто вы по профессии?\" — какой падеж требует \"по\"?","по + Д. п. Также: по национальности, по телефону, по улице.","Какой падеж выражает ИНСТРУМЕНТ, которым что-то делают?","Творительный БЕЗ предлога","Творительный с \"с\"","Винительный с \"с\"","Предложный с \"на\"","Я пишу ручкой. По-русски предлог НЕ добавляется.","\"Я ем суп ложкой\" vs \"Я иду с ложкой\" — в чём разница?","Инструмент vs компания","Ед. ч. vs мн. ч.","Настоящее время vs прошедшее","Нет разницы","Без с = инструмент. С с = берёте с собой (компания).","Какой падеж требует глагол \"быть\" с существительным (профессия)?","Он был писателем. Мой муж работает инженером.","Какие глаголы требуют творительного падежа, кроме быть?","7 ключевых глаголов творительного падежа.","Что происходит с \"им / ей / ими\" после предлога?","Остаются так же","Я им пишу (без предлога) vs Я с ним говорю (с предлогом). Так же в родительном, дательном и винительном.","Почему пишется \"с курицей\", а не \"с курицой\"?","Никогда безударная о после ц/ш/ж/ч/щ","Это лексическое исключение","Потому что это женский род","Потому что есть с","Орфографическое правило: после ж ч ш щ ц, если о не под ударением, пишется е.","Какие буквы НИКОГДА не пишутся после г к х ж ч ш щ?","Пишутся и, у, а. Поэтому: врачи (не врачы), подруги (не подругы).","Какой падеж выражает ПРИНАДЛЕЖНОСТЬ (Чей?)?","Это машина моего брата.","Какой падеж стоит после \"нет / не было / не будет\"?","У меня нет карандаша. Отсутствие всегда в родительном.","После числительного, оканчивающегося на 2, 3 или 4, какой падеж у существительного?","Родительный ЕД. Ч.","Родительный мн. ч.","два стола, три стола, сорок два стола.","После числительного, оканчивающегося на 5–9 или 0, какой падеж у существительного?","Родительный МН. Ч.","пять столов, шестьдесят столов.","А ПРИЛАГАТЕЛЬНЫЕ после числительного, оканчивающегося на 2, 3, 4?","Именительный ед. ч.","два новых стола — прилагательное стоит в родительном мн. ч., хотя существительное — ед. ч.","\"11 мальчиков\" — почему родительный мн. ч., если оканчивается на 1?","11–14 — исключение","Это ошибка","Потому что мальчик — одушевл.","Потому что это мн. ч.","Числительные 11, 12, 13, 14 всегда требуют родительного мн. ч.","Какой падеж у \"много / мало / несколько / сколько\"?","много воды, мало времени, сколько друзей.","\"Это платье матери\" — какой вопрос соответствует?","Вопрос согласуется с предметом: платье — средний род → Чьё?","Что означает \"у\" + родительный в \"У моего брата есть дом\"?","Принадлежность (\"мой брат имеет\")","Расположение (\"около\")","Происхождение (\"от\")","Отсутствие","Буквально \"возле моего брата есть дом\" = мой брат имеет дом.","о человеке","о предмете","какой м.р.","какая ж.р.","какое ср.р.","какие мн.ч.","куда","во что","что","когда","кому","как зовут","сколько лет","где","(без с)","чем","с кем","кем","чей","кому","сколько","на чём","о чём","на каком инструменте","в чём","на чём","о ком","кем","(без с) / (без с)","с / (без с)","(без с) / с","чем","как","без чего","-ье → средний род (не женский, хотя похоже).","Женский род на -ь. Внимание: день (м.р.)!","Конечная согласная → мужской род.","-я → женский род.","-ье → СРЕДНИЙ РОД. Типичная ловушка.","-а → женский род.","Неизменяемое иностранное слово → средний род.","-мя → средний род (особая группа).","-ие → средний род.","-ия → женский род.","-мя → средний род.","-о → средний род.","Женский род на -ь (исключение для запоминания).","-а → женский род (лицо женского пола).","Женский род на -ь.","-а, но МУЖСКОЙ РОД: это лицо мужского пола.","-й → мужской род.","Мужской род на -ь (контраст с ночь, ж.р.).","Мужской род на -ь.","-я, но МУЖСКОЙ РОД: лицо мужского пола.","После г никогда не пишется ы → и. \"друзья\" — мн. ч. от друг.","Средний род -о → -а, ударение переходит.","Неправильное мн. ч. с суффиксом -овь-.","Иностранное слово — НЕИЗМЕНЯЕМОЕ.","Неправильное мн. ч. на -ья.","После д может быть ы, но -я → -и.","Неправильная форма: ё и ударение на корне.","После к → и. Ударение на конце.","Неправильная форма с суффиксом -ер-.","-мя → -мена.","Человек → одушевл.","Животное → одушевл.","⚠️ Означает \"животное\", но грамматически НЕОДУШЕВЛ.","Реальное насекомое (муха) → одушевл.","Предмет → неодушевл.","Растение → неодушевл.","Люди → одушевл.","⚠️ Означает \"насекомое\", но грамматически НЕОДУШЕВЛ.","Реальное насекомое (жук) → одушевл.","Понятие/предмет → неодушевл.","Предмет/место → неодушевл.","Животное → одушевл. (хотя это также \"компьютерная мышь\").","-я → -и.","-мя → -мена, ударение на конце.","Неправильная форма: -а под ударением, не -ы.","После ч → и. \"врачей\" — В. п./Р. п. мн. ч.","Согласная + ы.","После к → и. \"кошек\" — Р. п./В. п. мн. ч.","Неправильная форма с -ер-.","Неправильная форма. \"друзей\" — Р. п./В. п. мн. ч.","Правильная форма с -ы.","-й → -и.","-а → -ы.","После к → и, ударение на корне.","-ия → -ии.","-о → -а.","Мужской род -ь → -и под ударением.","После ш → и (никогда ы).","-а → -ы после ц (здесь да, правило об и — после г к х ж ч ш щ).","Иностранное слово — НЕИЗМЕНЯЕМОЕ.","Неправильная форма: -а под ударением.","друг — мужской род ед. ч. → он.","платье — СРЕДНИЙ РОД → оно.","\"учусь\" — 1-е лицо ед. ч. → я.","\"работаешь\" — 2-е лицо ед. ч. → ты.","Вежливое обращение (имя+отчество) → вы.","\"работаем\" — 1-е лицо мн. ч. → мы.","дети — мн. ч. → они.","тетрадь — ЖЕНСКИЙ РОД на -ь → она.","платье — средний род → моё.","квартира — женский род → наша.","его/её/их — ВСЕГДА неизменяемые.","их неизменяемое, без начального н- (нет предлога).","упражнение — средний род → твоё.","отчество — средний род → ваше.","парк — мужской род → мой.","дети — мн. ч. → твои.","книга — женский род → наша.","его неизменяемое, не меняется по родам.","их неизменяемое. Без предлога → без н-.","газета — женский род → ваша.","ручка — женский род → твоя.","его неизменяемое.","вино — средний род → наше.","её неизменяемое даже во мн. ч.","работа — женский род → ваша.","их неизменяемое.","школа — женский род → моя.","трамвай — мужской род → наш (без ударения).","зеркало — средний род → твоё.","семья — женский род ед. ч.","дом — мужской род ед. ч.","тексты — мн. ч.","дети — мн. ч. (не ед. ч.!).","блюдо — средний род.","студент — мужской род.","джинсы всегда мн. ч.","машина — женский род.","женщина — женский род.","озеро — средний род.","гитара — женский род.","⚠️ мужчина оканчивается на -а, но МУЖСКОЙ РОД.","перчатки — мн. ч.","пиво — средний род.","диалоги — мн. ч.","журналист — мужской род.","девушка — женский род.","дерево — средний род.","переводчики — мн. ч.","собака — женский род.","язык — мужской род.","Антон — человек → Кто?","книга — предмет → Что? (не Какая, потому что спрашиваем о подлежащем).","город — мужской род → Какой?","улица — женский род → Какая?","Музыкант — человек → Кто?","озеро — средний род → Какое?","книги — мн. ч. → Какие?","Телевизор — неодушевл. → Что?","словарь — МУЖСКОЙ РОД на -ь → мой.","пианино — НЕИЗМЕНЯЕМОЕ СЛОВО.","кухня — женский род → наша.","дверь — ЖЕНСКИЙ РОД на -ь → новая.","После г никогда ы → и.","имя — СРЕДНИЙ РОД (-мя) → твоё.","Мн. ч. от мать — матери (с -ер-).","ночь — ЖЕНСКИЙ РОД на -ь → эта.","профессия — женский род ЕД. Ч. → какая.","дедушка — МУЖСКОЙ РОД, хотя оканчивается на -а.","завод — мужской род.","книга — женский род.","море — средний род.","пальто — средний род (существительное неизменяемое, а не прилагательное).","блюда — мн. ч.","фильм — мужской род.","песня женский род.","люди мн. ч.","шапка женский род, ой→ая с переходом ударения.","вино средний род.","сапоги мн. ч.","окно средний род.","кошка женский род.","дети мн. ч.","парк мужской род.","дни мн. ч.","урок мужской род.","ночь ЖЕНСКИЙ РОД на -ь.","слова мн. ч.","страна женский род.","студенты мн. ч.","сын мужской род.","салаты мн. ч.","еда женский род.","печенье средний род.","юбка женский род.","улицы мн. ч.","лицо средний род.","мальчик мужской род.","братья мн. ч.","дом мужской род.","магазины мн. ч.","скрипка женский род.","деревня женский род → всё в женском.","друг мужской род → всё в мужском.","театр мужской род.","упражнение средний род.","его — неизменяемое слово, но прилагательное согласуется с история (ж.р.).","её — неизменяемое слово; песня женский род → русская.","их — неизменяемое слово; урок мужской род → длинный.","Место (Где?) с в → согласная + е.","Место → -е. \"парку\" — дательный падеж.","-й → -е (музе-е, двойная е).","Город мужского рода → -е.","Место → -е.","⚠️ После ж пишется е, никогда безударная о.","Мужской род -ь → -е под ударением.","Поверхность с на → -е.","-а → -е.","⚠️ После ц пишется е, не ы.","⚠️ -ия → -ии (не -ие!). Ловушка №1.","Средний род -е → -е (не меняется).","-я → -е.","-а → -е с переходом ударения.","⚠️ -ие → -ии.","рынок всегда с на: на рынке.","ресторан = закрытое пространство → в.","Поверхность → на.","⚠️ Фиксированное исключение: ВСЕГДА на заводе.","деревня → в.","парк → в.","⚠️ Фиксированное исключение: ВСЕГДА на улице.","⚠️ Фиксированное исключение: ВСЕГДА на площади.","посольство → в.","⚠️ Фиксированное исключение: ВСЕГДА на почте.","Месяц с в → предложный -е (мужской род -ь).","-ь → -е под ударением.","-ь → -е.","Согласная + е.","⚠️ -й → -е с ударением на корне: мае.","Согласная + е, ударение: марте.","Согласная + е. \"об\", потому что начинается с гласной.","-ие → -ии.","⚠️ Женский род на -ь → -и (не -е).","⚠️ г→з в корне: друге.","⚠️ г→з: книге.","⚠️ в + место (Где?) → 2-й предложный на -у. \"о лесе\" было бы именно -е.","в + место → шкафу. Но: о шкафе.","дочь — неправильная форма: дочери в П. п./Д. п./Р. п.","площадь — ЖЕНСКИЙ РОД на -ь → -и.","в + место → углу. Но: об угле.","словарь — МУЖСКОЙ РОД → -е (не -и).","мать — неправильная форма: матери.","на + поверхность → полу. Но: о поле (в значении «о чём»).","в + место → саду. Но: о саде.","Транспорт (На чём?) → предложный -е.","-й → -е.","Музыкальный инструмент → ПРЕДЛОЖНЫЙ с на.","Транспорт → -е.","Инструмент → -е.","⚠️ метро — НЕИЗМЕНЯЕМОЕ СЛОВО.","⚠️ пианино — НЕИЗМЕНЯЕМОЕ СЛОВО.","⚠️ Фиксированное ударение: поезде (не поезде).","Предложный от она = ней (с о уже есть предлог).","Предложный от я = мне. \"обо\" обязательно перед мне.","Предложный от ты = тебе.","Предложный от они = них (после предлога).","Предложный от он = нём (с н- после предлога).","Предложный от мы = нас.","Предложный = тебе.","Предложный от вы = вас.","ней после предлога.","них после предлога.","Множественное число от именительного ЕД. Ч.: город + ах.","страна + ах, ударение переходит: странах.","-я → -ях, ударение на конце.","Согласная основы + ах.","+ ах.","Мужской род -ь → -ях.","⚠️ Неправильная форма: сохраняет -овь- во мн. ч.","-а → -ах.","Женский род -ь → -ях.","⚠️ Неправильная форма: друзья → друзьях.","+ ах, ударение: окнах.","+ ах, ударение: зимах.","+ ах, ударение на конце.","⚠️ Во МН. Ч. правильная форма: лесах (-у только ед. ч.).","-я → -ях.","Место во мн. ч. → -ах.","Тема во мн. ч. → -ах.","⚠️ -ь → -ях: писателях.","⚠️ Неправильная форма: братья → братьях.","⚠️ После к → ах, и ударение: внуках.","-ях → -я (женский род).","-ях → -ь (мужской род).","Уберите -ах.","Уберите -ах → -а.","Женский род на -ь → -ях.","Средний род -о → -ах.","-ях → -я.","⚠️ Неправильная форма: матерях от мать.","⚠️ людях — это мн. ч. от ЧЕЛОВЕК, не от \"люди\".","⚠️ Неправильная форма: дочерях от дочь.","Женский род -ь → -ах (не -ях).","⚠️ Неправильная форма: сёстры → сёстрах, от сестра.","Средний род -е → -ях.","⚠️ -ие → -иях во мн. ч.","Тема с о → О чём?","Транспорт → На чём?","Место с в → Где?","Музыкальный инструмент → На чём?","Месяц → Когда?","⚠️ родители — это ЛЮДИ → О ком? (не О чём?)","Тема (хотя \"работа\" — также место, здесь о → тема).","Предложный от я.","Мужской/средний род → моём.","Мужской род → нашем.","⚠️ его — ВСЕГДА неизменяемое слово.","После предлога → нём.","Женский род → вашей.","⚠️ её притяжательное местоимение ВСЕГДА неизменяемое слово.","Мн. ч. → наших.","Женский род → моей.","Предложный от ты.","⚠️ их — ВСЕГДА неизменяемое слово.","Средний род → моём (так же, как мужской род).","Мн. ч. → твоих.","Средний род → вашем.","Мн. ч. → моих.","После предлога → них.","Женский род → твоей.","Предложный от вы.","Средний род → твоём.","После предлога → ней.","город мужской род ед. ч. → моём + -е.","дом мужской род → твоём + -е.","Мужской род → нашем + -е.","⚠️ их — неизменяемое слово, НЕ принимает н- (н- только у личных местоимений).","её — неизменяемое слово.","⚠️ Притяжательное местоимение склоняется; пианино — нет.","⚠️ дедушка — МУЖСКОЙ РОД → нашем, хотя у существительного -е.","театр мужской род → вашем.","Транспорт → предложный, не творительный.","страна женский род → нашей + -е.","Женский род → моей + -е.","Транспорт женского рода → предложный.","его — неизменяемое слово + скрипке.","Женский род → -е (сумке, г→з).","⚠️ мать — неправильная форма → матери; их — неизменяемое слово.","Женский род → вашей + -е.","его — неизменяемое слово + деревне.","Предложный мн. ч. → наших + -ах.","Мн. ч. → моих + -ах.","Мн. ч. → твоих + -ях.","его — неизменяемое слово + -ах.","Мн. ч. → наших + -ах.","⚠️ братья → братьях (неправильная форма).","Мн. ч. → ваших + -ах.","их — неизменяемое слово (без н-) + словах.","⚠️ дети → детях (неправильная форма).","Женский род -а → -у. Прямое дополнение: Что?","М.р. неодушевл.: Винительный = Именительный.","Женский род -а → -у.","Средний род -ие: Винительный = Именительный.","Средний род -о: Винительный = Именительный.","М.р. одушевл.: согл.+а (как в родительном).","М.р. одушевл.: согл.+я.","М.р. одушевл.: согл.+а. ⚠️ г→з в корне.","М.р. одушевл. -ь → я.","М.р. на -а (как Ж.р.): -у.","М.р. одушевл.: согл.+а.","М.р. одушевл. -я → ю.","М.р. одушевл.: согл.+а. ⚠️ ж→ж.","Движение (Куда?) + на → винительный -у.","Движение → винительный -у.","М.р. неодушевл.: В. п. = И. п.","Женский род -а → -у, ударение на конце.","-ия → -ию (ловушка: не -ие).","Женский род -я → -ю.","Женский род -а → -у. После ц → у (не ы).","Средний род: В. п. = И. п.","День недели → винительный (Когда?). -а → -у.","⚠️ во + гласная. В. п. = И. п.","Спорт (Во что?) → В. п. = И. п.","Средний род -е: В. п. = И. п.","Только мн. ч. (выходные) → В. п. = И. п.","День → винительный -у.","Только мн. ч. → В. п. = И. п.","Движение → Куда?","Спорт/игры → Во что?","Прямое дополнение неодушевл. → Что?","День → Когда?","Прямое дополнение одушевл. → Кого?","Имя → Как зовут?","Личное местоимение: ты → тебя (как в родительном).","Личное местоимение: мы → нас.","Личное местоимение: он → его.","Личное местоимение: вы → вас.","Личное местоимение: они → их.","Личное местоимение: я → меня.","Личное местоимение: она → её.","Личное местоимение: ты → тебя.","М.р. неодушевл. мн. ч.: В. п. = И. п.","М.р. одушевл. мн. ч.: +ов.","Ж.р. одушевл. мн. ч.: уберите -а.","Средний род неодушевл. мн. ч.: В. п. = И. п.","М.р. неодушевл. мн. ч. на -и: В. п. = И. п.","Ж.р. одушевл. мн. ч.: уберите -а (вставлять нечего).","Ж.р. одушевл.: уберите -а → остаётся группа согласных → вставьте -е- после ш.","Неправильная форма: мать → матери → матерей.","Неправильная форма: брат → братья → братьев.","Одушевл. как Ж.р.: уберите -а → вставьте -е-.","М.р. одушевл. правильная форма: +ов.","Неправильная форма: дочь → дочери → дочерей.","М.р. на -ч: мн. ч. -ей (не -ов).","Ж.р. одушевл.: уберите -а → вставьте -о- (нет ш/ж/ч/щ).","Ж.р. одушевл.: уберите -а → вставьте -е- после ш.","Неправильная форма: сын → сыновья → сыновей.","Неправильная форма: друг → друзья → друзей.","Неправильная форма: ребёнок → дети → детей.","Ж.р. одушевл.: уберите -а → вставьте -о-.","Неправильная форма: человек → люди → людей.","М.р. одушевл. -ь → -ей.","Ж.р. одушевл.: уберите -а → вставьте -е- после ч.","М.р. одушевл. ед. ч.: +а.","М.р. одушевл. мн. ч. -ь → -ей.","Ж.р. одушевл. мн. ч.: вставьте -е- после ш.","Движение → -у.","Только мн. ч. (неодушевл.): В. п. = И. п.","М.р. одушевл. ед. ч. -ь → -я.","М.р. одушевл. на -а: мн. ч. как Ж.р. → вставьте -е-.","Ж.р. -ия → -ию.","Спорт (м.р. неодушевл.): В. п. = И. п.","День → -у.","М.р. одушевл.: +а.","Неправильная форма: друзья → друзей.","Ж.р. -а → -у.","Неправильная форма: братья → братьев.","М.р. на -ч: мн. ч. -ей.","Ж.р. одушевл. мн. ч.: вставьте -о-.","М.р. одушевл.: мой → моего + брат → брата.","М.р. неодушевл.: В. п. = И. п. (не меняется).","Ж.р.: моя → мою + сестра → сестру.","Мн. ч. неодушевл.: В. п. = И. п.","Мн. ч. одушевл.: мои → моих + -ов.","М.р. одушевл.: мой → моего.","М.р. одушевл. на -а: мой → моего + дедушку.","Ж.р.: моя → мою + -у.","Мн. ч. одушевл. неправильная форма: мои → моих + друзей.","М.р. одушевл.: твой → твоего.","Мн. ч. одушевл. Ж.р.: твои → твоих + подруг.","Ж.р.: твоя → твою + -у.","Мн. ч. одушевл.: твои → твоих.","Ж.р.: -ая → -ую.","М.р. одушевл. на -я: твой → твоего + дядю.","Ж.р. мн. ч. одушевл.: твои → твоих + -ок.","М.р. одушевл. -ь: твой → твоего + -я.","М.р. одушевл.: наш → нашего + -а.","Ж.р.: наша → нашу + -у.","Мн. ч. одушевл. неправильная форма: наши → наших + сыновей.","Ж.р. на -ь: наша → нашу + обувь (не меняется).","Мн. ч. одушевл. неправильная форма: наши → наших + детей.","М.р. одушевл.: ваш → вашего + -а.","Ж.р. -ия: ваша → вашу + -ию.","М.р. неодушевл. -ь: В. п. = И. п.","Мн. ч. одушевл. неправильная форма: ваши → ваших + дочерей.",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],"ar":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null]};
const THTR={"en":{"acc":"\n\u003cp>The case of the \u003cb>direct object\u003c/b> and of \u003cb>direction\u003c/b>. The master key: \u003cb>animate vs inanimate\u003c/b>.\u003c/p>\n\u003ch3>Table 1 · Nouns and adjectives\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Noun\u003c/th>\u003cth>Adjective\u003c/th>\u003cth>Example\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>M. animate\u003c/td>\u003ctd>cons.+а\u003cbr>й→я · ь→я\u003c/td>\u003ctd>ый/ой→ого\u003cbr>ий→его\u003c/td>\u003ctd>нового друга\u003cbr>большого героя\u003cbr>хорошего гостя\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>M. inanim.\u003c/td>\u003ctd colspan=\"3\">\u003cb>Accusative = Nominative\u003c/b> → новый дом\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Feminine\u003c/td>\u003ctd>а→у · я→ю\u003cbr>ь→ь\u003c/td>\u003ctd>ая→ую\u003cbr>яя→юю\u003c/td>\u003ctd>новую подругу\u003cbr>синюю вишню\u003cbr>хорошую обувь\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Neut.\u003c/td>\u003ctd colspan=\"3\">\u003cb>Accusative = Nominative\u003c/b> → большое окно\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Pl. animate\u003c/td>\u003ctd>cons.+ов\u003cbr>й→ев · ь→ей\u003cbr>а→∅ · я→ь\u003c/td>\u003ctd>ые→ых\u003cbr>ие→их\u003c/td>\u003ctd>новых клиентов\u003cbr>больших героев\u003cbr>гостей · подруг · тёть\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Pl. inanim.\u003c/td>\u003ctd colspan=\"3\">\u003cb>Accusative = Nominative\u003c/b> → новые книги\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Irregular plurals (animate)\u003c/b>\u003cspan class=\"ru\">дочери→дочерей · матери→матерей · сыновья→сыновей · друзья→друзей · братья→братьев · дети→детей · люди→людей · сёстры→сестёр · врач→врачей\u003c/span>\u003c/div>\n\u003ch3>Table 2 · Pronouns\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>Personal\u003c/th>\u003cth>Poss. m.anim / m.inanim\u003c/th>\u003cth>Fem.\u003c/th>\u003cth>Neut.\u003c/th>\u003cth>Pl. anim / inanim\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>меня\u003cbr>тебя\u003cbr>(н)его\u003cbr>(н)её\u003cbr>(н)его\u003cbr>нас · вас\u003cbr>(н)их\u003c/td>\u003ctd>моего / мой\u003cbr>твоего / твой\u003cbr>его / его\u003cbr>её / её\u003cbr>нашего / наш\u003cbr>вашего / ваш\u003cbr>их / их\u003c/td>\u003ctd>мою\u003cbr>твою\u003cbr>его\u003cbr>её\u003cbr>его\u003cbr>нашу\u003cbr>вашу\u003cbr>их\u003c/td>\u003ctd>моё\u003cbr>твоё\u003cbr>его\u003cbr>её\u003cbr>его\u003cbr>наше\u003cbr>ваше\u003cbr>их\u003c/td>\u003ctd>моих / мои\u003cbr>твоих / твои\u003cbr>его / его\u003cbr>её / её\u003cbr>наших / наши\u003cbr>ваших / ваши\u003cbr>их / их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этого (m.anim) · этот (m.inanim) · эту (f) · это (n) · этих (pl.anim) · эти (pl.inanim)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>3 critical rules\u003c/b>\u003cbr>\n1. The plural is formed from the nominative \u003cb>SINGULAR\u003c/b>.\u003cbr>\n2. Masculine ending in \u003cspan class=\"ru\">ж ч ш щ\u003c/span> → plural \u003cb>-ей\u003c/b>, not -ов: \u003cspan class=\"ru\">врач → врачей\u003c/span>.\u003cbr>\n3. Feminine animate plural: drop the -а. If a \u003cb>consonant cluster\u003c/b> remains, insert \u003cb>о\u003c/b> or \u003cb>е\u003c/b> (е after ш/ж/ч/щ): \u003cspan class=\"ru\">девушка → девушк → девушек\u003c/span>; \u003cspan class=\"ru\">кошка → кошек\u003c/span>; \u003cspan class=\"ru\">студентка → студенток\u003c/span>.\u003cbr>\n4. After a preposition: \u003cspan class=\"ru\">его→него, её→неё, их→них\u003c/span> (\u003cspan class=\"ru\">на него, про неё, за них\u003c/span>).\u003c/div>\n\u003ch3>Functions\u003c/h3>\n\u003cdiv class=\"fn\">\u003cb>1. Direct object\u003c/b>\u003cspan class=\"q\">Кого? Что?\u003c/span>\u003cdiv class=\"ex\">Вчера я видел моего друга. / Я видел красивый дом.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cspan class=\"ru\">зовут\u003c/span> governs the accusative: \u003cspan class=\"ru\">Меня зовут Наташа. Моего друга зовут Иван.\u003c/span>\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>2. Direction (movement)\u003c/b>\u003cspan class=\"q\">Куда?\u003c/span>\u003cdiv class=\"ex\">Я иду на интересную выставку.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>в/на + Accusative\u003c/b> = movement · \u003cb>в/на + Prepositional\u003c/b> = no movement.\u003cbr>\u003cspan class=\"ru\">Я работаю на заводе\u003c/span> (Prep) ↔ \u003cspan class=\"ru\">Я иду на завод\u003c/span> (Acc)\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>3. Days of the week\u003c/b>\u003cspan class=\"q\">Когда?\u003c/span>\u003cdiv class=\"ex\">Я был в Москве в прошлую субботу.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">в понедельник\u003c/div>\u003cdiv class=\"chip\">во вторник\u003c/div>\u003cdiv class=\"chip\">в среду\u003c/div>\u003cdiv class=\"chip\">в четверг\u003c/div>\u003cdiv class=\"chip\">в пятницу\u003c/div>\u003cdiv class=\"chip\">в субботу\u003c/div>\u003cdiv class=\"chip\">в воскресенье\u003c/div>\u003cdiv class=\"chip\">в выходные\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>4. целый / каждый / весь\u003c/b>\u003cspan class=\"q\">Как долго? Как часто?\u003c/span>\u003cdiv class=\"ex\">Она отдыхает каждую неделю. / Она смотрит ТВ целый час.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">каждый / целый / весь год\u003c/div>\u003cdiv class=\"chip\">каждую / целую / всю неделю\u003c/div>\u003cdiv class=\"chip\">каждый / целый / весь день\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>5. Sports and games\u003c/b>\u003cspan class=\"q\">Во что?\u003c/span>\u003cdiv class=\"ex\">Дети любят играть в футбол.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">в баскетбол\u003c/div>\u003cdiv class=\"chip\">в шахматы\u003c/div>\u003cdiv class=\"chip\">в карты\u003c/div>\u003cdiv class=\"chip\">в теннис\u003c/div>\u003cdiv class=\"chip\">в видеоигры\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>6. Prepositions\u003c/b>\u003cspan class=\"q\">Про что? За что?\u003c/span>\u003cdiv class=\"ex\">Он говорит про нашего преподавателя.\u003cbr>Спасибо за помощь. / Отец платит за сына.\u003c/div>\u003c/div>\n","dat":"\n\u003cp>The case of the \u003cb>indirect object\u003c/b>: the recipient, the one who feels, the one whose age it is.\u003c/p>\n\u003ch3>Table 1 · Nouns and adjectives\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Noun\u003c/th>\u003cth>Adjective\u003c/th>\u003cth>Example\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>Masc.\u003c/td>\u003ctd>cons.+у\u003cbr>й→ю · ь→ю\u003c/td>\u003ctd>ый/ой→ому\u003cbr>ий→ему\u003c/td>\u003ctd>новому другу\u003cbr>дорогому чаю\u003cbr>русскому царю\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Fem.\u003c/td>\u003ctd>а→е · я→е\u003cbr>ь→и · ия→ии\u003c/td>\u003ctd>ая→ой\u003cbr>яя→ей\u003c/td>\u003ctd>новой подруге\u003cbr>родной деревне\u003cbr>синей двери\u003cbr>старой фамилии\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Neut.\u003c/td>\u003ctd>о→у · е→ю\u003cbr>ие→ию\u003c/td>\u003ctd>ое→ому\u003cbr>ее→ему\u003c/td>\u003ctd>новому окну\u003cbr>большому морю\u003cbr>синему зданию\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Plural\u003c/td>\u003ctd>cons,а,о → ам\u003cbr>й,ь,е,я → ям\u003c/td>\u003ctd>ые→ым\u003cbr>ие→им\u003c/td>\u003ctd>новым клиентам\u003cbr>русским царям\u003cbr>хорошим гостям\u003cbr>тихим деревням\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Irregular forms\u003c/b>\u003cspan class=\"ru\">мать→матери · дочь→дочери · отец→отцу · друзья→друзьям · братья→братьям · дети→детям · люди→людям · матери→матерям · дочери→дочерям · сыновья→сыновьям · сёстры→сёстрам · отцы→отцам\u003c/span>\u003c/div>\n\u003ch3>Table 2 · Pronouns\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>Personal\u003c/th>\u003cth>Poss. masc./neut.\u003c/th>\u003cth>Poss. fem.\u003c/th>\u003cth>Poss. plural\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>мне\u003cbr>тебе\u003cbr>(н)ему\u003cbr>(н)ей\u003cbr>(н)ему\u003cbr>нам · вам\u003cbr>(н)им\u003c/td>\u003ctd>моему / твоему\u003cbr>его / её / его\u003cbr>нашему / вашему\u003cbr>их\u003c/td>\u003ctd>моей / твоей\u003cbr>его / её / его\u003cbr>нашей / вашей\u003cbr>их\u003c/td>\u003ctd>моим / твоим\u003cbr>его / её / его\u003cbr>нашим / вашим\u003cbr>их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этому (m/n) · этой (f) · этим (pl)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>Memory-saving patterns\u003c/b>\u003cbr>\n· Masculine and neuter have \u003cb>the same endings\u003c/b> in the dative.\u003cbr>\n· The feminine singular is \u003cb>identical to the prepositional\u003c/b> (книге, деревне, жизни).\u003cbr>\n· After a preposition: \u003cspan class=\"ru\">ему→нему, ей→ней, им→ним\u003c/span> (\u003cspan class=\"ru\">по нему, к ней, по ним\u003c/span>).\u003c/div>\n\u003ch3>Functions\u003c/h3>\n\u003cdiv class=\"fn\">\u003cb>1. Indirect object\u003c/b>\u003cspan class=\"q\">Кому? Чему?\u003c/span>\u003cdiv class=\"ex\">Я дарю подарок моему брату.\u003c/div>\n\u003cp style=\"margin-top:8px\">Verbs: \u003cspan class=\"ru\">дарить, давать, помогать, говорить, рассказывать, показывать, объяснять, советовать, обещать, разрешать, покупать, звонить, предлагать\u003c/span>\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>2. Age\u003c/b>\u003cspan class=\"q\">Сколько лет + Dat?\u003c/span>\u003cdiv class=\"ex\">Моему младшему сыну 12 лет.\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>3. Likes with нравиться\u003c/b>\u003cspan class=\"q\">Кому нравится?\u003c/span>\u003cdiv class=\"ex\">Нашему дедушке нравится футбол.\u003c/div>\n\u003cp style=\"margin-top:8px\">⚠️ In Spanish the subject is \"I\"; in Russian \u003cb>the liked thing is the subject\u003c/b> and the person goes in the dative. \u003cspan class=\"ru\">Мне нравятся цветы\u003c/span> (plural → нравят\u003cb>ся\u003c/b>).\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>4. Permission and necessity\u003c/b>\u003cspan class=\"q\">Кому можно / нельзя / нужно / надо?\u003c/span>\u003cdiv class=\"ex\">Этому пациенту нельзя есть сладкое.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">Мне нужен зонт \u003ci>(m)\u003c/i>\u003c/div>\u003cdiv class=\"chip\">Мне нужна вода \u003ci>(f)\u003c/i>\u003c/div>\u003cdiv class=\"chip\">Мне нужно посольство \u003ci>(n)\u003c/i>\u003c/div>\u003cdiv class=\"chip\">Мне нужны друзья \u003ci>(pl)\u003c/i>\u003c/div>\u003cdiv class=\"chip\">Мне нужно есть фрукты \u003ci>(infinitive)\u003c/i>\u003c/div>\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>нужен agrees with the thing needed\u003c/b>, not with the person.\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>5. Physical / emotional state\u003c/b>\u003cspan class=\"q\">Кому?\u003c/span>\u003cdiv class=\"ex\">Молодым студентам скучно на уроке.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">плохо / хорошо\u003c/div>\u003cdiv class=\"chip\">скучно / интересно\u003c/div>\u003cdiv class=\"chip\">холодно / жарко\u003c/div>\u003cdiv class=\"chip\">весело / грустно\u003c/div>\u003cdiv class=\"chip\">трудно / легко\u003c/div>\u003cdiv class=\"chip\">больно / страшно\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>6. Prepositions\u003c/b>\u003cspan class=\"q\">По чему? К кому?\u003c/span>\u003cdiv class=\"ex\">Мы гуляем по красивому парку. (Где?)\u003cbr>Завтра я иду к зубному врачу. (Куда?)\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>к\u003c/b> = to go see a \u003cb>person\u003c/b> (not a place).\u003cbr>\u003cb>по\u003c/b> also in: \u003cspan class=\"ru\">Кто вы по профессии? по национальности?\u003c/span> and with plural days/time: \u003cspan class=\"ru\">по вечерам, по субботам, по утрам\u003c/span>.\u003c/p>\u003c/div>\n","gen":"\n\u003cp>The most complex and most frequent case: \u003cb>possession, absence, quantity and numbers\u003c/b>.\u003c/p>\n\u003ch3>Table 1 · Nouns and adjectives\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Noun\u003c/th>\u003cth>Adjective\u003c/th>\u003cth>Example\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>Masc.\u003c/td>\u003ctd>cons.+а\u003cbr>й→я · ь→я\u003c/td>\u003ctd>ый/ой→ого\u003cbr>ий→его\u003c/td>\u003ctd>нового друга\u003cbr>большого героя\u003cbr>хорошего гостя\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Fem.\u003c/td>\u003ctd>а→ы · я→и\u003cbr>ь→и\u003c/td>\u003ctd>ая→ой\u003cbr>яя→ей\u003c/td>\u003ctd>новой оперы\u003cbr>синей вишни\u003cbr>хорошей обуви\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Neut.\u003c/td>\u003ctd>о→а · е→я\u003cbr>мя→мени\u003c/td>\u003ctd>ое→ого\u003cbr>ее→его\u003c/td>\u003ctd>нового окна\u003cbr>синего моря\u003cbr>хорошего времени\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Pl. masc.\u003c/td>\u003ctd>cons.+ов\u003cbr>й→ев · ь→ей\u003c/td>\u003ctd>ые→ых\u003cbr>ие→их\u003c/td>\u003ctd>новых клиентов\u003cbr>больших героев\u003cbr>дорогих гостей\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Pl. fem.\u003c/td>\u003ctd>а→∅ · я→ь\u003cbr>ь→ей\u003c/td>\u003ctd>ые→ых\u003cbr>ие→их\u003c/td>\u003ctd>новых подруг\u003cbr>дорогих тёть\u003cbr>хороших дверей\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Pl. neut.\u003c/td>\u003ctd>о→∅ · е→ей\u003cbr>мя→мён\u003c/td>\u003ctd>ые→ых\u003cbr>ие→их\u003c/td>\u003ctd>вкусных яблок\u003cbr>больших морей\u003cbr>новых имён\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Irregular forms\u003c/b>\u003cspan class=\"ru\">мать→матери · дочь→дочери · отец→отца · время→времени · деньги→денег · друзья→друзей · братья→братьев · дети→детей · люди→людей · листья→листьев · дочери→дочерей · сёстры→сестёр · матери→матерей · дерево→деревьев · деревни→деревень · врачи→врачей\u003c/span>\u003c/div>\n\u003ch3>Table 2 · Pronouns\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>Personal\u003c/th>\u003cth>Poss. masc./neut.\u003c/th>\u003cth>Poss. fem.\u003c/th>\u003cth>Poss. plural\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>меня\u003cbr>тебя\u003cbr>(н)его\u003cbr>(н)её\u003cbr>(н)его\u003cbr>нас · вас\u003cbr>(н)их\u003c/td>\u003ctd>моего / твоего\u003cbr>его / её / его\u003cbr>нашего / вашего\u003cbr>их\u003c/td>\u003ctd>моей / твоей\u003cbr>его / её / его\u003cbr>нашей / вашей\u003cbr>их\u003c/td>\u003ctd>моих / твоих\u003cbr>его / её / его\u003cbr>наших / ваших\u003cbr>их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этого (m/n) · этой (f) · этих (pl)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>Remember\u003c/b>\u003cbr>\n1. The plural is formed from the nominative \u003cb>SINGULAR\u003c/b>.\u003cbr>\n2. Feminine plural: drop -а; if a consonant cluster remains insert \u003cb>о/е\u003c/b>: \u003cspan class=\"ru\">девушка→девушек\u003c/span>.\u003cbr>\n3. Never \u003cb>ы\u003c/b> after \u003cspan class=\"ru\">г к х ж ч ш щ\u003c/span>: \u003cspan class=\"ru\">подруга→подруги\u003c/span> (not подругы).\u003cbr>\n4. After a preposition: \u003cspan class=\"ru\">его→него, её→неё, их→них\u003c/span> (\u003cspan class=\"ru\">у него, без неё, для них\u003c/span>).\u003c/div>\n\u003ch3>Functions\u003c/h3>\n\u003cdiv class=\"fn\">\u003cb>1. Possession\u003c/b>\u003cspan class=\"q\">Чей? Чья? Чьё? Чьи?\u003c/span>\u003cdiv class=\"ex\">Это машина моего брата.\u003c/div>\n\u003cp style=\"margin-top:8px\">The question agrees with \u003cb>the possessed thing\u003c/b>, not with the possessor.\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>2. Absence\u003c/b>\u003cspan class=\"q\">Кого? Чего?\u003c/span>\u003cdiv class=\"ex\">У меня нет красного карандаша.\u003cbr>У меня не было друзей. / У меня не будет экзамена.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>нет\u003c/b> (present) · \u003cb>не было\u003c/b> (past) · \u003cb>не будет\u003c/b> (future)\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>3. Quantity\u003c/b>\u003cspan class=\"q\">Сколько?\u003c/span>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">много\u003c/div>\u003cdiv class=\"chip\">мало\u003c/div>\u003cdiv class=\"chip\">немного\u003c/div>\u003cdiv class=\"chip\">сколько\u003c/div>\u003cdiv class=\"chip\">несколько\u003c/div>\u003cdiv class=\"chip\">бутылка\u003c/div>\u003cdiv class=\"chip\">килограмм\u003c/div>\u003cdiv class=\"chip\">литр\u003c/div>\u003cdiv class=\"chip\">чашка\u003c/div>\u003cdiv class=\"chip\">стакан\u003c/div>\u003cdiv class=\"chip\">тарелка\u003c/div>\u003cdiv class=\"chip\">пачка\u003c/div>\u003c/div>\n\u003cdiv class=\"ex\">На столе стоит бутылка красного вина.\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>4. After numbers\u003c/b>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">Ending in \u003cb>1\u003c/b> → \u003cb>Nominative\u003c/b>\u003cbr>1 стол, 21 стол\u003c/div>\u003cdiv class=\"chip\">Ending in \u003cb>2,3,4\u003c/b> → \u003cb>Gen. SINGULAR\u003c/b>\u003cbr>два стола, три стола, сорок два стола\u003c/div>\u003cdiv class=\"chip\">Ending in \u003cb>5–9, 0\u003c/b> → \u003cb>Gen. PLURAL\u003c/b>\u003cbr>пять столов, шестьдесят столов\u003c/div>\u003c/div>\n\u003cp style=\"margin-top:8px\">⚠️ With \u003cb>2,3,4\u003c/b> the \u003cb>adjectives\u003c/b> go in the \u003cb>genitive PLURAL\u003c/b>: \u003cspan class=\"ru\">два новых стола\u003c/span>.\u003cbr>⚠️ \u003cb>11–14\u003c/b> are the exception: although they end in 1-4, they take the \u003cb>genitive plural\u003c/b>: \u003cspan class=\"ru\">11 мальчиков, 12 яблок, 14 рассказов\u003c/span>.\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>5. Prepositions\u003c/b>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">\u003cb>без\u003c/b> · Я ем суп без хлеба.\u003c/div>\u003cdiv class=\"chip\">\u003cb>для\u003c/b> · Подарок для моей бабушки.\u003c/div>\u003cdiv class=\"chip\">\u003cb>из\u003c/b> · Мы идём из магазина. / Я из России. / стол из дерева.\u003c/div>\u003cdiv class=\"chip\">\u003cb>до\u003c/b> · До обеда я работаю много.\u003c/div>\u003cdiv class=\"chip\">\u003cb>после\u003c/b> · После ужина мы пьём чай.\u003c/div>\u003cdiv class=\"chip\">\u003cb>у\u003c/b> · У моего брата есть дом. / дом у озера.\u003c/div>\u003cdiv class=\"chip\">\u003cb>около\u003c/b> · Около университета есть завод.\u003c/div>\u003cdiv class=\"chip\">\u003cb>от\u003c/b> · Я получаю письма от родителей.\u003c/div>\u003cdiv class=\"chip\">\u003cb>недалеко от\u003c/b> · Мы живём недалеко от станции метро.\u003c/div>\u003cdiv class=\"chip\">\u003cb>вокруг\u003c/b> · Собака бегает вокруг дома.\u003c/div>\u003c/div>\u003c/div>\n","ins":"\n\u003cp>The case of the \u003cb>instrument\u003c/b>, the \u003cb>company\u003c/b> and the \u003cb>profession\u003c/b>. ⚠️ As an instrument, \u003cb>WITHOUT a preposition\u003c/b>.\u003c/p>\n\u003ch3>Table 1 · Nouns and adjectives\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Noun\u003c/th>\u003cth>Adjective\u003c/th>\u003cth>Example\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>Masc.\u003c/td>\u003ctd>cons.+ом\u003cbr>й→ем · ь→ем\u003c/td>\u003ctd>ый→ым\u003cbr>ой→ым/им\u003cbr>ий→им\u003c/td>\u003ctd>новым другом\u003cbr>дорогим чаем\u003cbr>русским царём\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Fem.\u003c/td>\u003ctd>а→ой · я→ей\u003cbr>ь → +ю\u003c/td>\u003ctd>ая→ой\u003cbr>яя→ей\u003c/td>\u003ctd>новой подругой\u003cbr>родной деревней\u003cbr>синей дверью\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Neut.\u003c/td>\u003ctd>о→ом\u003cbr>е→ем\u003c/td>\u003ctd>ое→ым\u003cbr>ее→им\u003c/td>\u003ctd>новым окном\u003cbr>большим морем\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Plural\u003c/td>\u003ctd>cons,а,о → ами\u003cbr>й,ь,е,я → ями\u003c/td>\u003ctd>ые→ыми\u003cbr>ие→ими\u003c/td>\u003ctd>новыми клиентами\u003cbr>русскими царями\u003cbr>хорошими гостями\u003cbr>тихими деревнями\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Irregular forms\u003c/b>\u003cspan class=\"ru\">мать→матерью · дочь→дочерью · отец→отцом · друзья→друзьями · братья→братьями · дети→детьми · люди→людьми · матери→матерями · дочери→дочерьми · сыновья→сыновьями · сёстры→сёстрами · отцы→отцами\u003c/span>\u003c/div>\n\u003ch3>Table 2 · Pronouns\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>Personal\u003c/th>\u003cth>Poss. masc./neut.\u003c/th>\u003cth>Poss. fem.\u003c/th>\u003cth>Poss. plural\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>мной\u003cbr>тобой\u003cbr>(н)им\u003cbr>(н)ей\u003cbr>(н)им\u003cbr>нами · вами\u003cbr>(н)ими\u003c/td>\u003ctd>моим / твоим\u003cbr>его / её / его\u003cbr>нашим / вашим\u003cbr>их\u003c/td>\u003ctd>моей / твоей\u003cbr>его / её / его\u003cbr>нашей / вашей\u003cbr>их\u003c/td>\u003ctd>моими / твоими\u003cbr>его / её / его\u003cbr>нашими / вашими\u003cbr>их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этим (m/n) · этой (f) · этими (pl)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>Spelling and the epenthetic н-\u003c/b>\u003cbr>\n· Never \u003cb>unstressed о\u003c/b> after \u003cspan class=\"ru\">ш ж ч щ ц\u003c/span> → write \u003cb>е\u003c/b>: \u003cspan class=\"ru\">с курицей, с кашей\u003c/span> (not курицой/кашой).\u003cbr>\n· \u003cb>Without a preposition\u003c/b>: \u003cspan class=\"ru\">Это карандаш. Я им пишу.\u003c/span>\u003cbr>\n· \u003cb>With a preposition\u003c/b>: \u003cspan class=\"ru\">Это студент. Я с ним говорю.\u003c/span> → им→ним, ей→ней, ими→ними.\u003c/div>\n\u003ch3>Functions\u003c/h3>\n\u003cdiv class=\"fn\">\u003cb>1. Instrument of the action\u003c/b>\u003cspan class=\"q\">Кем? Чем?\u003c/span>\u003cdiv class=\"ex\">Я пишу красным карандашом.\u003c/div>\n\u003cp style=\"margin-top:8px\">⚠️ \u003cb>The instrumental trap No. 1:\u003c/b>\u003c/p>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">Я ем суп \u003cb>ложкой\u003c/b>.\u003cbr>\u003ci>I use the spoon = tool → WITHOUT с\u003c/i>\u003c/div>\u003cdiv class=\"chip\">Я иду на кухню \u003cb>с ложкой\u003c/b>.\u003cbr>\u003ci>I carry it with me = company → WITH с\u003c/i>\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>2. Time expressions\u003c/b>\u003cspan class=\"q\">Когда?\u003c/span>\u003cdiv class=\"ex\">Мы были в Москве прошлой весной.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">зимой\u003c/div>\u003cdiv class=\"chip\">весной\u003c/div>\u003cdiv class=\"chip\">летом\u003c/div>\u003cdiv class=\"chip\">осенью\u003c/div>\u003cdiv class=\"chip\">утром\u003c/div>\u003cdiv class=\"chip\">днём\u003c/div>\u003cdiv class=\"chip\">вечером\u003c/div>\u003cdiv class=\"chip\">ночью\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>3. In place of an adverb (с + Instr)\u003c/b>\u003cspan class=\"q\">Как?\u003c/span>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">с радостью\u003c/div>\u003cdiv class=\"chip\">с грустью\u003c/div>\u003cdiv class=\"chip\">с осторожностью\u003c/div>\u003cdiv class=\"chip\">с трудом\u003c/div>\u003cdiv class=\"chip\">с ужасом\u003c/div>\u003cdiv class=\"chip\">с раздражением\u003c/div>\u003cdiv class=\"chip\">с удивлением\u003c/div>\u003cdiv class=\"chip\">с нетерпением\u003c/div>\u003cdiv class=\"chip\">с улыбкой\u003c/div>\u003cdiv class=\"chip\">со слезами\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>4. With certain verbs\u003c/b>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">\u003cb>быть\u003c/b> · Он был известным писателем.\u003c/div>\u003cdiv class=\"chip\">\u003cb>стать\u003c/b> · Она хочет стать балериной.\u003c/div>\u003cdiv class=\"chip\">\u003cb>работать\u003c/b> · Мой муж работает инженером.\u003c/div>\u003cdiv class=\"chip\">\u003cb>заниматься\u003c/b> · Мы любим заниматься спортом.\u003c/div>\u003cdiv class=\"chip\">\u003cb>интересоваться\u003c/b> · Мальчик интересуется физикой.\u003c/div>\u003cdiv class=\"chip\">\u003cb>гордиться\u003c/b> · Мать гордится сыном.\u003c/div>\u003cdiv class=\"chip\">\u003cb>пользоваться\u003c/b> · Студенты пользуются словарём.\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>5. Prepositions\u003c/b>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">\u003cb>с/со\u003c/b> · Я люблю мясо с картошкой.\u003c/div>\u003cdiv class=\"chip\">\u003cb>под\u003c/b> · Кошка сидит под столом.\u003c/div>\u003cdiv class=\"chip\">\u003cb>над\u003c/b> · Самолёт летает над городом.\u003c/div>\u003cdiv class=\"chip\">\u003cb>перед\u003c/b> · Автобус стоит перед театром.\u003c/div>\u003cdiv class=\"chip\">\u003cb>за\u003c/b> · Очки лежали за креслом.\u003c/div>\u003cdiv class=\"chip\">\u003cb>рядом с\u003c/b> · Рядом с окном стоит ТВ.\u003c/div>\u003cdiv class=\"chip\">\u003cb>вместе с\u003c/b> · Я еду вместе с другом.\u003c/div>\u003cdiv class=\"chip\">\u003cb>между\u003c/b> · Наш дом между парком и аптекой.\u003c/div>\u003c/div>\n\u003cp style=\"margin-top:8px\">⚠️ \u003cb>за + Instr\u003c/b> = behind (static). \u003cb>за + Acc\u003c/b> = \"to go get / to fetch\": \u003cspan class=\"ru\">Я иду в магазин за свежим хлебом\u003c/span> → Instr.\u003c/p>\u003c/div>\n","nom":"\n\u003cp>It is the \u003cb>basic form\u003c/b> of the word: the one you find in the dictionary. The \u003cb>subject\u003c/b> of the sentence always goes in the nominative. It has only one function.\u003c/p>\n\u003ch3>Table 1 · Nouns\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Masculine\u003c/th>\u003cth>Feminine\u003c/th>\u003cth>Neuter\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>Singular\u003c/td>\u003ctd>cons.: друг\u003cbr>й: чай, музей\u003cbr>ь: день, гость\u003c/td>\u003ctd>а: фирма\u003cbr>я: тётя, деревня\u003cbr>ь: мать, ночь\u003c/td>\u003ctd>о: окно\u003cbr>е: море\u003cbr>мя: имя, время\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Plural\u003c/td>\u003ctd>cons.+ы: студенты\u003cbr>й,ь → и: музеи, гости\u003c/td>\u003ctd>а → ы: машины\u003cbr>я,ь → и: деревни, ночи\u003c/td>\u003ctd>о → а: окна\u003cbr>е → я: моря\u003cbr>мя → мена: имена\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Irregular plurals\u003c/b>\u003cspan class=\"ru\">друг→друзья · брат→братья · сын→сыновья · город→города · дом→дома · сестра→сёстры · дерево→деревья · глаз→глаза · ребёнок→дети · человек→люди · мать→матери · дочь→дочери\u003c/span>\u003cbr>\u003cbr>\u003cb>Invariable words:\u003c/b> \u003cspan class=\"ru\">пальто · пианино · метро · кафе · такси\u003c/span>\u003c/div>\n\u003ch3>Table 2 · Adjectives\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>Masc.\u003c/th>\u003cth>Fem.\u003c/th>\u003cth>Neut.\u003c/th>\u003cth>Plural\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>ой / ый / ий\u003c/td>\u003ctd>ая / яя\u003c/td>\u003ctd>ое / ее\u003c/td>\u003ctd>ые / ие\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>большой дом\u003cbr>новый друг\u003cbr>синий цвет\u003c/td>\u003ctd>большая страна\u003cbr>новая подруга\u003cbr>синяя ручка\u003c/td>\u003ctd>большое окно\u003cbr>новое пиво\u003cbr>синее небо\u003c/td>\u003ctd>большие дома\u003cbr>новые друзья\u003cbr>синие ручки\u003c/td>\u003c/tr>\u003c/table>\n\u003ch3>Table 3 · Pronouns\u003c/h3>\n\u003cp class=\"ru\">\u003cb>Personal:\u003c/b> я · ты · он · она · оно · мы · вы · они\u003c/p>\n\u003ctable>\u003ctr>\u003cth>Masc.\u003c/th>\u003cth>Fem.\u003c/th>\u003cth>Neut.\u003c/th>\u003cth>Plural\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>мой / твой\u003cbr>его / её / его\u003cbr>наш / ваш / их\u003c/td>\u003ctd>моя / твоя\u003cbr>его / её / его\u003cbr>наша / ваша / их\u003c/td>\u003ctd>моё / твоё\u003cbr>его / её / его\u003cbr>наше / ваше / их\u003c/td>\u003ctd>мои / твои\u003cbr>его / её / его\u003cbr>наши / ваши / их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этот (m) · эта (f) · это (n) · эти (pl)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>4 golden rules\u003c/b>\u003cbr>\n1. The only ending shared by several genders is \u003cb>ь\u003c/b> → you have to look up the gender in the dictionary.\u003cbr>\n2. \u003cspan class=\"ru\">дедушка\u003c/span> and \u003cspan class=\"ru\">дядя\u003c/span> are \u003cb>masculine\u003c/b> even though they end in -а/-я.\u003cbr>\n3. Never write \u003cb>ы\u003c/b> after \u003cspan class=\"ru\">г к х ж ч ш щ\u003c/span> → write \u003cb>и\u003c/b>. \u003cspan class=\"ru\">врач→врачи\u003c/span>, \u003cspan class=\"ru\">подруга→подруги\u003c/span>.\u003cbr>\n4. Adjectives and possessives \u003cb>agree\u003c/b> in gender, number and case: \u003cspan class=\"ru\">моя большая деревня\u003c/span>.\u003c/div>\n\u003cdiv class=\"note\">\u003cb>⚠️ Classic exam trap\u003c/b>\u003cbr>\u003cspan class=\"ru\">животное\u003c/span> (animal) and \u003cspan class=\"ru\">насекомое\u003c/span> (insect) mean living beings, but grammatically they are \u003cb>INANIMATE\u003c/b>. Their accusative = nominative.\u003c/div>\n","prep":"\n\u003cp>The simplest case. \u003cb>It always takes a preposition\u003c/b> (в, на, о/об/обо, при).\u003c/p>\n\u003ch3>Table 1 · Nouns and adjectives\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Noun\u003c/th>\u003cth>Adjective\u003c/th>\u003cth>Example\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>Masc.\u003c/td>\u003ctd>cons.+е\u003cbr>й→е\u003cbr>ь→е\u003c/td>\u003ctd>ый→ом\u003cbr>ой→ом\u003cbr>ий→ем\u003c/td>\u003ctd>новом доме\u003cbr>большом музее\u003cbr>хорошем июне\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Fem.\u003c/td>\u003ctd>а→е · я→е\u003cbr>ь→и · ия→ии\u003c/td>\u003ctd>ая→ой\u003cbr>яя→ей\u003c/td>\u003ctd>новой книге\u003cbr>родной деревне\u003cbr>синей двери\u003cbr>старой фамилии\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Neut.\u003c/td>\u003ctd>о→е · е→е\u003cbr>ие→ии\u003c/td>\u003ctd>ое→ом\u003cbr>ее→ем\u003c/td>\u003ctd>новом окне\u003cbr>большом море\u003cbr>синем здании\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Plural\u003c/td>\u003ctd>cons,а,о → ах\u003cbr>й,ь,е,я → ях\u003c/td>\u003ctd>ые→ых\u003cbr>ие→их\u003c/td>\u003ctd>старых книгах\u003cbr>больших морях\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Exceptions · the 2nd prepositional in -у\u003c/b>\n\u003cspan class=\"ru\">порт → в порту \u003ci>(but: о порте)\u003c/i>\u003cbr>год → в году \u003ci>(but: о годе)\u003c/i>\u003cbr>лес → в лесу \u003ci>(but: о лесе)\u003c/i>\u003cbr>пол → на полу \u003ci>(but: о поле)\u003c/i>\u003cbr>мост → на мосту \u003ci>(but: о мосте)\u003c/i>\u003cbr>сад → в саду \u003ci>(but: о саде)\u003c/i>\u003cbr>угол → в/на углу \u003ci>(but: об угле)\u003c/i>\u003cbr>шкаф → в/на шкафу \u003ci>(but: о шкафе)\u003c/i>\u003cbr>аэропорт → в аэропорту\u003c/span>\u003cbr>\u003cbr>\n\u003cb>The key:\u003c/b> with \u003cb>в/на + place (Где?)\u003c/b> → stressed \u003cb>-у\u003c/b>. With \u003cb>о + topic (О чём?)\u003c/b> → normal \u003cb>-е\u003c/b>.\u003cbr>\u003cbr>\n\u003cspan class=\"ru\">дочь → дочери · мать → матери\u003c/span>\u003c/div>\n\u003cdiv class=\"exc\">\u003cb>Irregular plurals\u003c/b>\u003cspan class=\"ru\">братья→братьях · друзья→друзьях · сыновья→сыновьях · англичане→англичанах · дочери→дочерях · матери→матерях · дети→детях · люди→людях · отцы→отцах\u003c/span>\u003c/div>\n\u003ch3>Table 2 · Pronouns\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>Personal\u003c/th>\u003cth>Poss. masc./n.\u003c/th>\u003cth>Poss. fem.\u003c/th>\u003cth>Poss. plural\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>(обо) мне\u003cbr>(о) тебе\u003cbr>(о) нём\u003cbr>(о) ней\u003cbr>(о) нём\u003cbr>(о) нас\u003cbr>(о) вас\u003cbr>(о) них\u003c/td>\u003ctd>моём / твоём\u003cbr>его / её / его\u003cbr>нашем / вашем\u003cbr>их\u003c/td>\u003ctd>моей / твоей\u003cbr>его / её / его\u003cbr>нашей / вашей\u003cbr>их\u003c/td>\u003ctd>моих / твоих\u003cbr>его / её / его\u003cbr>наших / ваших\u003cbr>их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этом (m/n) · этой (f) · этих (pl)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>Remember\u003c/b>\u003cbr>1. Never \u003cb>ы, ю, я\u003c/b> after \u003cspan class=\"ru\">г к х ж ч ш щ\u003c/span> → \u003cb>и, у, а\u003c/b>. Never \u003cb>unstressed о\u003c/b> after \u003cspan class=\"ru\">ж ч ш щ ц\u003c/span>.\u003cbr>2. The plural is formed from the nominative \u003cb>SINGULAR\u003c/b>.\u003cbr>3. \u003cspan class=\"ru\">его, её, их\u003c/span> are \u003cb>ALWAYS invariable\u003c/b>.\u003cbr>4. \u003cb>о → об\u003c/b> before a vowel (\u003cspan class=\"ru\">об экономике\u003c/span>). \u003cb>о → обо\u003c/b> before \u003cspan class=\"ru\">мне\u003c/span> (\u003cspan class=\"ru\">обо мне\u003c/span>).\u003c/div>\n\u003ch3>Functions\u003c/h3>\n\u003cdiv class=\"fn\">\u003cb>1. Place\u003c/b>\u003cspan class=\"q\">Где?\u003c/span>\u003cdiv class=\"ex\">Я живу в большом красивом городе.\u003c/div>\n\u003cp style=\"margin-top:8px\">Always with \u003cb>на\u003c/b>:\u003c/p>\u003cdiv class=\"cols2\">\n\u003cdiv class=\"chip\">на уроке\u003c/div>\u003cdiv class=\"chip\">на заводе\u003c/div>\u003cdiv class=\"chip\">на почте\u003c/div>\u003cdiv class=\"chip\">на вокзале\u003c/div>\u003cdiv class=\"chip\">на выставке\u003c/div>\u003cdiv class=\"chip\">на улице\u003c/div>\u003cdiv class=\"chip\">на стене\u003c/div>\u003cdiv class=\"chip\">на площади\u003c/div>\u003cdiv class=\"chip\">на севере\u003c/div>\u003cdiv class=\"chip\">на родине\u003c/div>\u003cdiv class=\"chip\">на острове\u003c/div>\u003cdiv class=\"chip\">на Земле\u003c/div>\u003cdiv class=\"chip\">на работе\u003c/div>\u003cdiv class=\"chip\">на этаже\u003c/div>\u003cdiv class=\"chip\">на юге\u003c/div>\u003cdiv class=\"chip\">на западе\u003c/div>\u003cdiv class=\"chip\">на востоке\u003c/div>\u003cdiv class=\"chip\">на рынке\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>2. Time\u003c/b>\u003cspan class=\"q\">Когда?\u003c/span>\u003cdiv class=\"ex\">Я был в Москве в январе.\u003c/div>\n\u003cp style=\"margin-top:8px\">Months + \u003cspan class=\"ru\">год, неделя, месяц\u003c/span>:\u003c/p>\u003cdiv class=\"cols2\">\n\u003cdiv class=\"chip\">в январе · феврале · марте\u003c/div>\u003cdiv class=\"chip\">в апреле · мае · июне\u003c/div>\u003cdiv class=\"chip\">в июле · августе · сентябре\u003c/div>\u003cdiv class=\"chip\">в октябре · ноябре · декабре\u003c/div>\u003cdiv class=\"chip\">на этой / прошлой / следующей неделе\u003c/div>\u003cdiv class=\"chip\">в этом / прошлом / следующем году\u003c/div>\u003cdiv class=\"chip\">в этом / прошлом / следующем месяце\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>3. Topic\u003c/b>\u003cspan class=\"q\">О чём? О ком?\u003c/span>\u003cdiv class=\"ex\">Я говорю о новом фильме.\u003c/div>\n\u003cp style=\"margin-top:8px\">Verbs: \u003cspan class=\"ru\">говорить, рассказывать, писать, читать, спрашивать, думать, мечтать, вспоминать, спорить\u003c/span>\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>4. Means of transport\u003c/b>\u003cspan class=\"q\">На чём?\u003c/span>\u003cdiv class=\"ex\">Я еду в университет на автобусе.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>Invariable exceptions:\u003c/b> \u003cspan class=\"ru\">метро, такси\u003c/span>\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>5. Musical instruments\u003c/b>\u003cspan class=\"q\">На чём?\u003c/span>\u003cdiv class=\"ex\">Я играю на гитаре.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>Exception:\u003c/b> \u003cspan class=\"ru\">пианино\u003c/span> is invariable.\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>6. Clothes\u003c/b>\u003cspan class=\"q\">В чём?\u003c/span>\u003cdiv class=\"ex\">На работе я всегда в галстуке и костюме.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>Exception:\u003c/b> \u003cspan class=\"ru\">пальто\u003c/span> is invariable.\u003c/p>\u003c/div>\n","rev":"\n\u003cp>\u003cb>Review exercises\u003c/b> that mix \u003cb>all the cases\u003c/b> of the level: you have to deduce the correct case from the context (preposition, verb, function).\u003c/p>\n\u003cdiv class=\"note\">\u003cb>How to use them\u003c/b>\u003cbr>\n· Do them \u003cb>after\u003c/b> practicing each case individually.\u003cbr>\n· Here it is not indicated which case to use: you have to deduce it from the context (preposition, verb, function).\u003cbr>\n· If you get it wrong, go back to the theory of the corresponding case.\u003cbr>\n· The last exercise is a \u003cb>fill-in-the-blank text\u003c/b> that integrates the whole level.\u003c/div>\n"},"ru":{"acc":"\n\u003cp>Падеж \u003cb>прямого дополнения\u003c/b> и \u003cb>направления\u003c/b>. Главный ключ: \u003cb>одушевлённое vs неодушевлённое\u003c/b>.\u003c/p>\n\u003ch3>Таблица 1 · Существительные и прилагательные\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Существительное\u003c/th>\u003cth>Прилагательное\u003c/th>\u003cth>Пример\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>М.р. одушевл.\u003c/td>\u003ctd>согл.+а\u003cbr>й→я · ь→я\u003c/td>\u003ctd>ый/ой→ого\u003cbr>ий→его\u003c/td>\u003ctd>нового друга\u003cbr>большого героя\u003cbr>хорошего гостя\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>М.р. неодушевл.\u003c/td>\u003ctd colspan=\"3\">\u003cb>В. п. = И. п.\u003c/b> → новый дом\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Ж.р.\u003c/td>\u003ctd>а→у · я→ю\u003cbr>ь→ь\u003c/td>\u003ctd>ая→ую\u003cbr>яя→юю\u003c/td>\u003ctd>новую подругу\u003cbr>синюю вишню\u003cbr>хорошую обувь\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Ср.р.\u003c/td>\u003ctd colspan=\"3\">\u003cb>В. п. = И. п.\u003c/b> → большое окно\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Мн. ч. одушевл.\u003c/td>\u003ctd>согл.+ов\u003cbr>й→ев · ь→ей\u003cbr>а→∅ · я→ь\u003c/td>\u003ctd>ые→ых\u003cbr>ие→их\u003c/td>\u003ctd>новых клиентов\u003cbr>больших героев\u003cbr>гостей · подруг · тёть\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Мн. ч. неодушевл.\u003c/td>\u003ctd colspan=\"3\">\u003cb>В. п. = И. п.\u003c/b> → новые книги\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Неправильные формы мн. ч. (одушевл.)\u003c/b>\u003cspan class=\"ru\">дочери→дочерей · матери→матерей · сыновья→сыновей · друзья→друзей · братья→братьев · дети→детей · люди→людей · сёстры→сестёр · врач→врачей\u003c/span>\u003c/div>\n\u003ch3>Таблица 2 · Местоимения\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>Личные\u003c/th>\u003cth>Притяж. м.р. одушевл. / неодушевл.\u003c/th>\u003cth>Ж.р.\u003c/th>\u003cth>Ср.р.\u003c/th>\u003cth>Мн. ч. одушевл. / неодушевл.\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>меня\u003cbr>тебя\u003cbr>(н)его\u003cbr>(н)её\u003cbr>(н)его\u003cbr>нас · вас\u003cbr>(н)их\u003c/td>\u003ctd>моего / мой\u003cbr>твоего / твой\u003cbr>его / его\u003cbr>её / её\u003cbr>нашего / наш\u003cbr>вашего / ваш\u003cbr>их / их\u003c/td>\u003ctd>мою\u003cbr>твою\u003cbr>его\u003cbr>её\u003cbr>его\u003cbr>нашу\u003cbr>вашу\u003cbr>их\u003c/td>\u003ctd>моё\u003cbr>твоё\u003cbr>его\u003cbr>её\u003cbr>его\u003cbr>наше\u003cbr>ваше\u003cbr>их\u003c/td>\u003ctd>моих / мои\u003cbr>твоих / твои\u003cbr>его / его\u003cbr>её / её\u003cbr>наших / наши\u003cbr>ваших / ваши\u003cbr>их / их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этого (м.р. одушевл.) · этот (м.р. неодушевл.) · эту (ж.р.) · это (ср.р.) · этих (мн. ч. одушевл.) · эти (мн. ч. неодушевл.)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>3 критических правила\u003c/b>\u003cbr>\n1. Мн. ч. образуется от именительного падежа \u003cb>ЕД. Ч.\u003c/b>.\u003cbr>\n2. Мужской род на \u003cspan class=\"ru\">ж ч ш щ\u003c/span> → мн. ч. \u003cb>-ей\u003c/b>, не -ов: \u003cspan class=\"ru\">врач → врачей\u003c/span>.\u003cbr>\n3. Ж.р. одушевл. мн. ч.: уберите -а. Если остаётся \u003cb>группа согласных\u003c/b>, вставьте \u003cb>о\u003c/b> или \u003cb>е\u003c/b> (е после ш/ж/ч/щ): \u003cspan class=\"ru\">девушка → девушк → девушек\u003c/span>; \u003cspan class=\"ru\">кошка → кошек\u003c/span>; \u003cspan class=\"ru\">студентка → студенток\u003c/span>.\u003cbr>\n4. После предлога: \u003cspan class=\"ru\">его→него, её→неё, их→них\u003c/span> (\u003cspan class=\"ru\">на него, про неё, за них\u003c/span>).\u003c/div>\n\u003ch3>Значения\u003c/h3>\n\u003cdiv class=\"fn\">\u003cb>1. Прямое дополнение\u003c/b>\u003cspan class=\"q\">Кого? Что?\u003c/span>\u003cdiv class=\"ex\">Вчера я видел моего друга. / Я видел красивый дом.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cspan class=\"ru\">зовут\u003c/span> требует винительного падежа: \u003cspan class=\"ru\">Меня зовут Наташа. Моего друга зовут Иван.\u003c/span>\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>2. Направление (движение)\u003c/b>\u003cspan class=\"q\">Куда?\u003c/span>\u003cdiv class=\"ex\">Я иду на интересную выставку.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>в/на + Винительный\u003c/b> = движение · \u003cb>в/на + Предложный\u003c/b> = без движения.\u003cbr>\u003cspan class=\"ru\">Я работаю на заводе\u003c/span> (П. п.) ↔ \u003cspan class=\"ru\">Я иду на завод\u003c/span> (В. п.)\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>3. Дни недели\u003c/b>\u003cspan class=\"q\">Когда?\u003c/span>\u003cdiv class=\"ex\">Я был в Москве в прошлую субботу.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">в понедельник\u003c/div>\u003cdiv class=\"chip\">во вторник\u003c/div>\u003cdiv class=\"chip\">в среду\u003c/div>\u003cdiv class=\"chip\">в четверг\u003c/div>\u003cdiv class=\"chip\">в пятницу\u003c/div>\u003cdiv class=\"chip\">в субботу\u003c/div>\u003cdiv class=\"chip\">в воскресенье\u003c/div>\u003cdiv class=\"chip\">в выходные\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>4. целый / каждый / весь\u003c/b>\u003cspan class=\"q\">Как долго? Как часто?\u003c/span>\u003cdiv class=\"ex\">Она отдыхает каждую неделю. / Она смотрит ТВ целый час.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">каждый / целый / весь год\u003c/div>\u003cdiv class=\"chip\">каждую / целую / всю неделю\u003c/div>\u003cdiv class=\"chip\">каждый / целый / весь день\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>5. Спорт и игры\u003c/b>\u003cspan class=\"q\">Во что?\u003c/span>\u003cdiv class=\"ex\">Дети любят играть в футбол.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">в баскетбол\u003c/div>\u003cdiv class=\"chip\">в шахматы\u003c/div>\u003cdiv class=\"chip\">в карты\u003c/div>\u003cdiv class=\"chip\">в теннис\u003c/div>\u003cdiv class=\"chip\">в видеоигры\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>6. Предлоги\u003c/b>\u003cspan class=\"q\">Про что? За что?\u003c/span>\u003cdiv class=\"ex\">Он говорит про нашего преподавателя.\u003cbr>Спасибо за помощь. / Отец платит за сына.\u003c/div>\u003c/div>\n","dat":"\n\u003cp>Падеж \u003cb>косвенного дополнения\u003c/b>: адресат, тот, кто чувствует, тот, чей возраст.\u003c/p>\n\u003ch3>Таблица 1 · Существительные и прилагательные\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Существительное\u003c/th>\u003cth>Прилагательное\u003c/th>\u003cth>Пример\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>М.р.\u003c/td>\u003ctd>согл.+у\u003cbr>й→ю · ь→ю\u003c/td>\u003ctd>ый/ой→ому\u003cbr>ий→ему\u003c/td>\u003ctd>новому другу\u003cbr>дорогому чаю\u003cbr>русскому царю\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Ж.р.\u003c/td>\u003ctd>а→е · я→е\u003cbr>ь→и · ия→ии\u003c/td>\u003ctd>ая→ой\u003cbr>яя→ей\u003c/td>\u003ctd>новой подруге\u003cbr>родной деревне\u003cbr>синей двери\u003cbr>старой фамилии\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Ср.р.\u003c/td>\u003ctd>о→у · е→ю\u003cbr>ие→ию\u003c/td>\u003ctd>ое→ому\u003cbr>ее→ему\u003c/td>\u003ctd>новому окну\u003cbr>большому морю\u003cbr>синему зданию\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Множественное число\u003c/td>\u003ctd>согл,а,о → ам\u003cbr>й,ь,е,я → ям\u003c/td>\u003ctd>ые→ым\u003cbr>ие→им\u003c/td>\u003ctd>новым клиентам\u003cbr>русским царям\u003cbr>хорошим гостям\u003cbr>тихим деревням\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Неправильные формы\u003c/b>\u003cspan class=\"ru\">мать→матери · дочь→дочери · отец→отцу · друзья→друзьям · братья→братьям · дети→детям · люди→людям · матери→матерям · дочери→дочерям · сыновья→сыновьям · сёстры→сёстрам · отцы→отцам\u003c/span>\u003c/div>\n\u003ch3>Таблица 2 · Местоимения\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>Личные\u003c/th>\u003cth>Притяж. м.р./ср.р.\u003c/th>\u003cth>Притяж. ж.р.\u003c/th>\u003cth>Притяж. мн. ч.\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>мне\u003cbr>тебе\u003cbr>(н)ему\u003cbr>(н)ей\u003cbr>(н)ему\u003cbr>нам · вам\u003cbr>(н)им\u003c/td>\u003ctd>моему / твоему\u003cbr>его / её / его\u003cbr>нашему / вашему\u003cbr>их\u003c/td>\u003ctd>моей / твоей\u003cbr>его / её / его\u003cbr>нашей / вашей\u003cbr>их\u003c/td>\u003ctd>моим / твоим\u003cbr>его / её / его\u003cbr>нашим / вашим\u003cbr>их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этому (м.р./ср.р.) · этой (ж.р.) · этим (мн. ч.)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>Приёмы для запоминания\u003c/b>\u003cbr>\n· Мужской и средний род имеют \u003cb>одинаковые окончания\u003c/b> в дательном.\u003cbr>\n· Женский род ед. ч. \u003cb>совпадает с предложным\u003c/b> (книге, деревне, жизни).\u003cbr>\n· После предлога: \u003cspan class=\"ru\">ему→нему, ей→ней, им→ним\u003c/span> (\u003cspan class=\"ru\">по нему, к ней, по ним\u003c/span>).\u003c/div>\n\u003ch3>Значения\u003c/h3>\n\u003cdiv class=\"fn\">\u003cb>1. Косвенное дополнение\u003c/b>\u003cspan class=\"q\">Кому? Чему?\u003c/span>\u003cdiv class=\"ex\">Я дарю подарок моему брату.\u003c/div>\n\u003cp style=\"margin-top:8px\">Глаголы: \u003cspan class=\"ru\">дарить, давать, помогать, говорить, рассказывать, показывать, объяснять, советовать, обещать, разрешать, покупать, звонить, предлагать\u003c/span>\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>2. Возраст\u003c/b>\u003cspan class=\"q\">Сколько лет + Д. п.?\u003c/span>\u003cdiv class=\"ex\">Моему младшему сыну 12 лет.\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>3. Глагол нравиться\u003c/b>\u003cspan class=\"q\">Кому нравится?\u003c/span>\u003cdiv class=\"ex\">Нашему дедушке нравится футбол.\u003c/div>\n\u003cp style=\"margin-top:8px\">⚠️ По-испански подлежащее — \"я\"; по-русски \u003cb>то, что нравится, — подлежащее\u003c/b>, а человек стоит в дательном падеже. \u003cspan class=\"ru\">Мне нравятся цветы\u003c/span> (мн. ч. → нравят\u003cb>ся\u003c/b>).\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>4. Разрешение и необходимость\u003c/b>\u003cspan class=\"q\">Кому можно / нельзя / нужно / надо?\u003c/span>\u003cdiv class=\"ex\">Этому пациенту нельзя есть сладкое.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">Мне нужен зонт \u003ci>(м.р.)\u003c/i>\u003c/div>\u003cdiv class=\"chip\">Мне нужна вода \u003ci>(ж.р.)\u003c/i>\u003c/div>\u003cdiv class=\"chip\">Мне нужно посольство \u003ci>(ср.р.)\u003c/i>\u003c/div>\u003cdiv class=\"chip\">Мне нужны друзья \u003ci>(мн. ч.)\u003c/i>\u003c/div>\u003cdiv class=\"chip\">Мне нужно есть фрукты \u003ci>(инфинитив)\u003c/i>\u003c/div>\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>нужен согласуется с тем, что нужно\u003c/b>, а не с человеком.\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>5. Физическое / эмоциональное состояние\u003c/b>\u003cspan class=\"q\">Кому?\u003c/span>\u003cdiv class=\"ex\">Молодым студентам скучно на уроке.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">плохо / хорошо\u003c/div>\u003cdiv class=\"chip\">скучно / интересно\u003c/div>\u003cdiv class=\"chip\">холодно / жарко\u003c/div>\u003cdiv class=\"chip\">весело / грустно\u003c/div>\u003cdiv class=\"chip\">трудно / легко\u003c/div>\u003cdiv class=\"chip\">больно / страшно\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>6. Предлоги\u003c/b>\u003cspan class=\"q\">По чему? К кому?\u003c/span>\u003cdiv class=\"ex\">Мы гуляем по красивому парку. (Где?)\u003cbr>Завтра я иду к зубному врачу. (Куда?)\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>к\u003c/b> = идти к \u003cb>человеку\u003c/b> (не к месту).\u003cbr>\u003cb>по\u003c/b> также в: \u003cspan class=\"ru\">Кто вы по профессии? по национальности?\u003c/span> и с днями/временем во мн. ч.: \u003cspan class=\"ru\">по вечерам, по субботам, по утрам\u003c/span>.\u003c/p>\u003c/div>\n","gen":"\n\u003cp>Самый сложный и самый частотный падеж: \u003cb>принадлежность, отсутствие, количество и числа\u003c/b>.\u003c/p>\n\u003ch3>Таблица 1 · Существительные и прилагательные\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Существительное\u003c/th>\u003cth>Прилагательное\u003c/th>\u003cth>Пример\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>М.р.\u003c/td>\u003ctd>согл.+а\u003cbr>й→я · ь→я\u003c/td>\u003ctd>ый/ой→ого\u003cbr>ий→его\u003c/td>\u003ctd>нового друга\u003cbr>большого героя\u003cbr>хорошего гостя\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Ж.р.\u003c/td>\u003ctd>а→ы · я→и\u003cbr>ь→и\u003c/td>\u003ctd>ая→ой\u003cbr>яя→ей\u003c/td>\u003ctd>новой оперы\u003cbr>синей вишни\u003cbr>хорошей обуви\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Ср.р.\u003c/td>\u003ctd>о→а · е→я\u003cbr>мя→мени\u003c/td>\u003ctd>ое→ого\u003cbr>ее→его\u003c/td>\u003ctd>нового окна\u003cbr>синего моря\u003cbr>хорошего времени\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Мн. ч. м.р.\u003c/td>\u003ctd>согл.+ов\u003cbr>й→ев · ь→ей\u003c/td>\u003ctd>ые→ых\u003cbr>ие→их\u003c/td>\u003ctd>новых клиентов\u003cbr>больших героев\u003cbr>дорогих гостей\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Мн. ч. ж.р.\u003c/td>\u003ctd>а→∅ · я→ь\u003cbr>ь→ей\u003c/td>\u003ctd>ые→ых\u003cbr>ие→их\u003c/td>\u003ctd>новых подруг\u003cbr>дорогих тёть\u003cbr>хороших дверей\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Мн. ч. ср.р.\u003c/td>\u003ctd>о→∅ · е→ей\u003cbr>мя→мён\u003c/td>\u003ctd>ые→ых\u003cbr>ие→их\u003c/td>\u003ctd>вкусных яблок\u003cbr>больших морей\u003cbr>новых имён\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Неправильные формы\u003c/b>\u003cspan class=\"ru\">мать→матери · дочь→дочери · отец→отца · время→времени · деньги→денег · друзья→друзей · братья→братьев · дети→детей · люди→людей · листья→листьев · дочери→дочерей · сёстры→сестёр · матери→матерей · дерево→деревьев · деревни→деревень · врачи→врачей\u003c/span>\u003c/div>\n\u003ch3>Таблица 2 · Местоимения\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>Личные\u003c/th>\u003cth>Притяж. м.р./ср.р.\u003c/th>\u003cth>Притяж. ж.р.\u003c/th>\u003cth>Притяж. мн. ч.\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>меня\u003cbr>тебя\u003cbr>(н)его\u003cbr>(н)её\u003cbr>(н)его\u003cbr>нас · вас\u003cbr>(н)их\u003c/td>\u003ctd>моего / твоего\u003cbr>его / её / его\u003cbr>нашего / вашего\u003cbr>их\u003c/td>\u003ctd>моей / твоей\u003cbr>его / её / его\u003cbr>нашей / вашей\u003cbr>их\u003c/td>\u003ctd>моих / твоих\u003cbr>его / её / его\u003cbr>наших / ваших\u003cbr>их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этого (м.р./ср.р.) · этой (ж.р.) · этих (мн. ч.)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>Запомните\u003c/b>\u003cbr>\n1. Мн. ч. образуется от именительного падежа \u003cb>ЕД. Ч.\u003c/b>.\u003cbr>\n2. Женский род мн. ч.: уберите -а; если остаётся группа согласных, вставьте \u003cb>о/е\u003c/b>: \u003cspan class=\"ru\">девушка→девушек\u003c/span>.\u003cbr>\n3. Никогда \u003cb>ы\u003c/b> после \u003cspan class=\"ru\">г к х ж ч ш щ\u003c/span>: \u003cspan class=\"ru\">подруга→подруги\u003c/span> (не подругы).\u003cbr>\n4. После предлога: \u003cspan class=\"ru\">его→него, её→неё, их→них\u003c/span> (\u003cspan class=\"ru\">у него, без неё, для них\u003c/span>).\u003c/div>\n\u003ch3>Значения\u003c/h3>\n\u003cdiv class=\"fn\">\u003cb>1. Принадлежность\u003c/b>\u003cspan class=\"q\">Чей? Чья? Чьё? Чьи?\u003c/span>\u003cdiv class=\"ex\">Это машина моего брата.\u003c/div>\n\u003cp style=\"margin-top:8px\">Вопрос согласуется с \u003cb>той вещью, которой владеют\u003c/b>, а не с владельцем.\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>2. Отсутствие\u003c/b>\u003cspan class=\"q\">Кого? Чего?\u003c/span>\u003cdiv class=\"ex\">У меня нет красного карандаша.\u003cbr>У меня не было друзей. / У меня не будет экзамена.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>нет\u003c/b> (настоящее) · \u003cb>не было\u003c/b> (прошедшее) · \u003cb>не будет\u003c/b> (будущее)\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>3. Количество\u003c/b>\u003cspan class=\"q\">Сколько?\u003c/span>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">много\u003c/div>\u003cdiv class=\"chip\">мало\u003c/div>\u003cdiv class=\"chip\">немного\u003c/div>\u003cdiv class=\"chip\">сколько\u003c/div>\u003cdiv class=\"chip\">несколько\u003c/div>\u003cdiv class=\"chip\">бутылка\u003c/div>\u003cdiv class=\"chip\">килограмм\u003c/div>\u003cdiv class=\"chip\">литр\u003c/div>\u003cdiv class=\"chip\">чашка\u003c/div>\u003cdiv class=\"chip\">стакан\u003c/div>\u003cdiv class=\"chip\">тарелка\u003c/div>\u003cdiv class=\"chip\">пачка\u003c/div>\u003c/div>\n\u003cdiv class=\"ex\">На столе стоит бутылка красного вина.\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>4. После числительных\u003c/b>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">Оканчиваются на \u003cb>1\u003c/b> → \u003cb>Именительный\u003c/b>\u003cbr>1 стол, 21 стол\u003c/div>\u003cdiv class=\"chip\">Оканчиваются на \u003cb>2,3,4\u003c/b> → \u003cb>Р. п. ЕД. Ч.\u003c/b>\u003cbr>два стола, три стола, сорок два стола\u003c/div>\u003cdiv class=\"chip\">Оканчиваются на \u003cb>5–9, 0\u003c/b> → \u003cb>Р. п. МН. Ч.\u003c/b>\u003cbr>пять столов, шестьдесят столов\u003c/div>\u003c/div>\n\u003cp style=\"margin-top:8px\">⚠️ С \u003cb>2,3,4\u003c/b> \u003cb>прилагательные\u003c/b> стоят в \u003cb>Р. п. мн. ч.\u003c/b>: \u003cspan class=\"ru\">два новых стола\u003c/span>.\u003cbr>⚠️ \u003cb>11–14\u003c/b> — исключение: несмотря на окончание 1-4, требуют \u003cb>Р. п. мн. ч.\u003c/b>: \u003cspan class=\"ru\">11 мальчиков, 12 яблок, 14 рассказов\u003c/span>.\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>5. Предлоги\u003c/b>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">\u003cb>без\u003c/b> · Я ем суп без хлеба.\u003c/div>\u003cdiv class=\"chip\">\u003cb>для\u003c/b> · Подарок для моей бабушки.\u003c/div>\u003cdiv class=\"chip\">\u003cb>из\u003c/b> · Мы идём из магазина. / Я из России. / стол из дерева.\u003c/div>\u003cdiv class=\"chip\">\u003cb>до\u003c/b> · До обеда я работаю много.\u003c/div>\u003cdiv class=\"chip\">\u003cb>после\u003c/b> · После ужина мы пьём чай.\u003c/div>\u003cdiv class=\"chip\">\u003cb>у\u003c/b> · У моего брата есть дом. / дом у озера.\u003c/div>\u003cdiv class=\"chip\">\u003cb>около\u003c/b> · Около университета есть завод.\u003c/div>\u003cdiv class=\"chip\">\u003cb>от\u003c/b> · Я получаю письма от родителей.\u003c/div>\u003cdiv class=\"chip\">\u003cb>недалеко от\u003c/b> · Мы живём недалеко от станции метро.\u003c/div>\u003cdiv class=\"chip\">\u003cb>вокруг\u003c/b> · Собака бегает вокруг дома.\u003c/div>\u003c/div>\u003c/div>\n","ins":"\n\u003cp>Падеж \u003cb>инструмента\u003c/b>, \u003cb>компании\u003c/b> («вместе с») и \u003cb>профессии\u003c/b>. ⚠️ Как инструмент — \u003cb>БЕЗ предлога\u003c/b>.\u003c/p>\n\u003ch3>Таблица 1 · Существительные и прилагательные\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Существительное\u003c/th>\u003cth>Прилагательное\u003c/th>\u003cth>Пример\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>М.р.\u003c/td>\u003ctd>согл.+ом\u003cbr>й→ем · ь→ем\u003c/td>\u003ctd>ый→ым\u003cbr>ой→ым/им\u003cbr>ий→им\u003c/td>\u003ctd>новым другом\u003cbr>дорогим чаем\u003cbr>русским царём\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Ж.р.\u003c/td>\u003ctd>а→ой · я→ей\u003cbr>ь → +ю\u003c/td>\u003ctd>ая→ой\u003cbr>яя→ей\u003c/td>\u003ctd>новой подругой\u003cbr>родной деревней\u003cbr>синей дверью\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Ср.р.\u003c/td>\u003ctd>о→ом\u003cbr>е→ем\u003c/td>\u003ctd>ое→ым\u003cbr>ее→им\u003c/td>\u003ctd>новым окном\u003cbr>большим морем\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Множественное число\u003c/td>\u003ctd>согл,а,о → ами\u003cbr>й,ь,е,я → ями\u003c/td>\u003ctd>ые→ыми\u003cbr>ие→ими\u003c/td>\u003ctd>новыми клиентами\u003cbr>русскими царями\u003cbr>хорошими гостями\u003cbr>тихими деревнями\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Неправильные формы\u003c/b>\u003cspan class=\"ru\">мать→матерью · дочь→дочерью · отец→отцом · друзья→друзьями · братья→братьями · дети→детьми · люди→людьми · матери→матерями · дочери→дочерьми · сыновья→сыновьями · сёстры→сёстрами · отцы→отцами\u003c/span>\u003c/div>\n\u003ch3>Таблица 2 · Местоимения\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>Личные\u003c/th>\u003cth>Притяж. м.р./ср.р.\u003c/th>\u003cth>Притяж. ж.р.\u003c/th>\u003cth>Притяж. мн. ч.\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>мной\u003cbr>тобой\u003cbr>(н)им\u003cbr>(н)ей\u003cbr>(н)им\u003cbr>нами · вами\u003cbr>(н)ими\u003c/td>\u003ctd>моим / твоим\u003cbr>его / её / его\u003cbr>нашим / вашим\u003cbr>их\u003c/td>\u003ctd>моей / твоей\u003cbr>его / её / его\u003cbr>нашей / вашей\u003cbr>их\u003c/td>\u003ctd>моими / твоими\u003cbr>его / её / его\u003cbr>нашими / вашими\u003cbr>их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этим (м.р./ср.р.) · этой (ж.р.) · этими (мн. ч.)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>Орфография и вставная н-\u003c/b>\u003cbr>\n· Никогда \u003cb>безударная о\u003c/b> после \u003cspan class=\"ru\">ш ж ч щ ц\u003c/span> → пиши \u003cb>е\u003c/b>: \u003cspan class=\"ru\">с курицей, с кашей\u003c/span> (не курицой/кашой).\u003cbr>\n· \u003cb>Без предлога\u003c/b>: \u003cspan class=\"ru\">Это карандаш. Я им пишу.\u003c/span>\u003cbr>\n· \u003cb>С предлогом\u003c/b>: \u003cspan class=\"ru\">Это студент. Я с ним говорю.\u003c/span> → им→ним, ей→ней, ими→ними.\u003c/div>\n\u003ch3>Значения\u003c/h3>\n\u003cdiv class=\"fn\">\u003cb>1. Инструмент действия\u003c/b>\u003cspan class=\"q\">Кем? Чем?\u003c/span>\u003cdiv class=\"ex\">Я пишу красным карандашом.\u003c/div>\n\u003cp style=\"margin-top:8px\">⚠️ \u003cb>Ловушка №1 творительного:\u003c/b>\u003c/p>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">Я ем суп \u003cb>ложкой\u003c/b>.\u003cbr>\u003ci>использую ложку = инструмент → БЕЗ с\u003c/i>\u003c/div>\u003cdiv class=\"chip\">Я иду на кухню \u003cb>с ложкой\u003c/b>.\u003cbr>\u003ci>несу её с собой = компания («вместе с») → С с\u003c/i>\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>2. Временные выражения\u003c/b>\u003cspan class=\"q\">Когда?\u003c/span>\u003cdiv class=\"ex\">Мы были в Москве прошлой весной.\u003c/div>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">зимой\u003c/div>\u003cdiv class=\"chip\">весной\u003c/div>\u003cdiv class=\"chip\">летом\u003c/div>\u003cdiv class=\"chip\">осенью\u003c/div>\u003cdiv class=\"chip\">утром\u003c/div>\u003cdiv class=\"chip\">днём\u003c/div>\u003cdiv class=\"chip\">вечером\u003c/div>\u003cdiv class=\"chip\">ночью\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>3. Вместо наречия (с + Т. п.)\u003c/b>\u003cspan class=\"q\">Как?\u003c/span>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">с радостью\u003c/div>\u003cdiv class=\"chip\">с грустью\u003c/div>\u003cdiv class=\"chip\">с осторожностью\u003c/div>\u003cdiv class=\"chip\">с трудом\u003c/div>\u003cdiv class=\"chip\">с ужасом\u003c/div>\u003cdiv class=\"chip\">с раздражением\u003c/div>\u003cdiv class=\"chip\">с удивлением\u003c/div>\u003cdiv class=\"chip\">с нетерпением\u003c/div>\u003cdiv class=\"chip\">с улыбкой\u003c/div>\u003cdiv class=\"chip\">со слезами\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>4. С некоторыми глаголами\u003c/b>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">\u003cb>быть\u003c/b> · Он был известным писателем.\u003c/div>\u003cdiv class=\"chip\">\u003cb>стать\u003c/b> · Она хочет стать балериной.\u003c/div>\u003cdiv class=\"chip\">\u003cb>работать\u003c/b> · Мой муж работает инженером.\u003c/div>\u003cdiv class=\"chip\">\u003cb>заниматься\u003c/b> · Мы любим заниматься спортом.\u003c/div>\u003cdiv class=\"chip\">\u003cb>интересоваться\u003c/b> · Мальчик интересуется физикой.\u003c/div>\u003cdiv class=\"chip\">\u003cb>гордиться\u003c/b> · Мать гордится сыном.\u003c/div>\u003cdiv class=\"chip\">\u003cb>пользоваться\u003c/b> · Студенты пользуются словарём.\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>5. Предлоги\u003c/b>\n\u003cdiv class=\"cols2\">\u003cdiv class=\"chip\">\u003cb>с/со\u003c/b> · Я люблю мясо с картошкой.\u003c/div>\u003cdiv class=\"chip\">\u003cb>под\u003c/b> · Кошка сидит под столом.\u003c/div>\u003cdiv class=\"chip\">\u003cb>над\u003c/b> · Самолёт летает над городом.\u003c/div>\u003cdiv class=\"chip\">\u003cb>перед\u003c/b> · Автобус стоит перед театром.\u003c/div>\u003cdiv class=\"chip\">\u003cb>за\u003c/b> · Очки лежали за креслом.\u003c/div>\u003cdiv class=\"chip\">\u003cb>рядом с\u003c/b> · Рядом с окном стоит ТВ.\u003c/div>\u003cdiv class=\"chip\">\u003cb>вместе с\u003c/b> · Я еду вместе с другом.\u003c/div>\u003cdiv class=\"chip\">\u003cb>между\u003c/b> · Наш дом между парком и аптекой.\u003c/div>\u003c/div>\n\u003cp style=\"margin-top:8px\">⚠️ \u003cb>за + Т. п.\u003c/b> = \"позади\" (статично). \u003cb>за + В. п.\u003c/b> = \"за чем-то / за кем-то\": \u003cspan class=\"ru\">Я иду в магазин за свежим хлебом\u003c/span> → Т. п.\u003c/p>\u003c/div>\n","nom":"\n\u003cp>Это \u003cb>базовая форма\u003c/b> слова: та, которую ты найдёшь в словаре. \u003cb>Подлежащее\u003c/b> в предложении всегда стоит в именительном падеже. У него только одно значение.\u003c/p>\n\u003ch3>Таблица 1 · Существительные\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Мужской род\u003c/th>\u003cth>Женский род\u003c/th>\u003cth>Средний род\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>Единственное число\u003c/td>\u003ctd>согл.: друг\u003cbr>й: чай, музей\u003cbr>ь: день, гость\u003c/td>\u003ctd>а: фирма\u003cbr>я: тётя, деревня\u003cbr>ь: мать, ночь\u003c/td>\u003ctd>о: окно\u003cbr>е: море\u003cbr>мя: имя, время\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Множественное число\u003c/td>\u003ctd>согл.+ы: студенты\u003cbr>й,ь → и: музеи, гости\u003c/td>\u003ctd>а → ы: машины\u003cbr>я,ь → и: деревни, ночи\u003c/td>\u003ctd>о → а: окна\u003cbr>е → я: моря\u003cbr>мя → мена: имена\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Неправильные формы мн. ч.\u003c/b>\u003cspan class=\"ru\">друг→друзья · брат→братья · сын→сыновья · город→города · дом→дома · сестра→сёстры · дерево→деревья · глаз→глаза · ребёнок→дети · человек→люди · мать→матери · дочь→дочери\u003c/span>\u003cbr>\u003cbr>\u003cb>Неизменяемые слова:\u003c/b> \u003cspan class=\"ru\">пальто · пианино · метро · кафе · такси\u003c/span>\u003c/div>\n\u003ch3>Таблица 2 · Прилагательные\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>М.р.\u003c/th>\u003cth>Ж.р.\u003c/th>\u003cth>Ср.р.\u003c/th>\u003cth>Множественное число\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>ой / ый / ий\u003c/td>\u003ctd>ая / яя\u003c/td>\u003ctd>ое / ее\u003c/td>\u003ctd>ые / ие\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>большой дом\u003cbr>новый друг\u003cbr>синий цвет\u003c/td>\u003ctd>большая страна\u003cbr>новая подруга\u003cbr>синяя ручка\u003c/td>\u003ctd>большое окно\u003cbr>новое пиво\u003cbr>синее небо\u003c/td>\u003ctd>большие дома\u003cbr>новые друзья\u003cbr>синие ручки\u003c/td>\u003c/tr>\u003c/table>\n\u003ch3>Таблица 3 · Местоимения\u003c/h3>\n\u003cp class=\"ru\">\u003cb>Личные:\u003c/b> я · ты · он · она · оно · мы · вы · они\u003c/p>\n\u003ctable>\u003ctr>\u003cth>М.р.\u003c/th>\u003cth>Ж.р.\u003c/th>\u003cth>Ср.р.\u003c/th>\u003cth>Множественное число\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>мой / твой\u003cbr>его / её / его\u003cbr>наш / ваш / их\u003c/td>\u003ctd>моя / твоя\u003cbr>его / её / его\u003cbr>наша / ваша / их\u003c/td>\u003ctd>моё / твоё\u003cbr>его / её / его\u003cbr>наше / ваше / их\u003c/td>\u003ctd>мои / твои\u003cbr>его / её / его\u003cbr>наши / ваши / их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этот (м.р.) · эта (ж.р.) · это (ср.р.) · эти (мн. ч.)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>4 золотых правила\u003c/b>\u003cbr>\n1. Единственное окончание, общее для нескольких родов, — \u003cb>ь\u003c/b> → род нужно искать в словаре.\u003cbr>\n2. \u003cspan class=\"ru\">дедушка\u003c/span> и \u003cspan class=\"ru\">дядя\u003c/span> — \u003cb>мужской род\u003c/b>, хотя оканчиваются на -а/-я.\u003cbr>\n3. Никогда не пиши \u003cb>ы\u003c/b> после \u003cspan class=\"ru\">г к х ж ч ш щ\u003c/span> → пиши \u003cb>и\u003c/b>. \u003cspan class=\"ru\">врач→врачи\u003c/span>, \u003cspan class=\"ru\">подруга→подруги\u003c/span>.\u003cbr>\n4. Прилагательные и притяжательные местоимения \u003cb>согласуются\u003c/b> в роде, числе и падеже: \u003cspan class=\"ru\">моя большая деревня\u003c/span>.\u003c/div>\n\u003cdiv class=\"note\">\u003cb>⚠️ Типичная ловушка на экзамене\u003c/b>\u003cbr>\u003cspan class=\"ru\">животное\u003c/span> и \u003cspan class=\"ru\">насекомое\u003c/span> означают живых существ, но грамматически они \u003cb>НЕОДУШЕВЛЁННЫЕ\u003c/b>. Их винительный = именительный.\u003c/div>\n","prep":"\n\u003cp>Самый простой падеж. \u003cb>Всегда с предлогом\u003c/b> (в, на, о/об/обо, при).\u003c/p>\n\u003ch3>Таблица 1 · Существительные и прилагательные\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>\u003c/th>\u003cth>Существительное\u003c/th>\u003cth>Прилагательное\u003c/th>\u003cth>Пример\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>М.р.\u003c/td>\u003ctd>согл.+е\u003cbr>й→е\u003cbr>ь→е\u003c/td>\u003ctd>ый→ом\u003cbr>ой→ом\u003cbr>ий→ем\u003c/td>\u003ctd>новом доме\u003cbr>большом музее\u003cbr>хорошем июне\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Ж.р.\u003c/td>\u003ctd>а→е · я→е\u003cbr>ь→и · ия→ии\u003c/td>\u003ctd>ая→ой\u003cbr>яя→ей\u003c/td>\u003ctd>новой книге\u003cbr>родной деревне\u003cbr>синей двери\u003cbr>старой фамилии\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Ср.р.\u003c/td>\u003ctd>о→е · е→е\u003cbr>ие→ии\u003c/td>\u003ctd>ое→ом\u003cbr>ее→ем\u003c/td>\u003ctd>новом окне\u003cbr>большом море\u003cbr>синем здании\u003c/td>\u003c/tr>\n\u003ctr>\u003ctd>Множественное число\u003c/td>\u003ctd>согл,а,о → ах\u003cbr>й,ь,е,я → ях\u003c/td>\u003ctd>ые→ых\u003cbr>ие→их\u003c/td>\u003ctd>старых книгах\u003cbr>больших морях\u003c/td>\u003c/tr>\u003c/table>\n\u003cdiv class=\"exc\">\u003cb>Исключения · второй предложный на -у\u003c/b>\n\u003cspan class=\"ru\">порт → в порту \u003ci>(но: о порте)\u003c/i>\u003cbr>год → в году \u003ci>(но: о годе)\u003c/i>\u003cbr>лес → в лесу \u003ci>(но: о лесе)\u003c/i>\u003cbr>пол → на полу \u003ci>(но: о поле)\u003c/i>\u003cbr>мост → на мосту \u003ci>(но: о мосте)\u003c/i>\u003cbr>сад → в саду \u003ci>(но: о саде)\u003c/i>\u003cbr>угол → в/на углу \u003ci>(но: об угле)\u003c/i>\u003cbr>шкаф → в/на шкафу \u003ci>(но: о шкафе)\u003c/i>\u003cbr>аэропорт → в аэропорту\u003c/span>\u003cbr>\u003cbr>\n\u003cb>Ключ:\u003c/b> с \u003cb>в/на + место (Где?)\u003c/b> → \u003cb>-у\u003c/b> под ударением. С \u003cb>о + тема (О чём?)\u003c/b> → обычное \u003cb>-е\u003c/b>.\u003cbr>\u003cbr>\n\u003cspan class=\"ru\">дочь → дочери · мать → матери\u003c/span>\u003c/div>\n\u003cdiv class=\"exc\">\u003cb>Неправильные формы мн. ч.\u003c/b>\u003cspan class=\"ru\">братья→братьях · друзья→друзьях · сыновья→сыновьях · англичане→англичанах · дочери→дочерях · матери→матерях · дети→детях · люди→людях · отцы→отцах\u003c/span>\u003c/div>\n\u003ch3>Таблица 2 · Местоимения\u003c/h3>\n\u003ctable>\u003ctr>\u003cth>Личные\u003c/th>\u003cth>Притяж. м.р./ср.р.\u003c/th>\u003cth>Притяж. ж.р.\u003c/th>\u003cth>Притяж. мн. ч.\u003c/th>\u003c/tr>\n\u003ctr>\u003ctd>(обо) мне\u003cbr>(о) тебе\u003cbr>(о) нём\u003cbr>(о) ней\u003cbr>(о) нём\u003cbr>(о) нас\u003cbr>(о) вас\u003cbr>(о) них\u003c/td>\u003ctd>моём / твоём\u003cbr>его / её / его\u003cbr>нашем / вашем\u003cbr>их\u003c/td>\u003ctd>моей / твоей\u003cbr>его / её / его\u003cbr>нашей / вашей\u003cbr>их\u003c/td>\u003ctd>моих / твоих\u003cbr>его / её / его\u003cbr>наших / ваших\u003cbr>их\u003c/td>\u003c/tr>\u003c/table>\n\u003cp class=\"ru\">\u003cb>«этот»:\u003c/b> этом (м.р./ср.р.) · этой (ж.р.) · этих (мн. ч.)\u003c/p>\n\u003cdiv class=\"note\">\u003cb>Запомните\u003c/b>\u003cbr>1. Никогда \u003cb>ы, ю, я\u003c/b> после \u003cspan class=\"ru\">г к х ж ч ш щ\u003c/span> → \u003cb>и, у, а\u003c/b>. Никогда \u003cb>безударная о\u003c/b> после \u003cspan class=\"ru\">ж ч ш щ ц\u003c/span>.\u003cbr>2. Мн. ч. образуется от именительного падежа \u003cb>ЕД. Ч.\u003c/b>.\u003cbr>3. \u003cspan class=\"ru\">его, её, их\u003c/span> — \u003cb>ВСЕГДА неизменяемые\u003c/b>.\u003cbr>4. \u003cb>о → об\u003c/b> перед гласной (\u003cspan class=\"ru\">об экономике\u003c/span>). \u003cb>о → обо\u003c/b> перед \u003cspan class=\"ru\">мне\u003c/span> (\u003cspan class=\"ru\">обо мне\u003c/span>).\u003c/div>\n\u003ch3>Значения\u003c/h3>\n\u003cdiv class=\"fn\">\u003cb>1. Место\u003c/b>\u003cspan class=\"q\">Где?\u003c/span>\u003cdiv class=\"ex\">Я живу в большом красивом городе.\u003c/div>\n\u003cp style=\"margin-top:8px\">Всегда с \u003cb>на\u003c/b>:\u003c/p>\u003cdiv class=\"cols2\">\n\u003cdiv class=\"chip\">на уроке\u003c/div>\u003cdiv class=\"chip\">на заводе\u003c/div>\u003cdiv class=\"chip\">на почте\u003c/div>\u003cdiv class=\"chip\">на вокзале\u003c/div>\u003cdiv class=\"chip\">на выставке\u003c/div>\u003cdiv class=\"chip\">на улице\u003c/div>\u003cdiv class=\"chip\">на стене\u003c/div>\u003cdiv class=\"chip\">на площади\u003c/div>\u003cdiv class=\"chip\">на севере\u003c/div>\u003cdiv class=\"chip\">на родине\u003c/div>\u003cdiv class=\"chip\">на острове\u003c/div>\u003cdiv class=\"chip\">на Земле\u003c/div>\u003cdiv class=\"chip\">на работе\u003c/div>\u003cdiv class=\"chip\">на этаже\u003c/div>\u003cdiv class=\"chip\">на юге\u003c/div>\u003cdiv class=\"chip\">на западе\u003c/div>\u003cdiv class=\"chip\">на востоке\u003c/div>\u003cdiv class=\"chip\">на рынке\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>2. Время\u003c/b>\u003cspan class=\"q\">Когда?\u003c/span>\u003cdiv class=\"ex\">Я был в Москве в январе.\u003c/div>\n\u003cp style=\"margin-top:8px\">Месяцы + \u003cspan class=\"ru\">год, неделя, месяц\u003c/span>:\u003c/p>\u003cdiv class=\"cols2\">\n\u003cdiv class=\"chip\">в январе · феврале · марте\u003c/div>\u003cdiv class=\"chip\">в апреле · мае · июне\u003c/div>\u003cdiv class=\"chip\">в июле · августе · сентябре\u003c/div>\u003cdiv class=\"chip\">в октябре · ноябре · декабре\u003c/div>\u003cdiv class=\"chip\">на этой / прошлой / следующей неделе\u003c/div>\u003cdiv class=\"chip\">в этом / прошлом / следующем году\u003c/div>\u003cdiv class=\"chip\">в этом / прошлом / следующем месяце\u003c/div>\u003c/div>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>3. Тема\u003c/b>\u003cspan class=\"q\">О чём? О ком?\u003c/span>\u003cdiv class=\"ex\">Я говорю о новом фильме.\u003c/div>\n\u003cp style=\"margin-top:8px\">Глаголы: \u003cspan class=\"ru\">говорить, рассказывать, писать, читать, спрашивать, думать, мечтать, вспоминать, спорить\u003c/span>\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>4. Транспорт\u003c/b>\u003cspan class=\"q\">На чём?\u003c/span>\u003cdiv class=\"ex\">Я еду в университет на автобусе.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>Неизменяемые исключения:\u003c/b> \u003cspan class=\"ru\">метро, такси\u003c/span>\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>5. Музыкальные инструменты\u003c/b>\u003cspan class=\"q\">На чём?\u003c/span>\u003cdiv class=\"ex\">Я играю на гитаре.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>Исключение:\u003c/b> \u003cspan class=\"ru\">пианино\u003c/span> — неизменяемое слово.\u003c/p>\u003c/div>\n\u003cdiv class=\"fn\">\u003cb>6. Одежда\u003c/b>\u003cspan class=\"q\">В чём?\u003c/span>\u003cdiv class=\"ex\">На работе я всегда в галстуке и костюме.\u003c/div>\n\u003cp style=\"margin-top:8px\">\u003cb>Исключение:\u003c/b> \u003cspan class=\"ru\">пальто\u003c/span> — неизменяемое слово.\u003c/p>\u003c/div>\n","rev":"\n\u003cp>\u003cb>Упражнения на повторение\u003c/b>, которые смешивают \u003cb>все падежи\u003c/b> уровня: нужно вывести правильный падеж из контекста (предлог, глагол, значение).\u003c/p>\n\u003cdiv class=\"note\">\u003cb>Как их использовать\u003c/b>\u003cbr>\n· Делай их \u003cb>после\u003c/b> практики каждого падежа отдельно.\u003cbr>\n· Здесь не указано, какой падеж использовать: выведи его из контекста (предлог, глагол, значение).\u003cbr>\n· Если ошибёшься, вернись к теории соответствующего падежа.\u003cbr>\n· Последнее упражнение — \u003cb>текст с пропусками\u003c/b>, который охватывает весь уровень.\u003c/div>\n"}};
/* ══════════════════════════════════════════════════════════
   v6 · ÁRBOL DE CONOCIMIENTOS
   Un único motor de aprendizaje (sustituye a las tres capas de las versiones
   anteriores): árbol tronco → ramas (un caso cada una) → copa (repaso), con
   desbloqueos explícitos, cajas de memoria con fechas válidas y un progreso
   que no retrocede.
   ══════════════════════════════════════════════════════════ */

/* ── Traducción de contenido ──
   TXSRC es la lista maestra en español y TX[idioma] va alineada por posición.
   Lo que todavía no tenga traducción se muestra en español. */
const TXI=new Map(TXSRC.map((s,i)=>[s,i]));
function tr(s){ if(!s) return s; const i=TXI.get(s); if(i===undefined) return s; const d=TX[S.lang]; return (d&&d[i])||s; }
const HINT=/\(([^()]*[^()\s][^()]*)\)\s*$/;
/* Las preguntas «Construye la pregunta» llevan una pista en español entre paréntesis */
function trPrompt(p){ const m=String(p).match(HINT);
  if(!m||/[\u0400-\u04FF]/.test(m[1])||/^\d+$/.test(m[1])) return tr(p);
  return tr(p.slice(0,m.index))+'('+tr(m[1])+')'; }
function theoryHTML(cid){ const d=THTR[S.lang]; return (d&&d[cid])||THEORY[cid].html; }

/* ── Textos de interfaz [es, en, ru, ar] ── */
const LANGS=['es','en','ru','ar'];
const li=()=>Math.max(0,LANGS.indexOf(S.lang));
const U=(k,...a)=>{ const e=UI[k]||[k]; let s=e[li()]||e[0]; a.forEach((x,i)=>{ s=String(s).split('{'+i+'}').join(x); }); return String(s); };
const UI={
nav_home:['Ruta','Path','Путь','المسار'],nav_lib:['Biblioteca','Library','Библиотека','المكتبة'],
nav_theory:['Teoría','Theory','Теория','النظرية'],nav_exam:['Examen','Exam','Экзамен','اختبار'],
set:['Ajustes','Settings','Настройки','الإعدادات'],setMode:['Modo de práctica','Practice mode','Режим практики','وضع التدريب'],
setLang:['Idioma','Language','Язык','اللغة'],setTheme:['Tema','Theme','Тема','المظهر'],
modeOpt:['Opciones: eliges entre respuestas. Llega solo hasta la caja 2.','Choices: pick an answer. Reaches box 2 only.','Варианты: выбор ответа. Только до ящика 2.','اختيار: تختار من إجابات. يصل حتى الصندوق 2 فقط.'],
modeTyp:['Escribir: produces la forma tú mismo. Necesario para consolidar.','Typing: you produce the form yourself. Needed to consolidate.','Ввод: вы пишете форму сами. Нужно для закрепления.','كتابة: تكتب الصيغة بنفسك. ضرورية للتثبيت.'],
level:['Nivel','Level','Уровень','المستوى'],basic:['Básico','Basic','Базовый','مبتدئ'],inter:['Intermedio','Intermediate','Средний','متوسط'],
hTitle:['Árbol de conocimientos','Knowledge tree','Дерево знаний','شجرة المعرفة'],
hSub:['Cada punto es una lección. Se abren al superar las anteriores y la franja de color indica su capa; lo aprendido vuelve en tus repasos.','Each dot is a lesson. They open as you pass the previous ones; the colour strip marks its layer, and what you learn comes back in your reviews.','Каждая точка — урок. Уроки открываются после прохождения предыдущих; цветная полоса — слой; выученное возвращается в повторениях.','كل نقطة درس. تُفتح الدروس بعد اجتياز السابقة، والشريط الملون يبيّن طبقتها، وما تعلّمته يعود في مراجعاتك.'],
cont:['Continuar','Continue','Продолжить','تابع'],startHere:['Empieza aquí','Start here','Начните здесь','ابدأ من هنا'],
allDone:['Nivel completado','Level completed','Уровень пройден','اكتمل المستوى'],
allDoneD:['Has superado todas las lecciones. Sigue con los repasos para consolidarlas.','You have passed every lesson. Keep reviewing to consolidate them.','Вы прошли все уроки. Продолжайте повторять, чтобы закрепить.','اجتزت كل الدروس. واصل المراجعة لتثبيتها.'],
ofTrunk:['Tronco · Lección {0}/{1}','Trunk · Lesson {0}/{1}','Ствол · Урок {0}/{1}','الجذع · الدرس {0}/{1}'],
ofBranch:['Rama {0} de {1} · Lección {2}/{3}','Branch {0} of {1} · Lesson {2}/{3}','Ветвь {0} из {1} · Урок {2}/{3}','الفرع {0} من {1} · الدرس {2}/{3}'],
ofCrown:['Copa · Lección {0}/{1}','Crown · Lesson {0}/{1}','Крона · Урок {0}/{1}','التاج · الدرس {0}/{1}'],
revDay:['Repaso del día ({0})','Daily review ({0})','Повтор дня ({0})','مراجعة اليوم ({0})'],
allUp:['Repasos al día ✓','Reviews up to date ✓','Повторов нет ✓','المراجعات محدّثة ✓'],
reinf:['Reforzar ({0})','Reinforce ({0})','Усилить ({0})','تقوية ({0})'],
s1:['1 · Lee la teoría puntual','1 · Read the focused theory','1 · Прочитайте теорию','١ · اقرأ النظرية الموجزة'],
s1d:['Cada lección explica solo lo que vas a usar.','Each lesson explains only what you will use.','Каждый урок объясняет только нужное.','كل درس يشرح ما ستستخدمه فقط.'],
s2:['2 · Practica la lección','2 · Practice the lesson','2 · Потренируйтесь','٢ · تدرّب على الدرس'],
s2d:['Cada acierto hace avanzar la lección; responder rápido suma fluidez.','Every correct answer moves the lesson forward; answering fast adds fluency.','Каждый верный ответ двигает урок вперёд; быстрый ответ добавляет беглость.','كل إجابة صحيحة تقدّم الدرس، والسرعة تزيد الطلاقة.'],
s3:['3 · Avanza y repasa','3 · Move on and review','3 · Идите дальше и повторяйте','٣ · تقدّم وراجع'],
s3d:['Al superar una lección se abren las siguientes; lo anterior vuelve en tus sesiones.','Passing a lesson opens the next ones; earlier material comes back in your sessions.','Пройденный урок открывает следующие; пройденное возвращается в сессиях.','اجتياز درس يفتح التالي، وما سبق يعود في جلساتك.'],
trunk:['Tronco','Trunk','Ствол','الجذع'],branch:['Rama','Branch','Ветвь','الفرع'],
crown:['Copa · Repaso mixto','Crown · Mixed review','Крона · Смешанное повторение','التاج · مراجعة مختلطة'],
Lform:['Formas','Forms','Формы','الصيغ'],Luse:['Usos','Uses','Значения','الوظائف'],Ladj:['Adjetivos','Adjectives','Прилагательные','الصفات'],
Lpro:['Pron. y posesivos','Pronouns & poss.','Местоимения','الضمائر والملكية'],Lprod:['Preguntas y errores','Questions & errors','Вопросы и ошибки','أسئلة وأخطاء'],
Lrev:['Repaso','Review','Повторение','مراجعة'],
done:['hecha','done','пройдено','مكتمل'],prog:['en curso','in progress','в процессе','قيد التقدم'],weak:['débil','weak','слабо','ضعيف'],locked:['bloqueada','locked','закрыто','مقفل'],
treeHint:['Pasa el cursor por una lección para ver de dónde viene; pulsa una bloqueada para saber qué necesita.','Hover over a lesson to see where it comes from; tap a locked one to see what it needs.','Наведите на урок, чтобы увидеть, от чего он зависит; нажмите на закрытый, чтобы узнать, что нужно.','مرّر فوق درس لترى مصدره، واضغط على درس مقفل لمعرفة ما يحتاجه.'],
weakT:['Puntos débiles','Weak points','Слабые места','نقاط الضعف'],
noWeak:['Sin puntos débiles por ahora. Aquí aparecerá lo que se te resista.','No weak points yet. Whatever resists will show up here.','Пока слабых мест нет.','لا نقاط ضعف حاليًا. سيظهر هنا ما يصعب عليك.'],
toReinf:['por reforzar','to reinforce','повторить','للتقوية'],
cx:['Complejidad','Complexity','Сложность','التعقيد'],acc:['Precisión','Accuracy','Точность','الدقة'],flu:['Fluidez','Fluency','Беглость','الطلاقة'],
plan:['Plan de estudio','Study plan','План обучения','الخطة الدراسية'],lessons:['lecciones','lessons','уроков','دروس'],
learned:['Aprendido','Learned','Выучено','متعلَّم'],solid:['Firme','Solid','Прочно','راسخ'],consol:['Consolidado','Consolidated','Закреплено','مثبَّت'],dueT:['Repasos hoy','Reviews due','Повторов','مراجعات اليوم'],
opens:['Se abre al superar lo que requiere','Opens when its requirements are passed','Откроется после выполнения требований','يُفتح بعد اجتياز متطلباته'],
how:['¿Cómo funciona?','How it works','Как это работает','كيف يعمل؟'],
howT:['El árbol tiene tronco (fundamentos), ramas (un caso cada una) y copa (repaso mixto). Para superar una lección: ≥80 % de los ítems aprendidos y ≥80 % de aciertos; un ítem queda aprendido en cuanto lo aciertas una vez. Un ítem sube de caja cuando lo aciertas después de dejar pasar tiempo (20 min → 1 día → 3 días → 7 días); un fallo lo baja. La caja 4 (consolidado) exige escribir. Las capas de color se repiten en todas las ramas: esa es la espiral.','The tree has a trunk (fundamentals), branches (one case each) and a crown (mixed review). To pass a lesson: ≥80 % of its items learned and ≥80 % accuracy; an item counts as learned as soon as you get it right once. An item moves up a box when you get it right after letting time pass (20 min → 1 day → 3 days → 7 days); a miss moves it down. Box 4 (consolidated) requires typing. The colour layers repeat in every branch: that is the spiral.','У дерева есть ствол (основы), ветви (по одному падежу) и крона (смешанное повторение). Чтобы пройти урок: ≥80 % заданий выучено и ≥80 % верных; задание считается выученным после первого верного ответа. Задание поднимается на ящик выше, если ответ верен после паузы (20 мин → 1 день → 3 дня → 7 дней); ошибка опускает его. Ящик 4 (закреплено) требует ввода. Цветные слои повторяются в каждой ветви — это и есть спираль.','للشجرة جذع (الأساسات) وفروع (حالة في كل فرع) وتاج (مراجعة مختلطة). لاجتياز درس: ≥80 % من عناصره متعلَّمة و≥80 % دقة؛ ويُعدّ العنصر متعلَّمًا من أول إجابة صحيحة. يرتقي العنصر صندوقًا إذا أجبت صحيحًا بعد مرور الوقت (20 دقيقة ← يوم ← 3 أيام ← 7 أيام)، والخطأ ينزله. الصندوق 4 (مثبَّت) يتطلب الكتابة. الطبقات الملونة تتكرر في كل فرع: هذه هي اللولبية.'],
requires:['Requiere: {0}','Requires: {0}','Требуется: {0}','يتطلب: {0}'],
lockedT:['Todavía bloqueada','Still locked','Пока закрыт','ما زال مقفلًا'],
trunkDone:['tronco completo','the whole trunk','весь ствол','الجذع كاملًا'],
branchesDone:['las {0} ramas completas','all {0} branches','все {0} ветви','الفروع الـ{0} كاملة'],
unlockN:['🔓 Lecciones abiertas: {0}','🔓 Lessons opened: {0}','🔓 Открыты уроки: {0}','🔓 دروس فُتحت: {0}'],
lessonPass:['✓ Lección superada: {0}','✓ Lesson passed: {0}','✓ Урок пройден: {0}','✓ اجتزت الدرس: {0}'],
star1:['Superada','Passed','Пройден','مجتاز'],star2:['Firme','Solid','Прочно','راسخ'],star3:['Consolidada','Consolidated','Закреплён','مثبَّت'],
lesson:['Lección','Lesson','Урок','الدرس'],
back:['← Árbol','← Tree','← Дерево','→ الشجرة'],prev:['‹ Anterior','‹ Previous','‹ Назад','› السابق'],next:['Siguiente ›','Next ›','Далее ›','‹ التالي'],
th1:['1 · Teoría puntual de esta lección','1 · Focused theory for this lesson','1 · Теория к уроку','١ · نظرية موجزة لهذا الدرس'],
keyI:['Idea clave','Key idea','Главное','الفكرة الأساسية'],teoLink:['Teoría completa','Full theory','Полная теория','النظرية الكاملة'],
pr2:['2 · Práctica','2 · Practice','2 · Практика','٢ · التدريب'],howPr:['Cómo practicar','How to practice','Как тренироваться','طريقة التدرّب'],
firstL:['Es tu primera lección: aquí solo practicas lo nuevo. Desde la siguiente, lo anterior volverá a aparecer.','This is your first lesson: new material only. From the next one, earlier lessons come back.','Это первый урок: только новое. Дальше пройденное будет возвращаться.','هذا درسك الأول: تتدرب على الجديد فقط. من الدرس التالي سيعود إليك ما سبق.'],
mixL:['Cada sesión empieza con repaso de lecciones anteriores ({0} pendientes ahora) y sigue con lo nuevo.','Each session starts with a review of earlier lessons ({0} due now), then new material.','Сессия начинается с повторения прошлых уроков ({0} сейчас), затем новое.','تبدأ كل جلسة بمراجعة دروس سابقة ({0} مستحقة الآن) ثم الجديد.'],
practice:['Practicar','Practice','Практика','تدرّب'],weakBtn:['Reforzar puntos débiles ({0})','Reinforce weak points ({0})','Слабые места ({0})','تقوية نقاط الضعف ({0})'],
pass3:['3 · Para superar la lección','3 · To pass the lesson','3 · Чтобы пройти урок','٣ · لاجتياز الدرس'],
c1:['Aprendido ≥80 % (ahora {0} %)','Learned ≥80 % (now {0} %)','Выучено ≥80 % (сейчас {0} %)','متعلَّم ≥80 % (الآن {0} %)'],
c2:['Precisión ≥80 en tus últimas respuestas (ahora {0}; mínimo {1})','Accuracy ≥80 on your recent answers (now {0}; minimum {1})','Точность ≥80 по последним ответам (сейчас {0}; минимум {1})','الدقة ≥80 في آخر إجاباتك (الآن {0}؛ الحد الأدنى {1})'],
c3:['Un ítem cuenta como aprendido en cuanto lo aciertas una vez; los fallos vuelven en los repasos hasta que los aciertes.','An item counts as learned as soon as you get it right once; misses come back in reviews until you get them right.','Задание считается выученным после первого верного ответа; ошибки возвращаются в повторениях, пока не ответите верно.','يُعدّ العنصر متعلَّمًا من أول إجابة صحيحة؛ والأخطاء تعود في المراجعات حتى تجيبها صحيحًا.'],
starsHow:['★ superada · ★★ 80 % de los ítems firmes · ★★★ 60 % consolidados (escribiendo) y ningún fallo pendiente','★ passed · ★★ 80 % of the items solid · ★★★ 60 % consolidated (by typing) and no pending miss','★ пройден · ★★ 80 % заданий прочно · ★★★ 60 % закреплено (вводом) и нет ошибок','★ مجتاز · ★★ 80 % من العناصر راسخة · ★★★ 60 % مثبَّتة (بالكتابة) بلا أخطاء معلّقة'],
nextIs:['Se abre después: ','Opens next: ','Дальше откроется: ','يُفتح بعده: '],nextsIs:['Se abren después: ','Open next: ','Дальше откроются: ','يُفتح بعده: '],
lastL:['Es la última lección de este nivel.','This is the last lesson of this level.','Это последний урок уровня.','هذا آخر درس في هذا المستوى.'],
free:['Ejercicios de esta lección (práctica libre)','Exercises in this lesson (free practice)','Упражнения урока (свободная практика)','تمارين هذا الدرس (تدريب حر)'],
noneDue:['Nada pendiente ahora. Próximo repaso en {0}.','Nothing due now. Next review in {0}.','Сейчас повторять нечего. Следующее через {0}.','لا شيء مستحق الآن. المراجعة التالية بعد {0}.'],
noWeakL:['Sin puntos débiles en esta lección','No weak points in this lesson','В этом уроке нет слабых мест','لا نقاط ضعف في هذا الدرس'],
noFails:['No hay fallos pendientes 🎉','No pending mistakes 🎉','Ошибок нет 🎉','لا أخطاء معلّقة 🎉'],
itemUp:['↑ {0} ítems subieron de caja · ↓ {1} bajaron','↑ {0} items moved up · ↓ {1} dropped','↑ {0} поднялись · ↓ {1} опустились','↑ {0} ارتقى · ↓ {1} تراجع'],
again:['Otra sesión','Another session','Ещё сессия','جلسة أخرى'],nextLes:['Siguiente lección','Next lesson','Следующий урок','الدرس التالي'],
toTree:['Volver al árbol','Back to the tree','К дереву','العودة إلى الشجرة'],toLesson:['Volver a la lección','Back to the lesson','К уроку','العودة إلى الدرس'],
fbUp:['↑ Caja {0} de 4 · vuelve en {1}','↑ Box {0} of 4 · due in {1}','↑ Ящик {0} из 4 · повтор через {1}','↑ الصندوق {0} من 4 · يعود بعد {1}'],
fbStay:['Aún no sube de caja: vuelve a repasarlo en {0}','Not moving up yet: review it again in {0}','Ящик пока не растёт: повторите через {0}','لم يرتقِ بعد: راجعه مجددًا بعد {0}'],
fbTop:['Consolidado · próximo repaso en {0}','Consolidated · next review in {0}','Закреплено · следующий повтор через {0}','مثبَّت · المراجعة التالية بعد {0}'],
fbDown:['↓ Baja de caja: volverá a salir en los repasos','↓ Moves down a New: it will come back in reviews','↓ Опускается в «Новое»: вернётся в повторениях','↓ ينزل إلى «جديد»: سيعود في المراجعات'],
fbNew:['Es nuevo: se repite en los repasos hasta que lo aciertes','New item: it will repeat in reviews until you get it right','Новое задание: повторится, пока не ответите верно','عنصر جديد: سيتكرر في المراجعات حتى تجيبه صحيحًا'],
fbCap:['Correcto en modo Opciones: aquí no sube de la caja 2. Escribe para consolidar','Correct in Choices mode: it stays at box 2 here. Switch to Typing to consolidate','Верно в режиме вариантов: выше ящика 2 здесь не поднимается. Перейдите на ввод, чтобы закрепить','صحيح في وضع الاختيار: لا يرتفع هنا فوق الصندوق 2. انتقل إلى الكتابة للتثبيت'],
fast:['rápido','fast','быстро','سريع'],slow:['lento ({0} s)','slow ({0} s)','медленно ({0} с)','بطيء ({0} ث)'],
dontKnow:['No lo sé','I don\u2019t know','Не знаю','لا أعرف'],
libTitle:['Biblioteca de ejercicios','Exercise library','Библиотека упражнений','مكتبة التمارين'],
libSub:['Todos los ejercicios del nivel en práctica libre: lo que practiques aquí también cuenta para el árbol.','Every exercise of the level as free practice: what you practise here counts towards the tree too.','Все упражнения уровня в свободной практике: прогресс считается и в дереве.','كل تمارين المستوى كتدريب حر: ما تتدرب عليه هنا يُحتسب في الشجرة أيضًا.'],
reset:['Restablecer progreso…','Reset progress…','Сбросить прогресс…','إعادة ضبط التقدم…'],
resetQ:['Se borrarán las cajas de memoria, el progreso del árbol y los desbloqueos de los dos niveles. ¿Continuar?','This deletes the memory boxes, tree progress and unlocks in both levels. Continue?','Будут удалены ящики памяти, прогресс дерева и открытые уроки обоих уровней. Продолжить?','سيُحذف الصناديق وتقدم الشجرة والدروس المفتوحة في المستويين. هل تريد المتابعة؟']
};
/* Idea clave y ejemplo de cada caso */
const KEY={
nom:['Es el sujeto: quién hace la acción, y la forma del diccionario. Preguntas: Кто? Что?','The subject: who does the action; the dictionary form. Questions: Кто? Что?','Подлежащее и словарная форма. Кто? Что?','الفاعل: من يقوم بالفعل، وهو الصيغة الموجودة في القاموس. الأسئلة: Кто? Что?'],
prep:['Dónde está algo (в/на) y de qué se habla (о). Siempre lleva preposición. Preguntas: Где? О чём?','Where something is (в/на) and what you talk about (о). Always with a preposition. Где? О чём?','Где (в/на) и о чём говорят (о). Всегда с предлогом.','أين يوجد الشيء (в/на) وعمّ نتحدث (о). يأتي دائمًا مع حرف جر. الأسئلة: Где? О чём?'],
acc:['El objeto directo (lo que ves, lees, compras) y la dirección. Preguntas: Кого? Что? Куда?','The direct object (what you see, read, buy) and direction. Кого? Что? Куда?','Прямое дополнение и направление. Кого? Что? Куда?','المفعول به المباشر (ما تراه أو تقرؤه أو تشتريه) والاتجاه. الأسئلة: Кого? Что? Куда?'],
dat:['A quién le das algo o le pasa algo: destinatario, edad, gustos. Pregunta: Кому?','To whom you give something or it happens: recipient, age, likes. Кому?','Адресат, возраст, вкусы. Кому?','لمن تعطي شيئًا أو يحدث له شيء: المتلقّي والعمر والإعجاب. السؤال: Кому?'],
ins:['Con qué haces algo (sin preposición), con quién (с) y la profesión. Preguntas: Чем? С кем? Кем?','What you do it with (no preposition), with whom (с), and profession. Чем? С кем? Кем?','Чем (без предлога), с кем (с), профессия.','بماذا تفعل شيئًا (بدون حرف جر) ومع من (с) والمهنة. الأسئلة: Чем? С кем? Кем?'],
gen:['De quién es algo, lo que falta y las cantidades. Preguntas: Чей? Кого/Чего нет? Сколько?','Whose it is, what is missing, quantities. Чей? Кого/Чего нет? Сколько?','Принадлежность, отсутствие, количество.','لمن الشيء (الملكية) وما هو مفقود والكميات. الأسئلة: Чей? Кого/Чего нет? Сколько?'],
rev:['Todos los casos mezclados: deduce el caso a partir del contexto.','All cases mixed: deduce the case from context.','Все падежи вместе: определяйте по контексту.','كل الحالات مختلطة: استنتج الحالة من السياق.']};
const EX={nom:'Это мой дом.',prep:'Я живу в Москве.',acc:'Я вижу брата.',dat:'Я дарю брату книгу.',ins:'Я пишу ручкой.',gen:'У меня нет брата.'};

/* ── Utilidades ── */
const $=s=>document.querySelector(s);
const app=document.getElementById('app');
const T=s=>esc(String(s));
const pct=(a,b)=>b?Math.round(a/b*100):0;
const fmt=ms=>{ if(!isFinite(ms)) return '—'; const m=Math.ceil(ms/6e4);
  return m<60?m+' min':m<1440?Math.round(m/60)+' h':m<7200?Math.round(m/144)/10+' d':Math.round(m/1440)+' d'; };
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; }
let toastT;
function toast(msg,ms){ let el=$('#toast'); if(!el){ el=document.createElement('div'); el.id='toast';
    el.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);max-width:min(92vw,560px);text-align:center;background:var(--bg3);border:1px solid var(--line);padding:12px 20px;border-radius:12px;z-index:99;font-size:14px;box-shadow:var(--sh);transition:opacity .3s';
    document.body.appendChild(el); }
  el.textContent=msg; el.style.opacity=1; clearTimeout(toastT); toastT=setTimeout(()=>{ el.style.opacity=0; },ms||2400); }

/* ══════════════════════════════════════════════════════════
   PLAN DE ESTUDIOS
   Plan: [caso, [[título, ejercicios, teoría puntual]]]
   (teoría: i=intro, h1/h2/h3=secciones, f0..=funciones, n=notas)
   ══════════════════════════════════════════════════════════ */
const PL={a1:[
 ['nom',[['Género: masculino, femenino y neutro','0','i,h1'],['Plural de los sustantivos','1,3','h1'],['Animado e inanimado','2','n'],['Pronombres personales','4','h3'],['Este / esta / esto / estos','6,7','h3'],['Posesivos (mi, tu, nuestro…)','5','h3'],['Adjetivos y concordancia','10,11','h2'],['Preguntas: Кто? Что? Какой?','8','i'],['Caza el error','9','n']]],
 ['prep',[['Sustantivos masculinos en -е','0','i,h1'],['Femeninos y neutros (-ия → -ии)','1','h1'],['Lugar: в o на (Где?)','2','f0'],['Meses y tiempo (Когда?)','3','f1'],['Tema: о / об / обо (О чём?)','4,11','f2'],['Excepciones en -у (в лесу / о лесе)','5','h1'],['Transporte, instrumentos y ropa','6','f3,f4,f5'],['Plural preposicional','8,9,10','h1'],['Pronombres personales','7,12','h2'],['Posesivo + sustantivo','13,14,15','h2']]],
 ['acc',[['Objeto directo (Кого? Что?)','0','i,h1'],['Animado vs inanimado','1','h1'],['Dirección: в/на + acusativo (Куда?)','2','f1'],['Días de la semana y deportes','3','f2,f4'],['Plural animado y formas especiales','6,7,8','h1'],['Pronombres personales','5','h2'],['Preguntas y «зовут»','4','f0'],['Posesivo + sustantivo','9,10,11,12,13','h2'],['Caza el error','14','n']]],
 ['dat',[['Objeto indirecto (Кому?)','0','i,h1,f0'],['Preposiciones по / к','1,8','f5'],['Gustos con нравиться','2,7','f2'],['Necesidad: нужен / нужна / нужно / нужны','3','f3'],['Plural dativo','4,5','h1'],['Pronombres personales','6,9','h2'],['Posesivo + sustantivo','10,11,12,13','h2'],['Edad, estados y errores','14,15','f1,f4']]],
 ['ins',[['Compañía: с + instrumental','0,1','i,h1'],['Instrumento y tiempo (Чем? Когда?)','2','f0,f1'],['Profesiones y verbos con instrumental','3','f3'],['Preposiciones de lugar (под, над, перед…)','4','f4'],['¿Lleva с o no?','8','f0'],['Plural instrumental','5,6','h1'],['Pronombres personales','7','h2'],['Preguntas','9','f2'],['Posesivo + sustantivo','10,11,12,13,14','h2']]],
 ['gen',[['Posesión (Чей?)','0','i,h1'],['Ausencia: нет / не было / не будет','1','f1'],['Cantidad: много, мало, сколько…','2,9','f2'],['Después de números','3,4','f3'],['У + pronombre / sustantivo','5,7','h2'],['Preposiciones (без, для, из, до…)','6','f4'],['Posesivo + sustantivo','10','h2'],['Preguntas y errores','8,11,12','n']]],
 ['rev',[['Repaso: pronombres en todos los casos','0','i,n'],['Repaso: sustantivos en todos los casos','1','i'],['Repaso: plurales en todos los casos','2','i'],['Repaso: posesivo + sustantivo','3','i']]]],
b1:[
 ['prep',[['Formas, lugar y excepciones','0,1,2','i,h1'],['Funciones: tema, transporte, ropa, meses','3,4,5','f0,f1,f2,f3,f4,f5'],['Pronombres personales','6','h2'],['Plural y clasificación','7,8','h1'],['Posesivos y «этот»','9,10,11','h2'],['Adjetivos','12','h1'],['Frases y texto','13,14','n']]],
 ['acc',[['Objeto directo y preposiciones','0,1,3,4','i,h1,f0,f1,f2,f3,f4,f5'],['Pronombres personales','2','h2'],['Irregulares y plural animado','5,6,7','h1'],['Posesivos y «этот»','8,9,10','h2'],['Adjetivos','11,12','h1'],['Frases y texto','13,14','n']]],
 ['dat',[['Objeto indirecto, estados y к/по','0,1,2,5','i,h1,f0,f1,f2,f3,f4,f5'],['Plural dativo','3,4','h1'],['Pronombres personales','6','h2'],['Posesivos y «этот»','7,8,11','h2'],['Adjetivos','9,10,12','h1'],['Frases y texto','13,14','n']]],
 ['ins',[['Instrumento, tiempo y preposiciones','0,1,2,5','i,h1,f0,f1,f4'],['с + sustantivo y verbos','3,4','f2,f3'],['Pronombres y preguntas','6,7','h2'],['Posesivos y «этот»','8,11','h2'],['Adjetivos y tiempo','9,10,12','h1'],['Frases y texto','13,14','n']]],
 ['gen',[['Ausencia y cantidad','0,1','i,h1,f1,f2'],['Números','2','f3'],['Posesión y У + sustantivo','3,4','f0,h2'],['Pronombres','5','h2'],['Preposiciones y preguntas','6,7,8,9','f4'],['Plural con adjetivos','10','h1'],['Frases y texto','11,12','n']]],
 ['rev',[['Repaso mixto 1','0','i,n'],['Repaso mixto 2','1','i'],['Repaso mixto 3','2','i'],['Repaso mixto 4','3','i']]]]};

/* Capas de la espiral: cada capa vuelve a aparecer en todas las ramas */
function layerOf(t){
  if(/^(Preguntas|Caza el error|Frases y texto|Responde con las palabras|Completa pregunta)/.test(t)||/errores$/.test(t)) return 'prod';
  if(/^(Pronombres|Posesiv|Este \/)/.test(t)) return 'pro';
  if(/^(Adjetiv|Plural con adjetivos|Tiempo con adjetivos|Posesión con adjetivo)/.test(t)) return 'adj';
  if(/^(Plural|Género|Animado|Sustantivos|Femeninos y neutros|Excepciones|Formas|Irregulares|Números|Después de números)/.test(t)) return 'form';
  return 'use';
}
const LES={},OF={};
['a1','b1'].forEach(v=>{ LES[v]=[]; PL[v].forEach((st,s)=>{ st[1].forEach((ls,j)=>{ const cid=st[0],i=LES[v].length,items=[],
    refs=ls[1].split(',').map(Number).filter(e=>DB[v].cases[cid]&&DB[v].cases[cid].ex[e]);
    refs.forEach(e=>{ OF[v+'.'+cid+'.'+e]={v,i}; DB[v].cases[cid].ex[e].items.forEach((it,k)=>items.push({it,id:v+'.'+cid+'.'+e+'.'+k})); });
    LES[v].push({v,i,s,j,m:st[1].length,cid,title:ls[0],th:ls[2],refs,items,layer:layerOf(ls[0])}); }); }); });

/* ── Forma del árbol ──
   A1: tronco (nominativo) → 5 ramas (un caso cada una) → copa (repaso).
   B1: no hay tronco; las 5 ramas nacen abiertas.
   Cada lección pide la anterior de su columna. Además:
   · las ramas nacen de «Género»;
   · pronombres / posesivos / plurales / animado de una rama piden su base del tronco;
   · la copa pide el tronco y todas las ramas completos. */
const TREE={a1:{trunk:0,branches:[1,2,3,4,5],crown:6},b1:{trunk:-1,branches:[0,1,2,3,4],crown:5}};
const FIRST='Género: masculino, femenino y neutro';
const BASES=[[/^Pronombres/,'Pronombres personales'],[/^Posesiv/,'Posesivos (mi, tu, nuestro…)'],[/^Plural/,'Plural de los sustantivos'],
  [/^Animado/,'Animado e inanimado'],[/^Adjetiv/,'Adjetivos y concordancia']];
const trunkLesson=(v,title)=>LES[v].findIndex(x=>x.s===TREE[v].trunk&&x.title===title);
function lastOf(v,s){ let k=-1; LES[v].forEach((x,i)=>{ if(x.s===s) k=i; }); return k; }
function reqs(v,i){
  const l=LES[v][i],t=TREE[v],out=[];
  if(l.s===t.trunk){ if(l.j>0) out.push(i-1); return out; }
  if(t.branches.indexOf(l.s)>=0){
    if(l.j===0){ if(t.trunk>=0) out.push(trunkLesson(v,FIRST)); return out; }
    out.push(i-1);
    const b=BASES.find(x=>x[0].test(l.title));
    if(b&&t.trunk>=0){ const k=trunkLesson(v,b[1]); if(k>=0) out.push(k); }
    return out;
  }
  if(l.j>0) out.push(i-1);
  else { if(t.trunk>=0) LES[v].forEach((x,k)=>{ if(x.s===t.trunk) out.push(k); }); t.branches.forEach(s=>out.push(lastOf(v,s))); }
  return out;
}

/* ══════════════════════════════════════════════════════════
   ESTADO
   ══════════════════════════════════════════════════════════ */
const STORE6='padezi6',STORE5='padezi',MIN=6e4,DAY=864e5;
let S={view:'home',lvl:'a1',mode:'easy',lang:'es',theme:'dark',cid:null,ei:0,lesI:0,q:[],qi:0,ok:0,answered:false,
  mem:{},rec:{},log:[],streak:0,best:0,cur:null,mix:false,free:null,exam:false,thTab:'nom',last:{a1:0,b1:0},legacy:{a1:-1,b1:-1}};

function save(){ try{ localStorage.setItem(STORE6,JSON.stringify({lvl:S.lvl,mode:S.mode,lang:S.lang,theme:S.theme,mem:S.mem,rec:S.rec,
  log:S.log.slice(-100),best:S.best,last:S.last,legacy:S.legacy})); }catch(e){} }
function load(){
  let raw=null,mig=false;
  try{ raw=localStorage.getItem(STORE6); }catch(e){}
  if(!raw){ mig=true; try{ raw=localStorage.getItem(STORE5); }catch(e){} }
  if(raw){ try{ const d=JSON.parse(raw);
    ['lvl','mode','lang','theme','best'].forEach(k=>{ if(d[k]!==undefined) S[k]=d[k]; });
    S.mem=d.mem||{}; S.log=(d.log||[]).map(x=>({c:x.c?1:0,f:x.f?1:0})); S.rec=d.rec||{};
    S.last=Object.assign({a1:0,b1:0},d.last||{}); S.legacy=Object.assign({a1:-1,b1:-1},d.legacy||{});
    if(mig){ /* primera vez en v6: se hereda el progreso de la versión anterior */
      const up=d.up||{};
      if(up.a1!==undefined) S.legacy.a1=Math.max(0,+up.a1||0);
      if(up.b1!==undefined) S.legacy.b1=Math.max(0,+up.b1||0);
      (d.log||[]).forEach(x=>{ if(x.v===undefined||x.s===undefined) return; const k=x.v+'.'+x.s,a=S.rec[k]||(S.rec[k]=[]); a.push({c:x.c?1:0,f:x.f?1:0}); if(a.length>30) a.shift(); });
    }
  }catch(e){} }
  /* Cajas heredadas con fecha inválida (la v5 calculaba NaN al superar la caja 4) */
  const now=Date.now();
  Object.keys(S.mem).forEach(id=>{ const m=S.mem[id]; if(!isFinite(m.d)){ m.d=now+7*DAY; if(m.b>4) m.b=4; } m.r=+m.r||0; });
  Object.keys(S.rec).forEach(k=>{ if(S.rec[k].length>30) S.rec[k]=S.rec[k].slice(-30); });
  if(!DB[S.lvl]) S.lvl='a1';
  if(LANGS.indexOf(S.lang)<0) S.lang='es';
  if(S.mode!=='hard') S.mode='easy';
  if(S.theme!=='light') S.theme='dark';
}

/* ══════════════════════════════════════════════════════════
   MEDIDAS POR LECCIÓN
   Aprendido = acertado al menos una vez · Firme = caja ≥2 · Consolidado = caja 4.
   Se supera la lección con ≥80 % aprendido y ≥80 % de aciertos en las últimas
   respuestas. El historial se guarda por lección: el progreso no retrocede.
   ══════════════════════════════════════════════════════════ */
function info(v,i){
  const its=LES[v][i].items,now=Date.now(); let lrn=0,fir=0,con=0,du=0,fail=0,seen=0,nx=Infinity;
  its.forEach(o=>{ const m=S.mem[o.id]; if(!m) return; seen++;
    if(m.b>=1) lrn++; if(m.b>=2) fir++; if(m.b>=4) con++; if(m.x) fail++; if(m.d<=now) du++; else nx=Math.min(nx,m.d-now); });
  const r=(S.rec[v+'.'+i]||[]).slice(-30),n=r.length,ok=r.filter(x=>x.c).length,tot=its.length||1,lp=Math.round(lrn/tot*100),A=pct(ok,n);
  const pass=lp>=80&&n>=Math.min(8,tot)&&A>=80;
  const stars=!pass?0:(fail===0&&con/tot>=.6)?3:fir/tot>=.8?2:1;
  return {tot,seen,du,fail,nx,n,A,F:pct(r.filter(x=>x.c&&x.f).length,ok),lp,fp:Math.round(fir/tot*100),cp:Math.round(con/tot*100),pass,stars,
    weak:fail>=2||(n>=10&&A<70)};
}
const allInfo=v=>LES[v].map((_,i)=>info(v,i));
/* Una lección está abierta si sus requisitos están superados (o ya lo estaba en la v5) */
const isOpenSI=(v,i,SI)=>i<=S.legacy[v]||reqs(v,i).every(k=>SI[k].pass);
const isOpen=(v,i)=>isOpenSI(v,i,allInfo(v));
const openSet=v=>{ const SI=allInfo(v); return LES[v].map((_,i)=>i).filter(i=>isOpenSI(v,i,SI)); };
const passedSet=v=>allInfo(v).map((x,i)=>x.pass?i:-1).filter(i=>i>=0);
function nextLesson(v,SI,open){
  const A=LES[v],L=S.last[v],st=L>=0&&A[L]?A[L].s:0,tr=TREE[v].trunk,order=[];
  A.forEach((x,i)=>{ if(x.s===st&&i>L) order.push(i); });   // sigue por la rama actual
  A.forEach((x,i)=>{ if(x.s===tr) order.push(i); });        // luego el tronco
  A.forEach((x,i)=>{ if(x.s!==st&&x.s!==tr) order.push(i); });
  for(const i of order) if(open[i]&&!SI[i].pass) return i;
  return -1;
}
/* Lecciones que se abren gracias a esta */
function nextAfter(v,i,SI,open){ const k=LES[v].map((_,j)=>j).filter(j=>j!==i&&reqs(v,j).indexOf(i)>=0&&open[j]&&!SI[j].pass); return k.length?k[0]:-1; }
function cafG(v,SI){ let w=0,s=0; SI.forEach((x,i)=>{ const k=LES[v][i].s+1; w+=k; s+=k*x.lp; });
  const g=S.log.slice(-100),ok=g.filter(x=>x.c);
  return {c:pct(s,w),a:pct(ok.length,g.length),f:pct(g.filter(x=>x.c&&x.f).length,ok.length)}; }
function calcCAF(){ const v=S.lvl,g=S.qLog||[],ok=g.filter(x=>x.c);
  return {c:cafG(v,allInfo(v)).c,a:pct(ok.length,g.length),f:pct(g.filter(x=>x.c&&x.f).length,ok.length),
    avgTime:ok.length?Math.round(ok.reduce((s,x)=>s+x.t,0)/ok.length/100)/10:0,total:g.length}; }

/* ══════════════════════════════════════════════════════════
   CAJAS DE MEMORIA (repaso espaciado)
   Caja 0 nuevo · 1 aprendido · 2 firme · 3 afianzado · 4 consolidado.
   Sube con un acierto cuando ya tocaba repasar; baja con un fallo. En modo
   Opciones, lo que no es elección/classificación no pasa de la caja 2.
   ══════════════════════════════════════════════════════════ */
const IV=[0,20*MIN,1*DAY,3*DAY,7*DAY],TOP=[7*DAY,14*DAY,30*DAY,60*DAY];
const THR={fill:12000,pick:8000,sort:8000,ask:25000,fix:18000};   // segundos-límite para contar la fluidez
function grade(q,good,dt){
  const id=q.id; if(id.indexOf('exam.')===0) return null;
  const m=S.mem[id]||(S.mem[id]={b:0,d:0,n:0,x:0,r:0}),now=Date.now(),o=ofId(id),from=m.b,fast=good&&dt<=(THR[q.k]||1e4);
  if(o){ const k=o.v+'.'+o.i,a=S.rec[k]||(S.rec[k]=[]); a.push({c:good?1:0,f:fast?1:0}); if(a.length>30) a.shift();
    S.log.push({c:good?1:0,f:fast?1:0}); if(S.log.length>100) S.log.shift(); }
  m.n++;
  const g={fast,from,to:m.b,promoted:false,demoted:false,capped:false,top:false,next:m.d};
  if(good){ m.x=0;
    if(m.b===0||now>=m.d){                                   // tocaba repasar: sube de caja
      const cap=S.mode==='easy'&&q.k!=='pick'&&q.k!=='sort'?2:4;
      if(m.b<cap){ m.b++; m.d=now+IV[m.b]; g.promoted=true; }
      else if(m.b<4){ m.d=now+IV[3]; g.capped=true; }        // en Opciones no pasa de la caja 2
      else { m.r=Math.min(3,m.r+1); m.d=now+TOP[m.r]; g.top=true; }
    }
  } else { m.x=1; g.demoted=m.b>0; m.b=m.b>=3?m.b-2:0; m.d=now; m.r=0; }
  g.to=m.b; g.next=m.d-now; return g;
}

/* ══════════════════════════════════════════════════════════
   SESIONES
   Cada sesión mezcla: repasos pendientes de lecciones anteriores, repasos de
   la propia lección y material nuevo.
   ══════════════════════════════════════════════════════════ */
const ofId=id=>{ const p=id.split('.'); return OF[p[0]+'.'+p[1]+'.'+p[2]]; };
const isDue=id=>{ const m=S.mem[id]; return !m||m.d<=Date.now(); };
const lName=(v,i)=>tn(LES[v][i].cid)+' · '+tr(LES[v][i].title);
function dueOf(v,j){ return LES[v][j].items.filter(o=>S.mem[o.id]&&isDue(o.id))
  .sort((a,b)=>(S.mem[b.id].x-S.mem[a.id].x)||(S.mem[a.id].b-S.mem[b.id].b)); }
function prior(v,upto,max){ const by=[]; for(let j=0;j<upto;j++){ const a=dueOf(v,j); if(a.length) by.push(a); }
  by.sort((a,b)=>(S.mem[b[0].id].x-S.mem[a[0].id].x)||(S.mem[a[0].id].b-S.mem[b[0].id].b));
  const out=[]; for(let k=0;out.length<max&&by.some(a=>a[k]);k++) by.forEach(a=>{ if(a[k]&&out.length<max) out.push(a[k]); }); return out; }
function mkQ(arr,v,cur){ return arr.map(o=>{ const it=o.it; let opts=null,cols=null;
  if(it.k==='sort'){ const p=o.id.split('.'),e=DB[p[0]].cases[p[1]].ex[+p[2]]; cols=(e&&e.cols)||[]; opts=cols.map((c,i)=>({txt:c,val:i})); }
  else if(it.k==='pick'||S.mode==='easy') opts=shuffle([it.answer,...it.traps]).map(x=>({txt:x,val:x}));
  const exam=o.id.indexOf('exam.')===0;
  return Object.assign({},it,{id:o.id,opts,cols,exam,lbl:[o.v||v,o.i===undefined?-1:o.i],
    exT:exam?t('exam_title'):o.i===cur?lName(v,cur):o.i>=0?'↺ '+lName(o.v,o.i):''}); }); }
function begin(arr,v,cur,mix){
  S.q=mkQ(arr,v,cur); if(!S.q.length) return toast(U('noneDue','—'));
  S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.sessUp=0; S.sessDn=0; S.mix=!!mix; S.exam=false; S.free=null;
  S.cur=cur>=0?{v,i:cur}:null; S.pass0=passedSet(v); S.open0=openSet(v);
  if(cur>=0) S.last[v]=cur; go('practice'); }
const none=x=>toast(U('noneDue',fmt(x)));
function startLes(i,rf){ const v=S.lvl,A=LES[v]; if(!A||!A[i]) return;
  if(i>S.legacy[v]&&!isOpen(v,i)) return lockInfo(i);
  const its=A[i].items,seen=o=>S.mem[o.id];
  if(rf){ const w=its.filter(o=>seen(o)&&(seen(o).x||seen(o).b===0)).slice(0,15),all=[...w,...prior(v,i,5)];
    if(!all.length) return toast(U('noWeakL')); return begin(shuffle(all),v,i); }
  const rev=dueOf(v,i).slice(0,8),nw=its.filter(o=>!seen(o)).slice(0,rev.length>=8?6:8),pr=prior(v,i,i?8:0),all=shuffle([...pr,...rev,...nw]);
  if(!all.length) return none(info(v,i).nx); begin(all,v,i); }
function startMix(){ const v=S.lvl,A=LES[v],a=prior(v,A.length,30);
  if(!a.length){ let x=Infinity; A.forEach((l,i)=>{ if(isOpen(v,i)) x=Math.min(x,info(v,i).nx); }); return none(x); }
  begin(shuffle(a),v,-1,true); }
function startWeak(){ const v=S.lvl,a=[];
  LES[v].forEach((l,i)=>{ if(isOpen(v,i)) l.items.forEach(o=>{ const m=S.mem[o.id]; if(m&&m.x) a.push(o); }); });
  if(!a.length) return toast(U('noFails')); begin(shuffle(a).slice(0,24),v,-1,true); }
/* Práctica libre de un ejercicio entero (desde la lección o la biblioteca) */
function startEx(ei){ const v=S.lvl,cid=S.cid,e=DB[v].cases[cid]&&DB[v].cases[cid].ex[ei]; if(!e) return go('lib');
  const items=e.items.map((it,k)=>({it,id:v+'.'+cid+'.'+ei+'.'+k}));
  S.q=mkQ(items,v,-1); S.q.forEach(q=>{ q.exT=tr(e.t); }); S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.sessUp=0; S.sessDn=0; S.mix=true; S.exam=false;
  S.cur=null; S.free={v,cid,ei}; S.pass0=passedSet(v); S.open0=openSet(v); go('practice'); }
function startExam(){ S.q=shuffle(mkQ(EXAM.items.map((it,k)=>({it,id:'exam.'+k})),S.lvl,-1)).slice(0,25);
  S.qi=0; S.ok=0; S.answered=false; S.ans=null; S.pk=''; S.qLog=[]; S.sessUp=0; S.sessDn=0; S.mix=true; S.exam=true; S.cur=null; S.free=null; go('practice'); }

/* ══════════════════════════════════════════════════════════
   NAVEGACIÓN Y CABECERA
   ══════════════════════════════════════════════════════════ */
function go(w,arg){ S.view=w; if(arg!==undefined) S.cid=arg; render(); window.scrollTo(0,0); }
function setLevel(l){ S.lvl=l; save(); go('home'); }
function setMode(m){ S.mode=m; save(); render(); }
function toggleTheme(){ S.theme=S.theme==='dark'?'light':'dark'; save(); render(); }
function openLes(i){ const v=S.lvl; if(i<0||!LES[v][i]) return;
  if(i>S.legacy[v]&&!isOpen(v,i)) return lockInfo(i); S.lesI=i; S.last[v]=i; go('lesson'); }
let hlT;
function hl(i,on){ document.querySelectorAll('.rq-i-'+i).forEach(p=>p.classList.toggle('on',!!on));
  document.querySelectorAll('.rq-i-'+i).forEach(p=>{ const n=document.querySelector('.tn[data-n="'+p.dataset.f+'"]'); if(n) n.classList.toggle('src',!!on); }); }
function nodeClick(i){ const v=S.lvl; if(i>S.legacy[v]&&!isOpen(v,i)) lockInfo(i); else openLes(i); }
function lockInfo(i){ const v=S.lvl,A=LES[v],SI=allInfo(v),l=A[i]; if(!l) return;
  const t=TREE[v],need=reqs(v,i).filter(k=>!SI[k].pass);
  const msg=(l.s===t.crown&&l.j===0)
    ?U('requires',(t.trunk>=0?U('trunkDone')+' · ':'')+U('branchesDone',t.branches.length))
    :U('requires',need.slice(0,3).map(k=>lName(v,k)).join(' · ')+(need.length>3?' +'+(need.length-3):''));
  toast(U('lockedT')+' · '+msg,4200); hl(i,true); clearTimeout(hlT); hlT=setTimeout(()=>hl(i,false),3200); }
function syncTop(){
  document.body.dataset.theme=S.theme;
  document.documentElement.dir=S.lang==='ar'?'rtl':'ltr'; document.documentElement.lang=S.lang;
  const on={home:'home',lesson:'home',practice:'home',result:'home',lib:'lib',case:'lib',theory:'theory',exam:'exam'}[S.view]||'home';
  document.querySelectorAll('#nav button').forEach(b=>{ b.classList.toggle('on',b.dataset.n===on); b.textContent=U('nav_'+b.dataset.n); });
  document.querySelectorAll('#modeSeg button').forEach(b=>{ b.classList.toggle('on',b.dataset.m===S.mode); b.textContent=t(b.dataset.m==='easy'?'mode_easy':'mode_hard'); });
  document.querySelectorAll('#langSeg button').forEach(b=>b.classList.toggle('on',b.dataset.lg===S.lang));
  $('#themeBtn').textContent=S.theme==='dark'?'🌙':'☀️';
  $('#themeBtn').title=U('setTheme'); $('#gear').title=U('set');
  $('#lbM').textContent=U('setMode'); $('#lbL').textContent=U('setLang'); $('#lbT').textContent=U('setTheme');
  $('#tipM').textContent=U(S.mode==='easy'?'modeOpt':'modeTyp'); $('#resetBtn').textContent=U('reset');
}
function render(){
  syncTop();
  if(S.view==='home') return renderHome();
  if(S.view==='lesson') return renderLesson();
  if(S.view==='practice') return renderPractice();
  if(S.view==='result') return renderResult();
  if(S.view==='lib') return renderLib();
  if(S.view==='case') return renderCase();
  if(S.view==='theory') return renderTheory();
  if(S.view==='exam') return renderExam();
  return renderHome();
}

/* ══════════════════════════════════════════════════════════
   ÁRBOL (SVG)
   ══════════════════════════════════════════════════════════ */
function treeSVG(v,SI,open){
  const A=LES[v],t=TREE[v],cols=t.trunk>=0?[t.trunk].concat(t.branches):t.branches.slice(),crow=t.crown;
  const CW=158,NW=140,NH=60,P=78,X0=10,Y0=t.trunk>=0?76:50,busY=Y0-22,f=n=>Math.round(n*10)/10;
  const inCol=c=>A.map((l,i)=>l.s===c?i:-1).filter(i=>i>=0),cx=c=>X0+c*CW+CW/2,yOf=j=>Y0+j*P;
  const rows=Math.max.apply(null,cols.map(c=>inCol(c).length)),cl=inCol(crow),cbY=Y0+rows*P+16,cy0=cbY+54;
  const W=X0+cols.length*CW+10,H=cy0+NH+16,cwTot=cl.length*NW+(cl.length-1)*16,cx0=(W-cwTot)/2,cX=k=>cx0+k*(NW+16)+NW/2;
  const colOf=i=>cols.indexOf(A[i].s),bx=i=>cx(colOf(i))-NW/2,by=i=>yOf(A[i].j);
  const stOf=i=>!open[i]?'lock':SI[i].pass?'ok':'now',stroke=st=>st==='lock'?'Line':st==='ok'?'Ok':'Ac';
  const line=(d,st,arrow)=>'<path d="'+d+'" class="ln ln-'+(st==='lock'?'lock':'on')+'"'+(arrow?' marker-end="url(#m'+stroke(st)+')"':'')+'/>';
  let g='<defs>'+['Line','Ac','Ok'].map(k=>'<marker id="m'+k+'" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--'+(k==='Line'?'tx3':k==='Ac'?'ac':'ok')+')"/></marker>').join('')+'</defs>';
  const rootOpen=t.branches.some(c=>open[A.findIndex(l=>l.s===c)]),rootSt=rootOpen?'now':'lock',crowSt=stOf(cl[0]);

  /* raíz: el tronco abre las ramas */
  if(t.trunk>=0){ g+=line('M'+f(cx(0))+' '+Y0+' V'+busY+' H'+f(cx(cols.length-1)),rootSt,false);
    t.branches.forEach((c,k)=>{ g+=line('M'+f(cx(k+1))+' '+busY+' V'+Y0,rootSt,true); }); }
  /* columnas: cada lección nace de la anterior */
  cols.forEach(c=>{ const ids=inCol(c); ids.forEach((i,k)=>{ if(k) g+=line('M'+f(cx(cols.indexOf(c)))+' '+f(yOf(k-1)+NH)+' V'+yOf(k),stOf(i),true); }); });
  /* copa: recoge todas las columnas */
  cols.forEach((c,k)=>{ const last=inCol(c).slice(-1)[0]; if(last===undefined) return;
    g+=line('M'+f(cx(k))+' '+f(yOf(A[last].j)+NH)+' V'+cbY,crowSt,false); });
  g+=line('M'+f(cx(0))+' '+cbY+' H'+f(cx(cols.length-1)),crowSt,false);
  g+=line('M'+f(W/2)+' '+cbY+' V'+(cbY+24),crowSt,false);
  g+=line('M'+f(cX(0))+' '+(cbY+24)+' H'+f(cX(cl.length-1)),crowSt,false);
  cl.forEach((i,k)=>{ g+=line('M'+f(cX(k))+' '+(cbY+24)+' V'+cy0,crowSt,true); if(k) g+=line('M'+f(cX(k-1)+NW/2)+' '+(cy0+NH/2)+' H'+f(cX(k)-NW/2),stOf(i),true); });

  /* títulos de columna */
  cols.forEach(c=>{ const ids=inCol(c),dn=ids.filter(i=>SI[i].pass).length,lock=!open[ids[0]];
    g+='<text x="'+f(cx(cols.indexOf(c)))+'" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="'+(lock?'var(--tx3)':'var(--tx)')+'">'+T(tn(A[ids[0]].cid))+' <tspan font-size="10" font-weight="600" fill="var(--tx3)">'+dn+'/'+ids.length+'</tspan></text>'
     +'<text x="'+f(cx(cols.indexOf(c)))+'" y="39" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing=".7" fill="var(--ac2)">'+T(U(c===t.trunk?'trunk':'branch').toUpperCase())+'</text>'; });
  g+='<text x="'+X0+'" y="'+(cy0-9)+'" font-size="12.5" font-weight="700" fill="'+(crowSt==='lock'?'var(--tx3)':'var(--tx)')+'">'+T(U('crown'))+' <tspan font-size="10" font-weight="600" fill="var(--tx3)">'+cl.filter(i=>SI[i].pass).length+'/'+cl.length+'</tspan></text>';

  /* enlaces curvos: base del tronco → lección de rama (se ven al pasar el cursor) */
  let cur='';
  A.forEach((l,i)=>{ if(l.j>0&&t.branches.indexOf(l.s)>=0&&t.trunk>=0) reqs(v,i).forEach(k=>{ if(k===i-1) return;
    const x1=bx(k)+NW,y1=by(k)+NH/2,x2=bx(i),y2=by(i)+NH/2;
    cur+='<path class="rq rq-i-'+i+'" data-f="'+k+'" d="M'+f(x1)+' '+f(y1)+' C'+f(x1+34)+' '+f(y1)+' '+f(x2-34)+' '+f(y2)+' '+f(x2)+' '+f(y2)+'" marker-end="url(#mAc)"/>'; }); });

  /* nodos */
  let nodes='';
  A.forEach((l,i)=>{ const st=!open[i]?'lock':SI[i].pass?(SI[i].stars>=3?'gold':'ok'):(i===S.last[v]?'now':'mid'),wk=open[i]&&SI[i].weak;
    const badge=st==='lock'?'🔒':st==='gold'?'★':st==='ok'?'✓':wk?'!':l.j+1;
    const right=st==='lock'?'🔒':SI[i].pass?'★'.repeat(SI[i].stars)+'☆'.repeat(3-SI[i].stars):SI[i].lp+'%';
    const lay=l.s===crow?'rev':l.layer;
    nodes+='<g><title>'+T(lName(v,i)+' · '+U('learned')+' '+SI[i].lp+'% · '+U('solid')+' '+SI[i].fp+'%'+(SI[i].du?' · '+U('dueT')+' '+SI[i].du:''))+'</title>'
      +'<foreignObject x="'+f(bx(i))+'" y="'+f(by(i))+'" width="'+NW+'" height="'+NH+'"><div class="tn st-'+st+(wk?' wk':'')+' lay-'+lay+'" data-n="'+i+'" onclick="nodeClick('+i+')" onmouseenter="hl('+i+',1)" onmouseleave="hl('+i+',0)">'
      +'<div class="tn-t">'+T(tr(l.title))+'</div><div class="tn-m"><span class="tn-n">'+badge+'</span><span class="tn-l">'+T(U('L'+lay))+'</span><span class="tn-p">'+right+'</span></div></div></foreignObject></g>'; });

  return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+T(U('hTitle'))+'">'+g+cur+nodes+'</svg>';
}
const LAYC={form:'#5aa9ff',use:'#a99cff',adj:'#3ecf8e',pro:'#f5b544',prod:'#ff9f6b',rev:'#93a0b8'};
function where(v,l){ const t=TREE[v];
  return l.s===t.trunk?U('ofTrunk',l.j+1,l.m):l.s===t.crown?U('ofCrown',l.j+1,l.m):U('ofBranch',t.branches.indexOf(l.s)+1,t.branches.length,l.j+1,l.m); }

/* ══════════════════════════════════════════════════════════
   INICIO: árbol + continuar + plan
   ══════════════════════════════════════════════════════════ */
function renderHome(){
  const v=S.lvl,A=LES[v]; if(!A) return;
  const SI=allInfo(v),open=A.map((_,i)=>isOpenSI(v,i,SI)),up=nextLesson(v,SI,open);
  const doneN=SI.filter(x=>x.pass).length,g=cafG(v,SI),fresh=SI.every(x=>!x.seen);
  const dueN=SI.reduce((a,x,i)=>a+(open[i]?x.du:0),0),failN=SI.reduce((a,x,i)=>a+(open[i]?x.fail:0),0);
  const weak=SI.map((x,i)=>({i,x})).filter(o=>open[o.i]&&o.x.weak).sort((a,b)=>b.x.fail-a.x.fail).slice(0,3);
  const gc=(l,n)=>'<div class="stat"><div class="v" style="color:'+(n>=80?'var(--ok)':n>=50?'var(--warn)':'var(--tx)')+'">'+n+'</div><div class="l">'+T(l)+'</div><div class="bar" style="margin-top:8px"><i style="width:'+n+'%"></i></div></div>';

  let cta='<div class="cta">';
  if(up>=0){ const l=A[up];
    cta+='<div class="kick">'+U(fresh?'startHere':'cont')+'</div><h2>'+T(tr(l.title))+'</h2><p>'+T(tn(l.cid)+' · '+where(v,l))+'</p><div class="bar"><i style="width:'+SI[up].lp+'%"></i></div><div class="btns"><button class="btn pri big" onclick="openLes('+up+')">▶ '+U('cont')+'</button>'; }
  else cta+='<div class="kick">'+U('cont')+'</div><h2>'+U('allDone')+'</h2><p>'+U('allDoneD')+'</p><div class="btns">';
  cta+=(dueN?'<button class="btn big" onclick="startMix()">🔁 '+U('revDay',dueN)+'</button>':'<button class="btn big" disabled>'+U('allUp')+'</button>');
  cta+=(failN?'<button class="btn big" onclick="startWeak()">🎯 '+U('reinf',failN)+'</button>':'')+'</div></div>';

  const lg=k=>'<span class="lgi"><i style="background:'+LAYC[k]+'"></i>'+U('L'+k)+'</span>';
  const st=k=>'<span class="lgi"><i style="background:var(--'+k+')"></i>'+U(k==='ok'?'done':k==='ac'?'prog':k==='no'?'weak':'tx3')+'</span>';
  const legend=Object.keys(LAYC).map(lg).join('')+st('ok')+st('ac')+st('no')+st('tx3');
  const chips=PL[v].map((s,k)=>'<span class="chipst" onclick="focusStage('+k+')"><b style="color:'+(open[A.findIndex(l=>l.s===k)]?'var(--ac2)':'var(--tx3)')+'">'+(k+1)+'</b>'+T(tn(s[0]))+'</span>').join('');

  const plan=PL[v].map((sx,k)=>{ const ids=A.filter(l=>l.s===k).map(l=>l.i),dn=ids.filter(i=>SI[i].pass).length,lock=!open[ids[0]],cur2=A[ids[0]].s===A[up<0?0:up].s;
    const role=k===TREE[v].trunk?U('trunk'):k===TREE[v].crown?U('crown'):U('branch');
    const rows=ids.map(i=>{ const l=A[i],x=SI[i],on=open[i],s=x.pass?(x.stars>=3?'gold':'ok'):!on?'lock':i===up?'now':x.weak?'weak':'mid';
      const num=!on?'🔒':s==='weak'?'!':x.pass?'✓':i===up?'▶':l.j+1;
      const style=s==='ok'||s==='gold'?'background:var(--ok);color:#04150d':s==='weak'?'background:var(--no);color:#fff':s==='now'?'background:var(--ac);color:#fff':'';
      return '<div class="exrow" onclick="nodeClick('+i+')"'+(!on?' style="opacity:.5"':'')+'><div class="exnum" style="'+style+'">'+num+'</div><div class="t"><b>'+T(tr(l.title))+'</b><span>'
        +(on?U('learned')+' '+x.lp+'% · '+U('solid')+' '+x.fp+'%'+(x.du?' · ↺ '+x.du:'')+(x.fail?' · 🎯 '+x.fail:''):U('opens'))+'</span></div><div class="pill">'+(!on?'🔒':x.pass?'<span class="stars">'+'★'.repeat(x.stars)+'☆'.repeat(3-x.stars)+'</span>':x.lp+'%')+'</div></div>'; }).join('');
    return '<details class="th" id="st'+k+'"'+(cur2?' open':'')+'><summary style="cursor:pointer;font-weight:700;font-size:16px">'+(k+1)+'. '+T(tn(sx[0]))+' <span class="roletag">'+T(role)+'</span> <span style="font-weight:400;font-size:13px;color:var(--tx2)">· '+dn+'/'+ids.length+' '+U('lessons')+(lock?' 🔒':'')+'</span></summary>'
      +'<div class="bar" style="margin:10px 0"><i style="width:'+pct(dn,ids.length)+'%"></i></div><div class="exlist">'+rows+'</div></details>'; }).join('');

  app.innerHTML='<div class="hero"><h1>'+U('hTitle')+'</h1><p>'+U('hSub')+'</p></div>'
    +'<div class="lvl"><small>'+U('level')+'</small><div class="seg">'+['a1','b1'].map(l=>'<button class="'+(S.lvl===l?'on':'')+'" onclick="setLevel(\''+l+'\')">'+(l==='a1'?'A1–A2':'B1–B2')+' · '+U(l==='a1'?'basic':'inter')+'</button>').join('')+'</div></div>'
    +cta
    +(fresh?'<div class="steps"><div class="step"><b>'+U('s1')+'</b><span>'+U('s1d')+'</span></div><div class="step"><b>'+U('s2')+'</b><span>'+U('s2d')+'</span></div><div class="step"><b>'+U('s3')+'</b><span>'+U('s3d')+'</span></div></div>':'')
    +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px;align-items:start;margin-bottom:18px">'
    +'<div class="th tree-card"><div class="tcap">'+U('hTitle')+' <span>'+pct(doneN,A.length)+'% · '+doneN+'/'+A.length+'</span></div><div class="tree" id="tree">'+treeSVG(v,SI,open)+'</div><div class="legend">'+legend+'</div><div style="font-size:12px;color:var(--tx3);margin-top:6px">'+chips+'<br>'+U('treeHint')+'</div></div>'
    +'<div><div class="stats" style="margin-top:0">'+gc(U('cx'),g.c)+gc(U('acc'),g.a)+gc(U('flu'),g.f)+'</div>'
    +'<div class="th"><h3 style="margin-top:0">'+U('weakT')+'</h3>'+(weak.length?weak.map(o=>'<div class="rrow"><div><b>'+T(lName(v,o.i))+'</b><br><span style="font-size:12px;color:var(--tx3)">'+o.x.fail+' '+U('toReinf')+' · '+U('acc')+' '+o.x.A+'</span></div><button class="btn" onclick="S.lesI='+o.i+';startLes('+o.i+',1)">🎯</button></div>').join(''):'<p>'+U('noWeak')+'</p>')+'</div>'
    +'<details class="th"><summary style="cursor:pointer;font-weight:700">'+U('how')+'</summary><p style="margin-top:10px">'+U('howT')+'</p></details></div></div>'
    +'<h3 style="margin:6px 0 10px">'+U('plan')+'</h3>'+plan;

  /* en pantallas estrechas el árbol se desplaza solo hasta la lección actual */
  const el=$('#tree'),nd=up>=0&&el&&el.querySelector('.tn[data-n="'+up+'"]');
  if(el&&nd&&el.scrollWidth>el.clientWidth+4){ const r=nd.getBoundingClientRect(),er=el.getBoundingClientRect();
    el.scrollLeft+=r.left-er.left-el.clientWidth/2+r.width/2; }
}
function focusStage(k){ const d=document.getElementById('st'+k); if(d){ d.open=true; d.scrollIntoView({behavior:'smooth',block:'start'}); } }

/* ══════════════════════════════════════════════════════════
   LECCIÓN: 1 teoría puntual · 2 práctica · 3 criterios · ejercicios
   ══════════════════════════════════════════════════════════ */
/* Recorta de la teoría completa solo lo que toca en la lección */
function thHTML(cid,spec){ const d=document.createElement('div'); d.innerHTML=theoryHTML(cid); const secs=[[]];
  [...d.children].forEach(k=>{ if(k.tagName==='H3') secs.push([k]); else secs[secs.length-1].push(k); });
  const fns=[...d.querySelectorAll('.fn')],nts=[...d.querySelectorAll('.note,.exc')],o=[];
  spec.split(',').forEach(p=>{ if(p==='i') o.push(secs[0].map(e=>e.outerHTML).join(''));
    else if(p[0]==='h') o.push((secs[+p[1]]||[]).map(e=>e.outerHTML).join(''));
    else if(p[0]==='f'&&fns[+p[1]]) o.push(fns[+p[1]].outerHTML);
    else if(p==='n') o.push(nts.map(e=>e.outerHTML).join('')); });
  return o.join(''); }
const KINDS={fill:()=>t('type_fill'),pick:()=>t('type_pick'),sort:()=>t('type_sort'),ask:()=>t('type_ask'),fix:()=>t('type_fix')};
function renderLesson(){
  const v=S.lvl,i=S.lesI,A=LES[v],l=A&&A[i]; if(!l) return go('home');
  const SI=allInfo(v),open=A.map((_,k)=>isOpenSI(v,k,SI)),x=SI[i],pr=prior(v,i,99).length;
  const nx=nextAfter(v,i,SI,open),dep=A.map((_,k)=>k).filter(k=>k!==i&&reqs(v,k).indexOf(i)>=0&&!open[k]),need=Math.min(8,x.tot);
  const ck=(ok,s)=>'<div style="display:flex;gap:8px;margin:4px 0"><span style="color:'+(ok?'var(--ok)':'var(--tx3)')+';font-weight:800">'+(ok?'✓':'○')+'</span><span>'+s+'</span></div>';
  const sg=(a,b)=>'<div class="stat"><div class="v">'+a+'</div><div class="l">'+T(b)+'</div></div>';
  const nb=(k,j)=>'<button class="btn" '+(j<0||j>=A.length||!open[j]?'disabled':'onclick="openLes('+j+')"')+'>'+U(k)+'</button>';
  const rows=l.refs.map(e=>{ const ex=DB[v].cases[l.cid].ex[e],n=ex.items.length; let a=0,f=0,w=0;
    ex.items.forEach((_,k)=>{ const m=S.mem[v+'.'+l.cid+'.'+e+'.'+k]; if(m){ if(m.b>=1) a++; if(m.b>=2) f++; if(m.x) w++; } });
    return '<div class="exrow '+(a===n?'done':'')+'" onclick="S.cid=\''+l.cid+'\';startEx('+e+')"><div class="exnum">'+(a===n?'✓':e+1)+'</div><div class="t"><b>'+T(tr(ex.t))+'</b><span>'+U('learned')+' '+a+'/'+n+' · '+U('solid')+' '+f+(w?' · <span style="color:var(--no)">'+w+' '+U('toReinf')+'</span>':'')+'</span></div><div class="pill">'+pct(a,n)+'%</div></div>'; }).join('');
  const star=x.stars?'<div class="note" style="text-align:center"><b><span class="stars">'+'★'.repeat(x.stars)+'☆'.repeat(3-x.stars)+'</span> '+U('star'+x.stars)+'</b></div>':'';
  const after=dep.length
    ?U(dep.length>1?'nextsIs':'nextIs')+'<b>'+dep.slice(0,3).map(k=>T(tr(A[k].title))).join('</b>, <b>')+'</b>'+(dep.length>3?' +'+(dep.length-3):'')
    :(nx>=0?U('nextIs')+'<b>'+T(tr(A[nx].title))+'</b>':U('lastL'));
  app.innerHTML='<button class="back" onclick="go(\'home\')">'+U('back')+'</button>'
    +'<div class="hero"><h1>'+T(tr(l.title))+'</h1><p>'+T(tn(l.cid)+' · '+where(v,l))+'</p></div>'+star
    +'<div class="lhead">'+nb('prev',i-1)+nb('next',i+1)+'<div class="sp"></div><button class="btn pri" style="flex:0 1 auto" onclick="startLes('+i+')">▶ '+U('practice')+'</button></div>'
    +'<div class="th"><h3 style="margin-top:0">'+U('th1')+'</h3><div class="note" style="margin-top:0"><b>'+U('keyI')+'</b><br>'+KEY[l.cid][li()]+(EX[l.cid]?'<br><span class="ru">'+EX[l.cid]+'</span>':'')+'</div>'+thHTML(l.cid,l.th)
    +'<div style="margin-top:4px"><button class="btn" onclick="S.thTab=\''+l.cid+'\';go(\'theory\')">📖 '+U('teoLink')+'</button></div></div>'
    +'<div class="th"><h3 style="margin-top:0">'+U('pr2')+'</h3><div class="stats" style="margin-top:0">'+sg(x.lp+'%',U('learned'))+sg(x.fp+'%',U('solid'))+sg(x.cp+'%',U('consol'))+sg(x.du,U('dueT'))+'</div>'
    +'<p>'+(i?U('mixL',pr):U('firstL'))+'</p>'
    +'<div class="mrow"><b>'+U('howPr')+'</b><div class="seg"><button class="'+(S.mode==='easy'?'on':'')+'" onclick="setMode(\'easy\')">'+t('mode_easy')+'</button><button class="'+(S.mode==='hard'?'on':'')+'" onclick="setMode(\'hard\')">'+t('mode_hard')+'</button></div></div>'
    +'<div style="font-size:13px;color:var(--tx2);margin-bottom:6px">'+U(S.mode==='easy'?'modeOpt':'modeTyp')+'</div>'
    +'<div class="btns"><button class="btn pri big" onclick="startLes('+i+')">▶ '+U('practice')+'</button>'+(x.fail?'<button class="btn big" onclick="startLes('+i+',1)">🎯 '+U('weakBtn',x.fail)+'</button>':'')+'</div></div>'
    +'<div class="th"><h3 style="margin-top:0">'+U('pass3')+'</h3>'+ck(x.lp>=80,U('c1',x.lp))+ck(x.n>=need&&x.A>=80,U('c2',x.A,need))
    +'<p style="margin:6px 0 4px">'+U('c3')+'</p><p style="font-size:13px;color:var(--tx2);margin-bottom:8px">'+U('starsHow')+'</p><p style="margin-top:8px">'+after+'</p></div>'
    +'<h3 style="margin:18px 0 8px">'+U('free')+'</h3><div class="exlist">'+rows+'</div>';
}

/* ══════════════════════════════════════════════════════════
   PRÁCTICA
   ══════════════════════════════════════════════════════════ */
function renderPractice(){
  const q=S.q[S.qi]; if(!q) return go('result');
  const key=S.qi+':'+q.id; if(S.pk!==key){ S.qStartTime=Date.now(); S.pk=key; }
  const isInput=!q.opts,types={fill:t('type_fill'),pick:t('type_pick'),sort:t('type_sort'),ask:t('type_ask'),fix:t('type_fix')},
    hints={fill:t('hint_fill'),pick:t('hint_pick'),ask:t('hint_ask'),fix:t('hint_fix'),sort:t('hint_sort')};
  const promptHtml=q.k==='sort'?'<div class="qtext ru">'+T(q.prompt)+'</div><div class="qhint">'+t('hint_sort')+'</div>'
    :'<div class="qtext ru">'+T(trPrompt(q.prompt)).replace(/___/g,'<span class="gap">&nbsp;</span>')+'</div>';
  app.innerHTML='<div class="pr"><button class="back" onclick="quit()">'+t('exit')+'</button>'
    +'<div class="pr-head"><div class="t"><b>'+T(q.exT)+'</b><span>'+t('item_of',{i:S.qi+1,n:S.q.length,ok:S.ok})+'</span></div>'
    +'<div class="pill" style="'+(S.streak>=5?'background:var(--ac);color:#fff':'')+'">🔥 '+S.streak+'</div></div>'
    +'<div class="pr-bar"><i style="width:'+Math.round(S.qi/S.q.length*100)+'%"></i></div>'
    +'<div class="qcard" id="qc"><div class="qtag">'+types[q.k]+(S.mode==='hard'&&isInput?t('easy_mode'):'')+'</div>'+promptHtml
    +(isInput?'<div class="inp-wrap"><input class="inp" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+hints[q.k]+'…"></div>'
      :'<div class="opts" id="opts">'+q.opts.map((o,i)=>'<button class="opt" data-i="'+i+'" onclick="answer('+i+')"><span class="k">'+(i+1)+'</span><span class="'+(q.k==='sort'||q.exam?'':'ru')+'">'+T(q.k==='sort'?tc(String(o.txt)):tr(String(o.txt)))+'</span></button>').join('')+'</div>')
    +'<div id="fb"></div></div>'
    +'<div class="pr-foot" id="foot"><button class="btn" onclick="skip()">'+U('dontKnow')+'</button>'
    +(isInput?'<button class="btn pri" onclick="answerInput()">'+t('check')+'</button>':'<div style="flex:1"></div>')
    +'<div class="kbd">'+(isInput?t('kbd_enter'):t('kbd_nums'))+' · '+t('kbd_esc')+'</div></div></div>';
  const inp=$('#inp');
  if(isInput&&inp){ inp.focus(); inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); S.answered?next():answerInput(); } }); }
  /* al re-dibujar (p. ej. cambiar de idioma) se conserva la respuesta y el cronómetro */
  if(S.answered&&S.ans&&S.ans.key===key){ S.qStartTime=Date.now()-S.ans.dt; paintAnswer(q); showFeedback(q); }
}
const solutionOf=q=>q.k==='sort'?tc(String((q.cols||[])[q.answer]||'')):(q.exam?tr(q.answer):q.answer);
function judge(q,val){ if(q.k==='sort') return val===q.answer;
  const cands=[q.answer,...(q.alts||[]).slice(1)];
  return cands.some(a=>norm(a)===norm(String(val))||(q.exam&&norm(tr(a))===norm(String(val)))); }
function answer(i){ const q=S.q[S.qi]; if(S.answered||!q||!q.opts||!q.opts[i]) return;
  resolve(q,judge(q,q.opts[i].val),q.opts[i].val,!judge(q,q.opts[i].val)?q.opts[i].txt:null); }
function answerInput(){ const q=S.q[S.qi],inp=$('#inp'); if(S.answered||!q||!inp) return; const v=inp.value.trim(); if(!v) return inp.focus();
  resolve(q,judge(q,v),v,null); }
/* «No lo sé» muestra la solución y cuenta como fallo: el ítem vuelve en los repasos */
function skip(){ const q=S.q[S.qi],inp=$('#inp'); if(S.answered||!q) return; resolve(q,false,inp?inp.value.trim():'',null); }
function resolve(q,good,given,trapTxt){
  const dt=Date.now()-S.qStartTime;
  S.answered=true; S.qLog.push({t:dt,c:!!good,f:!!good&&dt<=(THR[q.k]||1e4)});
  if(good){ S.ok++; S.streak++; S.best=Math.max(S.best,S.streak); } else S.streak=0;
  const g=grade(q,good,dt); if(g){ if(g.promoted) S.sessUp++; if(g.demoted) S.sessDn++; }
  S.ans={key:S.qi+':'+q.id,good:!!good,given:String(given||''),trapTxt:trapTxt||null,g,dt};
  save(); paintAnswer(q); showFeedback(q); }
function paintAnswer(q){ const a=S.ans;
  if(q.opts) document.querySelectorAll('.opt').forEach((b,j)=>{ const o=q.opts[j],v=String(o.val); b.disabled=true;
    if(q.k==='sort'?o.val===q.answer:norm(v)===norm(q.answer)) b.classList.add('good');
    else if(v===a.given) b.classList.add('bad'); else b.classList.add('dim'); });
  else { const inp=$('#inp'); if(inp){ inp.value=a.given; inp.disabled=true; inp.classList.add(a.good?'good':'bad'); } }
  if(!a.good) $('#qc').classList.add('shake'); }
/* Lo que le pasa a la caja de memoria del ítem: se dice siempre, en el idioma activo */
function srsLine(a){ const g=a.g; if(!g) return ''; const sec=(a.dt/1000).toFixed(1); let m;
  if(!a.good) m=g.demoted?U('fbDown'):U('fbNew');
  else if(g.capped) m=U('fbCap');
  else if(g.promoted) m=U('fbUp',g.to,fmt(IV[g.to]));
  else if(g.top) m=U('fbTop',fmt(g.next));
  else m=U('fbStay',fmt(g.next));
  const spd=a.good&&g.fast?'<span class="spd f">⚡ '+U('fast')+'</span>':'<span class="spd s">'+U('slow',sec)+'</span>';
  return '<div class="srs"><span>'+m+'</span>'+spd+'</div>'; }
function showFeedback(q){ const a=S.ans,good=a.good;
  let h='<div class="fb '+(good?'ok':'no')+'"><b>'+(good?t('correct'):t('incorrect'))+'</b>';
  if(!good) h+='<div class="sol">'+T(solutionOf(q))+'</div>';
  if(q.why) h+='<div class="why">'+tr(q.why)+'</div>';
  if(!good&&a.trapTxt) h+='<div class="trap">'+t('trap_warn',{w:T(q.exam?tr(a.trapTxt):a.trapTxt)})+'</div>';
  h+=srsLine(a)+'</div>';
  $('#fb').innerHTML=h;
  $('#foot').innerHTML='<button class="btn" onclick="quit()">'+t('exit')+'</button><button class="btn pri" onclick="next()">'+(S.qi+1<S.q.length?t('next'):t('see_results'))+'</button><div class="kbd">'+t('kbd_cont')+'</div>';
  const inp=$('#inp'); if(inp) inp.blur(); }
function next(){ S.qi++; S.answered=false; S.ans=null; if(S.qi>=S.q.length) go('result'); else renderPractice(); }
function quit(){ const to=S.exam?'exam':S.free?'case':S.cur?'lesson':'home'; S.exam=false; go(to); }

/* ══════════════════════════════════════════════════════════
   RESULTADO
   ══════════════════════════════════════════════════════════ */
function renderResult(){
  const cnt=S.q.length,p=pct(S.ok,cnt),caf=calcCAF(),em=p===100?'🏆':p>=80?'🎉':p>=50?'💪':'📚';
  const msg=p===100?t('res_perfect'):p>=80?t('res_great'):p>=50?t('res_ok'):t('res_bad');
  const v=S.lvl,A=LES[v],SI=allInfo(v),openNow=openSet(v),op=A.map((_,i)=>openNow.indexOf(i)>=0);
  const opened=S.open0?openNow.filter(i=>S.open0.indexOf(i)<0):[],passedNow=S.pass0?passedSet(v).filter(i=>S.pass0.indexOf(i)<0):[];
  const cur=S.cur,cx=cur?SI[cur.i]:null,nx=cur&&cx.pass?nextAfter(v,cur.i,SI,op):-1;
  const dueN=SI.reduce((a,x,i)=>a+(op[i]?x.du:0),0),failN=SI.reduce((a,x,i)=>a+(op[i]?x.fail:0),0);
  const col=n=>n>=80?'var(--ok)':n>=50?'var(--warn)':'var(--no)';
  const gc=(l,n,c)=>'<div style="text-align:center"><div style="font-size:32px;font-weight:800;color:'+c+'">'+n+'</div><div style="font-size:11px;color:var(--tx3);text-transform:uppercase">'+T(l)+'</div></div>';
  let notes='';
  passedNow.forEach(i=>{ notes+='<div class="note" style="text-align:center"><b>'+U('lessonPass',lName(v,i))+'</b></div>'; });
  if(opened.length) notes+='<div class="note" style="text-align:center"><b>'+U('unlockN',opened.slice(0,4).map(i=>lName(v,i)).join(' · ')+(opened.length>4?' +'+(opened.length-4):''))+'</b></div>';
  let btns='';
  if(cur){ if(nx>=0) btns+='<button class="btn pri" onclick="openLes('+nx+')">'+U('nextLes')+' ›</button>';
    btns+='<button class="btn'+(nx>=0?'':' pri')+'" onclick="startLes('+cur.i+')">▶ '+U('again')+'</button>'; }
  if(dueN) btns+='<button class="btn" onclick="startMix()">🔁 '+U('revDay',dueN)+'</button>';
  if(failN) btns+='<button class="btn" onclick="startWeak()">🎯 '+U('reinf',failN)+'</button>';
  if(S.exam) btns+='<button class="btn" onclick="startExam()">↻ '+t('repeat')+'</button>';
  if(cur||S.free) btns+='<button class="btn" onclick="quit()">'+(S.free?t('back_to'):U('toLesson'))+'</button>';
  btns+='<button class="btn" onclick="go(\'home\')">'+U('toTree')+'</button>';
  app.innerHTML='<div class="pr"><div class="qcard res"><div class="ring">'+em+'</div>'
    +'<div class="big" style="color:'+(p>=80?'var(--ok)':p>=50?'var(--warn)':'var(--no)')+'">'+p+'%</div>'
    +'<div class="lbl">'+t('of_correct',{ok:S.ok,t:cnt,msg})+'</div>'
    +'<div style="display:flex;gap:12px;justify-content:center;margin:20px 0">'+gc(t('caf_c'),caf.c,'var(--ac2)')+'<div style="font-size:32px;color:var(--tx3);align-self:center">·</div>'+gc(t('caf_a'),caf.a,col(caf.a))+'<div style="font-size:32px;color:var(--tx3);align-self:center">·</div>'+gc(t('caf_f'),caf.f,col(caf.f))+'</div>'
    +'<div style="text-align:center;font-size:13px;color:var(--tx2);margin-bottom:16px">'+t('caf_avg')+': '+caf.avgTime+'s</div>'
    +(cx?'<div style="text-align:center;font-size:14px;margin-bottom:6px">'+U('learned')+' <b>'+cx.lp+'%</b> · '+U('solid')+' <b>'+cx.fp+'%</b>'+(cx.pass?' · <span class="stars">'+'★'.repeat(cx.stars)+'☆'.repeat(3-cx.stars)+'</span>':'')+'</div>':'')
    +(S.sessUp||S.sessDn?'<div style="text-align:center;font-size:13px;color:var(--tx2);margin-bottom:8px">'+U('itemUp',S.sessUp,S.sessDn)+'</div>':'')
    +notes+'<div class="res-btns">'+btns+'</div></div></div>';
  S.exam=false;
}

/* ══════════════════════════════════════════════════════════
   BIBLIOTECA (práctica libre) · TEORÍA · EXAMEN
   ══════════════════════════════════════════════════════════ */
const caseItems=(v,cid)=>{ let a=0,n=0; const c=DB[v].cases[cid];
  c.ex.forEach((e,i)=>e.items.forEach((_,k)=>{ n++; const m=S.mem[v+'.'+cid+'.'+i+'.'+k]; if(m&&m.b>=1) a++; })); return [a,n]; };
function renderLib(){ const cs=DB[S.lvl].cases;
  const cards=ORDER.filter(cid=>cs[cid]&&cs[cid].ex).map(cid=>{ const [a,n]=caseItems(S.lvl,cid),p=pct(a,n);
    return '<div class="card" onclick="go(\'case\',\''+cid+'\')"><span class="em">'+THEORY[cid].em+'</span><h3>'+tn(cid)+'</h3><div class="sub ru">'+T(THEORY[cid].ru)+'</div>'
      +'<div class="meta"><span>'+t('ex_exercises',{n:cs[cid].ex.length,m:n})+'</span><span>'+p+'%</span></div><div class="bar"><i style="width:'+p+'%"></i></div></div>'; }).join('');
  app.innerHTML='<button class="back" onclick="go(\'home\')">'+U('back')+'</button><div class="hero"><h1>'+U('libTitle')+'</h1><p>'+U('libSub')+'</p></div><div class="grid">'+cards+'</div>'; }
function renderCase(){ const v=S.lvl,c=DB[v].cases[S.cid]; if(!c) return go('lib');
  let learned=0,total=0;
  const rows=c.ex.map((e,i)=>{ const n=e.items.length; let a=0,f=0,w=0;
    e.items.forEach((_,k)=>{ const m=S.mem[v+'.'+S.cid+'.'+i+'.'+k]; if(m){ if(m.b>=1) a++; if(m.b>=2) f++; if(m.x) w++; } });
    learned+=a; total+=n;
    return '<div class="exrow '+(a===n?'done':'')+'" onclick="startEx('+i+')"><div class="exnum">'+(a===n?'✓':i+1)+'</div><div class="t"><b>'+T(tr(e.t))+'</b><span>'+KINDS[e.k]()+' · '+U('learned')+' '+a+'/'+n+' · '+U('solid')+' '+f+(w?' · <span style="color:var(--no)">'+w+' '+U('toReinf')+'</span>':'')+'</span></div><div class="pill">'+pct(a,n)+'%</div></div>'; }).join('');
  app.innerHTML='<button class="back" onclick="go(\'lib\')">'+t('back_to')+'</button>'
    +'<div class="hero"><h1>'+THEORY[S.cid].em+' '+tn(S.cid)+' <span class="ru" style="font-size:16px;color:var(--ac2);font-weight:400">'+T(THEORY[S.cid].ru)+'</span></h1><p>'+U('learned')+' '+learned+'/'+total+'</p></div>'
    +'<div style="display:flex;gap:9px;margin-bottom:18px;flex-wrap:wrap"><button class="btn" onclick="S.thTab=\''+S.cid+'\';go(\'theory\')">'+t('view_theory')+'</button></div>'
    +'<div class="exlist">'+rows+'</div>'; }
function renderTheory(){ const cur=DB[S.lvl].cases[S.thTab]?S.thTab:ORDER[0];
  app.innerHTML='<button class="back" onclick="go(\'home\')">'+t('back_home')+'</button><div class="hero"><h1>📖 '+t('theory_full')+'</h1><p>'+t('theory_full_sub')+'</p></div>'
    +'<div class="tabs">'+ORDER.map(c=>'<button class="'+(c===cur?'on':'')+'" onclick="S.thTab=\''+c+'\';render()">'+THEORY[c].em+' '+tn(c)+'</button>').join('')+'</div>'
    +'<div class="th"><h2>'+tn(cur)+'<small>'+T(THEORY[cur].ru)+'</small></h2>'+theoryHTML(cur)+'</div>'
    +'<div style="display:flex;gap:9px;flex-wrap:wrap">'+(DB[S.lvl].cases[cur]&&DB[S.lvl].cases[cur].ex?'<button class="btn pri" onclick="go(\'case\',\''+cur+'\')">▶ '+tn(cur)+'</button>':'')
    +'<button class="btn" onclick="go(\'exam\')">🧠 '+t('theory_exam')+'</button></div>'; }
function renderExam(){
  app.innerHTML='<button class="back" onclick="go(\'home\')">'+t('back_home')+'</button><div class="hero"><h1>'+t('exam_title')+'</h1><p>'+t('exam_sub')+'</p></div>'
    +'<div class="th"><h3>'+t('exam_how')+'</h3><p>'+t('exam_desc',{n:EXAM.items.length})+'</p><ul><li>'+t('exam_easy')+'</li><li>'+t('exam_hard')+'</li><li>'+t('exam_why')+'</li></ul>'
    +'<div class="note"><b>'+t('exam_rec')+'</b> '+t('exam_rec_txt')+'</div></div>'
    +'<button class="btn pri" style="width:100%" onclick="startExam()">'+t('exam_start')+'</button>'; }

/* ══════════════════════════════════════════════════════════
   ARRANQUE
   ══════════════════════════════════════════════════════════ */
document.addEventListener('keydown',e=>{ if(S.view!=='practice') return;
  if(e.key==='Escape'){ quit(); return; }
  if(S.answered){ if(e.key==='Enter'){ e.preventDefault(); next(); } return; }
  const q=S.q[S.qi]; if(q&&q.opts&&/^[1-9]$/.test(e.key)){ const i=+e.key-1; if(i<q.opts.length){ e.preventDefault(); answer(i); } } });
function resetProgress(){ if(!confirm(U('resetQ'))) return; try{ localStorage.removeItem(STORE6); }catch(e){} location.reload(); }
load();
/* cabecera: logo · navegación · ajustes (modo, idioma, tema) */
$('#nav').innerHTML=['home','lib','theory','exam'].map(k=>'<button data-n="'+k+'" onclick="go(\''+k+'\')"></button>').join('');
$('#modeSeg').innerHTML='<button data-m="easy" onclick="setMode(\'easy\')"></button><button data-m="hard" onclick="setMode(\'hard\')"></button>';
$('#langSeg').innerHTML=LANGS.map(l=>'<button data-lg="'+l+'" onclick="setLang(\''+l+'\')">'+l.toUpperCase()+'</button>').join('');
$('#themeSeg').innerHTML='<button id="themeBtn" onclick="toggleTheme()"></button>';
$('#resetBtn').onclick=resetProgress;
$('#gear').onclick=e=>{ e.stopPropagation(); $('#pop').classList.toggle('open'); };
document.addEventListener('click',e=>{ const p=$('#pop'); if(!p.contains(e.target)&&e.target!==$('#gear')) p.classList.remove('open'); });
render();
