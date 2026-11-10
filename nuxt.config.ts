import { DEFAULT_SITE_URL } from './shared/utils/siteSeo'
const vercelEnvironment = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.VERCEL_ENV

export default defineNuxtConfig({
  modules: ['@nuxt/eslint'],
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
