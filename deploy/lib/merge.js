/* Combinar dos copias del avance de un mismo perfil: la que manda el dispositivo (ours) y la que ya estaba
   guardada (theirs). No se elige una ni se pregunta: se juntan, y de cada palabra se queda la copia que la vio
   más recientemente. Así lo hecho en un teléfono y lo hecho en un ordenador se suman, y un dispositivo con una
   copia vieja no puede borrar lo que otro guardó después.

   Es el mismo archivo para la app y para el servidor (tools/build.js lo copia dentro de la página quitando
   los «export»): las dos partes tienen que combinar exactamente igual.

   Qué se combina y cómo:
   - mem (cajas de cada palabra): palabra por palabra, gana la entrada con la fecha (t) más reciente; si
     coinciden, la de caja más alta.
   - rec (últimos aciertos de cada lección) y log: cada resultado nuevo lleva su fecha (t), así que el de las dos
     copias se junta sin repetir ninguno y en orden. Los resultados de antes de que llevaran fecha se alinean por
     el trozo que tienen en común (alinear).
   - best, last y legacy: el mayor. fails: lo pendiente de las dos, si sigue en refuerzo.
   - res y brk (último resultado y descanso en curso): los de la copia con actividad más reciente.
   - lvl, mode, lang y theme: los de «ours» (el dispositivo que combina). Cualquier otro campo que la app
     añada en el futuro se conserva tal cual venga en ours, o en theirs si a ours le faltaba.
   - rst: la fecha del último «Reiniciar progreso». Lo anterior a esa fecha no vuelve: si no, un dispositivo
     con una copia vieja resucitaría lo que alguien reinició en otro. Con opt.rst se puede fijar a mano.

   Devuelve { state, took, ahead }: took = cuántas cosas aportó theirs (0 si no aportaba nada nuevo);
   ahead = palabras de las que theirs tenía una entrada más reciente, o que a ours le faltaban. */
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const num = x => (typeof x === 'number' && isFinite(x)) ? x : 0;
/* la fecha de la última palabra vista en una copia (0 si no tiene ninguna con fecha) */
const lastSeen = mem => { let a = 0; if (isObj(mem)) for (const id in mem) { const m = mem[id]; if (isObj(m)) a = Math.max(a, num(m.t)); } return a; };
/* campos cuyo contenido se combina; los demás pasan tal cual */
const JOINED = ['mem', 'rec', 'log', 'best', 'last', 'legacy', 'fails', 'res', 'brk', 'rst', 'own'];

/* Dos listas de resultados SIN fecha ({c,f}) salen de una misma historia y luego cada copia añadió lo suyo, y
   además la nube puede traer lo de otro dispositivo metido en medio. No basta con mirar por el principio: se
   busca el trozo común contiguo más largo y lo que queda antes y después, en cada copia, se combina igual (lo de
   x delante, lo de y detrás). Sin nada en común van una tras otra: primero las de la copia más vieja (flip), que
   al recortar son las que se van. Entre varios trozos iguales se toma el primero, el más a la izquierda. */
function align(x, y, flip) {
  if (!x.length || !y.length) return flip ? y.concat(x) : x.concat(y);
  const n = x.length, m = y.length, dp = new Array(n * m).fill(0);
  let best = 0, bi = 0, bj = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    if (x[i].c !== y[j].c || x[i].f !== y[j].f) continue;
    const k = i && j ? dp[(i - 1) * m + j - 1] + 1 : 1;
    dp[i * m + j] = k;
    if (k > best) { best = k; bi = i + 1 - k; bj = j + 1 - k; }
  }
  if (!best) return flip ? y.concat(x) : x.concat(y);
  const L = align(x.slice(0, bi), y.slice(0, bj), flip), R = align(x.slice(bi + best), y.slice(bj + best), flip);
  return L.concat(x.slice(bi, bi + best), R);
}
/* dos listas de resultados de una misma lección: las sin fecha (las antiguas o las de una versión vieja de la app)
   se alinean delante; las con fecha (las nuevas) se juntan sin repetir ninguna y en orden. Se quedan las últimas
   «cap»: al recortar se van primero las más viejas. took = entradas de b que a le faltaban y entran en la lista;
   si no entra ninguna, la lista de a se deja tal cual (que vengan en otro orden no es un cambio) */
