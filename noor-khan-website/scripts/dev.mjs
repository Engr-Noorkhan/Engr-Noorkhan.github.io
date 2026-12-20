#!/usr/bin/env node
// Local preview: builds the site, serves dist/, rebuilds on every change and reloads the browser.
//
//   npm run dev                       → http://localhost:4173/
//   BASE_PATH=/my-repo/ npm run dev   → http://localhost:4173/my-repo/   (to rehearse a project-repo deployment)
//
// Unknown URLs get dist/404.html with status 404, exactly like GitHub Pages.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from './build.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const PORT = Number(process.env.PORT || 4173);
let base = process.env.BASE_PATH || '/';
if (!base.startsWith('/')) base = '/' + base;
if (!base.endsWith('/')) base += '/';

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
};
const clients = new Set();
const RELOAD = `<script>new EventSource('${base}__reload').onmessage=()=>location.reload()</script>`;

function send(res, status, file) {
  const ext = path.extname(file).toLowerCase();
  let body = fs.readFileSync(file);
  if (ext === '.html') body = Buffer.from(body.toString('utf8').replace('</body>', RELOAD + '</body>'));
  res.writeHead(status, { 'content-type': MIME[ext] || 'application/octet-stream', 'cache-control': 'no-store' });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === base + '__reload') {
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive' });
    res.write('\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }
  const notFound = () => send(res, 404, path.join(DIST, '404.html'));
  if (!url.pathname.startsWith(base)) return notFound();
  let rel = decodeURIComponent(url.pathname.slice(base.length));
  let file = path.join(DIST, rel);
  if (!file.startsWith(DIST)) return notFound();
  try {
    if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    send(res, 200, file);
  } catch {
    notFound();
  }
});

let timer;
async function rebuild() {
  try {
    await build({ quiet: true });
    console.log(new Date().toLocaleTimeString() + '  rebuilt');
    clients.forEach((c) => c.write('data: reload\n\n'));
  } catch (e) {
    console.error('\nBuild error:\n' + (e.message || e));
  }
}

process.env.BASE_PATH = base;
await rebuild();
for (const dir of ['content', 'src', 'public']) {
  try {
    fs.watch(path.join(ROOT, dir), { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(rebuild, 200);
    });
  } catch {
    console.warn(`(file watching for ${dir}/ is not supported on this system; restart the command after edits)`);
  }
}
server.listen(PORT, () => console.log(`\nPreview: http://localhost:${PORT}${base}\nEdit files in content/ and the page reloads. Ctrl+C to stop.`));
