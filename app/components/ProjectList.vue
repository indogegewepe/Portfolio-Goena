<script setup lang="ts">
import type { ProjectContent } from '~/data/site'
import { publishedText } from '~/utils/publishedContent'

withDefaults(defineProps<{
  items: ProjectContent[]
  headingLevel?: 'h2' | 'h3'
}>(), { headingLevel: 'h2' })
const instanceId = useId()
</script>

<template>
  <div class="project-grid">
    <article v-for="project in items" :key="project.slug" :class="['project-card', { 'project-card--text': !project.image }]">
      <NuxtLink
        :to="`/projects/${project.slug}`"
        class="project-card-link"
        :aria-labelledby="`${instanceId}-${project.slug}-title`"
        :aria-describedby="`${instanceId}-${project.slug}-summary`"
      >
        <div class="project-card-media">
            <div v-if="project.image" class="project-card-front">
              <img :src="project.image.src" :alt="project.image.alt" width="1000" height="700" loading="lazy">
            </div>
            <div class="project-card-info">
              <p :id="`${instanceId}-${project.slug}-summary`" class="project-card-summary">{{ publishedText(project.summary) }}</p>
              <p v-if="project.technology?.length" class="project-card-technology">{{ project.technology.join(' / ') }}</p>
              <span class="project-card-action">Baca detail proyek</span>
            </div>
        </div>
        <div class="project-card-caption">
          <p class="project-card-attribution">{{ project.attribution || 'Proyek' }}</p>
          <component :is="headingLevel" :id="`${instanceId}-${project.slug}-title`">{{ project.title }}</component>
        </div>
      </NuxtLink>
    </article>
  </div>
</template>
