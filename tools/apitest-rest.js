// Pruebas del transporte hacia Upstash (deploy/lib/store.js): se sustituye fetch por una respuesta simulada con
// la forma documentada de Upstash. Uso: node tools/apitest-rest.js   (también lo lanza tools/apitest.js)
const assert = require('assert'), path = require('path'), { pathToFileURL } = require('url');
const file = pathToFileURL(path.join(__dirname, '..', 'deploy', 'lib', 'store.js')).href;
const KEYS = ['KV_REST_API_URL', 'KV_REST_API_TOKEN', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN', 'KALINKA_LOCAL'];
const realFetch = globalThis.fetch;
let n = 0;
const ok = name => { n++; console.log('  ok  ' + name); };
const rejects = (p, re) => assert.rejects(p, e => e instanceof m.StoreError && re.test(e.message));
/* cada prueba necesita una instancia nueva: las variables se leen al cargar el módulo */
let m;
const load = async (env, reply) => {
  KEYS.forEach(k => { delete process.env[k]; });
  Object.assign(process.env, env || {});
  const seen = [];
  globalThis.fetch = async (url, init) => { seen.push({ url, init }); return reply(init); };
  m = Object.assign({}, await import(file + '?v=' + (++n)), { seen });
};
const UP = { UPSTASH_REDIS_REST_URL: 'https://falsa.upstash.io', UPSTASH_REDIS_REST_TOKEN: 'secreto' };

(async () => {
  console.log('transporte hacia Upstash');
  /* una sola vez: las órdenes que envía cada método y lo que devuelve */
  const answers = { '["GET","k"]': 'valor', '["GET","nada"]': null, '["SET","k","v"]': 'OK', '["SET","k","v","EX","60"]': 'OK', '["SET","k","v","NX"]': 'OK', '["SET","k","tomado","NX"]': null,
    '["DEL","k"]': 1, '["INCR","k"]': 3, '["EXPIRE","k","900"]': 1, '["TTL","k"]': 100, '["MGET","k","nada"]': ['valor', null], '["SADD","p","n"]': 1, '["SREM","p","n"]': 1, '["SMEMBERS","p"]': ['n'] };
  await load(UP, init => new Response(JSON.stringify({ result: answers[init.body] }), { status: 200 }));
  const bodies = () => m.seen.map(x => JSON.parse(x.init.body));
  assert.strictEqual(m.persistent, true); ok('se reconoce como almacén real');
  assert.strictEqual(await m.store.get('k'), 'valor'); assert.strictEqual(await m.store.get('nada'), null); ok('leer, también una clave que no existe');
  await m.store.set('k', 'v'); await m.store.set('k', 'v', 60);
  assert.deepStrictEqual(bodies().slice(-2), [['SET', 'k', 'v'], ['SET', 'k', 'v', 'EX', '60']]); ok('guardar, con y sin caducidad');
  assert.strictEqual(await m.store.setNX('k', 'v'), true); assert.strictEqual(await m.store.setNX('k', 'tomado'), false);
  assert.deepStrictEqual(bodies().slice(-2), [['SET', 'k', 'v', 'NX'], ['SET', 'k', 'tomado', 'NX']]); ok('guardar solo si no existe');
  assert.strictEqual(await m.store.del('k'), 1); assert.strictEqual(await m.store.incr('k'), 3); assert.strictEqual(await m.store.expire('k', 900), 1); assert.strictEqual(await m.store.ttl('k'), 100);
  assert.deepStrictEqual(bodies().slice(-4), [['DEL', 'k'], ['INCR', 'k'], ['EXPIRE', 'k', '900'], ['TTL', 'k']]); ok('borrar, contar, caducar y tiempo restante');
  assert.deepStrictEqual(await m.store.mget(['k', 'nada']), ['valor', null]); assert.strictEqual(await m.store.sadd('p', 'n'), 1); assert.strictEqual(await m.store.srem('p', 'n'), 1); assert.deepStrictEqual(await m.store.smembers('p'), ['n']);
  assert.deepStrictEqual(bodies().slice(-4), [['MGET', 'k', 'nada'], ['SADD', 'p', 'n'], ['SREM', 'p', 'n'], ['SMEMBERS', 'p']]); ok('leer varios de golpe, y la lista de perfiles: añadir, quitar y listar');
  m.seen.forEach(x => { assert.strictEqual(x.url, 'https://falsa.upstash.io'); assert.strictEqual(x.init.method, 'POST'); assert.strictEqual(x.init.headers.Authorization, 'Bearer secreto'); assert.strictEqual(x.init.headers['Content-Type'], 'application/json'); });
  ok('cada petición: POST al HTTPS, llave al portador y la orden como lista JSON');

  /* valen también los nombres de variables que crea la integración de Vercel, y tienen preferencia */
  await load({ KV_REST_API_URL: 'https://vercel.upstash.io', KV_REST_API_TOKEN: 'kv', UPSTASH_REDIS_REST_URL: 'https://otra.upstash.io', UPSTASH_REDIS_REST_TOKEN: 'x' }, () => new Response('{"result":null}', { status: 200 }));
  await m.store.get('k');
  assert.strictEqual(m.seen[0].url, 'https://vercel.upstash.io'); assert.strictEqual(m.seen[0].init.headers.Authorization, 'Bearer kv'); ok('nombres de la integración de Vercel');

  /* errores: la base responde mal, no responde JSON o no hay red */
  await load(UP, () => new Response('{"error":"WRONGPASS invalid password"}', { status: 401 }));
  await rejects(m.store.get('k'), /WRONGPASS/); ok('error de Upstash');
  await load(UP, () => new Response('<html>502</html>', { status: 502 }));
  await rejects(m.store.get('k'), /502/); ok('respuesta que no es JSON');
  await load(UP, () => { throw new TypeError('fetch failed'); });
  await rejects(m.store.get('k'), /sin respuesta/); ok('sin red');

  /* sin variables de entorno no se guarda en ningún sitio (salvo el modo de pruebas local) */
  await load({}, () => new Response('{"result":null}', { status: 200 }));
  await rejects(m.store.get('k'), /falta la base de datos/); ok('en Vercel sin base de datos: error claro');
  await load({ KALINKA_LOCAL: '1' }, () => { throw new Error('no debería llamar a fetch'); });
  await m.store.set('k', 'v'); assert.strictEqual(await m.store.get('k'), 'v'); assert.strictEqual(m.persistent, false); ok('modo de pruebas local: memoria, sin red');

  globalThis.fetch = realFetch;
  console.log('\nTodo correcto: ' + n + ' comprobaciones');
})().catch(e => { globalThis.fetch = realFetch; console.error('FALLO: ' + (e && e.stack || e)); process.exit(1); });
