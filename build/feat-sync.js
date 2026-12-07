// Mete en la app el perfil y el guardado en la nube: trozo nuevo (build/sync-client.js), estilos (build/sync.css),
// botón en la barra (src/top.html) y los puntos donde la app ya guarda el avance.
// Uso: node build/feat-sync.js   (una sola vez; aborta sin escribir si algo no encaja)
const fs = require('fs');
const errs = [];
const once = (name, s, from, to) => { const n = s.split(from).length - 1; if (n !== 1) { errs.push(name + ': esperado 1, hay ' + n); return s; } return s.split(from).join(to); };
let app = fs.readFileSync('src/app.js', 'utf8'), css = fs.readFileSync('src/extra.css', 'utf8'), top = fs.readFileSync('src/top.html', 'utf8');
const client = fs.readFileSync('build/sync-client.js', 'utf8').trim(), cssNew = fs.readFileSync('build/sync.css', 'utf8');
if (app.includes('const SY={')) errs.push('el perfil ya está metido en src/app.js');

/* 1. lo que se guarda es siempre snap(): en el navegador y en la nube */
app = once('save', app,
  "function save(){ try{ localStorage.setItem(STORE6,JSON.stringify({lvl:S.lvl,mode:S.mode,lang:S.lang,theme:S.theme,mem:S.mem,rec:S.rec,\n  log:S.log.slice(-100),best:S.best,last:S.last,legacy:S.legacy,fails:S.fails||[],res:S.res||null,brk:S.brk||null})); }catch(e){} }",
  "/* lo que se guarda, en el navegador y en la nube, es siempre este mismo objeto */\nfunction snap(){ return {lvl:S.lvl,mode:S.mode,lang:S.lang,theme:S.theme,mem:S.mem,rec:S.rec,\n  log:S.log.slice(-100),best:S.best,last:S.last,legacy:S.legacy,fails:S.fails||[],res:S.res||null,brk:S.brk||null,own:S.own||null}; }\nfunction save(){ try{ localStorage.setItem(STORE6,JSON.stringify(snap())); }catch(e){} syDirty(); }");
/* 2. el avance recuerda de qué perfil es */
app = once('load', app, "S.brk=d.brk&&isFinite(d.brk.until)?d.brk:null;", "S.brk=d.brk&&isFinite(d.brk.until)?d.brk:null; S.own=typeof d.own==='string'?d.own:null;");
/* 3. reiniciar con perfil borra también la nube: el avance nuevo queda marcado para subir */
app = once('reset', app, "function resetProgress(){ if(!confirm(U('resetQ'))) return; try{ localStorage.removeItem(STORE6); }catch(e){} location.reload(); }",
  "function resetProgress(){ if(!confirm(U(SY.name?'resetQ2':'resetQ'))) return; try{ localStorage.removeItem(STORE6); }catch(e){} if(SY.name) syMeta({name:SY.name,ver:SY.ver,dirty:true}); location.reload(); }");
/* 4. teclado: con la ventana de perfil abierta, las teclas son de la ventana */
app = once('teclado', app, "if(e.key==='Escape'&&g&&g.classList.contains('open')) return guide(0);\n",
  "if(e.key==='Escape'&&g&&g.classList.contains('open')) return guide(0);\n  const pf=document.getElementById('pfm'); if(pf&&pf.classList.contains('open')){ if(e.key==='Escape') profClose(); return; }\n  if(document.getElementById('cfm')) return;\n");
/* 5. la barra repinta el botón de perfil */
app = once('syncTop', app, "$('#tipM').textContent=U(S.mode==='easy'?'modeOpt':'modeTyp'); $('#resetBtn').textContent=U('reset');\n}",
  "$('#tipM').textContent=U(S.mode==='easy'?'modeOpt':'modeTyp'); $('#resetBtn').textContent=U('reset');\n  syTop();\n}");
/* 6. menús de la barra: el de perfil es uno más */
app = once('closePop', app, "const closePop=()=>{ ['#langPop','#pop'].forEach(k=>$(k).classList.remove('open')); $('#langBtn').setAttribute('aria-expanded','false'); $('#gear').classList.remove('on'); };",
  "const closePop=()=>{ ['#langPop','#pop','#profPop'].forEach(k=>$(k).classList.remove('open')); $('#langBtn').setAttribute('aria-expanded','false'); $('#gear').classList.remove('on'); };");
app = once('togglePop', app, "if(id==='#langPop') $('#langBtn').setAttribute('aria-expanded','true'); else $('#gear').classList.add('on'); } };",
  "if(id==='#langPop') $('#langBtn').setAttribute('aria-expanded','true'); else if(id==='#pop') $('#gear').classList.add('on'); } };");
app = once('clic fuera', app, "if(t.closest&&!t.closest('.pop,#langBtn,#gear')) closePop();", "if(t.closest&&!t.closest('.pop,#langBtn,#gear,#profBtn')) closePop();");
/* 7. el trozo nuevo va justo antes de que la app cargue el avance */
app = once('inserción', app, "\nload();\n/* cabecera: logo", "\n" + client + "\nload();\n/* cabecera: logo");
/* 8. al arrancar, mira si es la versión publicada */
app = once('arranque', app, "if(S.view==='home') render(); } });\nrender();\n", "if(S.view==='home') render(); } });\nrender();\n/* perfil: solo si api/prof responde (versión publicada) */\nsyInit();\n");
/* 9. estilos y barra */
if (css.includes('#profPop{')) errs.push('los estilos del perfil ya están en src/extra.css'); else css = css.replace(/\n*$/, '\n') + cssNew;
top = once('botón', top, "    <button class=\"icon-btn lang\" id=\"langBtn\" aria-haspopup=\"true\" aria-expanded=\"false\"></button>\n",
  "    <button class=\"icon-btn prof\" id=\"profBtn\" hidden></button>\n    <button class=\"icon-btn lang\" id=\"langBtn\" aria-haspopup=\"true\" aria-expanded=\"false\"></button>\n");
top = once('menú', top, "  <div class=\"pop menu\" id=\"langPop\"></div>\n", "  <div class=\"pop menu\" id=\"profPop\"></div>\n  <div class=\"pop menu\" id=\"langPop\"></div>\n");

if (errs.length) { errs.forEach(e => console.log('ERROR · ' + e)); process.exit(1); }
fs.writeFileSync('src/app.js', app); fs.writeFileSync('src/extra.css', css); fs.writeFileSync('src/top.html', top);
console.log('ok: perfil y guardado en la nube metidos en la app');
