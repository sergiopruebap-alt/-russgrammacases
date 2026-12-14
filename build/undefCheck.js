// Dos comprobaciones estáticas que «node --check» no hace:
//   A) identificadores que se leen sin estar declarados en ningún sitio (al llegar a esa línea: «X is not defined»);
//   B) propiedades de los objetos de estado (S, SY…) que se leen pero nunca se escriben (p. ej. S.on puesto donde
//      iba SY.on: no da error, pero la condición es siempre falsa).
// Uso: node --expose-internals build/undefCheck.js archivo.js|archivo.html [archivo2…] [--allow a,b] [--objs S,SY] [--node]
//   --allow  nombres que sí existen aunque se declaren en otro archivo (p. ej. mergeStates)
//   --objs   objetos cuyo estado se comprueba (por defecto S,SY)
//   --node   el archivo es de Node (require, module, __dirname… cuentan como declarados)
// El resultado es para mirarlo a ojo: lo normal es que solo salgan nombres propios del navegador.
const fs = require('fs');
const acorn = require('internal/deps/acorn/acorn/dist/acorn');

const args = process.argv.slice(2), files = [], allow = new Set(), objs = new Set(['S', 'SY']);
let node = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--allow') args[++i].split(',').forEach(x => allow.add(x));
  else if (args[i] === '--objs') { objs.clear(); args[++i].split(',').forEach(x => objs.add(x)); }
  else if (args[i] === '--node') node = true;
  else files.push(args[i]);
}
const WEB = ('window document console self globalThis navigator location history localStorage sessionStorage screen ' +
  'JSON Math Date Object Array String Number Boolean Symbol BigInt RegExp Error TypeError RangeError SyntaxError ReferenceError EvalError URIError AggregateError ' +
  'Promise Map Set WeakMap WeakSet WeakRef FinalizationRegistry Proxy Reflect Intl ArrayBuffer SharedArrayBuffer DataView ' +
  'Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array BigInt64Array BigUint64Array ' +
  'parseInt parseFloat isNaN isFinite encodeURIComponent decodeURIComponent encodeURI decodeURI escape unescape atob btoa structuredClone queueMicrotask ' +
  'setTimeout clearTimeout setInterval clearInterval requestAnimationFrame cancelAnimationFrame requestIdleCallback cancelIdleCallback ' +
  'fetch AbortController AbortSignal Headers Request Response Blob File FileReader URL URLSearchParams FormData TextEncoder TextDecoder ' +
  'addEventListener removeEventListener dispatchEvent getComputedStyle matchMedia requestSubmit reportError getSelection scrollTo scrollBy scroll open close focus blur ' +
  'alert confirm prompt print Event CustomEvent KeyboardEvent MouseEvent PointerEvent TouchEvent InputEvent FocusEvent WheelEvent HashChangeEvent PageTransitionEvent ' +
  'Node Element HTMLElement DocumentFragment MutationObserver ResizeObserver IntersectionObserver PerformanceObserver DOMParser XMLSerializer Image Audio Option ' +
  'AudioContext webkitAudioContext speechSynthesis SpeechSynthesisUtterance Worker SharedWorker WebSocket EventSource CacheStorage caches storage ' +
  'CSS DOMRect Range Text Range TreeWalker NodeFilter NodeIterator HTMLCollection HTMLInputElement HTMLTextAreaElement ' +
  'undefined NaN Infinity').split(/\s+/).filter(Boolean);
const NODE = 'require module exports __filename __dirname process Buffer console global GLOBAL root setImmediate clearImmediate'.split(' ');
const G = new Set(WEB.concat(node ? NODE : []));

