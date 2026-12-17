<script setup lang="ts">
import { company, contact } from '~/data/site'
import { serviceWhatsAppUrl } from '~/data/services'
import { publishedText } from '~/utils/publishedContent'

const { data: serviceGroups, status: servicesStatus, refresh: servicesRefresh } = await useLazyFetch('/api/services', { default: () => [] })
const { data: projects, status: projectsStatus, refresh: projectsRefresh } = await useLazyFetch('/api/projects', { default: () => [] })
const { data: articles, status: articlesStatus, refresh: articlesRefresh } = await useLazyFetch('/api/articles', { default: () => [] })
useContentStatus(servicesStatus, projectsStatus, articlesStatus)

usePageSeo('Jasa Teknologi, Website & Aplikasi', 'Jasa teknologi Goena Labs: troubleshooting laptop/PC, instalasi sistem, pembuatan dan perawatan website, integrasi AI, serta aplikasi custom. Konsultasikan kebutuhan melalui WhatsApp.')
</script>

<template>
  <div class="home-page">
    <section
      class="home-hero"
      aria-labelledby="home-title"
    >
      <ClientOnly><LazyHeroShader /></ClientOnly>
      <div
        class="hero-shade"
        aria-hidden="true"
      />
      <div class="container hero-content">
        <p class="hero-label">
          Goena Labs / Jasa teknologi
        </p>
        <h1 id="home-title">
          Dari perangkat harian <br>hingga aplikasi <br><span>untuk usaha Anda.</span>
        </h1>
        <div class="hero-bottom">
          <div class="hero-actions">
            <ActionLink
              to="#jasa-teknologi"
              label="Pilih jasa yang dibutuhkan"
            /><NuxtLink
              to="/projects"
              class="text-link"
            >Lihat karya kami <Icon
              name="lucide:arrow-up-right"
              class="link-icon"
              aria-hidden="true"
            /></NuxtLink>
          </div>
          <div class="hero-description">
            <p>Laptop perlu ditangani, website ingin diperbarui, atau ada aplikasi yang ingin dibuat? Ceritakan kebutuhan Anda, kita mulai dari sana.</p><p class="home-hero-note">
              Untuk kebutuhan pribadi, bisnis, UMKM, dan organisasi.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section
      id="jasa-teknologi"
      class="service-catalogue"
      aria-labelledby="services-title"
    >
      <div class="container">
        <div class="catalogue-heading section-heading">
          <div>
            <p class="section-label">
              <span class="section-index">01</span> Katalog layanan
            </p><h2 id="services-title">
              Jasa teknologi<span class="accent-text">.</span>
            </h2>
          </div>
          <p>Pilih layanan untuk konsultasi via WhatsApp. Draf pesan akan terisi sesuai jasa yang Anda pilih dan bisa dilengkapi sebelum dikirim.</p>
        </div>
        <ContentState
          kind="services"
          :status="servicesStatus"
          @retry="servicesRefresh()"
        >
          <p v-if="!serviceGroups.length">
            Belum ada layanan yang tersedia.
          </p>
          <div
            v-else
            class="service-groups"
          >
            <section
              v-for="group in serviceGroups"
              :key="group.id"
              class="service-group"
              :aria-labelledby="`service-${group.id}`"
            >
              <div class="service-group-heading">
                <h3 :id="`service-${group.id}`">
                  {{ group.title }}
                </h3><p>{{ group.description }}</p>
              </div>
              <ul class="service-list">
                <li
                  v-for="service in group.items"
                  :key="service"
                >
                  <a
                    :href="serviceWhatsAppUrl(contact.phone, service)"
                    target="_blank"
                    rel="noopener noreferrer"
                    :aria-label="`${service}. Konsultasikan via WhatsApp (tab baru)`"
                  ><span>{{ service }}</span><Icon
                    name="lucide:arrow-up-right"
                    class="link-icon"
                    aria-hidden="true"
                  /></a>
                </li>
              </ul>
            </section>
          </div>
        </ContentState>
        <p class="catalogue-note">
          <Icon
            name="simple-icons:whatsapp"
            class="link-icon"
            aria-hidden="true"
          />Konsultasikan via WhatsApp. Proses dan estimasi biaya dibahas sesuai kebutuhan Anda.
        </p>
      </div>
    </section>

    <section
      class="work-section container"
      aria-labelledby="projects-title"
    >
      <div class="section-heading">
        <div>
          <p class="section-label">
            <span class="section-index">02</span> Pilihan karya
          </p><h2 id="projects-title">
            Proyek &amp; prosesnya.
          </h2>
        </div><NuxtLink
          to="/projects"
          class="text-link"
        >Semua proyek <Icon
          name="lucide:arrow-up-right"
          class="link-icon"
          aria-hidden="true"
        /></NuxtLink>
      </div>
      <ContentState
        kind="projects"
        :status="projectsStatus"
        @retry="projectsRefresh()"
      >
        <ProjectList
          v-if="projects.length"
          :items="projects.slice(0, 3)"
          heading-level="h3"
        />
        <p
          v-else
          class="muted"
        >
          Proyek akan ditampilkan di sini.
        </p>
      </ContentState>
    </section>

    <section
      v-if="publishedText(company.description)"
      class="home-intro"
      aria-labelledby="intro-title"
    >
      <div class="container">
        <p class="section-label">
          <span class="section-index">03</span> Kenali Goena Labs
        </p>
        <h2 id="intro-title">
          Berangkat dari<br>kebutuhan sehari-hari.
        </h2>
        <div class="studio-composition">
          <p
            class="studio-signature"
            aria-hidden="true"
          >
            goena<br><span>labs.</span>
          </p>
          <div class="studio-copy">
            <p>{{ publishedText(company.description) }}</p><ActionLink
              to="/about"
              label="Tentang Goena Labs"
            />
          </div>
          <figure
            v-if="company.heroVisual?.src"
            class="studio-image"
          >
            <img
              :src="company.heroVisual.src"
              :alt="company.heroVisual.alt"
              :width="company.heroVisual.width"
              :height="company.heroVisual.height"
              loading="lazy"
            >
          </figure>
        </div>
      </div>
    </section>

    <section
      class="journal-section container"
      aria-labelledby="journal-title"
    >
      <div class="section-heading">
        <div>
          <p class="section-label">
            <span class="section-index">04</span> Dari blog
          </p><h2 id="journal-title">
            Catatan &amp; gagasan.
          </h2>
        </div><NuxtLink
          to="/blog"
          class="text-link"
        >Kunjungi Blog <Icon
          name="lucide:arrow-up-right"
          class="link-icon"
          aria-hidden="true"
        /></NuxtLink>
      </div>
      <ContentState
        kind="articles"
        :status="articlesStatus"
        @retry="articlesRefresh()"
      >
        <ArticleList
          v-if="articles.length"
          :items="articles.slice(0, 3)"
          heading-level="h3"
        />
        <div
          v-else
          class="large-empty"
        >
          <h3>Belum ada artikel yang dipublikasikan.</h3><p>Artikel Goena Labs akan hadir di ruang ini.</p>
        </div>
      </ContentState>
    </section>
    <ContactCta />
  </div>
</template>
