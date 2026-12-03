<script setup lang="ts">
withDefaults(defineProps<{ to: string, label: string, secondary?: boolean }>(), { secondary: false })
</script>

<template>
  <NuxtLink
    :to="to"
    :class="['button action-link', { 'action-link-secondary': secondary }]"
  >
    <span class="action-label"><span>{{ label }}</span><span aria-hidden="true">{{ label }}</span></span>
    <span
      class="action-arrow"
      aria-hidden="true"
    ><Icon
      name="lucide:arrow-right"
      class="link-icon"
    /></span>
  </NuxtLink>
</template>
