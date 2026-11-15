<script setup lang="ts">
import { company, projects, articles, contact } from '~/data/site'
import { serviceGroups, serviceWhatsAppUrl } from '~/data/services'
import { publishedText } from '~/utils/publishedContent'
usePageSeo('Jasa Teknologi, Website & Aplikasi', 'Jasa teknologi Goena Labs: troubleshooting laptop/PC, instalasi sistem, pembuatan dan perawatan website, integrasi AI, serta aplikasi custom. Konsultasikan kebutuhan melalui WhatsApp.')
</script>

<template>
  <div class="home-page">
    <section class="container hero home-hero" aria-labelledby="home-title">
      <div class="hero-copy">
        <p class="section-label">Goena Labs / Jasa teknologi</p>
        <h1 id="home-title">Dari perangkat harian<br>hingga aplikasi<br><span>untuk usaha Anda.</span></h1>
        <p class="hero-description">Laptop perlu ditangani, website ingin diperbarui, atau ada aplikasi yang ingin dibuat? Ceritakan kebutuhan Anda, kita mulai dari sana.</p>
        <div class="button-group">
          <a href="#jasa-teknologi" class="button">Pilih jasa yang dibutuhkan</a>
          <NuxtLink to="/projects" class="text-link">Lihat karya kami
            <Icon name="lucide:arrow-up-right" class="link-icon" aria-hidden="true" />
          </NuxtLink>
        </div>
        <p class="home-hero-note">Untuk kebutuhan pribadi, bisnis, UMKM, dan organisasi.</p>
      </div>
      <figure v-if="company.heroVisual?.src" class="hero-visual"><img class="hero-visual-image"
          :src="company.heroVisual.src" :alt="company.heroVisual.alt" :width="company.heroVisual.width"
          :height="company.heroVisual.height" fetchpriority="high" decoding="async"></figure>
    </section>
    <section id="jasa-teknologi" class="service-catalogue" aria-labelledby="services-title">
      <div class="container">
        <div class="catalogue-heading">
          <div>
            <p class="section-label">Katalog layanan</p>
            <h2 id="services-title">Jasa teknologi<span class="catalogue-period">.</span></h2>
          </div>
          <p>Pilih layanan untuk konsultasi via WhatsApp. Draf pesan akan terisi sesuai jasa yang Anda pilih dan bisa dilengkapi sebelum dikirim.</p>
        </div>
        <div class="service-groups">
          <section v-for="group in serviceGroups" :key="group.id" class="service-group" :aria-labelledby="`service-${group.id}`">
            <div class="service-group-heading">
              <h3 :id="`service-${group.id}`">{{ group.title }}</h3>
              <p>{{ group.description }}</p>
            </div>
            <ul class="service-list">
              <li v-for="service in group.items" :key="service">
                <a :href="serviceWhatsAppUrl(contact.phone, service)" target="_blank" rel="noopener noreferrer"
                  :aria-label="`${service}. Konsultasikan via WhatsApp (tab baru)`">
                  <span>{{ service }}</span>
                  <Icon name="lucide:arrow-up-right" class="link-icon" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </section>
        </div>
        <p class="catalogue-note"><Icon name="simple-icons:whatsapp" class="link-icon" aria-hidden="true" /> Konsultasikan via WhatsApp. Proses dan estimasi biaya dibahas sesuai kebutuhan Anda.</p>
      </div>
    </section>
    <section class="work-section container" aria-labelledby="projects-title">
      <div class="section-heading">
        <div>
          <p class="section-label">Pilihan karya</p>
          <h2 id="projects-title">Proyek &amp; prosesnya.</h2>
        </div>
        <NuxtLink to="/projects" class="text-link">Semua proyek
          <Icon name="lucide:arrow-up-right" class="link-icon" aria-hidden="true" />
        </NuxtLink>
      </div>
      <ProjectList v-if="projects.length" :items="projects.slice(0, 3)" heading-level="h3" />
      <p v-else class="muted">Proyek akan ditampilkan di sini.</p>
    </section>
    <section v-if="publishedText(company.description)" class="intro-section container home-intro" aria-labelledby="intro-title">
      <div>
        <p class="section-label">Kenali Goena Labs</p>
        <h2 id="intro-title">Berangkat dari<br>kebutuhan sehari-hari.</h2>
      </div>
      <div>
        <p class="placeholder-copy">{{ publishedText(company.description) }}</p>
        <NuxtLink to="/about" class="text-link">Tentang Goena Labs
          <Icon name="lucide:arrow-up-right" class="link-icon" aria-hidden="true" />
        </NuxtLink>
      </div>
    </section>
    <section class="journal-section container" aria-labelledby="journal-title">
      <div class="section-heading">
        <div>
          <p class="section-label">Dari blog</p>
          <h2 id="journal-title">Catatan &amp; gagasan.</h2>
        </div>
        <NuxtLink to="/blog" class="text-link">Kunjungi Blog
          <Icon name="lucide:arrow-up-right" class="link-icon" aria-hidden="true" />
        </NuxtLink>
      </div>
      <div v-if="!articles.length" class="journal-empty">
        <div>
          <h3>Belum ada artikel yang dipublikasikan.</h3>
          <p>Artikel Goena Labs akan hadir di ruang ini.</p>
        </div>
      </div>
      <div v-else class="article-list">
        <article v-for="article in articles.slice(0, 3)" :key="article.slug">
          <h3>
            <NuxtLink :to="`/blog/${article.slug}`">{{ article.title }}</NuxtLink>
          </h3>
          <p>{{ publishedText(article.summary) }}</p>
        </article>
      </div>
    </section>
    <ContactCta />
  </div>
