<script setup lang="ts">
defineProps<{ title: string, description: string }>()
</script>

<template>
  <article class="container detail-page legal-page">
    <NuxtLink
      to="/"
      class="text-link"
    ><Icon
      name="lucide:arrow-left"
      class="link-icon"
      aria-hidden="true"
    /> Kembali ke Home</NuxtLink>
    <header class="detail-heading">
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
      <p class="legal-updated">
        Terakhir diperbarui: <time datetime="2026-11-16">16 November 2026</time>
      </p>
    </header>
    <div class="reading-body">
      <slot />
    </div>
    <nav
      class="legal-links"
      aria-label="Dokumen dan kontak"
    >
      <NuxtLink to="/privacy-policy">Kebijakan Privasi</NuxtLink>
      <NuxtLink to="/terms-of-service">Syarat &amp; Ketentuan</NuxtLink>
      <NuxtLink to="/contact">Hubungi Kami</NuxtLink>
    </nav>
  </article>
</template>

<style scoped>
.legal-page { max-width: 1100px; }
.legal-page .detail-heading h1 { font-size: clamp(2.4rem, 6vw, 5rem); }
.legal-page .detail-heading .legal-updated { margin-top: 24px; font-size: 0.9rem; }
.reading-body { margin-inline: auto; }
.reading-body :deep(a) { color: var(--accent); text-decoration: underline; text-underline-offset: 4px; }
.legal-links { display: flex; flex-wrap: wrap; gap: 8px 24px; max-width: 70ch; margin: 48px auto 0; border-top: 1px solid var(--line); padding-top: 24px; }
.legal-links a { display: inline-flex; align-items: center; min-height: 44px; color: var(--accent); text-decoration: underline; text-underline-offset: 4px; }
</style>
