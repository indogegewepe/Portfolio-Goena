<script setup lang="ts">
import { articles, articlePreview } from '~/data/site'
const route = useRoute()
const preview = route.params.slug === 'pratinjau'
const article = preview ? articlePreview : articles.find(item => item.slug === route.params.slug)
if (!article) throw createError({ statusCode: 404, statusMessage: 'Artikel tidak ditemukan' })
usePageSeo(preview ? 'Pratinjau format artikel' : article.title, article.summary, preview)
useSeoMeta({ ogType: 'article' })
</script>
<template><ArticleDetail :article="article" :preview="preview" /></template>
