<script setup lang="ts">
import type { ProjectContent } from '~/data/site'
import { publishedText, publishedSections } from '~/utils/publishedContent'
const props = defineProps<{ project: ProjectContent }>()
const sections = computed(() => publishedSections(props.project.sections))
const role = computed(() => publishedText(props.project.role))
</script>

<template>
  <article class="container detail-page">
    <NuxtLink to="/projects" class="text-link">← Kembali ke Projects</NuxtLink>
    <header class="detail-heading">
      <p class="section-label">{{ project.attribution || 'Detail proyek' }}</p>
      <h1>{{ project.title }}</h1>
      <p v-if="publishedText(project.summary)">{{ publishedText(project.summary) }}</p>
    </header>
    <img v-if="project.image" class="detail-cover" :src="project.image.src" :alt="project.image.alt" width="1200" height="720" fetchpriority="high">
    <div class="project-detail-body">
      <aside>
        <template v-if="role">
          <h2>{{ project.roleLabel || 'Peran Goena Labs' }}</h2>
          <p>{{ role }}</p>
        </template>
        <template v-if="project.technology?.length">
          <h2>Teknologi</h2>
          <p>{{ project.technology.join(', ') }}</p>
        </template>
        <a v-if="project.url" :href="project.url" class="text-link" target="_blank" rel="noopener noreferrer">Buka tautan proyek</a>
        <template v-if="project.source">
          <h2 class="project-source-heading">Sumber informasi</h2>
          <a :href="project.source.url" class="text-link" target="_blank" rel="noopener noreferrer">{{ project.source.label }}</a>
        </template>
      </aside>
      <div v-if="sections.length" class="reading-body">
        <section v-for="section in sections" :key="section.title">
          <h2>{{ section.title }}</h2>
          <p>{{ section.body }}</p>
        </section>
      </div>
    </div>
  </article>
</template>
