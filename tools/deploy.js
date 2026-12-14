// Prepara la carpeta que se publica en Vercel (deploy/): construye ahí la app como index.html y comprueba la
// función de perfiles. Uso: node tools/deploy.js <Padeji_Trainer_Completo_v5.html>
const { spawnSync } = require('child_process'), fs = require('fs'), path = require('path');
const [, , v5] = process.argv;
if (!v5) { console.error('uso: node tools/deploy.js <Padeji_Trainer_Completo_v5.html>'); process.exit(2); }
const root = path.join(__dirname, '..');
const run = a => { const r = spawnSync(process.execPath, a, { cwd: root, stdio: 'inherit' }); if (r.status) process.exit(r.status); };
run(['tools/build.js', v5, 'deploy/index.html']);
['api/prof.js', 'lib/core.js', 'lib/store.js', 'lib/merge.js'].forEach(f => run(['--check', path.join('deploy', f)]));
const html = fs.readFileSync(path.join(root, 'deploy', 'index.html'), 'utf8');
['id="profBtn"', 'id="profPop"'].forEach(k => { if (!html.includes(k)) { console.error('FALTA en deploy/index.html: ' + k); process.exit(1); } });
['package.json', 'vercel.json'].forEach(f => { JSON.parse(fs.readFileSync(path.join(root, 'deploy', f), 'utf8')); });
console.log('deploy/ listo: index.html + api/prof.js + lib/ + package.json + vercel.json');
