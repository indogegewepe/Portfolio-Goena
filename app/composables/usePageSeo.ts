import { siteUrl, isSiteIndexable } from '#shared/utils/siteSeo'
import { publishedText } from '~/utils/publishedContent'

interface PageSeoOptions {
  type?: 'website' | 'article'
  image?: { src: string, alt: string }
  publishedTime?: string
  author?: string
}

export function usePageSeo(title: string, description: string, options: PageSeoOptions = {}) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const cleanTitle = publishedText(title)
  const cleanDescription = publishedText(description)
  const fullTitle = `${cleanTitle} | Goena Labs`
  const canonical = computed(() => siteUrl(config.public.siteUrl, route.path.replace(/\/+$/, '') || '/'))
  const image = siteUrl(config.public.siteUrl, options.image?.src || '/og/goena-labs.jpg')
  const imageAlt = options.image?.alt || 'Goena Labs, software development dan product studio'

  useHead(() => ({ link: [{ key: 'canonical', rel: 'canonical', href: canonical.value }] }))
  useSeoMeta({
    title: cleanTitle,
    description: cleanDescription,
    robots: isSiteIndexable(config.public.siteIndexable) ? 'index, follow, max-image-preview:large' : 'noindex, nofollow',
    ogTitle: fullTitle,
    ogDescription: cleanDescription,
    ogType: options.type || 'website',
    ogUrl: () => canonical.value,
    ogImage: image,
    ogImageAlt: imageAlt,
    ogImageWidth: options.image ? undefined : 1200,
    ogImageHeight: options.image ? undefined : 630,
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: cleanDescription,
    twitterImage: image,
    twitterImageAlt: imageAlt,
    articlePublishedTime: options.publishedTime,
    articleAuthor: options.author ? [options.author] : undefined
  })
  return { canonical, image }
}
