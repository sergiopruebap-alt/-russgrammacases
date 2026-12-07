// Servidor de pruebas de la versión publicada: sirve deploy/ y monta la función de perfiles con la base de
// datos en memoria (se pierde al apagar). Uso: node tools/devsite.js [puerto]
const http = require('http'), fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const root = path.join(__dirname, '..', 'deploy'), port = +(process.argv[2] || 8766);
process.env.KALINKA_LOCAL = '1';          // sin variables de Upstash: se guarda en memoria
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8' };
(async () => {
  const { handle } = await import(pathToFileURL(path.join(root, 'lib', 'core.js')).href);
  http.createServer(async (req, res) => {
    const u = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
    try {
      if (u.pathname.startsWith('/api/')) {
        const chunks = []; for await (const c of req) chunks.push(c);
        const headers = new Headers();
        ['content-type', 'cookie', 'origin', 'x-forwarded-for'].forEach(k => { if (req.headers[k]) headers.set(k, req.headers[k]); });
        if (req.headers.host) headers.set('x-forwarded-host', req.headers.host);
        const out = await handle(new Request(u.href, { method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks) }));
        const h = {}; out.headers.forEach((v, k) => { h[k] = v; });
        res.writeHead(out.status, h); res.end(Buffer.from(await out.arrayBuffer())); return;
      }
      const rel = u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname).replace(/^\/+/, '');
      const f = path.join(root, rel);
      if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
      fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end('no encontrado'); } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(d); });
    } catch (e) { res.writeHead(500); res.end(String((e && e.stack) || e)); }
  }).listen(port, '127.0.0.1', () => console.log('versión de pruebas en http://127.0.0.1:' + port + '/'));
})();
