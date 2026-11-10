export function useSiteTheme() {
  const preference = useCookie<'light' | 'dark'>('goena-theme', {
    default: () => 'light',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365
  })
  const theme = computed(() => preference.value === 'dark' ? 'dark' : 'light')
  function toggleTheme() {
    preference.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  return { theme, toggleTheme }
}
