import { createServer } from 'node:http'
import { readdirSync, readFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const base = '/opening-atlas-beginner/'
const root = fileURLToPath(new URL('../docs/', import.meta.url))
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.md': 'text/plain; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
}

// Map URLs to a snapshot of static files. Requests never become filesystem paths.
function snapshot(dir, prefix, assets = new Map()) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue
    const path = join(dir, entry.name)
    const url = prefix + encodeURIComponent(entry.name)
    if (entry.isDirectory()) snapshot(path, url + '/', assets)
    const type = types[extname(entry.name)]
    if (entry.isFile() && type) assets.set(url, { type, data: readFileSync(path) })
  }
  return assets
}

export function makePreview() {
  const assets = snapshot(root, base)
  return createServer((request, response) => {
    const path = request.url.split('?')[0]
    if (!['GET', 'HEAD'].includes(request.method)) {
      return response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    }
    if (path === '/' || path === base.slice(0, -1)) {
      return response.writeHead(302, { Location: base }).end()
    }
    const asset = assets.get(path === base ? base + 'index.html' : path)
    if (!asset) return response.writeHead(404).end()
    response.writeHead(200, {
      'Content-Type': asset.type,
      'Cache-Control': 'no-store',
      'Content-Length': asset.data.length,
      'X-Content-Type-Options': 'nosniff'
    })
    response.end(request.method === 'HEAD' ? undefined : asset.data)
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.argv[2] || 4180)
  makePreview().listen(port, '127.0.0.1', function () {
    console.log('Local preview at http://127.0.0.1:' + this.address().port + base)
  })
}