const mk = (parent, fn) => ({ parent, names: new Set(), fn: !!fn });
let undecl, propR, propW, propDyn, scopeOf, quiet = true;
const ln = n => (n.loc && n.loc.start.line) || 0;
const note = (m, k, n) => { const e = m.get(k) || { n: 0, line: ln(n) }; e.n++; m.set(k, e); };
const lookup = (sc, name) => { for (let s = sc; s; s = s.parent) if (s.names.has(name)) return true; return false; };
function read(id, sc) { if (!quiet && !lookup(sc, id.name) && !G.has(id.name) && !allow.has(id.name)) note(undecl, id.name, id); }
function declarePat(p, sc) {
  if (!p) return;
  if (p.type === 'Identifier') sc.names.add(p.name);
  else if (p.type === 'ObjectPattern') p.properties.forEach(x => declarePat(x.type === 'RestElement' ? x.argument : x.value, sc));
  else if (p.type === 'ArrayPattern') p.elements.forEach(x => declarePat(x, sc));
  else if (p.type === 'AssignmentPattern') declarePat(p.left, sc);
  else if (p.type === 'RestElement') declarePat(p.argument, sc);
}
/* lo que una función (o el programa entero) declara de antemano: var y function, sin entrar en otras funciones */
function hoist(n, sc) {
  if (!n || typeof n.type !== 'string') return;
  if (n.type === 'VariableDeclaration') { if (n.kind === 'var') n.declarations.forEach(d => declarePat(d.id, sc)); return; }
  if (n.type === 'FunctionDeclaration') { if (n.id) sc.names.add(n.id.name); return; }
  if (/^(FunctionExpression|ArrowFunctionExpression|ClassExpression|ClassDeclaration)$/.test(n.type)) return;
  for (const k in n) { if (k === 'type') continue; const v = n[k];
    if (Array.isArray(v)) v.forEach(x => hoist(x, sc)); else if (v && typeof v.type === 'string') hoist(v, sc); }
}
const fnScope = sc => { for (let s = sc; s && !s.fn; s = s.parent); return sc; };
/* un patrón de declaración: declara sus nombres (o los lee, si es el destino de una asignación) y recorre los valores por defecto */
function walkPattern(p, sc, declare) {
  if (!p) return;
  if (p.type === 'Identifier') { if (declare) sc.names.add(p.name); else read(p, sc); return; }
  if (p.type === 'ObjectPattern') { p.properties.forEach(x => walkPattern(x.type === 'RestElement' ? x.argument : x.value, sc, declare)); return; }
  if (p.type === 'ArrayPattern') { p.elements.forEach(x => walkPattern(x, sc, declare)); return; }
  if (p.type === 'AssignmentPattern') { walkPattern(p.left, sc, declare); walk(p.right, sc); return; }
  if (p.type === 'RestElement') { walkPattern(p.argument, sc, declare); return; }
  walk(p, sc, null);
}
/* el ámbito de cada función se crea una sola vez y se guarda con la función: así la primera pasada (que solo declara)
   y la segunda (que lee) ven los mismos nombres, con independencia del orden en que aparecen */
