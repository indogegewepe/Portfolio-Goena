<script setup lang="ts">
import { projects } from '~/data/site'

usePageSeo('Proyek & Portofolio', 'Jelajahi portofolio website, aplikasi, dan media pembelajaran, termasuk kontribusi profesional serta proyek mandiri Bagas Uwaidha.')
</script>

<template>
  <div>
    <section class="container page-heading">
      <p class="section-label">
        Projects
      </p>
      <h1>Karya, konteks,<br>dan proses.</h1>
      <p>Kenali website, aplikasi, dan media pembelajaran yang pernah dikerjakan, beserta kebutuhan yang melatarbelakangi dan hasilnya. Setiap proyek mencantumkan peran dan sumber informasinya.</p>
    </section>
    <section
      class="container listing-section"
      aria-label="Daftar proyek"
    >
      <ProjectList
        v-if="projects.length"
        :items="projects"
      />
      <div
        v-else
        class="large-empty"
      >
        <h2>Proyek akan ditampilkan di sini.</h2>
        <p>Belum ada proyek yang dipublikasikan. Informasi proyek akan ditambahkan setelah materi dan peran Goena Labs dikonfirmasi.</p>
      </div>
    </section>
    <ContactCta />
  </div>
</template>
