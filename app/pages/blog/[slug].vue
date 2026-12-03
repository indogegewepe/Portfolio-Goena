<script setup lang="ts">
import { articles } from '~/data/site'
import { siteUrl, jsonLd } from '#shared/utils/siteSeo'
import { publishedText } from '~/utils/publishedContent'

const route = useRoute()
const article = articles.find(item => item.slug === route.params.slug)
if (!article) throw createError({ statusCode: 404, statusMessage: 'Artikel tidak ditemukan' })
const config = useRuntimeConfig()
const { canonical, image } = usePageSeo(article.title, article.summary, {
  type: 'article', image: article.image, publishedTime: article.date, author: article.author
})
const brandAuthor = article.author?.replace(/\s/g, '').toLowerCase() === 'goenalabs'
useHead(() => ({ script: [{ key: 'article-schema', type: 'application/ld+json', innerHTML: jsonLd({
  '@context': 'https://schema.org', '@type': 'BlogPosting',
  '@id': `${canonical.value}#article`, 'url': canonical.value,
  'headline': publishedText(article.title), 'description': publishedText(article.summary),
  'image': [image], 'inLanguage': 'id-ID',
  'mainEntityOfPage': { '@type': 'WebPage', '@id': canonical.value },
  'datePublished': article.date,
  'author': article.author
    ? {
        '@type': brandAuthor ? 'Organization' : 'Person', 'name': article.author,
        ...(brandAuthor ? { '@id': `${siteUrl(config.public.siteUrl)}#organization`, 'url': siteUrl(config.public.siteUrl, '/about') } : {})
      }
    : undefined,
  'publisher': { '@id': `${siteUrl(config.public.siteUrl)}#organization` }
}) }] }))
</script>

<template>
  <ArticleDetail :article="article" />
</template>
