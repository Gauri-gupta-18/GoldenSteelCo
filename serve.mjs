import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const distDir = resolve(rootDir, 'dist');
const port = Number(process.env.PORT) || 4173;
const host = process.env.HOST || '127.0.0.1';
const watchMode = process.argv.includes('--watch');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
};

function runBuild() {
  return new Promise((resolveBuild, rejectBuild) => {
    execFile(process.execPath, [join(rootDir, 'build.mjs')], { cwd: rootDir }, (err, stdout, stderr) => {
      if (err) {
        console.error('[build] Failed:', stderr || err.message);
        rejectBuild(err);
        return;
      }
      if (stdout.trim()) console.log(stdout.trim());
      console.log('[build] Generated dist/ from build.mjs');
      resolveBuild();
    });
  });
}

function resolveRequestPath(urlPath) {
  const cleanPath = decodeURIComponent((urlPath || '/').split('?')[0]);
  const relativePath = cleanPath === '/' ? 'index.html' : cleanPath.replace(/^\/+/, '');
  const fullPath = resolve(distDir, normalize(relativePath));
  if (fullPath !== distDir && !fullPath.startsWith(distDir + '\\') && !fullPath.startsWith(distDir + '/')) {
    return null;
  }
  return fullPath;
}

if (watchMode) {
  await runBuild();
  let debounceTimer = null;
  watch(join(rootDir, 'build.mjs'), () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      runBuild().catch(() => {});
    }, 100);
  });
}

const server = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let filePath = resolveRequestPath(req.url);
  if (!filePath) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  try {
    const info = await stat(filePath);
    if (info.isDirectory()) {
      filePath = join(filePath, 'index.html');
    }
    const content = await readFile(filePath);
    const contentType = mimeTypes[extname(filePath).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
    res.end(req.method === 'HEAD' ? undefined : content);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
  }
});

server.listen(port, host, () => {
  console.log(`Golden Steel Co. server running at http://${host}:${port}/`);
});
