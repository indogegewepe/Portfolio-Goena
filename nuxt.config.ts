import { DEFAULT_SITE_URL } from './shared/utils/siteSeo'
const vercelEnvironment = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.VERCEL_ENV

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/icon'],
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
        'simple-icons:instagram'
      ]
    }
  },
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2026-06-30',
  app: {
    head: { viewport: 'width=device-width, initial-scale=1' },
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  typescript: { strict: true },
  runtimeConfig: {
    public: {
      siteUrl: DEFAULT_SITE_URL,
      siteIndexable: !vercelEnvironment || vercelEnvironment === 'production'
    }
  },
  eslint: { config: { stylistic: { commaDangle: 'never', braceStyle: '1tbs' } } }
})
