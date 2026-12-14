// Exploración: simula historiales de dos dispositivos, con valores muy repetidos como los resultados de verdad,
// y mide lo que puede salir mal al combinar: entradas inventadas de más, entradas perdidas y listas que no dejan
// de cambiar. Se prueba dos veces: sin fecha (los resultados antiguos) y con fecha (los nuevos).
// Uso: node build/simLists.js [semilla] [casos]
const path = require('path'), { pathToFileURL } = require('url');
let sem = +process.argv[2] || 12345, casos = +process.argv[3] || 3000;
const rnd = () => (sem = (sem * 1103515245 + 12345) % 2147483648) / 2147483648;
const val = () => ({ c: rnd() < .7 ? 1 : 0, f: rnd() < .5 ? 1 : 0 });
const list = n => Array.from({ length: n }, val);
const stamp = l => { let t = 1700000000000; return l.map(e => Object.assign({}, e, { t: t += 1 + Math.floor(rnd() * 4000) })); };
(async () => {
  const { mergeStates } = await import(pathToFileURL(path.join(__dirname, '..', 'deploy', 'lib', 'merge.js')).href);
  const M = (a, b) => { const r = mergeStates({ rec: { k: a } }, { rec: { k: b } }); return { list: r.state.rec.k || [], took: r.took }; };
  const eq = (p, q) => JSON.stringify(p) === JSON.stringify(q);
  const keyOf = e => (e.t || '-') + ':' + e.c + ':' + e.f;
  const counts = l => { const m = new Map(); for (const e of l) { const k = keyOf(e); m.set(k, (m.get(k) || 0) + 1); } return m; };
  /* cuántas entradas tiene «big» de más que «small» (entrada por entrada) */
  const extra = (big, small) => { let n = 0; const cs = counts(small); counts(big).forEach((c, k) => { n += Math.max(0, c - (cs.get(k) || 0)); }); return n; };
  const run = conFecha => {
    const res = { casos: 0, deMas: 0, deMasTotal: 0, perdidas: 0, perdidasTotal: 0, perdidasMax: 0, propioPerdido: 0, propioPerdidoTotal: 0, inestable: 0, ejemplos: [] };
    for (let i = 0; i < casos; i++) {
      const cap = 30, P = list(Math.floor(rnd() * 40)), x = list(Math.floor(rnd() * 8)), y = list(Math.floor(rnd() * 8));
      /* cada copia es la historia común más lo suyo, recortada al máximo; con fecha, la historia se fecha UNA vez */
      const historia = conFecha ? stamp(P.concat(x, y)) : P.concat(x, y), nP = P.length;
      const X = historia.slice(0, nP + x.length).slice(-cap), Y = historia.slice(0, nP).concat(historia.slice(nP + x.length)).slice(-cap),
        debe = historia.slice(-cap);
      const R = M(X, Y);
      res.casos++;
      /* la historia de verdad es P seguido de lo de cada una: eso, recortado al máximo, es lo que debe salir */
      const mas = extra(R.list, debe);   /* entradas inventadas de más */
      if (mas) { res.deMas++; res.deMasTotal += mas; if (res.ejemplos.length < 2 && !conFecha) res.ejemplos.push({ cap, X, Y, R: R.list }); }
      const menos = extra(debe, R.list);   /* entradas perdidas */
      if (menos) { res.perdidas++; res.perdidasTotal += menos; if (menos > res.perdidasMax) res.perdidasMax = menos;
        /* de lo respondido en cada dispositivo (x e y), ¿cuánto falta? Eso sí debería conservarse siempre */
        const propio = x.concat(y).map(keyOf), tengo = counts(R.list), falta = propio.filter(k => { const c = tengo.get(k) || 0; if (!c) return true; tengo.set(k, c - 1); return false; }).length;
        if (falta) { res.propioPerdido++; res.propioPerdidoTotal += falta; } }
      /* que no deje de cambiar: volver a combinar con cualquiera de las dos deja la lista igual */
      if (!eq(M(R.list, X).list, R.list) || !eq(M(R.list, Y).list, R.list)) res.inestable++;
    }
    return res;
  };
  const sin = run(false), con = run(true);
  console.log(JSON.stringify({ sinFecha: { casos: sin.casos, deMas: sin.deMas, deMasTotal: sin.deMasTotal, perdidas: sin.perdidas, perdidasTotal: sin.perdidasTotal, perdidasMax: sin.perdidasMax, propioPerdido: sin.propioPerdido, propioPerdidoTotal: sin.propioPerdidoTotal, inestable: sin.inestable },
    conFecha: { casos: con.casos, deMas: con.deMas, deMasTotal: con.deMasTotal, perdidas: con.perdidas, inestable: con.inestable } }));
  for (const e of sin.ejemplos) console.log(JSON.stringify(e));
})();