</template>

<style scoped>
.home-hero {
  grid-template-columns: 1.1fr 1fr;
  gap: 5%;
  padding-block: 64px 68px;
}
.home-hero h1 {
  font-size: clamp(2.4rem, 4.1vw, 4rem);
  letter-spacing: -0.055em;
}
.home-hero h1 span {
  color: var(--accent);
}
.home-hero .hero-description {
  max-width: 470px;
}
.home-hero .hero-visual {
  padding: 18px;
  background: var(--surface);
}
.home-hero .button-group {
  align-items: center;
  gap: 12px 24px;
}
.home-hero-note {
  margin: 22px 0 0;
  color: var(--muted);
  font-size: 0.8rem;
}
.service-catalogue {
  padding-block: 60px 32px;
  border-block: 1px solid var(--line);
  background: var(--surface);
}
.catalogue-heading {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: end;
  margin-bottom: 48px;
}
.catalogue-heading h2 {
  font-size: clamp(2.5rem, 4.2vw, 3.8rem);
}
.catalogue-heading .section-label {
  margin-bottom: 12px;
}
.catalogue-period {
  color: var(--accent);
}
.catalogue-heading > p {
  max-width: 440px;
  margin: 0 0 4px;
  color: var(--muted);
  font-size: 0.95rem;
}
.service-groups {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 36px;
}
.service-group {
  min-width: 0;
  border-top: 2px solid var(--ink);
}
.service-group-heading {
  min-height: 132px;
  padding-top: 22px;
}
.service-group-heading h3 {
  margin-bottom: 12px;
  font-size: 1.5rem;
}
.service-group-heading p {
  max-width: 290px;
  margin-bottom: 22px;
  color: var(--muted);
  font-size: 0.875rem;
}
.service-list {
  padding: 0;
  margin: 0;
  list-style: none;
}
.service-list li {
  border-bottom: 1px solid var(--field-border);
}
.service-list a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  min-height: 78px;
  padding: 18px 4px;
  line-height: 1.5;
  font-size: 0.95rem;
  cursor: pointer;
  transition: color 150ms, background 150ms;
}
.service-list a span {
  overflow-wrap: anywhere;
}
.service-list a:hover,
.service-list a:focus-visible {
  color: var(--accent);
  background: var(--paper);
}
.service-list a:hover span,
.service-list a:focus-visible span {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.service-list a:active {
  background: var(--footer);
}
.catalogue-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 32px 0 0;
  padding-top: 24px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.8rem;
}
.catalogue-note .link-icon {
  margin-top: 3px;
}
.home-page .work-section {
  padding-block: 80px;
}
.home-intro {
  grid-template-columns: 1fr 1fr;
  gap: 50px;
}
.home-intro .placeholder-copy {
  margin-top: 0;
}
@media (max-width: 1000px) {
  .home-hero {
    grid-template-columns: 1fr 0.8fr;
  }
  .service-groups {
    gap: 24px;
  }
  .service-group-heading {
    min-height: 155px;
  }
}
@media (max-width: 760px) {
  .home-hero {
    grid-template-columns: 1fr;
    gap: 32px;
    padding-block: 40px;
  }
  .home-hero h1 {
    font-size: clamp(2.2rem, 6.8vw, 3.5rem);
  }
  .home-hero .hero-visual {
    padding: 12px;
  }
  .catalogue-heading,
  .home-intro {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .catalogue-heading {
    margin-bottom: 32px;
  }
  .service-groups {
    grid-template-columns: 1fr;
    gap: 36px;
  }
  .service-group-heading {
    min-height: 0;
  }
  .service-group-heading p {
    max-width: none;
  }
  .service-list a {
    min-height: 64px;
    padding-block: 16px;
  }
  .service-catalogue {
    padding-top: 40px;
  }
  .home-page .work-section {
    padding-block: 52px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .service-list a {
    transition: none;
  }
}
</style>
