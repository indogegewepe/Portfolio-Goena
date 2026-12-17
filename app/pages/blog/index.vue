<script setup lang="ts">
const { data: articles, status: articlesStatus, refresh: articlesRefresh } = await useLazyFetch('/api/articles', { default: () => [] })
useContentStatus(articlesStatus)

usePageSeo('Artikel Teknologi & Produk Digital', 'Baca gagasan Goena Labs tentang website, aplikasi, pencatatan usaha, dan alat bantu untuk pekerjaan sehari-hari.')
</script>

<template>
  <div>
    <section class="container page-heading">
      <p class="section-label">
        Blog
      </p><h1>Ruang untuk<br>bertukar gagasan.</h1><p>Catatan, sudut pandang, dan pembelajaran seputar teknologi dan produk digital.</p>
    </section>
    <section
      class="container listing-section"
      aria-label="Daftar artikel"
    >
      <ContentState
        kind="articles"
        :status="articlesStatus"
        @retry="articlesRefresh()"
      >
        <div
          v-if="!articles.length"
          class="large-empty"
        >
          <h2>Belum ada artikel yang dipublikasikan.</h2><p>Artikel akan ditampilkan di sini setelah kontennya tersedia.</p>
        </div>
        <ArticleList
          v-else
          :items="articles"
        />
      </ContentState>
    </section>
    <ContactCta />
  </div>
</template>
