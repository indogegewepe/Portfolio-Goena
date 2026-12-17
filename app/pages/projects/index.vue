<script setup lang="ts">
const { data: projects, status: projectsStatus, refresh: projectsRefresh } = await useLazyFetch('/api/projects', { default: () => [] })
useContentStatus(projectsStatus)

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
      <ContentState
        kind="projects"
        :status="projectsStatus"
        @retry="projectsRefresh()"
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
      </ContentState>
    </section>
    <ContactCta />
  </div>
</template>
