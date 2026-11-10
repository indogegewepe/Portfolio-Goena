<script setup lang="ts">
import { projects } from '~/data/site'
usePageSeo('Projects', 'Pilihan proyek dan pengalaman pengembangan, termasuk karya profesional dan proyek mandiri Bagas Uwaidha.')
</script>

<template>
  <div>
    <section class="container page-heading">
      <p class="section-label">Projects</p>
      <h1>Karya, konteks,<br>dan proses.</h1>
      <p>Pilihan proyek dan pengalaman pengembangan, termasuk karya profesional dan proyek mandiri Bagas Uwaidha. Kontribusi dan sumber informasi dicantumkan pada masing-masing proyek.</p>
    </section>
    <section class="container listing-section" aria-label="Daftar proyek">
      <ProjectList v-if="projects.length" :items="projects" />
      <div v-else class="large-empty">
        <span class="empty-mark" aria-hidden="true">[ ]</span>
        <h2>Proyek akan ditampilkan di sini.</h2>
        <p>Belum ada proyek yang dipublikasikan. Informasi proyek akan ditambahkan setelah materi dan peran Goena Labs dikonfirmasi.</p>
        <NuxtLink to="/projects/pratinjau" class="text-link">Lihat pratinjau struktur proyek <span aria-hidden="true">↗</span></NuxtLink>
        <span class="draft-note">Pratinjau berisi placeholder, bukan portofolio nyata.</span>
      </div>
    </section>
    <ContactCta />
  </div>
</template>
