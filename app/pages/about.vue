<script setup lang="ts">
import { company } from '~/data/site'
import { publishedText } from '~/utils/publishedContent'

usePageSeo('Tentang Studio', 'Kenali Goena Labs, studio pembuat website dan aplikasi untuk bisnis, UMKM, dan organisasi. Baca tujuan, prinsip, dan cara kerja kami.')
const sections = computed(() => [
  { title: 'Misi', body: publishedText(company.mission) },
  { title: 'Prinsip kerja', body: publishedText(company.principles) },
  { title: 'Cara kerja', body: publishedText(company.approach) }
].filter(section => section.body))
</script>

<template>
  <div>
    <section class="container page-heading about-heading">
      <p class="section-label">
        About Goena Labs
      </p><h1>Berkenalan<br>dengan Goena Labs.</h1><p>Goena Labs adalah studio pembuat website dan aplikasi untuk bisnis, UMKM, dan organisasi.</p>
    </section>
    <section
      v-if="publishedText(company.description)"
      class="container about-intro"
    >
      <div
        class="about-wordmark"
        aria-hidden="true"
      >
        goena<br><span>labs.</span>
      </div><div>
        <p class="section-label">
          Tentang Goena Labs
        </p><h2>Profil studio.</h2><p class="placeholder-copy">
          {{ publishedText(company.description) }}
        </p>
      </div>
    </section>
    <section
      v-if="sections.length"
      class="container about-sections"
    >
      <div>
        <p class="section-label">
          Arah &amp; prinsip
        </p><h2>Yang menjadi<br>pegangan kami.</h2>
      </div><div>
        <section
          v-for="section in sections"
          :key="section.title"
        >
          <h3>{{ section.title }}</h3><p class="placeholder-copy">
            {{ section.body }}
          </p>
        </section>
      </div>
    </section>
    <ContactCta />
  </div>
</template>
