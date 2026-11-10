<script setup lang="ts">
import { company } from '~/data/site'
usePageSeo('About', 'Tentang Goena Labs, brand di bidang teknologi dan produk digital. Kenali profil, misi, dan pendekatan Goena Labs.')
</script>
<template>
  <div><section class="container page-heading about-heading"><p class="section-label">About Goena Labs</p><h1>Berkenalan<br>dengan Goena Labs.</h1><p>Goena Labs adalah brand di bidang teknologi dan produk digital.</p></section><section class="container about-intro"><div class="about-wordmark" aria-hidden="true">goena<br><span>labs.</span></div><div><p class="section-label">Tentang Goena Labs</p><h2>Profil studio.</h2><p class="placeholder-copy">{{ company.description }}</p><p class="draft-note">Deskripsi lengkap menunggu informasi resmi Goena Labs.</p></div></section><section class="container about-sections"><div><p class="section-label">Arah &amp; prinsip</p><h2>Yang menjadi<br>pegangan kami.</h2></div><div><section><h3>Misi</h3><p class="placeholder-copy">{{ company.mission }}</p></section><section><h3>Prinsip kerja</h3><p class="placeholder-copy">{{ company.principles }}</p></section><section><h3>Cara kerja</h3><p class="placeholder-copy">{{ company.approach }}</p><p class="muted">Pendekatan akan dijelaskan setelah informasinya dikonfirmasi.</p></section></div></section><ContactCta /></div>
</template>
