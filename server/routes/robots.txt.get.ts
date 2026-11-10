import { siteUrl, isSiteIndexable } from '../../shared/utils/siteSeo'

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return isSiteIndexable(config.public.siteIndexable)
    ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl(config.public.siteUrl, '/sitemap.xml')}\n`
    : 'User-agent: *\nDisallow: /\n'
})
