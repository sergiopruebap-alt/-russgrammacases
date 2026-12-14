// Servidor de pruebas con DOS «dispositivos»: el mismo servidor de la versión publicada (base de datos en
// memoria) y, al lado, la misma página servida desde otro puerto. Cada puerto es otro origen, así que cada
// pestaña tiene su propio localStorage como un teléfono y un ordenador de verdad, pero las dos hablan con la
// misma base de datos. Un tercer puerto sirve una página ANTIGUA (para probar que la versión vieja de la app
// no rompe con el servidor nuevo).
// Uso: node tools/devtwo.js [puerto principal] [página antigua.html]
const http = require('http'), fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const root = path.join(__dirname, '..', 'deploy'), port = +(process.argv[2] || 8766), oldPage = process.argv[3] ? path.resolve(process.argv[3]) : '';
process.env.KALINKA_LOCAL = '1';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8' };
const noStore = { 'Cache-Control': 'no-store' };
(async () => {
  const { handle } = await import(pathToFileURL(path.join(root, 'lib', 'core.js')).href);
  /* el principal: página + función de perfiles */
  http.createServer(async (req, res) => {
    const u = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
    try {
      if (u.pathname.startsWith('/api/')) {
        const chunks = []; for await (const c of req) chunks.push(c);
        const headers = new Headers();
        ['content-type', 'cookie', 'origin'].forEach(k => { if (req.headers[k]) headers.set(k, req.headers[k]); });
        headers.set('x-forwarded-for', '9.9.9.1');
        if (req.headers.host) headers.set('x-forwarded-host', req.headers.host);
        const out = await handle(new Request(u.href, { method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks) }));
        const h = {}; out.headers.forEach((v, k) => { h[k] = v; });
        res.writeHead(out.status, h); res.end(Buffer.from(await out.arrayBuffer())); return;
      }
      const rel = u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname).replace(/^\/+/, '');
      const f = path.join(root, rel);
      if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
      fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end('no encontrado'); } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', ...noStore }); res.end(d); });
    } catch (e) { res.writeHead(500); res.end(String((e && e.stack) || e)); }
  }).listen(port, '127.0.0.1', () => console.log('dispositivo 1 en http://localhost:' + port + '/'));
  /* los otros: misma página (o una antigua) y la función de perfiles, pasando por el principal */
  const side = (p, page, ip, nombre) => http.createServer(async (req, res) => {
    const u = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
    try {
      if (u.pathname.startsWith('/api/')) {
        const chunks = []; for await (const c of req) chunks.push(c);
        const up = http.request({ host: '127.0.0.1', port, method: req.method, path: req.url, headers: { 'content-type': req.headers['content-type'] || 'application/json', cookie: req.headers.cookie || '', 'x-forwarded-for': ip, 'x-forwarded-host': req.headers.host || '' } }, r => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
        up.on('error', e => { res.writeHead(502); res.end(String(e)); });
        up.end(Buffer.concat(chunks)); return;
      }
      if (page) { fs.readFile(page, (e, d) => { if (e) { res.writeHead(500); return res.end(String(e)); } res.writeHead(200, { 'Content-Type': types['.html'], ...noStore }); res.end(d); }); return; }
      const rel = u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname).replace(/^\/+/, '');
      const f = path.join(root, rel);
      if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
      fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end('no encontrado'); } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', ...noStore }); res.end(d); });
    } catch (e) { res.writeHead(500); res.end(String((e && e.stack) || e)); }
  }).listen(p, '127.0.0.1', () => console.log(nombre + ' en http://localhost:' + p + '/'));
  side(port + 1, '', '9.9.9.2', 'dispositivo 2');
  if (oldPage) side(port + 2, oldPage, '9.9.9.3', 'app antigua');
})();
