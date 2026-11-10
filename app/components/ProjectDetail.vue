<script setup lang="ts">
import type { ProjectContent } from '~/data/site'
defineProps<{ project: ProjectContent, preview?: boolean }>()
</script>

<template>
  <article class="container detail-page">
    <NuxtLink to="/projects" class="text-link">← Kembali ke Projects</NuxtLink>
    <div v-if="preview" class="preview-notice">
      <strong>Pratinjau struktur proyek</strong>
      <p>Seluruh informasi di bawah adalah placeholder. Ini bukan proyek atau hasil kerja Goena Labs.</p>
    </div>
    <header class="detail-heading">
      <p class="section-label">{{ preview ? 'Placeholder proyek' : project.attribution || 'Detail proyek' }}</p>
      <h1>{{ project.title }}</h1>
      <p>{{ project.summary }}</p>
    </header>
    <img v-if="project.image" class="detail-cover" :src="project.image.src" :alt="project.image.alt" width="1200" height="720" fetchpriority="high">
    <PlaceholderVisual v-else label="[Dokumentasi visual proyek]" />
    <div class="project-detail-body">
      <aside>
        <h2>{{ project.roleLabel || 'Peran Goena Labs' }}</h2>
        <p>{{ project.role }}</p>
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
      <div class="reading-body">
        <section v-for="section in project.sections" :key="section.title">
          <h2>{{ section.title }}</h2>
          <p>{{ section.body }}</p>
        </section>
      </div>
    </div>
  </article>
</template>
