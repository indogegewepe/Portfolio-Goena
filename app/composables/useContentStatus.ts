export function useContentStatus(...statuses: Ref<string>[]) {
  if (import.meta.server && statuses.some(s => s.value === 'error')) {
    setResponseStatus(503)
  }
}
