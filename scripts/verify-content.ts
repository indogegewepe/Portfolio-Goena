import assert from 'node:assert/strict'
import { spawn, execFile } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { promisify } from 'node:util'
import { setTimeout as wait } from 'node:timers/promises'
import { articles, projects } from '../app/data/site'
import { serviceGroups } from '../app/data/services'
import { firestoreClient } from '../server/lib/cloud'

// Exercise the SDK locally. Never use a real bucket or a non-demo project.
const projectId = 'demo-goena'
Object.assign(process.env, {
  FIRESTORE_EMULATOR_HOST: '127.0.0.1:8787', NUXT_FIREBASE_PROJECT_ID: projectId,
  NUXT_R2_BUCKET_NAME: 'test-content', NUXT_CONTENT_SOURCE: 'firestore',
  HOST: '127.0.0.1', PORT: '3197'
})
const objects = new Map<string, { bytes: Buffer, type: string }>()
const mock = createServer(async (req, res) => {
  const key = req.url!.split('?')[0]!
  if (req.method === 'PUT') {
    const chunks: Buffer[] = []
    for await (const chunk of req) chunks.push(chunk)
    objects.set(key, { bytes: Buffer.concat(chunks), type: req.headers['content-type']! })
    res.end()
    return
  }
  const obj = objects.get(key)
  if (!obj) {
    res.writeHead(404, { 'Content-Type': 'application/xml' })
    res.end('<Error><Code>NoSuchKey</Code></Error>')
    return
  }
  res.writeHead(200, { 'Content-Type': obj.type })
  res.end(obj.bytes)
})
await new Promise<void>(resolve => mock.listen(9198, '127.0.0.1', resolve))
const db = firestoreClient({ projectId, clientEmail: '', privateKey: '' })
const url = 'http://127.0.0.1:3197'
const get = (path: string) => fetch(url + path)
const app = spawn(process.execPath, ['.output/server/index.mjs'], { stdio: 'inherit' })
try {
  const migrate = () => promisify(execFile)(process.execPath, ['--import', 'tsx', 'scripts/migrate-content.ts', '--apply', '--project=demo-goena', '--bucket=test-content'])
  console.log((await migrate()).stdout)
  const repeat = await migrate()
  assert.match(repeat.stdout, /created: 0, unchanged: 33/)
  assert.equal(objects.size, 20)
  await db.doc('articles/hidden-test').set({ status: 'draft', title: 'hidden-test' })
  assert.equal((await get('/api/articles/hidden-test')).status, 404)
  assert.equal((await get('/blog/hidden-test')).status, 404)
  assert.equal((await get('/media/projects/test/' + '0'.repeat(64) + '.png')).status, 404)
  assert.deepEqual(await (await get('/api/services')).json(), serviceGroups)
  const sitemap = await (await get('/sitemap.xml')).text()
  assert.ok(!sitemap.includes('hidden-test'))
  for (const [name, source] of Object.entries({ projects, articles })) {
    const entries = await (await get('/api/' + name)).json()
    assert.deepEqual(entries.map((e: { slug: string }) => e.slug), source.map(e => e.slug))
    for (const entry of source) {
      const data = await (await get('/api/' + name + '/' + entry.slug)).json()
      const path = '/' + (name === 'articles' ? 'blog' : name) + '/' + entry.slug
      assert.ok(sitemap.includes(path + '</loc>'))
      const html = await (await get(path)).text()
      assert.ok(html.includes(data.image.src) && html.includes('og:image'), path)
      const image = await get(data.image.src)
      assert.equal(image.status, 200)
      assert.match(image.headers.get('cache-control') || '', /immutable/)
      const local = await readFile('public' + entry.image!.src)
      assert.ok(local.equals(Buffer.from(await image.arrayBuffer())), path)
      data.image.src = entry.image!.src
      assert.deepEqual(data, entry)
    }
  }
  console.log('PASS: repeated migration, draft, sitemap, SSR, services, details and media')
  if (process.argv.includes('--serve')) await wait(600000)
} finally {
  app.kill()
  mock.close()
  await db.terminate()
}
