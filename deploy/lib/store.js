/* Guardado de los perfiles.
   En Vercel: Redis de Upstash por HTTPS, sin dependencias (solo fetch). Acepta los dos nombres de variables
   que existen: KV_REST_API_URL / KV_REST_API_TOKEN (las crea la integración de Vercel) y
   UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN (las de Upstash).
   Sin variables no se guarda nada, salvo KALINKA_LOCAL=1, que usa la memoria: solo para probar en local. */
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';

export class StoreError extends Error {}
export const persistent = !!(URL_ && TOKEN);

/* memoria con caducidad (solo para pruebas locales) */
const mem = new Map(), sets = new Map();
const live = k => { const e = mem.get(k); if (!e) return null; if (e.exp && e.exp <= Date.now()) { mem.delete(k); return null; } return e; };
function local(args) {
  const c = args[0], k = args[1], e = live(k);
  switch (c) {
    case 'GET': return e ? e.v : null;
    case 'SET': {
      if (args.includes('NX') && e) return null;
      const i = args.indexOf('EX');
      mem.set(k, { v: args[2], exp: i > 0 ? Date.now() + Number(args[i + 1]) * 1000 : 0 });
      return 'OK';
    }
    case 'DEL': return mem.delete(k) ? 1 : 0;
    case 'INCR': { const n = (e ? parseInt(e.v, 10) : 0) + 1; mem.set(k, { v: String(n), exp: e ? e.exp : 0 }); return n; }
    case 'EXPIRE': if (!e) return 0; e.exp = Date.now() + Number(args[2]) * 1000; return 1;
    case 'TTL': if (!e) return -2; return e.exp ? Math.max(1, Math.ceil((e.exp - Date.now()) / 1000)) : -1;
    case 'MGET': return args.slice(1).map(x => { const v = live(x); return v ? v.v : null; });
    case 'SADD': { const s = sets.get(k) || new Set(); if (!sets.has(k)) sets.set(k, s); if (s.has(args[2])) return 0; s.add(args[2]); return 1; }
    case 'SREM': { const s = sets.get(k); if (!s || !s.has(args[2])) return 0; s.delete(args[2]); return 1; }
    case 'SMEMBERS': { const s = sets.get(k); return s ? [...s] : []; }
    default: throw new StoreError('comando sin soporte: ' + c);
  }
}

/* una orden de Redis por petición HTTPS: el cuerpo es la lista ["ORDEN", arg1, arg2, …] */
async function rest(args) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
  try {
    const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(args), signal: ctl.signal });
    const text = await r.text();
    let j; try { j = JSON.parse(text); } catch (e) { throw new StoreError('redis respondió ' + r.status); }
    if (j.error) throw new StoreError('redis: ' + j.error);
    return j.result;
  } catch (e) {
    if (e instanceof StoreError) throw e;
    throw new StoreError('sin respuesta de redis');
  } finally { clearTimeout(t); }
}
const run = args => {
  if (persistent) return rest(args);
  if (process.env.KALINKA_LOCAL === '1') return Promise.resolve().then(() => local(args));
  return Promise.reject(new StoreError('falta la base de datos (variables de entorno)'));
};

export const store = {
  get: k => run(['GET', k]),
  set: (k, v, ex) => run(ex ? ['SET', k, v, 'EX', String(ex)] : ['SET', k, v]),
  setNX: async (k, v) => (await run(['SET', k, v, 'NX'])) === 'OK',
  setNXex: async (k, v, ex) => (await run(['SET', k, v, 'NX', 'EX', String(ex)])) === 'OK',   // solo si no existe, y caduca
  del: k => run(['DEL', k]),
  incr: k => run(['INCR', k]),
  expire: (k, s) => run(['EXPIRE', k, String(s)]),
  ttl: k => run(['TTL', k]),
  mget: keys => run(['MGET'].concat(keys)),
  sadd: (k, m) => run(['SADD', k, m]),
  srem: (k, m) => run(['SREM', k, m]),
  smembers: k => run(['SMEMBERS', k])
};
