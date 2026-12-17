<script setup lang="ts">
import { contact } from '~/data/site'

usePageSeo('Hubungi Kami', 'Hubungi Goena Labs melalui email, WhatsApp, atau media sosial untuk pertanyaan, rencana proyek, dan peluang kolaborasi.')

const directContacts = [
  { name: 'Email', icon: 'lucide:mail', value: contact.email, href: `mailto:${contact.email}`, external: false },
  { name: 'WhatsApp', icon: 'simple-icons:whatsapp', value: contact.phone, href: `https://wa.me/${contact.phone.replace(/\D/g, '')}`, external: true }
]
</script>

<template>
  <div class="container contact-page">
    <section class="contact-intro">
      <p class="section-label">
        Hubungi Kami
      </p>
      <h1>Mari mulai<br><span class="accent-text">percakapan.</span></h1>
      <p class="contact-summary">
        Punya ide proyek atau ingin bekerja sama? Ceritakan rencana Anda lewat email atau WhatsApp.
      </p>
      <a
        v-for="channel in directContacts"
        :key="channel.name"
        class="contact-channel contact-direct"
        :href="channel.href"
        :target="channel.external ? '_blank' : undefined"
        :rel="channel.external ? 'noopener noreferrer' : undefined"
        :aria-label="`${channel.name} ${channel.value}. ${channel.external ? 'Buka percakapan di tab baru' : 'Buka aplikasi email'}`"
      >
        <Icon
          :name="channel.icon"
          aria-hidden="true"
        />
        <span>
          <span class="contact-label">{{ channel.name }}</span>
          {{ channel.value }}
        </span>
        <Icon
          :name="channel.external ? 'lucide:arrow-up-right' : 'lucide:arrow-right'"
          class="contact-arrow"
          aria-hidden="true"
        />
      </a>
    </section>
    <section class="contact-social">
      <h2>Media sosial</h2>
      <a
        v-for="profile in contact.social"
        :key="profile.name"
        class="contact-channel"
        :href="profile.href"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`${profile.name} ${profile.value} (tab baru)`"
      >
        <Icon
          :name="profile.icon"
          aria-hidden="true"
        />
        <span class="contact-profile">
          {{ profile.name }}
          <span class="contact-label">{{ profile.value }}</span>
        </span>
        <Icon
          name="lucide:arrow-up-right"
          class="contact-arrow"
          aria-hidden="true"
        />
      </a>
    </section>
  </div>
</template>
