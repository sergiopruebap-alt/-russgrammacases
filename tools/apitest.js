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
  let r, c1, c2, c4, c5, c6, c7;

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
  r = await call('POST', { a: 'save', ver: 0, state: { lvl: 'a1' } }, 'kp=' + c2, ip2); ok('Luis guarda su primer avance', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 1); });
  r = await call('POST', { a: 'me' }, 'other=1; kp=' + c1); ok('leer la sesión de Ana', () => { assert.strictEqual(r.j.name, 'Ana López'); assert.strictEqual(r.j.ver, 1); assert.deepStrictEqual(r.j.state, st); });

  console.log('guardar');
  const W = (b, t) => ({ b, d: t + 864e5, n: 1, x: 0, r: 0, s: 0, t }), memOf = r => Object.keys(r.j.state.mem).sort();
  const anaFull = { lvl: 'b1', mem: { 'a.b': W(3, 1300), 'c.d': W(1, 1400) } };
  r = await call('POST', { a: 'save', ver: 1, state: { lvl: 'b1', mem: {} } }, 'kp=' + c1);
  ok('un dispositivo con una versión vieja ya no se rechaza: su avance se combina con el de la nube', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 2); assert.strictEqual(r.j.merged, 1); assert.deepStrictEqual(memOf(r), ['a.b']); assert.strictEqual(r.j.state.lvl, 'b1'); });
  r = await call('POST', { a: 'save', ver: 1, state: { lvl: 'a1', mem: { 'a.b': W(3, 1300), 'c.d': W(1, 1400) } } }, 'kp=' + c1); assert.strictEqual(r.j.ver, 3); assert.strictEqual(r.j.merged, undefined);
  r = await call('POST', { a: 'me' }, 'kp=' + c1);
  ok('lo de cada lado se suma, de cada palabra gana la más reciente y los ajustes son del dispositivo que guarda', () => { assert.deepStrictEqual(memOf(r), ['a.b', 'c.d']); assert.strictEqual(r.j.state.mem['a.b'].b, 3); assert.strictEqual(r.j.state.lvl, 'a1'); assert.strictEqual(r.j.state.texto, st.texto); });
  r = await call('POST', { a: 'save', ver: 3, state: anaFull }, 'kp=' + c1);
  ok('cuando el dispositivo ya lo tiene todo, la nube no le devuelve nada', () => { assert.strictEqual(r.j.ver, 4); assert.strictEqual(r.j.merged, undefined); assert.strictEqual(r.j.state, undefined); });
  r = await call('POST', { a: 'save', ver: 4, state: { lvl: 'b1', mem: Object.assign({ x: 1 }, anaFull.mem) } }, 'kp=' + c1);
  ok('las entradas que no son palabras no cuentan', () => { assert.strictEqual(r.j.ver, 5); assert.strictEqual(r.j.merged, undefined); });
  r = await call('POST', { a: 'save', ver: 5, state: [1, 2] }, 'kp=' + c1); ok('el avance tiene que ser un objeto', () => assert.strictEqual(r.j.error, 'state'));
  r = await call('POST', { a: 'save', ver: 'x', state: {} }, 'kp=' + c1); ok('versión que no es número', () => assert.strictEqual(r.j.error, 'ver'));
  r = await call('POST', { a: 'save', ver: 5, state: { big: 'a'.repeat(300 * 1024) } }, 'kp=' + c1); ok('avance demasiado grande', () => assert.strictEqual(r.s, 413));
  r = await call('POST', { a: 'save', ver: 1, state: { lvl: 'a1', texto: '« acción »' } }, 'kp=' + c2, ip2); ok('Luis guarda su propio avance', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 2); });
  r = await call('POST', { a: 'me' }, 'kp=' + c1); ok('Ana no ve el avance de Luis', () => assert.strictEqual(r.j.state.lvl, 'b1'));
  r = await call('POST', { a: 'save', ver: 5, state: {} }, 'kp=' + 'f'.repeat(64)); ok('cookie inventada', () => assert.strictEqual(r.s, 401));

  console.log('salir');
  r = await call('POST', { a: 'logout' }, 'kp=' + c1); ok('la cookie se borra', () => { assert.strictEqual(r.s, 200); assert.ok(/Max-Age=0/.test(r.h['set-cookie'])); });
  r = await call('POST', { a: 'me' }, 'kp=' + c1); ok('la sesión ya no vale', () => assert.deepStrictEqual(r.j, { anon: true }));
  r = await call('POST', { a: 'save', ver: 3, state: {} }, 'kp=' + c1); ok('guardar con la sesión cerrada', () => assert.strictEqual(r.s, 401));

  console.log('cambiar el PIN (el propio usuario)');
  r = await call('POST', { a: 'pin', old: '0000', pin: '5678' }, 'kp=' + c2, ip2); ok('con el PIN actual equivocado no deja', () => { assert.strictEqual(r.s, 401); assert.strictEqual(r.j.error, 'bad'); assert.strictEqual(r.j.left, 4); });
  r = await call('POST', { a: 'pin', old: '1234', pin: '12' }, 'kp=' + c2, ip2); ok('el PIN nuevo tiene que ser de 4 números', () => assert.strictEqual(r.j.error, 'pin'));
  r = await call('POST', { a: 'pin', old: '1234', pin: '5678' }, 'kp=' + c2, ip2); ok('con el PIN actual correcto lo cambia', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ok, true); });
  r = await call('POST', { a: 'login', name: 'Luis', pin: '1234' }, null, ip2); ok('el PIN viejo ya no vale', () => assert.strictEqual(r.s, 401));
  r = await call('POST', { a: 'login', name: 'Luis', pin: '5678' }, null, ip2); ok('con el PIN nuevo entra', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 2); assert.strictEqual(r.j.state.lvl, 'a1'); assert.strictEqual(r.j.state.texto, '« acción »'); assert.deepStrictEqual(r.j.state.mem, {}); assert.strictEqual(r.j.state.rst, 0); c4 = cookieOf(r); });

  console.log('lista de perfiles y administrador');
  r = await call('POST', { a: 'list' }); ok('sin activar la lista pública, no se ve ningún nombre', () => assert.deepStrictEqual(r.j, { profiles: [] }));
  r = await call('POST', Object.assign({ a: 'admin', op: 'list' }, { key: ' otra cosa ' }), null, ip3); ok('clave de administrador equivocada', () => { assert.strictEqual(r.s, 403); assert.strictEqual(r.j.error, 'noadmin'); });
  r = await call('POST', { a: 'admin', op: 'list' }, null, ip2); ok('sin clave', () => assert.strictEqual(r.s, 403));
  r = await call('POST', Object.assign({ a: 'admin', op: 'list' }, KEY), null, ip2);
  ok('con la clave ve todos los perfiles', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.public, false); assert.deepStrictEqual(r.j.profiles.map(p => p.name), ['Ana López', 'Luis', 'Анна-Мaria_2.x']);
    const a = r.j.profiles.find(p => p.name === 'Ana López'), l = r.j.profiles.find(p => p.name === 'Luis'); assert.strictEqual(a.words, 2); assert.strictEqual(typeof a.baks, 'number'); assert.strictEqual(l.words, 0); assert.ok(a.at > 0); });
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

  console.log('administrador permanente (el perfil desde el que se entra con la clave)');
  r = await call('POST', Object.assign({ a: 'admin', op: 'pin', name: 'Ana López', pin: '1234' }, KEY), null, ip2); assert.strictEqual(r.s, 200);   /* Ana seguía en espera por las pruebas de PIN: el administrador se la quita */
  r = await call('POST', { a: 'login', name: 'Ana López', pin: '1234' }, null, ip); assert.strictEqual(r.s, 200); assert.strictEqual(r.j.adm, false); c5 = cookieOf(r);
  ok('al entrar, un perfil normal no es administrador', () => {});
  r = await call('POST', { a: 'me' }, 'kp=' + c5); ok('su sesión tampoco lo dice', () => assert.strictEqual(r.j.adm, false));
  r = await call('POST', { a: 'admin', op: 'list' }, 'kp=' + c5, ip); ok('un perfil normal no entra al panel sin clave', () => assert.strictEqual(r.s, 403));
  r = await call('POST', { a: 'admin', op: 'list', claim: 1 }, 'kp=' + c5, ip); ok('ni pidiendo ser administrador sin la clave', () => assert.strictEqual(r.s, 403));
  r = await call('POST', Object.assign({ a: 'admin', op: 'list', claim: 1 }, KEY), null, ip2); ok('con la clave pero sin sesión no se hace administrador ningún perfil', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.adm, false); });
  r = await call('POST', Object.assign({ a: 'admin', op: 'list', claim: 1 }, KEY), 'kp=' + c5, ip);
  ok('con la clave desde su perfil, se hace administrador permanente', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.adm, true); assert.strictEqual(r.j.profiles.find(p => p.name === 'Ana López').adm, true); assert.strictEqual(r.j.profiles.find(p => p.name === 'Анна-Мaria_2.x').adm, false); });
  r = await call('POST', { a: 'me' }, 'kp=' + c5); ok('su sesión ya lo dice', () => assert.strictEqual(r.j.adm, true));
  r = await call('POST', { a: 'admin', op: 'list' }, 'kp=' + c5, ip3); ok('entra al panel con la sesión sola, sin clave (aunque su conexión esté castigada por claves malas)', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.adm, true); });
  r = await call('POST', { a: 'login', name: 'ana lópez', pin: '1234' }, null, ip); ok('y al volver a entrar también consta', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.adm, true); });
  r = await call('POST', { a: 'login', name: 'Анна-Мaria_2.x', pin: '2468' }, null, ip); assert.strictEqual(r.s, 200); c6 = cookieOf(r);
  r = await call('POST', { a: 'admin', op: 'list' }, 'kp=' + c6, ip3); ok('otro perfil sigue sin entrar, aunque la clave ya se haya usado', () => assert.strictEqual(r.s, 429));
  r = await call('POST', Object.assign({ a: 'admin', op: 'noadm', name: 'Nadie' }, KEY), null, ip); ok('quitar el administrador a un perfil que no existe', () => assert.strictEqual(r.j.error, 'nofile'));
  r = await call('POST', Object.assign({ a: 'admin', op: 'noadm', name: 'Анна-Мaria_2.x' }, KEY), null, ip); ok('a uno que no lo era no le pasa nada', () => assert.strictEqual(r.s, 200));
  r = await call('POST', { a: 'admin', op: 'noadm', name: 'Ana López' }, 'kp=' + c5, ip); ok('el propio administrador puede dejar de serlo', () => assert.strictEqual(r.s, 200));
  r = await call('POST', { a: 'me' }, 'kp=' + c5); ok('su sesión ya no es de administrador', () => assert.strictEqual(r.j.adm, false));
  r = await call('POST', { a: 'admin', op: 'list' }, 'kp=' + c5, ip); ok('y vuelve a necesitar la clave', () => assert.strictEqual(r.s, 403));

  console.log('actividad: tiempo de uso, respuestas y mejora');
  const NOW = Date.now(), dk = i => new Date(NOW + i * 864e5).toISOString().slice(0, 10), KEYLIST = Object.assign({ a: 'admin', op: 'list' }, KEY);
  const listed = async n => { const q = await call('POST', KEYLIST, null, ip2); assert.strictEqual(q.s, 200); return q.j.profiles.find(p => p.name === n); };
  r = await call('POST', { a: 'save', ver: 0, state: { lvl: 'a1' }, tm: -5, ans: 'x', hit: true, pg: 'nada', day: '2026-13-45' }, 'kp=' + c6); assert.strictEqual(r.s, 200);
  r = await call('POST', { a: 'save', ver: 1, state: { lvl: 'a1' }, tm: 1e9, ans: 99999, hit: 99999 }, 'kp=' + c6); assert.strictEqual(r.s, 200);
  r = await call('POST', { a: 'save', ver: 'x', state: { lvl: 'a1' }, tm: 30 }, 'kp=' + c6); assert.strictEqual(r.s, 400);
  { const p0 = await listed('Анна-Мaria_2.x'); ok('valores imposibles, demasiado grandes o con la versión vieja no cuentan', () => assert.strictEqual(p0.st, undefined)); }
  r = await call('POST', { a: 'create', name: 'Marta', pin: '1234' }, null, ip); assert.strictEqual(r.s, 200); c7 = cookieOf(r);
  for (let i = -10; i <= 0; i++) { const k = i + 11;
    r = await call('POST', { a: 'save', ver: k - 1, state: st, tm: 60 * k, ans: 20, hit: 5 + k, day: dk(i), pg: { lv: 'a1', L: k, T: 57, S: 2 * k, W: 10 * k, F: 5 * k, TW: 1180 } }, 'kp=' + c7);
    assert.strictEqual(r.s, 200, 'día ' + i); }
  ok('once días de uso: 60 s más cada día, 20 respuestas y aciertos cada vez mejores', () => {});
  { const pm = await listed('Marta'), ms = pm.st;
    ok('el panel ve el tiempo total, las respuestas y los días de práctica', () => { assert.strictEqual(ms.tm, 3960); assert.strictEqual(ms.A, 220); assert.strictEqual(ms.C, 121); assert.strictEqual(ms.dd, 11); assert.ok(ms.seen > 0); assert.strictEqual(pm.words, 1); assert.strictEqual(pm.adm, false); });
    ok('y cómo va el nivel', () => assert.deepStrictEqual(ms.pg, { lv: 'a1', L: 11, T: 57, S: 22, W: 110, F: 55, TW: 1180 }));
    ok('sus últimos 14 días, uno por casilla', () => { assert.strictEqual(ms.days.length, 14); assert.deepStrictEqual(ms.days.map(d => d.t), [0, 0, 0, 60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660]); assert.strictEqual(ms.days[13].k, dk(0)); assert.strictEqual(ms.days[0].k, dk(-13)); });
    ok('su última semana y la anterior', () => { assert.deepStrictEqual(ms.w1, { t: 3360, a: 140, c: 91 }); assert.deepStrictEqual(ms.w2, { t: 600, a: 80, c: 30 }); });
    ok('cuánto mejoró respecto a 7 días antes de su último día', () => assert.deepStrictEqual(ms.dl, { L: 7, S: 14, W: 70, F: 35 })); }
  r = await call('POST', { a: 'save', ver: 11, state: st }, 'kp=' + c7); assert.strictEqual(r.s, 200);
  { const s1 = (await listed('Marta')).st; ok('un guardado sin uso medido no cambia la actividad', () => { assert.strictEqual(s1.tm, 3960); assert.strictEqual(s1.dd, 11); }); }
  r = await call('POST', { a: 'create', name: 'Nico', pin: '1234' }, null, ip); assert.strictEqual(r.s, 200); const c8 = cookieOf(r);
  r = await call('POST', { a: 'save', ver: 0, state: st, tm: 120, ans: 5, hit: 4, pg: { lv: 'b1', L: 1, T: 36, S: 1, W: 9, F: 2, TW: 700 } }, 'kp=' + c8); assert.strictEqual(r.s, 200);
  { const p8 = await listed('Nico'); ok('con un solo día no hay con qué comparar', () => { assert.strictEqual(p8.st.dl, null); assert.deepStrictEqual(p8.st.w1, { t: 120, a: 5, c: 4 }); assert.deepStrictEqual(p8.st.w2, { t: 0, a: 0, c: 0 }); assert.strictEqual(p8.st.dd, 1); assert.strictEqual(p8.st.pg.lv, 'b1'); }); }
  r = await call('POST', { a: 'save', ver: 1, state: st, tm: 10, day: dk(-70) }, 'kp=' + c8); assert.strictEqual(r.s, 200);
  { const p8 = await listed('Nico'); ok('una fecha de hace más de 60 días se cuenta en el día de hoy', () => { assert.strictEqual(p8.st.tm, 130); assert.strictEqual(p8.st.dd, 1); assert.strictEqual(p8.st.days[13].t, 130); }); }
  r = await call('POST', Object.assign({ a: 'admin', op: 'pin', name: 'Marta', pin: '8642' }, KEY), null, ip2); assert.strictEqual(r.s, 200);
  { const s2 = (await listed('Marta')).st; ok('renovar el PIN no toca la actividad', () => assert.strictEqual(s2.tm, 3960)); }
  r = await call('POST', Object.assign({ a: 'admin', op: 'del', name: 'Nico' }, KEY), null, ip2); assert.strictEqual(r.s, 200);
  { const gone = await listed('Nico'); ok('borrar el perfil borra también su actividad', () => assert.strictEqual(gone, undefined)); }

  console.log('dos dispositivos a la vez (combinar sin preguntar)');
  let c9, c10;
  r = await call('POST', { a: 'create', name: 'Eva', pin: '1234' }, null, ip); c9 = cookieOf(r);
  r = await call('POST', { a: 'save', ver: 0, state: { lvl: 'a1', mem: { m1: W(1, 1000), m2: W(1, 1100) } } }, 'kp=' + c9);
  ok('el teléfono guarda dos palabras', () => { assert.strictEqual(r.j.ver, 1); assert.strictEqual(r.j.merged, undefined); });
  r = await call('POST', { a: 'login', name: 'Eva', pin: '1234' }, null, ip); c10 = cookieOf(r);
  ok('el ordenador entra y baja ese avance', () => assert.deepStrictEqual(memOf(r), ['m1', 'm2']));
  r = await call('POST', { a: 'save', ver: 0, state: { lvl: 'a1', mem: { p1: W(2, 2000) } } }, 'kp=' + c10);
  ok('el ordenador guarda con la versión que tenía: se suma sin preguntar y recibe lo del teléfono', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 2); assert.strictEqual(r.j.merged, 1); assert.deepStrictEqual(memOf(r), ['m1', 'm2', 'p1']); });
  r = await call('POST', { a: 'save', ver: 1, state: { lvl: 'a1', mem: { m1: W(2, 3000), m2: W(1, 1100) } } }, 'kp=' + c9);
  ok('el teléfono, sin recargar, guarda y recibe lo del ordenador', () => { assert.strictEqual(r.j.ver, 3); assert.deepStrictEqual(memOf(r), ['m1', 'm2', 'p1']); assert.strictEqual(r.j.state.mem.p1.b, 2); });
  r = await call('POST', { a: 'save', ver: 2, state: { lvl: 'a1', mem: { m1: W(2, 3000), m2: W(1, 1100), p1: W(2, 2000) } } }, 'kp=' + c9);
  ok('una respuesta perdida ya no es un conflicto: el reintento entra bien y sin devolver nada', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 4); assert.strictEqual(r.j.merged, undefined); });
  const RST = Date.now();
  r = await call('POST', { a: 'save', ver: 4, state: { lvl: 'a1', mem: {}, rst: RST } }, 'kp=' + c9);
  ok('reiniciar el progreso en el teléfono vacía también la nube', () => { assert.strictEqual(r.j.ver, 5); assert.strictEqual(r.j.state, undefined); });
  r = await call('POST', { a: 'me' }, 'kp=' + c10); ok('y la nube recuerda la fecha del reinicio', () => { assert.deepStrictEqual(r.j.state.mem, {}); assert.strictEqual(r.j.state.rst, RST); assert.strictEqual(r.j.ver, 5); });
  r = await call('POST', { a: 'save', ver: 2, state: { lvl: 'a1', mem: { p1: W(2, 2000) } } }, 'kp=' + c10);
  ok('el ordenador, que no se enteró, guarda su copia vieja: no resucita nada y se entera', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.ver, 6); assert.strictEqual(r.j.merged, 1); assert.deepStrictEqual(r.j.state.mem, {}); assert.strictEqual(r.j.state.rst, RST); });
  r = await call('POST', { a: 'save', ver: 6, state: { lvl: 'a1', mem: { n1: W(1, RST + 5000) }, rst: RST } }, 'kp=' + c10); assert.strictEqual(r.j.ver, 7);
  r = await call('POST', { a: 'me' }, 'kp=' + c10); ok('lo practicado después del reinicio sí cuenta', () => assert.deepStrictEqual(memOf(r), ['n1']));
  r = await call('POST', { a: 'save', ver: 7, state: { lvl: 'a1', mem: { n1: W(1, RST + 5000) }, rst: RST } }, 'kp=' + c10);
  ok('y volver a mandar la misma fecha de reinicio no borra lo de después', () => { assert.strictEqual(r.j.ver, 8); assert.strictEqual(r.j.merged, undefined); });

  console.log('historiales de resultados de dos dispositivos');
  let c11, c12; const E = (t, c, f) => ({ c, f, t });
  r = await call('POST', { a: 'create', name: 'Iván', pin: '1234' }, null, ip); c11 = cookieOf(r);
  r = await call('POST', { a: 'save', ver: 0, state: { lvl: 'a1', mem: { q1: W(1, 1000) }, rec: { 'a1.0': [E(1000, 1, 1)] } } }, 'kp=' + c11); assert.strictEqual(r.j.ver, 1);
  r = await call('POST', { a: 'login', name: 'Iván', pin: '1234' }, null, ip); c12 = cookieOf(r);
  /* cada uno practica por su lado y guarda con la versión que tenía */
  r = await call('POST', { a: 'save', ver: 1, state: { lvl: 'a1', mem: { q1: W(2, 2000) }, rec: { 'a1.0': [E(1000, 1, 1), E(2000, 0, 0)] } } }, 'kp=' + c12); assert.strictEqual(r.j.ver, 2);
  r = await call('POST', { a: 'save', ver: 1, state: { lvl: 'a1', mem: { q2: W(1, 1500) }, rec: { 'a1.0': [E(1000, 1, 1), E(1500, 1, 0)] } } }, 'kp=' + c11);
  ok('los resultados de los dos se juntan, sin repetir el que compartían y en orden', () => { assert.strictEqual(r.j.ver, 3); assert.strictEqual(r.j.merged, 1); assert.deepStrictEqual(r.j.state.rec['a1.0'], [E(1000, 1, 1), E(1500, 1, 0), E(2000, 0, 0)]); assert.deepStrictEqual(memOf(r), ['q1', 'q2']); });
  r = await call('POST', { a: 'save', ver: 3, state: { lvl: 'a1', mem: { q1: W(2, 2000), q2: W(1, 1500) }, rec: { 'a1.0': [E(1000, 1, 1), E(1500, 1, 0), E(2000, 0, 0)] } } }, 'kp=' + c11);
  ok('quien ya lo tiene todo no recibe nada (no se le marca pendiente por combines)', () => { assert.strictEqual(r.j.ver, 4); assert.strictEqual(r.j.merged, undefined); });
  r = await call('POST', { a: 'save', ver: 2, state: { lvl: 'a1', mem: { q1: W(2, 2000) }, rec: { 'a1.0': [E(1000, 1, 1), E(2000, 0, 0)] }, log: [E(2000, 0, 0)] } }, 'kp=' + c12);
  ok('el que va con retraso recibe la lista entera de cada lección y la del registro', () => { assert.strictEqual(r.j.ver, 5); assert.strictEqual(r.j.merged, 1); assert.deepStrictEqual(r.j.state.rec['a1.0'], [E(1000, 1, 1), E(1500, 1, 0), E(2000, 0, 0)]); assert.deepStrictEqual(r.j.state.log, [E(2000, 0, 0)]); });
  r = await call('POST', { a: 'save', ver: 5, state: { lvl: 'a1', mem: { q1: W(2, 2000), q2: W(1, 1500) }, rec: { 'a1.0': [E(1500, 1, 0), E(2000, 0, 0), E(1000, 1, 1)] }, log: [E(2000, 0, 0)] } }, 'kp=' + c12);
  ok('las mismas entradas en otro orden no son un cambio', () => { assert.strictEqual(r.j.ver, 6); assert.strictEqual(r.j.merged, undefined); });

  console.log('copias de seguridad y restaurar');
  const AD = op => Object.assign({ a: 'admin', op }, KEY), dayKey = new Date().toISOString().slice(0, 10).replace(/-/g, ''), { store } = await import(pathToFileURL(path.join(__dirname, '..', 'deploy', 'lib', 'store.js')).href);
  r = await call('POST', { a: 'admin', op: 'backups', name: 'Eva' }, null, ip2); ok('las copias solo las ve el administrador', () => assert.strictEqual(r.s, 403));
  r = await call('POST', Object.assign(AD('backups'), { name: 'Eva' }), null, ip2);
  ok('hay una copia del día (la de antes del primer guardado), aunque se haya guardado muchas veces', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.days.length, 1); assert.strictEqual(r.j.days[0].k, dayKey); assert.strictEqual(r.j.days[0].words, 2); });
  r = await call('POST', AD('list'), null, ip2); ok('la lista del panel dice cuántas copias tiene cada perfil', () => assert.strictEqual(r.j.profiles.find(p => p.name === 'Eva').baks, 1));
  r = await call('POST', Object.assign(AD('restore'), { name: 'Eva', k: dayKey }), null, ip2);
  ok('restaurar suma la copia a lo que hay (no quita nada)', () => { assert.strictEqual(r.s, 200); assert.strictEqual(r.j.words, 3); });
  r = await call('POST', { a: 'me' }, 'kp=' + c10); ok('el avance restaurado tiene las palabras de antes y las de ahora', () => assert.deepStrictEqual(memOf(r), ['m1', 'm2', 'n1']));
  r = await call('POST', Object.assign(AD('backups'), { name: 'Eva' }), null, ip2); ok('antes de restaurar también se guardó el avance que había', () => { assert.strictEqual(r.j.days.length, 2); assert.ok(r.j.days.some(d => d.k[0] === 'r' && d.words === 1)); });
  r = await call('POST', { a: 'save', ver: 7, state: { lvl: 'a1', mem: {}, rst: RST } }, 'kp=' + c9);
  ok('el dispositivo que reinició no vuelve a borrar lo restaurado', () => { assert.strictEqual(r.j.ver, 10); assert.strictEqual(r.j.merged, 1); assert.deepStrictEqual(memOf(r), ['m1', 'm2', 'n1']); assert.strictEqual(r.j.state.rst, 0); });
  r = await call('POST', { a: 'save', ver: 10, state: { lvl: 'a1', mem: {}, rst: RST + 60000 } }, 'kp=' + c9); assert.strictEqual(r.j.ver, 11);
  r = await call('POST', { a: 'me' }, 'kp=' + c9); ok('pero un reinicio nuevo sí se aplica', () => assert.deepStrictEqual(r.j.state.mem, {}));
  r = await call('POST', Object.assign(AD('restore'), { name: 'Eva', k: 'nada' }), null, ip2); ok('restaurar una copia que ya caducó', () => { assert.strictEqual(r.s, 404); assert.strictEqual(r.j.error, 'gone'); });
  r = await call('POST', Object.assign(AD('restore'), { name: 'Eva', k: 'x y; drop' }), null, ip2); ok('la clave de la copia tiene que ser válida', () => assert.strictEqual(r.s, 400));
  r = await call('POST', Object.assign(AD('backups'), { name: 'Nadie' }), null, ip2); ok('las copias de un perfil que no existe', () => assert.strictEqual(r.s, 404));
  r = await call('POST', { a: 'create', name: 'Temp', pin: '1234' }, null, ip); const cT = cookieOf(r);
  r = await call('POST', { a: 'save', ver: 0, state: { lvl: 'a1', mem: { t1: W(1, 1000) } } }, 'kp=' + cT); assert.strictEqual(r.j.ver, 1);
  r = await call('POST', { a: 'save', ver: 1, state: { lvl: 'a1', mem: { t1: W(2, 2000) } } }, 'kp=' + cT); assert.strictEqual(r.j.ver, 2);
  assert.ok(await store.get('h:temp:' + dayKey), 'debería haber una copia de Temp');
  r = await call('POST', Object.assign(AD('del'), { name: 'Temp' }), null, ip2); assert.strictEqual(r.s, 200);
  r = await call('POST', Object.assign(AD('backups'), { name: 'Temp' }), null, ip2);
  ok('borrar un perfil borra también sus copias', () => { assert.strictEqual(r.s, 404); return store.get('h:temp:' + dayKey).then(v => assert.strictEqual(v, null)); });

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
