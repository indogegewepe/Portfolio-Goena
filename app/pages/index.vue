<script setup lang="ts">
import { company, projects, articles } from '~/data/site'
import { publishedText } from '~/utils/publishedContent'
usePageSeo('Software Development & Product Studio', 'Goena Labs mengembangkan website, aplikasi, sistem informasi, dan integrasi AI. Kenali pendekatan studio, portofolio proyek, dan peluang kolaborasi.')
</script>

<template>
  <div>
    <section class="container hero">
      <div class="hero-copy">
        <p class="section-label">Teknologi &amp; produk digital</p>
        <h1>{{ publishedText(company.headline) || 'Goena Labs' }}</h1>
        <p class="hero-description">Goena Labs adalah brand di bidang teknologi dan produk digital. <span v-if="publishedText(company.focus)" class="placeholder-inline">{{ publishedText(company.focus) }}</span></p>
        <div class="button-group"><NuxtLink to="/projects" class="button">Lihat Proyek <span aria-hidden="true">↗</span></NuxtLink><NuxtLink to="/contact" class="button button-outline">Hubungi Kami</NuxtLink></div>
      </div>
      <figure v-if="company.heroVisual?.src" class="hero-visual"><img class="hero-visual-image" :src="company.heroVisual.src" :alt="company.heroVisual.alt" :width="company.heroVisual.width" :height="company.heroVisual.height" fetchpriority="high" decoding="async"></figure>
    </section>
    <section v-if="publishedText(company.description)" class="intro-section container" aria-labelledby="intro-title">
      <p class="section-label">Kenali Goena Labs</p>
      <div><h2 id="intro-title">Sebelum membahas proyek,<br>mari berkenalan.</h2><p class="placeholder-copy">{{ publishedText(company.description) }}</p><NuxtLink to="/about" class="text-link">Tentang Goena Labs <span aria-hidden="true">↗</span></NuxtLink></div>
    </section>
    <section class="work-section container" aria-labelledby="projects-title">
      <div class="section-heading"><div><p class="section-label">Pilihan karya</p><h2 id="projects-title">Proyek &amp; prosesnya.</h2></div><NuxtLink to="/projects" class="text-link">Semua proyek <span aria-hidden="true">↗</span></NuxtLink></div>
      <ProjectList v-if="projects.length" :items="projects.slice(0, 3)" heading-level="h3" />
      <p v-else class="muted">Proyek akan ditampilkan di sini.</p>
    </section>
    <section v-if="publishedText(company.services)" class="scope-section container" aria-labelledby="scope-title">
      <div><p class="section-label">Fokus studio</p><h2 id="scope-title">Apa yang kami kerjakan.</h2></div>
      <p class="placeholder-copy">{{ publishedText(company.services) }}</p>
    </section>
    <section class="journal-section container" aria-labelledby="journal-title">
      <div class="section-heading"><div><p class="section-label">Dari blog</p><h2 id="journal-title">Catatan &amp; gagasan.</h2></div><NuxtLink to="/blog" class="text-link">Kunjungi Blog <span aria-hidden="true">↗</span></NuxtLink></div>
      <div v-if="!articles.length" class="journal-empty"><div><h3>Belum ada artikel yang dipublikasikan.</h3><p>Artikel Goena Labs akan hadir di ruang ini.</p></div></div>
      <div v-else class="article-list"><article v-for="article in articles.slice(0, 3)" :key="article.slug"><h3><NuxtLink :to="`/blog/${article.slug}`">{{ article.title }}</NuxtLink></h3><p>{{ publishedText(article.summary) }}</p></article></div>
    </section>
    <ContactCta />
  </div>
</template>
