<script setup lang="ts">
definePageMeta({ key: route => route.path })
const route = useRoute()
const { data: project, status, error, refresh } = await useLazyFetch(`/api/projects/${encodeURIComponent(String(route.params.slug))}`)
watch(error, (failure) => {
  if (failure?.statusCode === 404) showError({ statusCode: 404, statusMessage: 'Proyek tidak ditemukan' })
}, { immediate: true })
useContentStatus(status)
</script>

<template>
  <div :class="{ 'container detail-page': !project }">
    <ContentState
      kind="detail"
      :status="status"
      @retry="refresh()"
    >
      <ProjectDetail
        v-if="project"
        :project="project"
      />
      <ContactCta />
    </ContentState>
  </div>
</template>
