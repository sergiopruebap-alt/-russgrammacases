// Pruebas de la función de perfiles (deploy/lib/core.js), sin servidor ni base de datos: se la llama directo
// con la memoria como almacén. Uso: node tools/apitest.js
const assert = require('assert'), path = require('path'), { pathToFileURL } = require('url');
process.env.KALINKA_LOCAL = '1';
process.env.ADMIN_KEY = 'clave de administrador de prueba';
let handle;
const call = (method, body, cookie, extra) => handle(new Request('https://app.vercel.app/api/prof', Object.assign({
  method, headers: Object.assign({ 'Content-Type': 'application/json', 'x-forwarded-host': 'app.vercel.app' }, cookie ? { cookie } : {}, extra || {}) }, body === undefined ? {} : { body: typeof body === 'string' ? body : JSON.stringify(body) })))
  .then(async r => ({ s: r.status, h: Object.fromEntries(r.headers), j: await r.json() }));
const cookieOf = r => /kp=([0-9a-f]{64})/.exec(r.h['set-cookie'] || '')[1];
const KEY = { key: process.env.ADMIN_KEY };
let n = 0;
const ok = (name, fn) => { if (fn) fn(); n++; console.log('  ok  ' + name); };

(async () => {
  handle = (await import(pathToFileURL(path.join(__dirname, '..', 'deploy', 'lib', 'core.js')).href)).handle;
  const ip = { 'x-forwarded-for': '9.9.9.9' }, ip2 = { 'x-forwarded-for': '8.8.8.8' }, ip3 = { 'x-forwarded-for': '5.5.5.5' };
  let r, c1, c2, c4;

  console.log('servicio');
  r = await call('GET'); ok('estado del servicio', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ok, true); assert.strictEqual(r.j.store, false); assert.strictEqual(r.j.admin, true); });
  r = await call('PUT', {}); ok('método no admitido', () => assert.strictEqual(r.s, 405));
  r = await call('POST', '{no json'); ok('cuerpo que no es JSON', () => assert.strictEqual(r.j.error, 'json'));
  r = await call('POST', { a: 'nada' }); ok('acción desconocida', () => assert.strictEqual(r.j.error, 'action'));
  r = await call('POST', { a: 'me' }, null, { origin: 'https://malo.example' }); ok('petición de otro sitio', () => assert.strictEqual(r.s, 403));
  r = await call('POST', { a: 'me' }, null, { origin: 'https://app.vercel.app' }); ok('petición del propio sitio', () => assert.strictEqual(r.s, 200));

  console.log('sesión');
  r = await call('POST', { a: 'me' }); ok('sin sesión es anónimo', () => assert.deepStrictEqual(r.j, { anon: true }));
  r = await call('POST', { a: 'save', ver: 0, state: {} }); ok('guardar sin sesión', () => { assert.strictEqual(r.s, 401); assert.strictEqual(r.j.error, 'anon'); });
  r = await call('POST', { a: 'pin', old: '1234', pin: '5678' }); ok('cambiar el PIN sin sesión', () => assert.strictEqual(r.s, 401));

  console.log('crear perfil');
  const st = { mem: { 'a.b': { b: 2, d: 1893456000000, n: 1, x: 0, r: 0, s: 0, t: 1200 } }, lvl: 'a1', texto: 'acción · слово — كلمة' };
  for (const bad of [{ name: 'A', pin: '1234' }, { name: 'Ana', pin: '12a4' }, { name: 'Ana', pin: '12345' }, { name: 'Ana', pin: '١٢٣٤' }, { name: '<b>Ana</b>', pin: '1234' }, { name: 'Ana\u202E', pin: '1234' }, { name: '  ', pin: '1234' }, { name: 'A'.repeat(25), pin: '1234' }]) {
    r = await call('POST', Object.assign({ a: 'create' }, bad), null, ip); assert.ok(r.s === 400 && ['name', 'pin'].includes(r.j.error), JSON.stringify(bad) + ' → ' + r.s);
  }
  ok('nombre o PIN inválidos se rechazan (8 casos)', () => {});
  r = await call('POST', { a: 'create', name: '  Ana   López ', pin: '1234', state: st }, null, ip);
  ok('perfil creado con su avance', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.name, 'Ana López'); assert.strictEqual(r.j.ver, 1); assert.ok(cookieOf(r)); c1 = cookieOf(r);
    const sc = r.h['set-cookie']; assert.ok(/HttpOnly/.test(sc) && /SameSite=Lax/.test(sc) && /Secure/.test(sc) && /Max-Age=15552000/.test(sc) && /Path=\//.test(sc), sc); });
  r = await call('POST', { a: 'create', name: 'ana lópez', pin: '9999' }, null, ip2); ok('nombre repetido (sin mayúsculas ni espacios de más)', () => { assert.strictEqual(r.s, 409); assert.strictEqual(r.j.error, 'taken'); });
  r = await call('POST', { a: 'create', name: 'Анна-Мaria_2.x', pin: '0000' }, null, ip2); ok('nombres con cirílico, guion, guion bajo y punto', () => assert.strictEqual(r.s, 200));
  r = await call('POST', { a: 'create', name: 'Luis', pin: '1234' }, null, ip2); ok('perfil sin avance empieza en la versión 0', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 0); });

  console.log('entrar');
  r = await call('POST', { a: 'login', name: 'Nobody', pin: '1234' }, null, ip2); ok('perfil que no existe', () => { assert.strictEqual(r.s, 401); assert.strictEqual(r.j.left, 4); });
  r = await call('POST', { a: 'login', name: 'NoBody', pin: '1234' }, null, ip2); ok('el nombre no distingue mayúsculas', () => assert.strictEqual(r.j.left, 3));
  for (const left of [4, 3, 2, 1]) { r = await call('POST', { a: 'login', name: 'Ana López', pin: '0000' }, null, ip2); assert.strictEqual(r.j.left, left, 'left ' + left); }
  ok('cuatro PIN malos: quedan 4, 3, 2, 1 intentos', () => {});
  r = await call('POST', { a: 'login', name: 'ana  LÓPEZ', pin: '0000' }, null, ip2); ok('al quinto se bloquea 10 min', () => { assert.strictEqual(r.s, 429); assert.strictEqual(r.j.error, 'locked'); assert.strictEqual(r.j.wait, 10); });
  r = await call('POST', { a: 'login', name: 'Ana López', pin: '1234' }, null, ip2); ok('bloqueado aunque el PIN sea bueno', () => assert.strictEqual(r.j.error, 'locked'));
  r = await call('POST', { a: 'login', name: 'Luis', pin: '1234' }, null, ip2); ok('otro perfil entra sin problema; sin avance', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.state, null); assert.strictEqual(r.j.ver, 0); c2 = cookieOf(r); });
  r = await call('POST', { a: 'save', ver: 0, state: st }, 'kp=' + c2, ip2); ok('Luis guarda su primer avance', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 1); });
  r = await call('POST', { a: 'me' }, 'other=1; kp=' + c1); ok('leer la sesión de Ana', () => { assert.strictEqual(r.j.name, 'Ana López'); assert.strictEqual(r.j.ver, 1); assert.deepStrictEqual(r.j.state, st); });

  console.log('guardar');
  r = await call('POST', { a: 'save', ver: 1, state: { lvl: 'b1', mem: {} } }, 'kp=' + c1); ok('versión correcta: se guarda y sube la versión', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 2); });
  r = await call('POST', { a: 'save', ver: 1, state: { lvl: 'a1' } }, 'kp=' + c1); ok('versión vieja: se rechaza y devuelve el avance de la nube', () => { assert.strictEqual(r.s, 409); assert.strictEqual(r.j.error, 'stale'); assert.strictEqual(r.j.ver, 2); assert.deepStrictEqual(r.j.state, { lvl: 'b1', mem: {} }); });
  r = await call('POST', { a: 'save', ver: 2, state: { lvl: 'b1', mem: { x: 1 } } }, 'kp=' + c1); ok('con la versión de la nube ya deja guardar', () => assert.strictEqual(r.j.ver, 3));
  r = await call('POST', { a: 'save', ver: 3, state: [1, 2] }, 'kp=' + c1); ok('el avance tiene que ser un objeto', () => assert.strictEqual(r.j.error, 'state'));
  r = await call('POST', { a: 'save', ver: 'x', state: {} }, 'kp=' + c1); ok('versión que no es número', () => assert.strictEqual(r.j.error, 'ver'));
  r = await call('POST', { a: 'save', ver: 3, state: { big: 'a'.repeat(300 * 1024) } }, 'kp=' + c1); ok('avance demasiado grande', () => assert.strictEqual(r.s, 413));
  r = await call('POST', { a: 'save', ver: 1, state: { lvl: 'a1', texto: '« acción »' } }, 'kp=' + c2, ip2); ok('Luis guarda su propio avance', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 2); });
  r = await call('POST', { a: 'me' }, 'kp=' + c1); ok('Ana no ve el avance de Luis', () => assert.strictEqual(r.j.state.lvl, 'b1'));
  r = await call('POST', { a: 'save', ver: 3, state: {} }, 'kp=' + 'f'.repeat(64)); ok('cookie inventada', () => assert.strictEqual(r.s, 401));

  console.log('salir');
  r = await call('POST', { a: 'logout' }, 'kp=' + c1); ok('la cookie se borra', () => { assert.strictEqual(r.s, 200); assert.ok(/Max-Age=0/.test(r.h['set-cookie'])); });
  r = await call('POST', { a: 'me' }, 'kp=' + c1); ok('la sesión ya no vale', () => assert.deepStrictEqual(r.j, { anon: true }));
  r = await call('POST', { a: 'save', ver: 3, state: {} }, 'kp=' + c1); ok('guardar con la sesión cerrada', () => assert.strictEqual(r.s, 401));

  console.log('cambiar el PIN (el propio usuario)');
  r = await call('POST', { a: 'pin', old: '0000', pin: '5678' }, 'kp=' + c2, ip2); ok('con el PIN actual equivocado no deja', () => { assert.strictEqual(r.s, 401); assert.strictEqual(r.j.error, 'bad'); assert.strictEqual(r.j.left, 4); });
  r = await call('POST', { a: 'pin', old: '1234', pin: '12' }, 'kp=' + c2, ip2); ok('el PIN nuevo tiene que ser de 4 números', () => assert.strictEqual(r.j.error, 'pin'));
  r = await call('POST', { a: 'pin', old: '1234', pin: '5678' }, 'kp=' + c2, ip2); ok('con el PIN actual correcto lo cambia', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ok, true); });
  r = await call('POST', { a: 'login', name: 'Luis', pin: '1234' }, null, ip2); ok('el PIN viejo ya no vale', () => assert.strictEqual(r.s, 401));
  r = await call('POST', { a: 'login', name: 'Luis', pin: '5678' }, null, ip2); ok('con el PIN nuevo entra', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 2); assert.deepStrictEqual(r.j.state, { lvl: 'a1', texto: '« acción »' }); c4 = cookieOf(r); });

  console.log('lista de perfiles y administrador');
  r = await call('POST', { a: 'list' }); ok('sin activar la lista pública, no se ve ningún nombre', () => assert.deepStrictEqual(r.j, { profiles: [] }));
  r = await call('POST', Object.assign({ a: 'admin', op: 'list' }, { key: ' otra cosa ' }), null, ip3); ok('clave de administrador equivocada', () => { assert.strictEqual(r.s, 403); assert.strictEqual(r.j.error, 'noadmin'); });
  r = await call('POST', { a: 'admin', op: 'list' }, null, ip2); ok('sin clave', () => assert.strictEqual(r.s, 403));
  r = await call('POST', Object.assign({ a: 'admin', op: 'list' }, KEY), null, ip2);
  ok('con la clave ve todos los perfiles', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.public, false); assert.deepStrictEqual(r.j.profiles.map(p => p.name), ['Ana López', 'Luis', 'Анна-Мaria_2.x']);
    const a = r.j.profiles.find(p => p.name === 'Ana López'), l = r.j.profiles.find(p => p.name === 'Luis'); assert.strictEqual(a.words, 1); assert.strictEqual(l.words, 0); assert.ok(a.at > 0); });
  r = await call('POST', Object.assign({ a: 'admin', op: 'list' }, KEY), null, { origin: 'https://malo.example' }); ok('tampoco el administrador entra desde otro sitio', () => assert.strictEqual(r.s, 403));
  r = await call('POST', Object.assign({ a: 'admin', op: 'public', val: 1 }, KEY), null, ip2); ok('activa la lista pública', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.public, true); });
  r = await call('POST', { a: 'list' }); ok('con la lista pública, al entrar se ven los nombres (y nada más)', () => { assert.strictEqual(r.s, 200); assert.deepStrictEqual(r.j.profiles, ['Ana López', 'Luis', 'Анна-Мaria_2.x']); });
  r = await call('POST', Object.assign({ a: 'admin', op: 'list' }, KEY), null, ip2); ok('el administrador ve que está activada', () => assert.strictEqual(r.j.public, true));
  r = await call('POST', Object.assign({ a: 'admin', op: 'public' }, KEY), null, ip2); ok('la desactiva', () => assert.strictEqual(r.j.public, false));
  r = await call('POST', { a: 'list' }); ok('y vuelve a no verse ningún nombre', () => assert.deepStrictEqual(r.j, { profiles: [] }));
  r = await call('POST', Object.assign({ a: 'admin', op: 'pin', name: 'Luis', pin: '12' }, KEY), null, ip2); ok('renovar con un PIN que no es de 4 números', () => assert.strictEqual(r.j.error, 'pin'));
  r = await call('POST', Object.assign({ a: 'admin', op: 'pin', name: 'Luis', pin: '4321' }, KEY), null, ip2); ok('renueva el PIN de un perfil', () => assert.strictEqual(r.s, 200));
  r = await call('POST', { a: 'login', name: 'luis', pin: '5678' }, null, ip2); ok('el PIN anterior ya no vale', () => assert.strictEqual(r.s, 401));
  r = await call('POST', { a: 'login', name: 'luis', pin: '4321' }, null, ip2); ok('entra con el PIN renovado', () => assert.strictEqual(r.s, 200));
  r = await call('POST', { a: 'me' }, 'kp=' + c4); ok('renovar el PIN no cierra las sesiones abiertas', () => assert.strictEqual(r.j.name, 'Luis'));
  for (const left of [4, 3, 2, 1]) { r = await call('POST', { a: 'login', name: 'Анна-Мaria_2.x', pin: '1111' }, null, ip2); assert.strictEqual(r.j.left, left); }
  r = await call('POST', { a: 'login', name: 'Анна-Мaria_2.x', pin: '9999' }, null, ip2); assert.strictEqual(r.j.error, 'locked');
  ok('un perfil bloqueado por intentos', () => {});
  r = await call('POST', Object.assign({ a: 'admin', op: 'pin', name: 'Анна-Мaria_2.x', pin: '2468' }, KEY), null, ip2); ok('el administrador renueva su PIN', () => assert.strictEqual(r.s, 200));
  r = await call('POST', { a: 'login', name: 'Анна-Мaria_2.x', pin: '2468' }, null, ip2); ok('y puede entrar en seguida, sin esperar el bloqueo', () => assert.strictEqual(r.s, 200));
  r = await call('POST', Object.assign({ a: 'admin', op: 'pin', name: 'Nadie', pin: '4321' }, KEY), null, ip2); ok('renovar el PIN de un perfil que no existe', () => { assert.strictEqual(r.s, 404); assert.strictEqual(r.j.error, 'nofile'); });
  r = await call('POST', Object.assign({ a: 'admin', op: 'nada' }, KEY), null, ip2); ok('operación de administrador desconocida', () => assert.strictEqual(r.j.error, 'action'));
  r = await call('POST', Object.assign({ a: 'admin', op: 'del', name: 'Nobody' }, KEY), null, ip2); ok('borrar un perfil que no existe', () => assert.strictEqual(r.j.error, 'nofile'));
  r = await call('POST', Object.assign({ a: 'admin', op: 'del', name: 'Luis' }, KEY), null, ip2); ok('borra un perfil con su avance', () => assert.strictEqual(r.s, 200));
  r = await call('POST', { a: 'login', name: 'Luis', pin: '4321' }, null, ip2); ok('ya no se puede entrar en ese perfil', () => assert.strictEqual(r.s, 401));
  r = await call('POST', { a: 'me' }, 'kp=' + c4); ok('su sesión abierta deja de valer', () => assert.deepStrictEqual(r.j, { anon: true }));
  r = await call('POST', Object.assign({ a: 'admin', op: 'public', val: 1 }, KEY), null, ip2);
  r = await call('POST', { a: 'list' }); ok('desaparece de la lista', () => assert.deepStrictEqual(r.j.profiles, ['Ana López', 'Анна-Мaria_2.x']));
  r = await call('POST', Object.assign({ a: 'admin', op: 'public' }, KEY), null, ip2);
  for (let i = 0; i < 9; i++) { r = await call('POST', { a: 'admin', op: 'list' }, null, ip3); assert.strictEqual(r.s, 403, 'intento ' + i); }
  r = await call('POST', { a: 'admin', op: 'list' }, null, ip3); ok('tras 10 claves equivocadas desde una conexión, toca esperar', () => { assert.strictEqual(r.s, 429); assert.strictEqual(r.j.error, 'locked'); });
  r = await call('POST', Object.assign({ a: 'admin', op: 'list' }, KEY), null, ip3); ok('aunque luego acierte', () => assert.strictEqual(r.s, 429));

  console.log('límites por conexión');
  for (let i = 0; i < 30; i++) { r = await call('POST', { a: 'create', name: 'Amigo ' + i, pin: '1234' }, null, { 'x-forwarded-for': '7.7.7.7' }); assert.strictEqual(r.s, 200, 'creación ' + i); }
  r = await call('POST', { a: 'create', name: 'Amigo 99', pin: '1234' }, null, { 'x-forwarded-for': '7.7.7.7' });
  ok('de una misma conexión no se crean más de 30 perfiles al día', () => { assert.strictEqual(r.s, 429); assert.strictEqual(r.j.error, 'many'); });
  r = await call('POST', { a: 'create', name: 'Amigo 99', pin: '1234' }, null, { 'x-forwarded-for': '6.6.6.6' }); ok('desde otra conexión sí', () => assert.strictEqual(r.s, 200));
  r = await call('POST', { a: 'create', name: 'Uno Más', pin: '1234' }, null, ip); ok('a Ana su conexión no le cuenta las de los demás', () => assert.strictEqual(r.s, 200));

  console.log('\nTodo correcto: ' + n + ' comprobaciones');
  const rest = require('child_process').spawnSync(process.execPath, [path.join(__dirname, 'apitest-rest.js')], { stdio: 'inherit' });
  process.exit(rest.status === 0 ? 0 : 1);
})().catch(e => { console.error('FALLO: ' + (e && e.stack || e)); process.exit(1); });