function joinLists(a, b, cap, flip) {
  const A = listOk(a), B = listOk(b);
  let add = 0; const need = new Map();
  for (const e of B) need.set(keyOf(e), (need.get(keyOf(e)) || 0) + 1);
  for (const e of A) { const k = keyOf(e), c = need.get(k) || 0; if (c > 0) need.set(k, c - 1); }
  need.forEach(c => { add += c; });
  if (!add) return { list: A, took: 0 };
  const la = A.filter(e => !e.t), sa = A.filter(e => e.t), lb = B.filter(e => !e.t), sb = B.filter(e => e.t);
  const L = align(la, lb, flip), seen = new Set(sa.map(keyOf)), st = sa.slice();
  for (const e of sb) { const k = keyOf(e); if (seen.has(k)) continue; seen.add(k); st.push(e); }
  st.sort((p, q) => p.t - q.t);
  const list = L.concat(st).slice(-cap);
  return { list, took: list.length === A.length && list.every((e, i) => keyOf(e) === keyOf(A[i])) ? 0 : add };
}
const keyOf = e => (e.t ? 't' + e.t + ':' : '') + e.c + ':' + e.f;
/* una lista de resultados bien formada: solo {c,f} y, si lo trae, el momento t en que se respondió */
function listOk(l) {
  if (!Array.isArray(l)) return [];
  const out = [];
  for (const x of l) {
    if (!isObj(x)) continue;
    const e = { c: x.c ? 1 : 0, f: x.f ? 1 : 0 };
    if (num(x.t) > 0) e.t = Math.round(num(x.t));
    out.push(e);
  }
  return out;
}
function joinRec(a, b, flip) {
  const out = {}; let took = 0;
  for (const k in a) if (isObj(a) && Array.isArray(a[k])) { const j = joinLists(a[k], [], 30, flip); if (j.list.length) out[k] = j.list; }
  for (const k in b) if (isObj(b) && Array.isArray(b[k])) { const j = joinLists(out[k], b[k], 30, flip); if (j.list.length) out[k] = j.list; took += j.took; }
  return { rec: out, took };
}

