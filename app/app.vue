<script setup lang="ts">
const { theme } = useSiteTheme()
useHead({
  htmlAttrs: { lang: 'id', 'data-theme': theme },
  meta: [{ name: 'theme-color', content: computed(() => theme.value === 'dark' ? '#1f2421' : '#f6f4ef') }],
  link: [{ rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }]
})
useSeoMeta({ titleTemplate: '%s | Goena Labs', ogSiteName: 'Goena Labs', ogLocale: 'id_ID', ogType: 'website' })
</script>
<template>
  <NuxtRouteAnnouncer />
  <NuxtLoadingIndicator color="#a34128" />
  <NuxtLayout><NuxtPage /></NuxtLayout>
</template>
