import type { ProjectContent } from './site'

export const jelajahNusantara: ProjectContent = {
  slug: 'jelajah-nusantara',
  title: 'Jelajah Nusantara',
  summary: 'Platform digital untuk mengenalkan kekayaan budaya, kuliner, destinasi, pengalaman, dan tradisi dari seluruh provinsi di Indonesia.',
  attribution: 'Produk Goena Labs',
  roleLabel: 'Peran Goena Labs',
  role: 'Founder, Product Developer & Software Engineer',
  roleDescription: 'Goena Labs berperan dalam merancang, mengembangkan, dan mengkurasi aplikasi Jelajah Nusantara—platform digital untuk mengenalkan kekayaan budaya, kuliner, destinasi, pengalaman, dan tradisi dari seluruh provinsi di Indonesia.',
  technology: [
    'React',
    'TypeScript',
    'Vite',
    'Progressive Web App (PWA)',
    'Local Storage',
    'Responsive Web Design',
    'Data terstruktur berbasis provinsi',
    'Peta interaktif',
    'Trip Planner lokal'
  ],
  url: 'https://nusantara.bagasuwaidha.my.id',
  image: {
    src: '/projects/jelajah nusantara.png',
    alt: 'Tampilan aplikasi Jelajah Nusantara'
  },
  sections: [
    {
      title: 'Latar Belakang',
      body: 'Indonesia memiliki kekayaan budaya yang sangat besar, tetapi informasi tentang destinasi, tradisi, kuliner, rumah adat, seni, dan pengalaman lokal masih tersebar di banyak sumber.',
      listIntro: 'Pengguna membutuhkan cara yang lebih mudah untuk:',
      items: [
        'menemukan budaya khas setiap provinsi.',
        'memahami konteks sejarah dan nilai budayanya.',
        'melihat hubungan antara budaya dan destinasi.',
        'menyusun rencana perjalanan berdasarkan minat.'
      ],
      closing: 'Dari kebutuhan tersebut, Goena Labs mengembangkan Jelajah Nusantara sebagai katalog budaya digital dan alat bantu perencanaan perjalanan.'
    },
    {
      title: 'Tantangan',
      subheading: 'Kurasi data yang sangat banyak',
      body: 'Cakupan 38 provinsi menghasilkan data yang besar dan beragam. Setiap provinsi memiliki karakteristik, istilah, sumber, dan bentuk warisan budaya yang berbeda.',
      listIntro: 'Tantangan utama:',
      items: [
        'memastikan objek berasal dari provinsi yang tepat.',
        'menghindari data duplikat.',
        'membedakan fakta, kurasi, contoh, dan data yang belum terverifikasi.',
        'menemukan sumber resmi untuk setiap informasi.',
        'memastikan gambar benar-benar menampilkan objek yang dijelaskan.',
        'memeriksa lisensi dan atribusi gambar.',
        'menjaga struktur data tetap konsisten.',
        'menyajikan informasi kompleks dalam antarmuka yang mudah dipahami.'
      ]
    },
    {
      title: 'Pendekatan',
      body: 'Goena Labs menggunakan pendekatan bertahap dan berbasis verifikasi:',
      steps: [
        {
          title: 'Membangun struktur data provinsi',
          items: ['destinasi.', 'budaya dan warisan.', 'kuliner.', 'pengalaman.', 'acara.']
        },
        {
          title: 'Mengutamakan sumber terpercaya',
          items: ['situs pemerintah.', 'lembaga kebudayaan.', 'UNESCO.', 'Wikimedia Commons dengan lisensi yang jelas.']
        },
        {
          title: 'Melakukan audit data',
          items: ['memeriksa ID duplikat.', 'memeriksa relasi antaritem.', 'memeriksa koordinat.', 'memeriksa status verifikasi.', 'menandai data yang belum memiliki sumber.']
        },
        {
          title: 'Melakukan audit media',
          items: ['memeriksa URL rusak.', 'memeriksa relevansi gambar.', 'mencatat sumber, lisensi, dan atribusi.', 'menghindari penggunaan gambar yang sama untuk objek berbeda.']
        },
        {
          title: 'Membangun pengalaman eksplorasi',
          items: ['peta interaktif.', 'halaman detail provinsi.', 'filter kategori.', 'galeri budaya dan destinasi.', 'Trip Planner berbasis perangkat.']
        },
        {
          title: 'Menunda fitur AI sampai fondasi data siap',
          items: ['AI tidak boleh mengarang objek, harga, jam buka, rute, atau status acara.', 'rekomendasi harus mengacu pada item yang sudah ada dan tervalidasi.']
        }
      ]
    },
    {
      title: 'Hasil',
      body: '',
      items: [
        'Terbentuk aplikasi web Jelajah Nusantara yang mencakup 38 provinsi Indonesia.',
        'Pengguna dapat menjelajahi budaya, destinasi, kuliner, pengalaman, dan acara berdasarkan provinsi.',
        'Tersedia peta interaktif untuk membantu pengguna menemukan wilayah dan konten terkait.',
        'Tersedia Trip Planner untuk menyusun rencana perjalanan secara lokal di perangkat.',
        'Aplikasi dapat digunakan sebagai PWA.',
        'Struktur data memiliki penanda status seperti verified, curated, example, dan unverified.',
        'Proses audit menemukan dan memperbaiki sejumlah masalah data, termasuk duplikasi objek dan media yang tidak relevan.',
        'Fondasi data dan media disiapkan agar pengembangan fitur rekomendasi dapat dilakukan dengan lebih aman dan terukur.'
      ],
      quote: 'Jelajah Nusantara membantu pengguna menemukan kekayaan budaya Indonesia dan menyusun rencana perjalanan berbasis provinsi melalui informasi yang terstruktur, bersumber, dan terus dikurasi.'
    }
  ]
}
