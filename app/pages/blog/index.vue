<script setup lang="ts">
import { articles } from '~/data/site'
import { publishedText } from '~/utils/publishedContent'
usePageSeo('Artikel Teknologi & Produk Digital', 'Baca artikel Goena Labs tentang pengembangan software, integrasi AI, digitalisasi UMKM, dan pemanfaatan teknologi untuk kebutuhan bisnis.')
</script>

<template>
  <div>
    <section class="container page-heading"><p class="section-label">Blog</p><h1>Ruang untuk<br>bertukar gagasan.</h1><p>Catatan, sudut pandang, dan pembelajaran seputar teknologi dan produk digital.</p></section>
    <section class="container listing-section" aria-label="Daftar artikel">
      <div v-if="!articles.length" class="large-empty"><h2>Belum ada artikel yang dipublikasikan.</h2><p>Artikel akan ditampilkan di sini setelah kontennya tersedia.</p></div>
      <div v-else class="article-list"><article v-for="article in articles" :key="article.slug"><img v-if="article.image" :src="article.image.src" :alt="article.image.alt" width="800" height="480" loading="lazy"><div class="article-meta"><span v-if="publishedText(article.category)">{{ publishedText(article.category) }}</span><time v-if="article.date" :datetime="article.date">{{ new Date(article.date).toLocaleDateString('id-ID', { timeZone: 'Asia/Bangkok', dateStyle: 'long' }) }}</time></div><h2><NuxtLink :to="`/blog/${article.slug}`">{{ publishedText(article.title) }}</NuxtLink></h2><p v-if="publishedText(article.summary)">{{ publishedText(article.summary) }}</p><NuxtLink :to="`/blog/${article.slug}`" class="text-link">Baca artikel</NuxtLink></article></div>
    </section>
    <ContactCta />
  </div>
</template>
