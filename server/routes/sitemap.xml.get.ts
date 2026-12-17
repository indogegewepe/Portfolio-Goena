import { publishedText } from '../../app/utils/publishedContent'
import { siteUrl, xmlEscape } from '../../shared/utils/siteSeo'

export default defineEventHandler(async (event) => {
  const [projects, articles] = await Promise.all([getProjects(), getArticles()])
  const config = useRuntimeConfig(event)
  const paths = [
    '/', '/projects', '/blog', '/about', '/contact', '/privacy-policy', '/terms-of-service',
    ...projects.filter(project => publishedText(project.title)).map(project => `/projects/${project.slug}`),
    ...articles.filter(article => publishedText(article.title)).map(article => `/blog/${article.slug}`)
  ]
  const urls = [...new Set(paths)].map(path => `<url><loc>${xmlEscape(siteUrl(config.public.siteUrl, path))}</loc></url>`).join('\n')
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
})
