<script setup lang="ts">
import type { ArticleContent } from '~/data/site'
import { publishedText } from '~/utils/publishedContent'

withDefaults(defineProps<{ items: Omit<ArticleContent, 'sections' | 'role'>[], headingLevel?: 'h2' | 'h3' }>(), { headingLevel: 'h2' })
const instanceId = useId()
</script>

<template>
  <div class="article-grid">
    <article
      v-for="article in items"
      :key="article.slug"
      class="article-card"
    >
      <NuxtLink
        :to="`/blog/${article.slug}`"
        :aria-labelledby="`${instanceId}-${article.slug}`"
      >
        <div
          v-if="article.image"
          class="article-card-media"
        ><img
          :src="article.image.src"
          :alt="article.image.alt"
          width="800"
          height="480"
          loading="lazy"
        ><span
          class="project-open"
          aria-hidden="true"
        ><Icon
          name="lucide:arrow-up-right"
          class="link-icon"
        /></span></div>
        <div class="article-meta"><span v-if="publishedText(article.category)">{{ publishedText(article.category) }}</span><time
          v-if="article.date"
          :datetime="article.date"
        >{{ new Date(article.date).toLocaleDateString('id-ID', { timeZone: 'Asia/Bangkok', dateStyle: 'long' }) }}</time></div>
        <component
          :is="headingLevel"
          :id="`${instanceId}-${article.slug}`"
        >{{ publishedText(article.title) }}</component>
        <p v-if="publishedText(article.summary)">{{ publishedText(article.summary) }}</p>
        <span class="text-link">Baca artikel <Icon
          name="lucide:arrow-up-right"
          class="link-icon"
          aria-hidden="true"
        /></span>
      </NuxtLink>
    </article>
  </div>
</template>
