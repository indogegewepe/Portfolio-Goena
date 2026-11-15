export const serviceGroups = [
  {
    id: 'laptop-pc',
    title: 'Laptop & PC',
    description: 'Bantuan untuk perangkat yang Anda gunakan sehari-hari.',
    items: [
      'Troubleshooting laptop/PC lemot',
      'Instalasi ulang Windows/Linux',
      'Instalasi driver dan Microsoft Office'
    ]
  },
  {
    id: 'website-ai',
    title: 'Website & AI',
    description: 'Mulai dari website baru hingga perawatan dan pengembangan.',
    items: [
      'Pembuatan website',
      'Redesign dan modernisasi website',
      'Maintenance/perbaikan website',
      'Integrasi AI ke website'
    ]
  },
  {
    id: 'aplikasi-software',
    title: 'Aplikasi & software',
    description: 'Pengembangan perangkat lunak sesuai kebutuhan Anda.',
    items: [
      'Sistem informasi custom',
      'Aplikasi Android',
      'Software custom lainnya'
    ]
  }
]

export function serviceWhatsAppUrl(phone: string, service: string) {
  const message = `Halo Goena Labs, saya ingin konsultasi tentang layanan ${service}.\n\nKebutuhan/kendala saya:\n\nApakah bisa dibantu? Mohon informasi proses dan estimasi biayanya. Terima kasih.`
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}
