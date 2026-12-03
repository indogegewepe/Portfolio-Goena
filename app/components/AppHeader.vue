<script setup lang="ts">
import { navigation } from '~/data/site'

const route = useRoute()
const open = ref(false)
const sheet = useTemplateRef<HTMLDialogElement>('sheet')
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton')
const active = (path: string) => path === '/' ? route.path === '/' : route.path.startsWith(path)
let previousOverflow = ''
let desktopQuery: MediaQueryList | undefined
function openMenu() {
  if (open.value) return
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  sheet.value?.showModal()
  open.value = true
}
function closeMenu() {
  sheet.value?.close()
  onClosed()
}
function onClosed() {
  if (!open.value) return
  open.value = false
  document.body.style.overflow = previousOverflow
  menuButton.value?.focus()
}
function onDesktop(event: MediaQueryListEvent) {
  if (event.matches) closeMenu()
}
function trapFocus(event: KeyboardEvent) {
  if (event.key !== 'Tab') return
  const controls = sheet.value?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
  const first = controls?.[0]
  const last = controls?.[controls.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first?.focus()
  }
}
watch(() => route.fullPath, closeMenu)
onMounted(() => {
  desktopQuery = window.matchMedia('(min-width: 1024px)')
  desktopQuery.addEventListener('change', onDesktop)
})
onBeforeUnmount(() => {
  desktopQuery?.removeEventListener('change', onDesktop)
  if (open.value) document.body.style.overflow = previousOverflow
})
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <NuxtLink
        to="/"
        class="wordmark"
        aria-label="Goena Labs, beranda"
      >goena<span>labs</span><span class="wordmark-period">.</span></NuxtLink>
      <nav
        class="main-navigation"
        aria-label="Navigasi utama"
      >
        <NuxtLink
          v-for="item in navigation.filter(item => item.to !== '/contact')"
          :key="item.to"
          :to="item.to"
          :class="{ active: active(item.to) }"
          :aria-current="active(item.to) ? 'page' : undefined"
        >{{ item.label }}</NuxtLink>
      </nav>
      <div class="header-actions">
        <ThemeToggle />
        <ActionLink
          to="/contact"
          label="Hubungi Kami"
          secondary
          class="header-contact"
          :aria-current="active('/contact') ? 'page' : undefined"
        />
        <button
          ref="menuButton"
          class="menu-button"
          type="button"
          :aria-expanded="open"
          aria-controls="mobile-navigation"
          @click="openMenu"
        >
          Menu <span aria-hidden="true">+</span>
        </button>
      </div>
    </div>
    <dialog
      id="mobile-navigation"
      ref="sheet"
      class="mobile-sheet"
      aria-labelledby="menu-title"
      @keydown="trapFocus"
      @cancel.prevent="closeMenu"
      @close="onClosed"
      @click="event => { if (event.target === sheet) closeMenu() }"
    >
      <div class="mobile-sheet-top">
        <p
          id="menu-title"
          class="section-label"
        >
          Goena Labs / Navigasi
        </p><button
          class="sheet-close"
          type="button"
          autofocus
          @click="closeMenu"
        >
          Tutup <span aria-hidden="true">×</span>
        </button>
      </div>
      <nav aria-label="Navigasi ponsel">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          :aria-current="active(item.to) ? 'page' : undefined"
          @click="closeMenu"
        >{{ item.label }}<Icon
          name="lucide:arrow-up-right"
          class="link-icon"
          aria-hidden="true"
        /></NuxtLink>
      </nav>
      <p class="mobile-sheet-note">
        Teknologi untuk kebutuhan sehari-hari.
      </p>
    </dialog>
  </header>
</template>
