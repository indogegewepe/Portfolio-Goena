<script setup lang="ts">
import { company, contact } from '~/data/site'
import { siteUrl, jsonLd } from '#shared/utils/siteSeo'
import { publishedText } from '~/utils/publishedContent'

const config = useRuntimeConfig()
const { theme } = useSiteTheme()
useHead({
  htmlAttrs: { 'lang': 'id', 'data-theme': theme },
  meta: [{ name: 'theme-color', content: computed(() => theme.value === 'dark' ? '#1f2421' : '#f6f4ef') }],
  link: [
    { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
    { rel: 'icon', href: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
    { rel: 'icon', href: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
    { rel: 'manifest', href: '/site.webmanifest' }
  ]
})
useSeoMeta({ titleTemplate: '%s | Goena Labs', ogSiteName: 'Goena Labs', ogLocale: 'id_ID', ogType: 'website' })
useHead(() => ({
  script: [{ key: 'site-schema', type: 'application/ld+json', innerHTML: jsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': `${siteUrl(config.public.siteUrl)}#organization`,
        'name': 'Goena Labs', 'url': siteUrl(config.public.siteUrl),
        'description': publishedText(company.description), 'email': contact.email, 'telephone': contact.phone,
        'image': siteUrl(config.public.siteUrl, '/og/goena-labs.jpg'),
        'logo': siteUrl(config.public.siteUrl, '/android-chrome-512x512.png'),
        'sameAs': [`https://www.threads.com/${contact.social.thread}`, `https://www.instagram.com/${contact.social.instagram.replace(/^@/, '')}/`]
      },
      {
        '@type': 'WebSite', '@id': `${siteUrl(config.public.siteUrl)}#website`,
        'name': 'Goena Labs', 'url': siteUrl(config.public.siteUrl), 'inLanguage': 'id-ID',
        'publisher': { '@id': `${siteUrl(config.public.siteUrl)}#organization` }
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
