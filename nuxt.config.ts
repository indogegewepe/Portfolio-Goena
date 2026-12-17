import { DEFAULT_SITE_URL } from './shared/utils/siteSeo'

const vercelEnvironment = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.VERCEL_ENV

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/icon'],
  devtools: { enabled: false },
  app: {
    head: { viewport: 'width=device-width, initial-scale=1' },
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      siteUrl: DEFAULT_SITE_URL,
      siteIndexable: !vercelEnvironment || vercelEnvironment === 'production'
    }
  },
  compatibilityDate: '2026-06-30',
  typescript: { strict: true },
  eslint: { config: { stylistic: { commaDangle: 'never', braceStyle: '1tbs' } } },
  icon: {
    mode: 'svg',
    provider: 'none',
    fallbackToApi: false,
    serverBundle: false,
    clientBundle: {
      icons: [
        'lucide:arrow-up-right',
        'lucide:arrow-left',
        'lucide:arrow-right',
        'lucide:phone',
        'lucide:mail',
        'simple-icons:whatsapp',
        'simple-icons:threads',
        'simple-icons:instagram',
        'simple-icons:facebook',
        'simple-icons:youtube',
        'simple-icons:tiktok'
      ]
    }
  }
})
