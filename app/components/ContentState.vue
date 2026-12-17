<script setup lang="ts">
defineProps<{
  status: string
  kind: 'projects' | 'articles' | 'services' | 'detail'
}>()
defineEmits<{ retry: [] }>()
</script>

<template>
  <div
    v-if="status === 'error'"
    class="content-failure"
    role="alert"
  >
    <p>Konten belum bisa dimuat.</p>
    <button
      type="button"
      @click="$emit('retry')"
    >
      Coba lagi
    </button>
  </div>
  <div
    v-else-if="status !== 'success'"
    role="status"
    aria-label="Memuat konten"
    :class="{
      'project-grid': kind === 'projects',
      'article-grid': kind === 'articles',
      'service-groups': kind === 'services'
    }"
  >
    <div
      v-for="i in kind === 'detail' ? 1 : kind === 'articles' ? 2 : 3"
      :key="i"
      class="placeholder"
      aria-hidden="true"
    >
      <div
        v-if="kind !== 'services'"
        :class="kind === 'articles' ? 'article-card-media' : 'project-card-media'"
      />
      <span /><span /><span />
    </div>
  </div>
  <slot v-else />
</template>

<style scoped>
.content-failure { padding-block: 32px; }
.content-failure button { padding: 12px 22px; border-radius: 30px; border: none; background: var(--accent); color: var(--paper); }
.placeholder span { display: block; height: 1em; margin-block: 1em; border-radius: 6px; background: var(--surface); }
.placeholder span:first-of-type { width: 65%; height: 1.6em; }
.placeholder span:last-child { width: 82%; }
@media (prefers-reduced-motion: no-preference) {
  .placeholder { animation: pulse-content 1.2s ease-in-out infinite alternate; }
}
@keyframes pulse-content { to { opacity: 0.45; } }
</style>
