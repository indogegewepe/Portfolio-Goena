<script setup lang="ts">
import { projects, projectPreview } from '~/data/site'
const route = useRoute()
const preview = route.params.slug === 'pratinjau'
const project = preview ? projectPreview : projects.find(item => item.slug === route.params.slug)
if (!project) throw createError({ statusCode: 404, statusMessage: 'Proyek tidak ditemukan' })
usePageSeo(preview ? 'Pratinjau struktur proyek' : project.title, project.summary, preview)
</script>
<template><div><ProjectDetail :project="project" :preview="preview" /><ContactCta /></div></template>
