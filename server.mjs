import { createServer } from 'node:http';
import { readFileSync, writeFileSync, statSync, mkdirSync } from 'node:fs';
import { resolve, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)));
const port = Number(process.env.PORT || 3000);

// Zarejestruj wynik wdrożenia w katalogu web (jak robił to domyślny start),
// ale NIE wstrzykuj skryptu live-reload — to on powodował samoodświeżanie strony.
if (process.env.OPENCODE_WEB_DIR) {
  try {
    mkdirSync(process.env.OPENCODE_WEB_DIR, { recursive: true });
    writeFileSync(
      join(process.env.OPENCODE_WEB_DIR, 'deployment-output.json'),
      JSON.stringify({ project: root, directory: root })
    );
  } catch { /* brak katalogu web — gra działa dalej */ }
}

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

const server = createServer((req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/__omgithub/live') { res.writeHead(404); res.end(); return; }
    const path = resolve(root, '.' + decodeURIComponent(url.pathname));
    if (path !== root && !path.startsWith(root + '/')) { res.writeHead(403); res.end(); return; }
    const file = statSync(path).isDirectory() ? join(path, 'index.html') : path;
    res.setHeader('Content-Type', mime[extname(file)] || 'application/octet-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.end(readFileSync(file));
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});
server.listen(port, '0.0.0.0', () => console.log(`Quizora działa na http://0.0.0.0:${port}`));
