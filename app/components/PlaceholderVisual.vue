<script setup lang="ts">
withDefaults(defineProps<{ label?: string, variant?: 'light' | 'dark' }>(), { label: '[Gambar proyek]', variant: 'light' })
</script>
<template>
  <div :class="['placeholder-visual', `visual-${variant}`]" role="img" :aria-label="`${label}. Placeholder, bukan dokumentasi proyek.`">
    <span class="visual-caption">Placeholder visual</span>
    <div class="visual-center"><span class="visual-bracket" aria-hidden="true">[</span><span>{{ label }}</span><span class="visual-bracket" aria-hidden="true">]</span></div>
    <span class="visual-bottom">Aset asli belum tersedia</span>
  </div>
</template>
