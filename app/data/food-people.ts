import type { ProjectContent } from './site'

export const foodPeople: ProjectContent = {
  slug: 'food-people',
  title: 'Food People',
  summary: 'Aplikasi internal untuk pengajuan konseling karyawan bersama tim Human Capital. Aplikasi ini tidak dipublikasikan untuk umum.',
  role: '',
  attribution: 'Aplikasi internal',
  image: {
    src: '/projects/foodpeople.png',
    alt: 'Tampilan Food People untuk pengajuan konseling karyawan bersama tim Human Capital'
  },
  sections: [
    {
      title: 'Latar belakang',
      body: 'Food People menyediakan alur pengajuan konseling bagi karyawan bersama tim Human Capital. Karyawan dapat menyampaikan permasalahan dan kebutuhan pendampingan melalui aplikasi internal.'
    },
    {
      title: 'Alur pengajuan',
      body: 'Alur pengajuan mencakup persetujuan, pengisian data diri, penyampaian kebutuhan konsultasi, dan pemilihan jadwal. Tim Human Capital meninjau pengajuan berdasarkan kebutuhan dan tingkat urgensi permasalahan.'
    },
    {
      title: 'Akses aplikasi',
      body: 'Food People merupakan aplikasi internal dan tidak dipublikasikan untuk umum. Halaman ini menampilkan ringkasan proyek dan pratinjau tampilannya.'
    }
  ]
}
