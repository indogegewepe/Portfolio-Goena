export default defineNuxtConfig({
  modules: ['@nuxt/eslint'],
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2026-06-30',
  app: { head: { viewport: 'width=device-width, initial-scale=1' } },
  typescript: { strict: true },
  routeRules: {
    '/projects/pratinjau': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/blog/pratinjau': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } }
  },
  eslint: { config: { stylistic: { commaDangle: 'never', braceStyle: '1tbs' } } }
})
