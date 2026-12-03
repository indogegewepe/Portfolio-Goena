<script setup lang="ts">
import { projects } from '~/data/site'

const route = useRoute()
const project = projects.find(item => item.slug === route.params.slug)
if (!project) throw createError({ statusCode: 404, statusMessage: 'Proyek tidak ditemukan' })
usePageSeo(project.title, project.summary, { image: project.image })
</script>

<template>
  <div><ProjectDetail :project="project" /><ContactCta /></div>
</template>
