<script setup lang="ts">
import { company, contact } from '~/data/site'
import { siteUrl, jsonLd } from '#shared/utils/siteSeo'
import { publishedText } from '~/utils/publishedContent'
const config = useRuntimeConfig()
const { theme } = useSiteTheme()
useHead({
  htmlAttrs: { lang: 'id', 'data-theme': theme },
  meta: [{ name: 'theme-color', content: computed(() => theme.value === 'dark' ? '#1f2421' : '#f6f4ef') }],
  link: [{ rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }]
})
useSeoMeta({ titleTemplate: '%s | Goena Labs', ogSiteName: 'Goena Labs', ogLocale: 'id_ID', ogType: 'website' })
useHead(() => ({
  script: [{ key: 'site-schema', type: 'application/ld+json', innerHTML: jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': `${siteUrl(config.public.siteUrl)}#organization`,
        name: 'Goena Labs', url: siteUrl(config.public.siteUrl),
        description: publishedText(company.description), email: contact.email, telephone: contact.phone,
        image: siteUrl(config.public.siteUrl, '/og/goena-labs.jpg'),
        sameAs: [`https://www.threads.com/${contact.social.thread}`, `https://www.instagram.com/${contact.social.instagram.replace(/^@/, '')}/`]
      },
      {
        '@type': 'WebSite', '@id': `${siteUrl(config.public.siteUrl)}#website`,
        name: 'Goena Labs', url: siteUrl(config.public.siteUrl), inLanguage: 'id-ID',
        publisher: { '@id': `${siteUrl(config.public.siteUrl)}#organization` }
      }
    ]
  }) }]
}))
</script>
<template>
  <NuxtRouteAnnouncer />
  <NuxtLoadingIndicator color="#a34128" />
  <NuxtLayout><NuxtPage /></NuxtLayout>
</template>
