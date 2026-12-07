// Títulos de la ruta según lo que se estudia: mete la tabla LTT (build/lt-data.js) en src/app.js y hace que
// todas las pantallas usen esos títulos (mapa, portada, lección, práctica, resultado), con el ruso aislado.
// Uso: node build/feat-titles.js (una sola vez; si algo no cuadra exactamente, no escribe nada)
const fs = require('fs');
let s = fs.readFileSync('src/app.js', 'utf8');
const errs = [];
const one = (c, m) => { if (!c) errs.push(m); };
const sub = (from, to) => { const n = s.split(from).length - 1; one(n === 1, 'esperado 1, hay ' + n + ': ' + from.slice(0, 80)); if (!errs.length) s = s.split(from).join(to); };

/* 1. la tabla, justo después del plan de lecciones */
const data = fs.readFileSync('build/lt-data.js', 'utf8').replace(/\n$/, '');
one(s.indexOf('const LTT={') < 0, 'LTT ya está en src/app.js');
sub('/* Capas de la espiral: cada capa vuelve a aparecer en todas las ramas */', data + '\n\n/* Capas de la espiral: cada capa vuelve a aparecer en todas las ramas */');

/* 2. cada lección lleva su título de pantalla */
sub("LES[v].push({v,i,s,j,m:st[1].length,cid,title:ls[0],th:ls[2],refs,items,layer:layerOf(ls[0])}); }); });",
    "LES[v].push({v,i,s,j,m:st[1].length,cid,title:ls[0],dt:LTT[v+'.'+i],th:ls[2],refs,items,layer:layerOf(ls[0])}); }); });");

/* 3. cómo se lee un título: texto sin etiquetas (lName) o con el ruso aislado (lNameH) */
sub("const lName=(v,i)=>tn(LES[v][i].cid)+' · '+tr(LES[v][i].title);", String.raw`/* Título tal como se ve: el de la tabla LTT (lo que se estudia, con las formas rusas). Para el HTML el ruso va
   aislado (<bdi>), así en árabe conserva su orden y su puntuación dentro del texto de derecha a izquierda.
   lName es texto sin etiquetas (atributos title y avisos); lNameH lleva el HTML. */
const lt=(v,i)=>{ const l=LES[v][i]; return l.dt?l.dt[li()]:tr(l.title); };
const ltH=(v,i)=>T(lt(v,i)).replace(/\(?-?[\u0400-\u04FF](?:[^\u0041-\u007A\u00C0-\u024F\u0590-\u08FF<>]*[\u0400-\u04FF][?!…»]*)?\)?/g,m=>'<bdi>'+m+'</bdi>');
const lName=(v,i)=>tn(LES[v][i].cid)+' · '+lt(v,i);
const lNameH=(v,i)=>T(tn(LES[v][i].cid))+' · '+ltH(v,i);`);

/* 4. dónde se muestra */
sub("<b>'+T(tr(l.title))+'</b>'+sub", "<b>'+ltH(v,i)+'</b>'+sub");                         // mapa
sub("<h2>'+T(tr(l.title))+'</h2><p>'+T(tn(l.cid)", "<h2>'+ltH(v,up)+'</h2><p>'+T(tn(l.cid)"); // portada
sub("<h1>'+T(tr(l.title))+'</h1><p>'", "<h1>'+ltH(v,i)+'</h1><p>'");                        // lección
sub(".map(k=>T(tr(A[k].title))).join('</b>, <b>')", ".map(k=>ltH(v,k)).join('</b>, <b>')");   // lo que se abre
sub("'<div class=\"rsec\"><h4>'+T(tr(A[cur.i].title))+'</h4>'", "'<div class=\"rsec\"><h4>'+ltH(v,cur.i)+'</h4>'");   // resultado
sub("U('lessonPass',lName(v,i))", "U('lessonPass',lNameH(v,i))");
sub("opened.slice(0,4).map(i=>lName(v,i))", "opened.slice(0,4).map(i=>lNameH(v,i))");
sub("'<div class=\"pr-head\"><div class=\"t\"><b>'+T(title)+'</b><span>'", "'<div class=\"pr-head\"><div class=\"t\"><b>'+(S.cur?lNameH(S.cur.v,S.cur.i):T(title))+'</b><span>'");
sub("<b>'+T(lName(q.lv,q.li))+'</b>", "<b>'+lNameH(q.lv,q.li)+'</b>");
one((s.match(/tr\((?:l|A\[[^\]]+\]|LES\[[^\]]+\])\.title\)/g) || []).length === 1, 'queda algún título mostrado con tr(…title) sin revisar');

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', s);
console.log('ok: títulos de la ruta según lo que se estudia');
