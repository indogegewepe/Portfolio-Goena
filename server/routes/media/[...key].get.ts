import { GetObjectCommand } from '@aws-sdk/client-s3'
import { mediaType, storageClient } from '../../lib/cloud'

let storage: ReturnType<typeof storageClient> | undefined

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const key = getRouterParam(event, 'key') || ''
  const type = mediaType(key)
  const missing = createError({ statusCode: 404, statusMessage: 'Image not found' })
  if (!type || config.contentSource !== 'firestore') throw missing
  const list = key.startsWith('projects/') ? await getProjects() : await getArticles()
  if (!list.some(item => item.image?.src === '/media/' + key)) throw missing
  try {
    storage ??= storageClient(config.r2)
    const result = await storage.send(new GetObjectCommand({ Bucket: config.r2.bucketName, Key: key }))
    if (!result.Body || result.ContentType !== type) throw new Error('Invalid image')
    const data = await result.Body.transformToByteArray()
    setResponseHeaders(event, {
      'Content-Type': type,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'CDN-Cache-Control': 'public, s-maxage=31536000, immutable'
    })
    return Buffer.from(data)
  } catch (error) {
    if (error instanceof Error && error.name === 'NoSuchKey') throw missing
    throw createError({ statusCode: 503, statusMessage: 'Media temporarily unavailable' })
  }
})
