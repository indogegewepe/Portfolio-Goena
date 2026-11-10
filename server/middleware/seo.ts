import { isSiteIndexable } from '../../shared/utils/siteSeo'

export default defineEventHandler((event) => {
  if (!isSiteIndexable(useRuntimeConfig(event).public.siteIndexable)) {
    setHeader(event, 'X-Robots-Tag', 'noindex, nofollow')
  }
})
