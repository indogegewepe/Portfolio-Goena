import type { ProjectContent } from './site'

export const privatKu: ProjectContent = {
  slug: 'privatku',
  title: 'PrivatKu',
  summary: 'Aplikasi pengelolaan les privat yang menghubungkan data siswa, guru, program, jadwal, kehadiran, pembayaran, dan laporan keuangan.',
  role: '',
  attribution: 'Produk Goena Labs',

  image: {
    src: '/projects/PrivatKu.png',
    alt: 'Tampilan aplikasi PrivatKu untuk pengelolaan administrasi les privat'
  },
  url: 'https://privatku.bagasuwaidha.my.id',
  sections: [
    {
      title: 'Latar Belakang',
      body: 'PrivatKu dikembangkan untuk membantu pengelola les privat mengurus kegiatan belajar dan administrasi dalam satu aplikasi. Data siswa, guru, program, jadwal, hingga pembayaran saling terhubung agar pengelola lebih mudah mengikuti setiap kegiatan les.'
    },
    {
      title: 'Tantangan',
      body: 'Setiap siswa dapat memiliki jadwal, durasi belajar, dan kesepakatan biaya yang berbeda. Pengelola perlu menghubungkan informasi tersebut dengan absensi, tagihan, pembayaran, serta perhitungan honor guru. Tantangannya adalah menjaga pencatatan tetap konsisten sekaligus membuat riwayat transaksi mudah diperiksa.'
    },
    {
      title: 'Pendekatan',
      body: 'PrivatKu menghubungkan siswa, guru, dan program melalui data pendaftaran yang menyimpan periode belajar serta kesepakatan biaya. Data ini menjadi dasar pengaturan jadwal, pencatatan pertemuan, dan pembuatan tagihan. Pengelola dapat mencocokkan pembayaran dengan tagihan, memperbaiki tagihan sambil menyimpan riwayatnya, memantau piutang, mencatat pengeluaran, dan melihat perkiraan honor guru.',
      closing: 'Data tersimpan di peramban pada perangkat yang digunakan. Pengelola dapat mengunduh laporan serta menyimpan dan memulihkan salinan data secara manual untuk kebutuhan pencadangan atau pemindahan perangkat.'
    },
    {
      title: 'Hasil',
      body: 'PrivatKu menyediakan ruang kerja untuk mengelola administrasi les privat dari pendaftaran hingga pelaporan. Pengelola dapat memantau jadwal, kehadiran, status pembayaran, dan ringkasan keuangan melalui menu yang saling terhubung. Laporan juga menampilkan perkiraan honor guru sebagai bahan evaluasi operasional. Data tersimpan pada peramban yang digunakan, dengan pencadangan manual untuk menjaga salinannya.'
    }
  ]
}
