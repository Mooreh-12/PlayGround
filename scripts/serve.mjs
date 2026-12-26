#!/usr/bin/env node
// Minimal zero-dependency static server for the built KAUCA RUSH bundle.
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';

const root = resolve(process.argv[2] || 'dist');
const port = Number(process.env.PORT || process.argv[3] || 3000);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.map': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
};

if (!existsSync(join(root, 'index.html'))) {
  console.error(`[serve] Missing build output: ${root}/index.html`);
  process.exit(1);
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', ...headers });
  res.end(body);
}

const server = createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    send(res, 405, 'Method Not Allowed', { Allow: 'GET, HEAD' });
    return;
  }
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/healthz') {
      send(res, 200, 'ok');
      return;
    }
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      send(res, 400, 'Bad Request');
      return;
    }
    // Resolve inside the build directory only.
    let file = resolve(root, '.' + normalize(pathname));
    if (file !== root && !file.startsWith(root + sep)) {
      send(res, 403, 'Forbidden');
      return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    // SPA fallback for extension-less paths.
    if (!existsSync(file) && !extname(pathname)) file = join(root, 'index.html');
    if (!existsSync(file) || !statSync(file).isFile()) {
      send(res, 404, 'Not Found');
      return;
    }
    const stat = statSync(file);
    const ext = extname(file).toLowerCase();
    const hashed = file.startsWith(join(root, 'assets') + sep);
    const headers = {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': hashed ? 'public, max-age=31536000, immutable' : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    };
    if (req.method === 'HEAD') {
      res.writeHead(200, headers);
      res.end();
      return;
    }
    res.writeHead(200, headers);
    const stream = createReadStream(file);
    stream.on('error', () => {
      if (!res.headersSent) send(res, 500, 'Internal Server Error');
      else res.destroy();
    });
    stream.pipe(res);
  } catch (error) {
    console.error('[serve] request failed:', error);
    if (!res.headersSent) send(res, 500, 'Internal Server Error');
    else res.destroy();
  }
});

server.on('error', (error) => {
  console.error('[serve] listen failed:', error.message);
  process.exit(1);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`[serve] KAUCA RUSH running at http://0.0.0.0:${port} (root: ${root})`);
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 1500).unref();
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