export function mergeStates(ours, theirs, opt) {
  const A = isObj(ours) ? ours : {}, B = isObj(theirs) ? theirs : {};
  const rstA = num(A.rst), rstB = num(B.rst), rst = Math.max(0, opt && opt.rst !== undefined ? num(opt.rst) : Math.max(rstA, rstB));
  const memA = isObj(A.mem) ? A.mem : {}, memB = isObj(B.mem) ? B.mem : {};
  const actA = lastSeen(memA), actB = lastSeen(memB);
  /* una copia cuya última actividad es anterior al último reinicio ya no vale: no aporta nada de lo aprendido */
  const deadA = rst > 0 && actA > 0 && actA < rst, deadB = rst > 0 && actB > 0 && actB < rst;
  const live = m => isObj(m) && !(rst > 0 && !(num(m.t) >= rst));
  const entry = m => ({ b: num(m.b), d: typeof m.d === 'number' && isFinite(m.d) ? m.d : null, n: num(m.n), x: num(m.x) ? 1 : 0, r: num(m.r), s: num(m.s) ? 1 : 0, t: num(m.t) });
  /* ¿b se vio después que a? (misma fecha: la de caja más alta y, si también coincide, la vista más veces) */
  const seenAfter = (b, a) => num(b.t) > num(a.t) || (num(b.t) === num(a.t) && num(b.b) * 1e6 + num(b.n) > num(a.b) * 1e6 + num(a.n));

  let took = 0, ahead = 0;
  /* ── las palabras: gana quien la vio más recientemente ── */
  const mem = {}, seen = Object.create(null);
  for (const id in memA) {
    seen[id] = 1;
    const a = memA[id], b = memB[id];
    if (!live(a)) continue;
    if (live(b) && seenAfter(b, a)) { mem[id] = entry(b); took++; if (num(b.t) > num(a.t)) ahead++; }
    else mem[id] = entry(a);
  }
  for (const id in memB) {
    if (seen[id]) continue;
    const b = memB[id];
    if (!live(b)) continue;
    mem[id] = entry(b); took++; ahead++;
  }
  /* ── historial de lecciones y registro: sin repetir lo que las dos copias ya tenían ── */
  const flip = actB < actA;   /* theirs es la copia que llevaba más tiempo sin usarse */
  const rec = deadA && deadB ? { rec: {}, took: 0 } : joinRec(deadA ? {} : A.rec, deadB ? {} : B.rec, flip);
  const log = deadA && deadB ? { list: [], took: 0 } : joinLists(deadA ? [] : A.log, deadB ? [] : B.log, 100, flip);
  took += rec.took + log.took;

  const state = {};
  /* ── ajustes y demás campos: los de ours; los que a ours le faltaban, los de theirs ── */
  for (const k in A) if (JOINED.indexOf(k) < 0) state[k] = A[k];
  for (const k in B) if (JOINED.indexOf(k) < 0 && !(k in state)) state[k] = B[k];

  /* ── el mayor de dos valores, sin contar las copias anteriores al reinicio ── */
  const top = (x, y) => { const X = deadA ? 0 : num(x), Y = deadB ? 0 : num(y); if (Y > X) took++; return Math.max(X, Y); };
  const joinNums = (x, y) => {
    const out = {}, oa = !deadA && isObj(x) ? x : {}, ob = !deadB && isObj(y) ? y : {};
    for (const k in oa) out[k] = num(oa[k]);
    for (const k in ob) { if (out[k] === undefined) { out[k] = num(ob[k]); took++; } else if (num(ob[k]) > out[k]) { out[k] = num(ob[k]); took++; } }
    return out;
  };
  state.rec = rec.rec;
  state.log = log.list;
  state.mem = mem;
  state.best = top(A.best, B.best);
  state.last = joinNums(A.last, B.last);
  state.legacy = joinNums(A.legacy, B.legacy);

  /* ── lo que sigue en refuerzo: lo de las dos copias, si la palabra combinada lo sigue necesitando ── */
  const fails = [], fid = Object.create(null), addFails = (arr, fromTheirs) => {
    if (!Array.isArray(arr)) return;
    for (const f of arr) {
      if (!isObj(f) || typeof f.id !== 'string' || fid[f.id]) continue;
      const m = mem[f.id]; if (!m || !(m.x || m.s)) continue;
      fid[f.id] = 1; fails.push({ id: f.id, wrong: typeof f.wrong === 'string' ? f.wrong : '' });
      if (fromTheirs) took++;
    }
  };
  if (!deadA) addFails(A.fails, false);
  if (!deadB) addFails(B.fails, true);
  state.fails = fails;

  /* ── último resultado y descanso en curso: los de la copia con actividad más reciente ── */
  const theirsWins = deadA ? !deadB : !deadB && actB > actA;
  const has = (x, dead, k) => !dead && x[k] !== undefined && x[k] !== null;
  const pick = k => {
    const a = has(A, deadA, k) ? A[k] : null, b = has(B, deadB, k) ? B[k] : null;
    if (!b) return a;
    if (!a || theirsWins) { if (JSON.stringify(a) !== JSON.stringify(b)) took++; return b; }
    return a;
  };
  { const r = pick('res'); state.res = isObj(r) && num(r.tot) > 0 ? r : null; }
  { const k = pick('brk'); state.brk = k && isObj(k) && isFinite(k.until) ? k : null; }

  /* ── la marca del último reinicio ── */
  if (rst > 0) { state.rst = rst; if (rst > rstA) took++; }
  return { state, took, ahead };
}
