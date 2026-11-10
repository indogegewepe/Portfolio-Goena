export function usePageSeo(title: string, description: string, preview = false) {
  useSeoMeta({ title, description, ogTitle: `${title} | Goena Labs`, ogDescription: description, robots: preview ? 'noindex, nofollow' : 'index, follow' })
}
