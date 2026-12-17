import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { FieldValue } from '@google-cloud/firestore'
import { GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3'
import { projects, articles } from '../app/data/site'
import { serviceGroups } from '../app/data/services'
import { firestoreClient, mediaType, storageClient } from '../server/lib/cloud'

if (existsSync('.env')) process.loadEnvFile()
const env = process.env
const apply = process.argv.includes('--apply')
if (apply && !env.FIRESTORE_EMULATOR_HOST && existsSync('.env.migration')) process.loadEnvFile('.env.migration')
const projectId = env.NUXT_FIREBASE_PROJECT_ID || ''
const Bucket = env.NUXT_R2_BUCKET_NAME || 'goena-labs'
const hash = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex')
const records = new Map<string, object>()
const images = new Map<string, Buffer>()
function add(path: string, order: number, data: object) {
  if (records.has(path) || !/^[a-zA-Z]+\/[a-z0-9-]+$/.test(path)) throw new Error('Invalid or duplicate: ' + path)
  records.set(path, { ...data, order, status: 'published' })
}

for (const [collection, entries] of Object.entries({ projects, articles })) {
  for (const [order, entry] of entries.entries()) {
    const data = structuredClone(entry)
    if (data.image) {
      const bytes = await readFile(join('public', data.image.src))
      const key = collection + '/' + data.slug + '/' + hash(bytes) + extname(data.image.src).toLowerCase()
      if (!mediaType(key)) throw new Error('Invalid image: ' + key)
      images.set(key, bytes)
      data.image.src = '/media/' + key
    }
    add(collection + '/' + data.slug, order, data)
  }
}
serviceGroups.forEach(({ items, ...group }, order) => {
  add('serviceGroups/' + group.id, order, group)
  items.forEach((title, index) => {
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
    add('services/' + id, index, { groupId: group.id, title })
  })
})
console.log({ documents: records.size, images: images.size, bytes: [...images.values()].reduce((n, b) => n + b.length, 0) })
if (!apply) {
  console.log('Dry run complete. No cloud access.')
} else {
  if (!process.argv.includes('--project=' + projectId) || !process.argv.includes('--bucket=' + Bucket)) {
    throw new Error('Confirm destination with --project=<id> --bucket=<name>')
  }
  const db = firestoreClient({
    authMode: env.FIREBASE_MIGRATION_AUTH_MODE || 'key',
    projectId, clientEmail: env.FIREBASE_MIGRATION_CLIENT_EMAIL || '', privateKey: env.FIREBASE_MIGRATION_PRIVATE_KEY || ''
  })
  const storage = storageClient({
    accountId: env.NUXT_R2_ACCOUNT_ID || '', accessKeyId: env.R2_MIGRATION_ACCESS_KEY_ID || '',
    secretAccessKey: env.R2_MIGRATION_SECRET_ACCESS_KEY || ''
  })
  try {
    const snapshots = await db.getAll(...Array.from(records.keys(), path => db.doc(path)))
    const batch = db.batch()
    let created = 0
    for (const doc of snapshots) {
      const data = records.get(doc.ref.path)!
      if (doc.exists) {
        const existing = doc.data()!
        delete existing.createdAt
        delete existing.updatedAt
        if (!isDeepStrictEqual(existing, data)) throw new Error('Conflicting document: ' + doc.ref.path)
      } else {
        batch.create(doc.ref, { ...data, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() })
        created++
      }
    }
    for (const [Key, bytes] of images) {
      const ContentType = mediaType(Key)!
      const read = () => storage.send(new GetObjectCommand({ Bucket, Key }))
      let object
      try {
        object = await read()
      } catch (error) {
        if (!(error instanceof Error && error.name === 'NoSuchKey')) throw error
        await storage.send(new PutObjectCommand({ Bucket, Key, Body: bytes, ContentType, IfNoneMatch: '*' }))
        object = await read()
      }
      if (!object.Body || hash(await object.Body.transformToByteArray()) !== hash(bytes) || object.ContentType !== ContentType) {
        throw new Error('Image verification failed: ' + Key)
      }
    }
    if (created) await batch.commit()
    console.log({ verifiedImages: images.size, created, unchanged: records.size - created })
  } finally {
    storage.destroy()
    await db.terminate()
  }
}
