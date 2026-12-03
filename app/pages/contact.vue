<script setup lang="ts">
import { contact } from '~/data/site'

usePageSeo('Hubungi Kami', 'Hubungi Goena Labs melalui email, WhatsApp, Threads, atau Instagram untuk pertanyaan, rencana proyek, dan peluang kolaborasi.')

const channels = [
  { name: 'Email', icon: 'lucide:mail', value: contact.email, href: `mailto:${contact.email}`, action: 'Buka aplikasi email', external: false },
  { name: 'WhatsApp', icon: 'simple-icons:whatsapp', value: contact.phone, href: `https://wa.me/${contact.phone.replace(/\D/g, '')}`, action: 'Buka percakapan', external: true },
  { name: 'Threads', icon: 'simple-icons:threads', value: contact.social.thread, href: `https://www.threads.com/${contact.social.thread}`, action: 'Lihat profil', external: true },
  { name: 'Instagram', icon: 'simple-icons:instagram', value: contact.social.instagram, href: `https://www.instagram.com/${contact.social.instagram.replace(/^@/, '')}/`, action: 'Lihat profil', external: true }
]
</script>

<template>
  <div class="container contact-page">
    <section class="contact-intro">
      <p class="section-label">
        Hubungi Kami
      </p>
      <h1>Mari mulai<br>percakapan.</h1>
      <p>Punya rencana proyek, pertanyaan, atau ajakan kerja sama? Hubungi Goena Labs melalui pilihan di bawah ini.</p>
      <p class="muted">
        Ceritakan kebutuhan Anda melalui email, WhatsApp, atau media sosial.
      </p>
    </section>
    <section
      class="contact-channels"
      aria-label="Pilihan kontak Goena Labs"
    >
      <a
        v-for="channel in channels"
        :key="channel.name"
        class="contact-channel"
        :href="channel.href"
        :target="channel.external ? '_blank' : undefined"
        :rel="channel.external ? 'noopener noreferrer' : undefined"
        :aria-label="`${channel.name}: ${channel.value}. ${channel.action}${channel.external ? ' (tab baru)' : ''}`"
      >
        <span class="contact-channel-name"><Icon
          :name="channel.icon"
          class="link-icon"
          aria-hidden="true"
        />{{ channel.name }}</span>
        <span class="contact-channel-value">{{ channel.value }}</span>
        <span class="contact-channel-action">{{ channel.action }}<Icon
          :name="channel.external ? 'lucide:arrow-up-right' : 'lucide:arrow-right'"
          class="link-icon"
          aria-hidden="true"
        /></span>
      </a>
    </section>
  </div>
</template>
