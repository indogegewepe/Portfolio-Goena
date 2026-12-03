<script setup lang="ts">
const { theme, toggleTheme } = useSiteTheme()
</script>

<template>
  <button
    class="theme-toggle"
    type="button"
    aria-label="Mode gelap"
    :aria-pressed="theme === 'dark'"
    :title="theme === 'dark' ? 'Gunakan mode terang' : 'Gunakan mode gelap'"
    @click="toggleTheme"
  >
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <template v-if="theme === 'dark'"><circle
        cx="12"
        cy="12"
        r="4"
      /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5" /></template>
      <path
        v-else
        d="M20.5 14A8.7 8.7 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z"
      />
    </svg>
  </button>
</template>
