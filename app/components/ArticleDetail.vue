<script setup lang="ts">
import type { ArticleContent } from '~/data/site'
import { publishedText, publishedSections } from '~/utils/publishedContent'

const props = defineProps<{ article: ArticleContent }>()
const sections = computed(() => publishedSections(props.article.sections))
</script>

<template>
  <article class="container detail-page article-detail">
    <NuxtLink
      to="/blog"
      class="text-link"
    ><Icon
      name="lucide:arrow-left"
      class="link-icon"
      aria-hidden="true"
    /> Kembali ke Blog</NuxtLink>
    <header class="detail-heading">
      <p
        v-if="publishedText(article.category)"
        class="section-label"
      >
        {{ publishedText(article.category) }}
      </p>
      <h1>{{ publishedText(article.title) }}</h1>
      <p v-if="publishedText(article.summary)">
        {{ publishedText(article.summary) }}
      </p>
      <div
        v-if="publishedText(article.author) || article.date"
        class="article-meta"
      >
        <span v-if="publishedText(article.author)">{{ publishedText(article.author) }}</span><time
          v-if="article.date"
          :datetime="article.date"
        >{{ new Date(article.date).toLocaleDateString('id-ID', { timeZone: 'Asia/Bangkok', dateStyle: 'long' }) }}</time>
      </div>
    </header>
    <img
      v-if="article.image"
      class="detail-cover"
      :src="article.image.src"
      :alt="article.image.alt"
      width="1200"
      height="720"
      fetchpriority="high"
    >
    <div
      v-if="sections.length"
      class="reading-body"
    >
      <section
        v-for="section in sections"
        :key="section.title"
      >
        <h2>{{ section.title }}</h2><p>{{ section.body }}</p>
      </section>
    </div>
    <div class="article-end">
      <p>Terima kasih sudah membaca.</p><NuxtLink
        to="/blog"
        class="text-link"
      ><Icon
        name="lucide:arrow-left"
        class="link-icon"
        aria-hidden="true"
      /> Kembali ke semua artikel</NuxtLink>
    </div>
  </article>
</template>
