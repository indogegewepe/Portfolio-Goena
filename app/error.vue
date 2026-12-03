<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
useHead({ htmlAttrs: { lang: 'id' }, title: 'Halaman tidak ditemukan | Goena Labs' })
useSeoMeta({ robots: 'noindex, nofollow' })
</script>

<template>
  <div class="error-page container">
    <p class="section-label">
      Goena Labs / {{ error.statusCode }}
    </p><h1>{{ error.statusCode === 404 ? 'Halaman tidak ditemukan.' : 'Halaman belum dapat dibuka.' }}</h1><p>Silakan kembali ke beranda untuk melanjutkan.</p><button
      class="button"
      @click="clearError({ redirect: '/' })"
    >
      Kembali ke Home
    </button>
  </div>
</template>
