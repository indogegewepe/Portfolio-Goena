<script setup lang="ts">
import { navigation } from '~/data/site'
const headerNavigation = navigation.filter(item => item.to !== '/contact')
const route = useRoute()
const open = ref(false)
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton')
const active = (path: string) => path === '/' ? route.path === '/' : route.path.startsWith(path)
watch(() => route.path, () => { open.value = false })
function closeMenu() {
  if (open.value) { open.value = false; menuButton.value?.focus() }
}
</script>
<template>
  <header class="site-header" @keydown.esc="closeMenu">
    <div :class="['container', 'header-inner', { 'menu-open': open }]">
      <div class="header-brand-group">
        <NuxtLink to="/" class="wordmark" aria-label="Goena Labs, beranda">goena<span>labs</span><span class="wordmark-period">.</span></NuxtLink>
        <div class="header-actions"><ThemeToggle /><button ref="menuButton" class="menu-button" :aria-expanded="open" aria-controls="main-navigation" @click="open = !open">{{ open ? 'Tutup menu' : 'Menu' }}<span aria-hidden="true">{{ open ? '−' : '+' }}</span></button></div>
      </div>
      <div :class="['header-menu', { 'is-open': open }]">
      <nav id="main-navigation" aria-label="Navigasi utama" :class="['main-navigation', { 'is-open': open }]">
        <NuxtLink v-for="item in headerNavigation" :key="item.to" :to="item.to" :class="{ active: active(item.to) }" :aria-current="active(item.to) ? 'page' : undefined" @click="open = false">{{ item.label }}</NuxtLink>
      </nav>
      <NuxtLink to="/contact" class="button header-contact" :aria-current="active('/contact') ? 'page' : undefined" @click="open = false">Hubungi Kami <Icon name="lucide:phone" class="link-icon" aria-hidden="true" /></NuxtLink>
      </div>
    </div>
  </header>
</template>
