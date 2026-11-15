import type { ProjectContent } from './site'

export const jelajahNusantara: ProjectContent = {
  slug: 'jelajah-nusantara',
  title: 'Jelajah Nusantara',
  summary: 'Platform digital untuk mengenalkan kekayaan budaya, kuliner, destinasi, pengalaman, dan tradisi dari seluruh provinsi di Indonesia.',
  attribution: 'Produk Goena Labs',
  roleLabel: 'Peran Goena Labs',
  role: 'Pendiri, perancang, dan pengembang aplikasi',
  roleDescription: 'Goena Labs merancang dan mengembangkan aplikasi, serta memilih dan memeriksa informasi budaya dan perjalanan yang disajikan.',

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
        'menghindari informasi yang tercatat lebih dari sekali.',
        'membedakan fakta, kurasi, contoh, dan informasi yang belum diperiksa.',
        'menemukan sumber resmi untuk setiap informasi.',
        'memastikan gambar benar-benar menampilkan objek yang dijelaskan.',
        'memeriksa izin penggunaan dan mencantumkan sumber gambar.',
        'menata informasi dengan cara yang seragam.',
        'menyajikan informasi yang beragam dalam tampilan yang mudah dipahami.'
      ]
    },
    {
      title: 'Pendekatan',
      body: 'Goena Labs menyusun aplikasi secara bertahap dengan memeriksa informasi dan gambar yang digunakan:',
      steps: [
        {
          title: 'Mengelompokkan informasi per provinsi',
          items: ['destinasi.', 'budaya dan warisan.', 'kuliner.', 'pengalaman.', 'acara.']
        },
        {
          title: 'Mengutamakan sumber terpercaya',
          items: ['situs pemerintah.', 'lembaga kebudayaan.', 'UNESCO.', 'Wikimedia Commons dengan izin penggunaan yang jelas.']
        },
        {
          title: 'Memeriksa informasi',
          items: ['mencari catatan yang berulang.', 'memeriksa hubungan antarinformasi.', 'memeriksa lokasi pada peta.', 'memastikan informasi sudah diperiksa.', 'menandai informasi yang belum memiliki sumber.']
        },
        {
          title: 'Memeriksa gambar dan sumbernya',
          items: ['memeriksa tautan yang tidak dapat dibuka.', 'memastikan gambar sesuai dengan keterangannya.', 'mencatat sumber dan izin penggunaan gambar.', 'menghindari penggunaan gambar yang sama untuk objek berbeda.']
        },
        {
          title: 'Membangun pengalaman eksplorasi',
          items: ['peta interaktif.', 'halaman rincian provinsi.', 'pilihan berdasarkan kategori.', 'galeri budaya dan destinasi.', 'perencana perjalanan yang tersimpan di perangkat pengguna.']
        },
        {
          title: 'Menyiapkan informasi sebelum menambah saran perjalanan',
          items: ['fitur saran perjalanan dengan kecerdasan buatan ditunda sampai informasi siap.', 'saran nantinya harus mengacu pada informasi yang sudah diperiksa, termasuk tempat, harga, jam buka, rute, dan acara.']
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
        'Tersedia perencana perjalanan yang menyimpan rencana di perangkat pengguna.',
        'Aplikasi dapat dipasang dari peramban.',
        'Informasi dibedakan berdasarkan status pemeriksaannya, termasuk informasi yang sudah diperiksa, hasil kurasi, contoh, dan yang belum diperiksa.',
        'Pemeriksaan menemukan dan memperbaiki sejumlah catatan yang berulang dan gambar yang tidak sesuai.',
        'Informasi dan gambar terus diperiksa sebagai persiapan untuk pengembangan saran perjalanan.'
      ],
      quote: 'Jelajah Nusantara membantu pengguna menemukan kekayaan budaya Indonesia dan menyusun rencana perjalanan berbasis provinsi melalui informasi yang terstruktur, bersumber, dan terus dikurasi.'
    }
  ]
}
