import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { makePreview, base } from '../scripts/preview.mjs'

test('the project subdirectory serves all static files and no repository files', async t => {
  const server = makePreview().listen(0, '127.0.0.1')
  t.after(() => server.close())
  await once(server, 'listening')
  const root = new URL('http://127.0.0.1:' + server.address().port + base)
  const docs = new URL('../docs/', import.meta.url)
  const get = path => fetch(new URL(path, root), { credentials: 'omit', redirect: 'error' })
  const files = readdirSync(docs, { recursive: true, withFileTypes: true })
  for (const file of files.filter(item => item.isFile() && !item.name.startsWith('.'))) {
    const filename = relative(fileURLToPath(docs), join(file.parentPath, file.name)).replaceAll('\\', '/')
    const result = await get(filename)
    assert.equal(result.status, 200, filename)
    if (filename.endsWith('.mjs')) assert.match(result.headers.get('content-type'), /javascript/)
    assert.deepEqual(Buffer.from(await result.arrayBuffer()), readFileSync(new URL(filename, docs)), filename)
  }
  assert.equal(await (await get('#map')).text(), readFileSync(new URL('index.html', docs), 'utf8'))
  for (const file of ['../README.md', 'README.md', '.nojekyll', '../scripts/preview.mjs', '../docs/index.html', '/guide.mjs']) {
    assert.equal((await get(file)).status, 404, file)
  }
})
