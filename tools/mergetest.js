// Pruebas de la combinación de copias (deploy/lib/merge.js): la misma función que usa la app y el servidor.
// Uso: node tools/mergetest.js
const assert = require('assert'), path = require('path'), { pathToFileURL } = require('url');
let n = 0;
const ok = (name, fn) => { fn(); n++; console.log('  ok  ' + name); };
const W = (b, t, x) => Object.assign({ b, d: t + 864e5, n: 1, x: 0, r: 0, s: 0, t }, x || {});
const mem = o => ({ mem: o });

(async () => {
  const { mergeStates } = await import(pathToFileURL(path.join(__dirname, '..', 'deploy', 'lib', 'merge.js')).href);
  const ids = st => Object.keys(st.mem || {}).sort();

  console.log('palabras');
  { const a = mem({ x: W(1, 100), y: W(2, 200) }), r = mergeStates(a, mem({ x: W(1, 100), y: W(2, 200) }));
    ok('dos copias iguales: no aporta nada', () => { assert.strictEqual(r.took, 0); assert.deepStrictEqual(r.state.mem, a.mem); }); }
  { const r = mergeStates(mem({ x: W(1, 100) }), mem({ x: W(1, 100), y: W(2, 200) }));
    ok('a la guardada le sobra una palabra: se suma', () => { assert.deepStrictEqual(ids(r.state), ['x', 'y']); assert.strictEqual(r.state.mem.y.b, 2); assert.strictEqual(r.took, 1); assert.strictEqual(r.ahead, 1); }); }
  { const r = mergeStates(mem({ x: W(1, 100), y: W(2, 900) }), mem({ x: W(3, 800), y: W(2, 200), z: W(1, 50) }));
    ok('cada palabra se queda con quien la vio más recientemente', () => { assert.strictEqual(r.state.mem.x.b, 3); assert.strictEqual(r.state.mem.y.b, 2); assert.strictEqual(r.state.mem.y.t, 900); assert.deepStrictEqual(ids(r.state), ['x', 'y', 'z']); assert.strictEqual(r.took, 2); assert.strictEqual(r.ahead, 2); }); }
  { const r = mergeStates(mem({ x: W(1, 100, { n: 1 }) }), mem({ x: W(2, 100, { n: 4 }) }));
    ok('misma fecha: gana la de caja más alta', () => { assert.strictEqual(r.state.mem.x.b, 2); assert.strictEqual(r.ahead, 0); }); }
  { const r = mergeStates(mem({ x: W(2, 100) }), mem({ x: W(0, 500, { x: 1 }) }));
    ok('un fallo posterior vale más que un acierto anterior (baja la caja)', () => { assert.strictEqual(r.state.mem.x.b, 0); assert.strictEqual(r.state.mem.x.x, 1); }); }
  { const r = mergeStates(mem({ x: Object.assign(W(1, 100), { d: null }) }), null);
    ok('la caja heredada sin fecha válida se conserva tal cual', () => { assert.strictEqual(r.state.mem.x.d, null); }); }

  console.log('historial, registro y cuentas');
  { const h = [{ c: 1, f: 1 }, { c: 1, f: 0 }, { c: 0, f: 0 }], r = mergeStates({ rec: { 'a1.3': h.concat([{ c: 1, f: 1 }]) } }, { rec: { 'a1.3': h.concat([{ c: 0, f: 0 }, { c: 1, f: 0 }]), 'a1.9': [{ c: 1, f: 0 }] } });
    ok('los aciertos de una lección: lo común una vez y detrás lo de cada copia', () => { assert.deepStrictEqual(r.state.rec['a1.3'], h.concat([{ c: 1, f: 1 }, { c: 0, f: 0 }, { c: 1, f: 0 }])); assert.deepStrictEqual(r.state.rec['a1.9'], [{ c: 1, f: 0 }]); assert.strictEqual(r.took, 3); }); }
  { const long = Array.from({ length: 40 }, (_, i) => ({ c: i % 2, f: 0 })), r = mergeStates({ rec: { k: long.slice(0, 30) } }, { rec: { k: long.slice(10) } });
    ok('una lista que es continuación de la otra se queda entera, con el máximo de 30', () => { assert.deepStrictEqual(r.state.rec.k, long.slice(10)); }); }
  { const r = mergeStates({ log: [{ c: 1, f: 1 }], best: 5, last: { a1: 4, b1: -1 }, legacy: { a1: -1, b1: -1 } }, { log: [{ c: 1, f: 1 }, { c: 0, f: 0 }], best: 9, last: { a1: 2, b1: 3 }, legacy: { a1: 6, b1: -1 } });
    ok('racha máxima, última lección y progreso heredado: el mayor de cada lado', () => { assert.deepStrictEqual(r.state.log, [{ c: 1, f: 1 }, { c: 0, f: 0 }]); assert.strictEqual(r.state.best, 9); assert.deepStrictEqual(r.state.last, { a1: 4, b1: 3 }); assert.deepStrictEqual(r.state.legacy, { a1: 6, b1: -1 }); }); }
  { const big = Array.from({ length: 150 }, () => ({ c: 1, f: 0 })), r = mergeStates({ log: big.slice(0, 100) }, { log: big.slice(50) });
    ok('el registro no pasa de 100', () => assert.strictEqual(r.state.log.length, 100)); }

  console.log('historiales de dos dispositivos (lo que salió en la prueba con dos a la vez)');
  { const e = (t, c, f) => ({ c, f, t }), r = mergeStates({ rec: { k: [e(500, 1, 1), e(700, 0, 0)] }, log: [e(700, 0, 0)] }, { rec: { k: [e(500, 1, 1), e(600, 1, 0), e(800, 1, 1)] }, log: [e(600, 1, 0), e(700, 0, 0)] });
    ok('resultados con fecha: se juntan sin repetir ninguno y en orden', () => { assert.deepStrictEqual(r.state.rec.k, [e(500, 1, 1), e(600, 1, 0), e(700, 0, 0), e(800, 1, 1)]); assert.deepStrictEqual(r.state.log, [e(600, 1, 0), e(700, 0, 0)]); assert.strictEqual(r.took, 3); }); }
  { const e = (t, c, f) => ({ c, f, t }), r = mergeStates({ rec: { k: [e(500, 1, 1), e(600, 1, 0), e(700, 0, 0), e(800, 1, 1)] } }, { rec: { k: [e(500, 1, 1), e(600, 1, 0), e(800, 1, 1)] } });
    ok('y volverlos a juntar no cambia nada', () => { assert.strictEqual(r.took, 0); assert.deepStrictEqual(r.state.rec.k, [e(500, 1, 1), e(600, 1, 0), e(700, 0, 0), e(800, 1, 1)]); }); }
  { const e = (t, c, f) => ({ c, f, t }), r = mergeStates({ rec: { k: [{ c: 1, f: 1 }, { c: 0, f: 0 }] } }, { rec: { k: [{ c: 1, f: 1 }, { c: 0, f: 0 }, e(900, 1, 0)] } });
    ok('lo antiguo sin fecha delante y lo nuevo con fecha detrás', () => assert.deepStrictEqual(r.state.rec.k, [{ c: 1, f: 1 }, { c: 0, f: 0 }, e(900, 1, 0)])); }
  { const P = [{ c: 1, f: 1 }, { c: 0, f: 0 }, { c: 1, f: 0 }], d = [{ c: 1, f: 1 }], a = [{ c: 0, f: 0 }, { c: 1, f: 1 }];
    const ida = mergeStates({ rec: { k: P.concat(a) } }, { rec: { k: P.concat(d, a) } }), vuelta = mergeStates({ rec: { k: P.concat(d, a) } }, { rec: { k: P.concat(a) } });
    const bolsas = x => x.map(e => e.c + '' + e.f).sort().join(',');
    ok('sin fecha: una copia que ya está dentro de la combinada no aporta nada (lo de otro quedó en medio)', () => { assert.strictEqual(bolsas(ida.state.rec.k), bolsas(P.concat(d, a))); assert.strictEqual(ida.took, 1); assert.deepStrictEqual(vuelta.state.rec.k, P.concat(d, a)); assert.strictEqual(vuelta.took, 0); });
    ok('y una versión vieja de la app que añade resultados sin fecha detrás de los que ya tienen fecha no los pierde', () => { const e = (t, c, f) => ({ c, f, t }), vieja = mergeStates({ rec: { k: [e(500, 1, 1), e(600, 1, 0)] } }, { rec: { k: [e(500, 1, 1), e(600, 1, 0), { c: 0, f: 0 }] } });
      assert.deepStrictEqual(vieja.state.rec.k, [{ c: 0, f: 0 }, e(500, 1, 1), e(600, 1, 0)]); assert.strictEqual(vieja.took, 1); }); }
  { const viejo = Array.from({ length: 30 }, () => ({ c: 0, f: 0 })), nuevo = Array.from({ length: 30 }, () => ({ c: 1, f: 1 })), r = mergeStates(Object.assign(mem({ x: W(2, 900) }), { rec: { k: nuevo } }), Object.assign(mem({ x: W(1, 100) }), { rec: { k: viejo } }));
    ok('un dispositivo que llevaba tiempo sin usarse no echa fuera los resultados más recientes', () => { assert.deepStrictEqual(r.state.rec.k, nuevo); assert.strictEqual(r.took, 0); }); }
  { const P = Array.from({ length: 12 }, (_, i) => ({ c: i % 3 ? 1 : 0, f: i % 2 })), r = mergeStates({ rec: { k: P.slice(2, 12) } }, { rec: { k: P.slice(3, 12).concat([{ c: 0, f: 1 }]) } });
    ok('listas recortadas por distinto sitio se alinean bien', () => { assert.deepStrictEqual(r.state.rec.k, P.slice(2, 12).concat([{ c: 0, f: 1 }])); assert.strictEqual(r.took, 1); }); }
  { const r = mergeStates({ rec: { k: [{ c: 1, f: 1 }, { c: 0, f: 0 }] } }, { rec: { k: [{ c: 0, f: 0 }, { c: 1, f: 1 }] } });
    ok('las mismas entradas en otro orden no son un cambio: la lista se deja tal cual', () => { assert.strictEqual(r.took, 0); assert.deepStrictEqual(r.state.rec.k, [{ c: 1, f: 1 }, { c: 0, f: 0 }]); }); }
  { /* miles de casos al azar: dos dispositivos con una historia común y valores muy repetidos. Con fecha tiene que
       salir exacto: ni entradas de más, ni perdidas, ni listas que cambien al volver a combinar */
    let sem = 20261214; const rnd = () => (sem = (sem * 1103515245 + 12345) % 2147483648) / 2147483648, val = () => ({ c: rnd() < .7 ? 1 : 0, f: rnd() < .5 ? 1 : 0 });
    const list = n => Array.from({ length: n }, val), key = e => e.t + ':' + e.c + ':' + e.f, bag = l => l.map(key).sort().join('|'), M = (x, y) => { const r = mergeStates({ rec: { k: x } }, { rec: { k: y } }); return { k: r.state.rec.k || [], took: r.took }; };
    let bien = 0;
    for (let i = 0; i < 600; i++) {
      const P = list(Math.floor(rnd() * 40)), x = list(Math.floor(rnd() * 8)), y = list(Math.floor(rnd() * 8)); let t = 1700000000000;
      const H = P.concat(x, y).map(e => Object.assign({}, e, { t: t += 1 + Math.floor(rnd() * 4000) })), nP = P.length, nx = x.length;
      const X = H.slice(0, nP + nx).slice(-30), Y = H.slice(0, nP).concat(H.slice(nP + nx)).slice(-30), R = M(X, Y);
      if (bag(R.k) === bag(H.slice(-30)) && bag(M(R.k, X).k) === bag(R.k) && bag(M(R.k, Y).k) === bag(R.k) && !M(R.k, X).took && !M(R.k, Y).took) bien++;
    }
    ok('600 historiales al azar con fecha salen exactos y estables', () => assert.strictEqual(bien, 600)); }

  console.log('refuerzo, último resultado y descanso');
  { const a = Object.assign(mem({ x: W(0, 100, { x: 1 }), y: W(1, 900) }), { fails: [{ id: 'x', wrong: 'а' }] }), b = Object.assign(mem({ x: W(0, 100, { x: 1 }), z: W(2, 300, { s: 1 }) }), { fails: [{ id: 'x', wrong: 'а' }, { id: 'z', wrong: 'б' }, { id: 'nada', wrong: 'в' }, 'basura'] });
    const r = mergeStates(a, b);
    ok('lo pendiente de refuerzo se junta sin repetir, solo si la palabra lo sigue necesitando', () => { assert.deepStrictEqual(r.state.fails, [{ id: 'x', wrong: 'а' }, { id: 'z', wrong: 'б' }]); }); }
  { const a = Object.assign(mem({ x: W(1, 100) }), { res: { tot: 10 }, brk: { until: 5, kind: 'les', i: 1 } }), b = Object.assign(mem({ x: W(2, 900) }), { res: { tot: 20 }, brk: { until: 50, kind: 'mix', i: 0 } });
    ok('el último resultado y el descanso en curso son de la copia con actividad más reciente', () => { const r = mergeStates(a, b); assert.deepStrictEqual(r.state.res, { tot: 20 }); assert.deepStrictEqual(r.state.brk, { until: 50, kind: 'mix', i: 0 });
      const s = mergeStates(b, a); assert.deepStrictEqual(s.state.res, { tot: 20 }); assert.deepStrictEqual(s.state.brk, b.brk); assert.strictEqual(s.took, 0); }); }
  { const r = mergeStates(Object.assign(mem({ x: W(1, 100) }), { res: { tot: 0 } }), null);
    ok('un resultado sin preguntas no cuenta', () => assert.strictEqual(r.state.res, null)); }

  console.log('ajustes y demás campos');
  { const r = mergeStates({ lvl: 'a1', lang: 'es', theme: 'dark', mode: 'easy', mem: {}, nuevo: 1 }, { lvl: 'b1', lang: 'en', theme: 'light', mode: 'hard', mem: {}, otro: 2 });
    ok('nivel, idioma, tema y modo son los de quien combina', () => { assert.strictEqual(r.state.lvl, 'a1'); assert.strictEqual(r.state.lang, 'es'); assert.strictEqual(r.state.theme, 'dark'); assert.strictEqual(r.state.mode, 'easy'); });
    ok('los campos que no se combinan pasan tal cual (los de la otra copia, si faltaban)', () => { assert.strictEqual(r.state.nuevo, 1); assert.strictEqual(r.state.otro, 2); }); }
  { const r = mergeStates({ own: 'Ana', mem: {} }, { own: 'Ana', texto: 'acción · слово — كلمة', mem: {} });
    ok('los campos raros del avance no se pierden', () => assert.strictEqual(r.state.texto, 'acción · слово — كلمة')); }

  console.log('reiniciar el progreso');
  { const viejo = Object.assign(mem({ x: W(3, 100), y: W(2, 200) }), { rec: { 'a1.0': [{ c: 1, f: 1 }] }, best: 12, last: { a1: 8 } }), r = mergeStates({ rst: 500 }, viejo);
    ok('tras un reinicio, lo anterior no vuelve: ni palabras, ni historial, ni cuentas', () => { assert.deepStrictEqual(ids(r.state), []); assert.deepStrictEqual(r.state.rec, {}); assert.strictEqual(r.state.best, 0); assert.deepStrictEqual(r.state.last, {}); assert.strictEqual(r.state.rst, 500); assert.strictEqual(r.took, 0); assert.strictEqual(mergeStates(viejo, { rst: 500 }).took, 1); }); }
  { const r = mergeStates(Object.assign(mem({ x: W(3, 100) }), { rec: { 'a1.0': [{ c: 1, f: 1 }] } }), { rst: 500, lvl: 'a1', mem: {} });
    ok('el reinicio hecho en otro dispositivo también limpia esta copia', () => { assert.deepStrictEqual(ids(r.state), []); assert.deepStrictEqual(r.state.rec, {}); assert.strictEqual(r.state.rst, 500); }); }
  { const r = mergeStates({ rst: 500, mem: { n: W(1, 900) }, rec: { 'a1.1': [{ c: 1, f: 1 }] } }, Object.assign(mem({ v: W(3, 100), m: W(1, 950) }), { rec: { 'a1.0': [{ c: 1, f: 1 }] } }));
    ok('quien practicó después del reinicio conserva lo de después', () => { assert.deepStrictEqual(ids(r.state), ['m', 'n']); assert.strictEqual(r.state.rst, 500); assert.ok(r.state.rec['a1.1']); }); }
  { const r = mergeStates({}, Object.assign(mem({ x: W(2, 0) }), { rec: { 'a1.0': [{ c: 1, f: 1 }] } }), { rst: 700 });
    ok('la fecha del reinicio se puede fijar desde fuera (el servidor la recuerda)', () => { assert.deepStrictEqual(ids(r.state), []); assert.strictEqual(r.state.rst, 700); }); }
  { const r = mergeStates(mem({ x: W(2, 0) }), mem({ y: W(1, 300) }));
    ok('sin reinicio, las cajas heredadas sin fecha se conservan', () => assert.deepStrictEqual(ids(r.state), ['x', 'y'])); }

  console.log('copias mal hechas y combinación en cualquier orden');
  { let r; ok('una copia vacía, nula o rota no rompe', () => { r = mergeStates(null, undefined); assert.deepStrictEqual(r.state.mem, {}); assert.deepStrictEqual(r.state.rec, {}); r = mergeStates([1, 2], 'texto'); assert.strictEqual(r.took, 0); }); }
  { const r = mergeStates({ mem: { x: W(1, 100), malo: 5, peor: null, lista: [1] }, rec: { k: 'nada' }, fails: 'nada', log: 'nada' }, { mem: { x: 7, z: W(1, 200) } });
    ok('entradas que no son palabras se ignoran', () => { assert.deepStrictEqual(ids(r.state), ['x', 'z']); assert.deepStrictEqual(r.state.rec, {}); assert.deepStrictEqual(r.state.fails, []); assert.deepStrictEqual(r.state.log, []); }); }
  { const a = mem({ x: W(3, 100), y: W(2, 900), w: W(1, 10) }), b = mem({ x: W(4, 800), z: W(2, 300) }), r = mergeStates(a, b), s = mergeStates(b, a), k = mem(Object.assign({}, a.mem, b.mem));
    ok('combinar da lo mismo desde cualquiera de los dos lados', () => { assert.deepStrictEqual(r.state.mem, s.state.mem); assert.deepStrictEqual(r.state.mem, mergeStates(mergeStates(a, b).state, b).state.mem); assert.strictEqual(mergeStates(r.state, b).took, 0); }); }
  { /* lo respondido mientras viajaba el guardado: el servidor contesta con lo que tenía, y aquí hay algo más nuevo */ const enviado = { mem: { x: W(2, 100), y: W(1, 50) } }, r = mergeStates(mem({ x: W(3, 900), n: W(1, 950) }), enviado);
    ok('lo respondido después de enviar no se pisa con la respuesta', () => { assert.strictEqual(r.state.mem.x.b, 3); assert.deepStrictEqual(ids(r.state), ['n', 'x', 'y']); }); }

  console.log('\nTodo correcto: ' + n + ' comprobaciones');
})().catch(e => { console.error('FALLO: ' + (e && e.stack || e)); process.exit(1); });
