<script setup lang="ts">
definePageMeta({ key: route => route.path })
const route = useRoute()
const { data: article, status, error, refresh } = await useLazyFetch(`/api/articles/${encodeURIComponent(String(route.params.slug))}`)
watch(error, (failure) => {
  if (failure?.statusCode === 404) showError({ statusCode: 404, statusMessage: 'Artikel tidak ditemukan' })
}, { immediate: true })
useContentStatus(status)
</script>

<template>
  <div :class="{ 'container detail-page': !article }">
    <ContentState
      kind="detail"
      :status="status"
      @retry="refresh()"
    >
      <ArticleDetail
        v-if="article"
        :article="article"
      />
    </ContentState>
  </div>
</template>
