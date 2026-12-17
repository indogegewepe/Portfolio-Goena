import type { H3Event } from 'h3'
import { articles, projects } from '../../app/data/site'
import { serviceGroups } from '../../app/data/services'
import { ContentConfigError, firestoreClient, mediaType } from '../lib/cloud'

type Group = typeof serviceGroups[number]
type Kind = 'projects' | 'articles' | 'services'
let db: ReturnType<typeof firestoreClient> | undefined

async function published<T>(collection: string) {
  db ??= firestoreClient(useRuntimeConfig().firebase)
  const snapshot = await db.collection(collection).where('status', '==', 'published').get()
  return snapshot.docs.map((doc) => {
    const data = doc.data()
    return { ...data, order: Number(data.order), id: doc.id } as T & { order: number, id: string }
  }).sort((a, b) => a.order - b.order || a.id.localeCompare(b.id))
}

async function entries<T extends typeof articles[number] | typeof projects[number]>(kind: 'projects' | 'articles') {
  const docs = await published<T>(kind)
  return docs.map((doc) => {
    const { title, summary, sections, image, id: slug } = doc
    const src = image?.src
    if (!title || !Array.isArray(sections) || (image && (!src?.startsWith('/media/' + kind + '/' + slug + '/') || !mediaType(src.slice(7))))) {
      throw new ContentConfigError('Invalid published title, sections or media path')
    }
    const details = kind === 'articles'
      ? ['author', 'date', 'category']
      : ['role', 'roleDescription', 'roleLabel', 'attribution', 'source', 'url']
    const extra = Object.fromEntries(details.filter(key => key in doc).map(key => [key, doc[key as keyof T]]))
    return { slug, title, summary, sections, ...(image && { image }), ...extra } as T
  })
}

function cached<T>(kind: Kind, maxAge: number, local: T[], query: () => Promise<T[]>) {
  const read = defineCachedFunction(query, { name: 'published-' + kind, maxAge, swr: false })
  return async () => {
    const config = useRuntimeConfig()
    const source = config.contentSource.trim()
    if (source === 'local') return local
    try {
      if (source !== 'firestore') throw new ContentConfigError('Invalid NUXT_CONTENT_SOURCE')
      return await read()
    } catch (error) {
      const code = error instanceof Error && 'code' in error ? error.code : undefined
      console.error('Cannot load ' + kind, {
        branch: process.env.VERCEL_GIT_COMMIT_REF,
        mode: ['key', 'vercel', 'adc'].find(mode => mode === config.firebase.authMode.trim()),
        reason: error instanceof ContentConfigError ? error.message : error instanceof Error ? error.name : 'Error',
        code: typeof code === 'number' || (typeof code === 'string' && /^[A-Z_0-9]{1,48}$/.test(code)) ? code : undefined
      })
      throw createError({ statusCode: 503, statusMessage: 'Content temporarily unavailable' })
    }
  }
}

export const getProjects = cached('projects', 3600, projects, () => entries<typeof projects[number]>('projects'))
export const getArticles = cached('articles', 900, articles, () => entries<typeof articles[number]>('articles'))
export const getServices = cached('services', 86400, serviceGroups, async () => {
  const [groups, services] = await Promise.all([
    published<Group>('serviceGroups'), published<{ groupId: string, title: string }>('services')
  ])
  return groups.map(({ id, title, description }) => ({
    id, title, description, items: services.filter(s => s.groupId === id).map(s => s.title)
  })).filter(group => group.items.length)
})

export function findEntry<T extends { slug: string }>(event: H3Event, list: T[]) {
  const item = list.find(entry => entry.slug === getRouterParam(event, 'slug'))
  if (!item) throw createError({ statusCode: 404, statusMessage: 'Content not found' })
  return item
}
