<script setup lang="ts">
import { navigation } from '~/data/site'
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-top">
      <div>
        <NuxtLink
          to="/"
          class="wordmark"
          aria-label="Goena Labs, beranda"
        >goena<span>labs</span><span class="wordmark-period">.</span></NuxtLink><p>Teknologi &amp; produk digital.</p><p><a href="https://bagasuwaidha.my.id">Portofolio Bagas Uwaidha</a></p>
      </div>
      <nav aria-label="Navigasi footer">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
        >{{ item.label }}<Icon
          v-if="item.to === '/contact'"
          name="lucide:phone"
          class="link-icon"
          aria-hidden="true"
        /></NuxtLink>
      </nav>
    </div>
    <div class="container footer-bottom">
      <span>© {{ new Date().getFullYear() }} Goena Labs</span><nav
        class="footer-legal"
        aria-label="Informasi hukum"
      >
        <NuxtLink to="/privacy-policy">Kebijakan Privasi</NuxtLink><NuxtLink to="/terms-of-service">Syarat &amp; Ketentuan</NuxtLink>
      </nav><a href="#main">Kembali ke atas ↑</a>
    </div>
  </footer>
</template>

<style scoped>
.footer-legal { display: flex; flex-wrap: wrap; gap: 8px 24px; }
</style>