function fnScopeFor(n, sc) {
  let s = scopeOf.get(n);
  if (!s) { s = mk(sc, true);
    if (n.type === 'FunctionExpression' && n.id) s.names.add(n.id.name);
    n.params.forEach(p => walkPattern(p, s, true)); hoist(n.body, s); scopeOf.set(n, s); }
  return s;
}
function member(n, sc, parent) {
  const o = n.object, k = n.property;
  if (quiet && !n.computed && o.type === 'Identifier' && k.type === 'Identifier' && objs.has(o.name)) {
    const write = !!parent && ((parent.type === 'AssignmentExpression' && parent.left === n) || parent.type === 'UpdateExpression');
    note(write ? propW : propR, o.name + '.' + k.name, n);
  }
  if (!quiet && n.computed && o.type === 'Identifier' && objs.has(o.name)) note(undecl, o.name + '[…]', n);
  walk(o, sc, n); if (n.computed) walk(k, sc, n);
}
function walk(n, sc, parent) {
  if (!n || typeof n.type !== 'string') return;
  switch (n.type) {
    case 'Identifier': read(n, sc); return;
    case 'FunctionDeclaration': case 'FunctionExpression': case 'ArrowFunctionExpression': {
      const inner = fnScopeFor(n, sc);
      walk(n.body, inner, n); return; }
    case 'ClassDeclaration': case 'ClassExpression': {
      if (n.type === 'ClassDeclaration' && n.id) sc.names.add(n.id.name);
      const inner = mk(sc, false); if (n.id) inner.names.add(n.id.name);
      walk(n.superClass, sc, n); walk(n.body, inner, n); return; }
    case 'VariableDeclaration':
      n.declarations.forEach(d => {
        const i = d.id;
        if (quiet && i.type === 'Identifier' && objs.has(i.name) && d.init && d.init.type === 'ObjectExpression')
          d.init.properties.forEach(p => { if (!p.computed && p.key.type === 'Identifier') note(propW, i.name + '.' + p.key.name, p); });
        walkPattern(i, n.kind === 'var' ? fnScope(sc) : sc, true); walk(d.init, sc, n); });
      return;
    case 'MemberExpression': member(n, sc, parent); return;
    case 'Property': if (n.computed) walk(n.key, sc, n); if (n.shorthand) read(n.key, sc); walk(n.value, sc, n); return;
    case 'MethodDefinition': case 'PropertyDefinition': if (n.computed) walk(n.key, sc, n); walk(n.value, sc, n); return;
    case 'LabeledStatement': walk(n.body, sc, n); return;
    case 'BreakStatement': case 'ContinueStatement': return;
    case 'CatchClause': { const cs = mk(sc, false); walkPattern(n.param, cs, true); walk(n.body, cs, n); return; }
    case 'AssignmentExpression':
      if (n.left.type === 'ObjectPattern' || n.left.type === 'ArrayPattern') walkPattern(n.left, sc, false); else walk(n.left, sc, n);
      walk(n.right, sc, n); return;
    case 'ImportDeclaration': n.specifiers.forEach(s => sc.names.add(s.local.name)); return;
    case 'CallExpression':
      if (quiet && n.callee.type === 'MemberExpression' && !n.callee.computed && n.callee.object.name === 'Object' && n.callee.property.name === 'assign' && n.arguments[0] && n.arguments[0].type === 'Identifier' && objs.has(n.arguments[0].name)) {
        const a = n.arguments[1];
        if (!a || a.type !== 'ObjectExpression') propDyn.push(n.arguments[0].name + ' ← campos de otro objeto (línea ' + ln(n) + ')');
      }
      break;
    case 'MetaProperty': case 'Super': case 'PrivateIdentifier': return;
  }
  for (const k in n) { if (k === 'type' || k === 'loc' || k === 'range') continue; const v = n[k];
    if (Array.isArray(v)) v.forEach(x => walk(x, sc, n)); else if (v && typeof v.type === 'string') walk(v, sc, n); }
}
for (const f of files) {
  undecl = new Map(); propR = new Map(); propW = new Map(); propDyn = []; scopeOf = new WeakMap();
  const src = fs.readFileSync(f, 'utf8');
  let codes = [src];
  if (/\.html?$/i.test(f)) {
    codes = [];
    const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi; let m;
    while ((m = re.exec(src))) if (!/\bsrc=/.test(m[1]) && !/\btype\s*=\s*["']((?!module|text\/javascript|application\/javascript)[^"']*)["']/.test(m[1])) codes.push(m[2]);
  }
  /* cada bloque se lee como programa normal; si trae import/export, como módulo */
  const parse = c => { try { return acorn.parse(c, { ecmaVersion: 'latest', locations: true }); } catch (e) { return acorn.parse(c, { ecmaVersion: 'latest', locations: true, sourceType: 'module' }); } };
  const prog = codes.map(parse);
  const g = mk(null, true);
  prog.forEach(p => hoist(p, g));
  quiet = true; prog.forEach(p => walk(p, g, null));
  quiet = false; prog.forEach(p => walk(p, g, null));
  const u = [...undecl.entries()].sort();
  console.log('=== ' + f + ' (' + codes.length + ' bloque' + (codes.length === 1 ? '' : 's') + ' de programa) ===');
  console.log('A) nombres leídos sin declaración (' + u.length + '): ' + (u.map(([k, e]) => k + ' ×' + e.n + ' (línea ' + e.line + ')').join(' · ') || 'ninguno'));
  const sus = [...propR.keys()].filter(k => !propW.has(k)).sort();
  console.log('B) de ' + [...objs].join(', ') + ': leídas pero nunca escritas (' + sus.length + '): ' + (sus.map(k => k + ' ×' + propR.get(k).n + ' (línea ' + propR.get(k).line + ')').join(' · ') || 'ninguna'));
  if (propDyn.length) console.log('   campos que llegan de fuera (mirar a ojo): ' + propDyn.join(' · '));
  console.log('   propiedades escritas: ' + propW.size);
}
