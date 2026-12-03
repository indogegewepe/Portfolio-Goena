export const DEFAULT_SITE_URL = 'https://goenalabs.bagasuwaidha.my.id'

export function siteUrl(base: string, path = '/') {
  const origin = new URL(base).origin
  return new URL(path, `${origin}/`).href
}

export function isSiteIndexable(value: unknown) {
  return value !== false && value !== 'false'
}

export function xmlEscape(value: string) {
  return value.replace(/[<>&"']/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', '\'': '&apos;' })[char]!)
}

export function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}
