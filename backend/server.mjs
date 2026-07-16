import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, relative, resolve, sep } from 'node:path';

import { route } from './core.mjs';

const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

const sendJson = (response, status, body) => {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(body));
};

const readBody = (request) => new Promise((resolveBody, reject) => {
  let data = '';
  request.setEncoding('utf8');
  request.on('data', (chunk) => {
    data += chunk;
    if (data.length > 64_000) reject(Object.assign(new Error('Тело запроса слишком большое.'), { status: 413 }));
  });
  request.on('end', () => {
    if (!data) return resolveBody({});
    try { resolveBody(JSON.parse(data)); }
    catch { reject(Object.assign(new Error('Ожидался корректный JSON.'), { status: 400 })); }
  });
  request.on('error', reject);
});

export function startServer({ port, staticRoot }) {
  const root = staticRoot ? resolve(staticRoot) : null;

  const server = createServer(async (request, response) => {
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    response.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,OPTIONS');

    if (request.method === 'OPTIONS') {
      response.writeHead(204);
      return response.end();
    }

    const url = new URL(request.url ?? '/', 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      try {
        const body = ['POST', 'PUT'].includes(request.method ?? '') ? await readBody(request) : {};
        const result = await route(request.method ?? 'GET', url, body);
        return sendJson(response, result.status, result.body);
      } catch (error) {
        return sendJson(response, error.status ?? 500, { error: { code: 'bad_request', message: error.message ?? 'Ошибка запроса.' } });
      }
    }

    if (!root) return sendJson(response, 404, { error: { code: 'not_found', message: 'Маршрут не найден.' } });

    const pathname = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
    const requested = resolve(root, `.${pathname}`);
    const insideRoot = requested === root || (!relative(root, requested).startsWith('..') && !relative(root, requested).includes(`..${sep}`));
    const file = insideRoot && existsSync(requested) && statSync(requested).isFile() ? requested : resolve(root, 'index.html');

    response.setHeader('Content-Type', types[extname(file)] ?? 'application/octet-stream');
    response.setHeader('Cache-Control', file.includes('_expo') ? 'public, max-age=31536000, immutable' : 'no-cache');
    createReadStream(file).on('error', () => sendJson(response, 500, { error: { code: 'file_error', message: 'Не удалось прочитать сборку.' } })).pipe(response);
  });

  return server.listen(port, '0.0.0.0', () => console.log(`Love OS: http://localhost:${port}`));
}
