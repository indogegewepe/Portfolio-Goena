import { portfolioProjects } from './portfolio-projects'
import { jelajahNusantara } from './jelajah-nusantara'
import { privatKu } from './privatku'
import { foodPeople } from './food-people'

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Hubungi Kami', to: '/contact' }
]

export const company = {
  heroVisual: {
    src: '/img/visual-goena-labs.webp',
    alt: 'Ilustrasi visual Goena Labs pada ruang kerja digital',
    width: 1408,
    height: 768
  },
  headline: 'Website dan aplikasi untuk mendukung usaha Anda.',
  description:
    'Goena Labs merancang dan mengembangkan website serta aplikasi untuk bisnis, UMKM, dan organisasi. Kami berangkat dari kebutuhan sehari-hari, mulai dari mengenalkan usaha, mencatat transaksi, hingga mengelola pekerjaan.',
  focus:
    'Dari mengenalkan usaha hingga merapikan pencatatan dan pekerjaan sehari-hari.',
  mission:
    'Membantu bisnis, UMKM, dan organisasi menggunakan website serta aplikasi sesuai kebutuhan dan kemampuan usahanya.',
  principles:
    'Kami mengutamakan kebutuhan orang yang akan menggunakan hasil pekerjaan kami. Kemudahan penggunaan, keamanan, dan perawatan menjadi pertimbangan sejak awal.',
  approach:
    'Kami mendengarkan kebutuhan klien, mempelajari kegiatan usahanya, lalu merancang dan membuat website atau aplikasi yang sesuai. Sebelum digunakan, hasilnya diperiksa bersama. Kami juga membantu peluncuran dan perawatan setelahnya.',
  services:
    'Kami membuat website dan aplikasi sesuai kebutuhan usaha, membantu pencatatan dan pengelolaan pekerjaan, serta memperbarui tampilan dan merawat website yang sudah ada.'
}

export interface ProjectContent {
  slug: string
  title: string
  summary: string
  role: string
  roleDescription?: string
  attribution?: string
  roleLabel?: string
  source?: { label: string, url: string }
  image?: { src: string, alt: string }
  url?: string
  sections: {
    title: string
    body: string
    subheading?: string
    listIntro?: string
    items?: string[]
    closing?: string
    steps?: { title: string, items: string[] }[]
    quote?: string
  }[]
}
export interface ArticleContent {
  slug: string
  title: string
  summary: string
  author?: string
  date?: string
  category?: string
  image?: { src: string, alt: string }
  sections: { title: string, body: string }[]
}
export const projects: ProjectContent[] = [
  foodPeople,
  privatKu,
  {
    slug: 'warungku',
    title: 'WarungKu — Teman Usaha Anda',
    summary:
      'Aplikasi kasir Android untuk membantu pemilik usaha kuliner mengelola transaksi, menu, keuangan, dan laporan usaha dalam satu aplikasi yang praktis.',
    role: 'Pendiri, perancang, dan pengembang aplikasi',
    attribution: 'Produk Goena Labs',
    roleLabel: 'Peran Goena Labs',
    image: {
      src: '/img/Gambar fitur Gratis.png',
      alt: 'Tampilan aplikasi kasir WarungKu'
    },
    url: 'https://warungku.bagasuwaidha.my.id',
    sections: [
      {
        title: 'Latar belakang',
        body: 'Banyak pelaku UMKM kuliner masih mengandalkan pencatatan manual untuk mengelola transaksi, pemasukan, pengeluaran, dan laporan usaha. Solusi kasir yang tersedia terkadang membutuhkan perangkat tambahan, koneksi internet, atau biaya berlangganan.'
      },
      {
        title: 'Tantangan',
        body: 'Membangun aplikasi kasir yang mudah digunakan oleh pemilik usaha kecil, tetap dapat beroperasi tanpa koneksi internet, dan menyediakan fitur pengelolaan keuangan tanpa menambah kompleksitas operasional.'
      },
      {
        title: 'Pendekatan',
        body: 'WarungKu menyimpan catatan usaha di perangkat pengguna agar tetap dapat digunakan tanpa internet. Pemilik usaha dapat mencatat penjualan, mengelola menu, memantau pengeluaran dan piutang, mengunduh laporan, serta membuat dan membagikan struk.'
      },
      {
        title: 'Hasil',
        body: 'Menghasilkan aplikasi kasir Android yang dapat digunakan untuk membantu operasional usaha kuliner, termasuk ketika tidak tersedia koneksi internet. WarungKu dirancang agar pelaku UMKM dapat memulai digitalisasi usaha tanpa harus berinvestasi pada perangkat kasir khusus.'
      }
    ]
  },
  jelajahNusantara,
  ...portfolioProjects
]
export const articles: ArticleContent[] = [
  {
    slug: 'digitalisasi-umkm-tidak-harus-mahal',
    title: 'Digitalisasi UMKM Tidak Harus Mahal: Mulai dari Masalah yang Tepat',
    summary:
      'Mulai dari kebutuhan usaha Anda: mencatat penjualan, mengelola pelanggan, atau menyusun laporan. Artikel ini membahas cara memilih alat bantu yang sesuai dan menggunakannya secara bertahap.',
    author: 'GoenaLabs',
    date: '2026-11-10',
    category: 'Pengelolaan usaha',
    image: {
      src: '/img/Digital Transformasi.jpg',
      alt: 'Ilustrasi penggunaan aplikasi untuk usaha kecil'
    },
    sections: [
      {
        title: 'Digitalisasi dimulai dari kebutuhan',
        body: 'Banyak pelaku usaha menganggap digitalisasi harus dimulai dengan investasi besar. Padahal, langkah pertama justru memahami aktivitas bisnis yang paling sering menimbulkan masalah, seperti pencatatan transaksi, pengelolaan pelanggan, laporan keuangan, atau proses pemesanan.'
      },
      {
        title: 'Pilih teknologi yang sesuai',
        body: 'Website sederhana, aplikasi kasir, atau alat bantu pencatatan bisa menjadi langkah awal. Pilih berdasarkan pekerjaan yang paling membutuhkan bantuan.'
      },
      {
        title: 'Bangun secara bertahap',
        body: 'Mulai dari kebutuhan paling penting, periksa apakah alat yang dipilih membantu pekerjaan, lalu sesuaikan penggunaannya seiring pertumbuhan usaha.'
      },
      {
        title: 'Teknologi sebagai investasi',
        body: 'Teknologi yang tepat dapat membantu mengurangi pekerjaan berulang, meningkatkan akurasi pencatatan, dan memberikan informasi yang lebih baik untuk pengambilan keputusan bisnis.'
      }
    ]
  },
  {
    slug: 'ai-dalam-pengembangan-software',
    title: 'Kecerdasan buatan untuk membantu pekerjaan usaha',
    summary:
      'Kecerdasan buatan dapat membantu menjawab pertanyaan pelanggan, mengolah dokumen, dan mengurangi pekerjaan berulang. Penggunaannya perlu disesuaikan dengan kebutuhan usaha dan tetap diperiksa.',
    author: 'GoenaLabs',
    date: '2026-11-10',
    category: 'Kecerdasan buatan',
    image: {
      src: '/img/AI dalam Software Development.jpg',
      alt: 'Ilustrasi kecerdasan buatan sebagai alat bantu kerja'
    },
    sections: [
      {
        title: 'Membantu persiapan pekerjaan',
        body: 'Kecerdasan buatan dapat membantu tim merangkum kebutuhan, menulis panduan, dan memeriksa pekerjaan saat membuat aplikasi. Tim tetap perlu menilai ketepatan hasilnya.'
      },
      {
        title: 'Kegunaan dalam kegiatan usaha',
        body: 'Usaha dapat menggunakan kecerdasan buatan untuk membantu menjawab pertanyaan pelanggan, merangkum dokumen, mengelompokkan catatan, dan menyarankan produk. Pilihan penggunaannya bergantung pada kebutuhan usaha.'
      },
      {
        title: 'Hasil tetap perlu diperiksa',
        body: 'Tim perlu memeriksa kebenaran informasi, menentukan siapa yang boleh mengakses data, dan menjaga keamanannya. Jika hasilnya keliru, harus ada cara untuk memperbaikinya.'
      },
      {
        title: 'Memilih penggunaan yang bermanfaat',
        body: 'Gunakan kecerdasan buatan ketika manfaatnya bagi pekerjaan sudah jelas. Periksa apakah penggunaannya membantu menyelesaikan kebutuhan usaha dan dapat dirawat dalam jangka panjang.'
      }
    ]
  }
]
export const projectPreview: ProjectContent = {
  slug: 'pratinjau',
  title: '[Nama Proyek]',
  summary: '[Ringkasan masalah atau tujuan proyek]',
  role: '[Peran Goena Labs yang telah dikonfirmasi]',
  sections: [
    { title: 'Latar belakang', body: '[Konteks dan tujuan proyek]' },
    { title: 'Tantangan', body: '[Tantangan yang dihadapi dalam proyek]' },
    { title: 'Pendekatan', body: '[Pendekatan dan keputusan yang diambil]' },
    {
      title: 'Hasil',
      body: '[Hasil yang dapat dibuktikan dan diizinkan untuk dipublikasikan]'
    }
  ]
}
export const articlePreview: ArticleContent = {
  slug: 'pratinjau',
  title: '[Judul Artikel]',
  summary: '[Ringkasan artikel]',
  sections: [
    { title: '[Judul bagian pembuka]', body: '[Isi pembuka artikel]' },
    {
      title: '[Judul pembahasan]',
      body: '[Pembahasan utama dan sumber pendukung yang relevan]'
    },
    { title: '[Judul penutup]', body: '[Isi penutup artikel]' }
  ]
}
export const contact = {
  email: 'bagasuwaidha007@gmail.com',
  phone: '+62 896-1699-2877',
  address: null,
  social: [
    { name: 'Threads', icon: 'simple-icons:threads', value: '@goenalabs', href: 'https://www.threads.com/@goenalabs' },
    { name: 'Instagram', icon: 'simple-icons:instagram', value: '@goenalab', href: 'https://www.instagram.com/goenalab' },
    { name: 'Facebook', icon: 'simple-icons:facebook', value: '@goenalabs', href: 'https://web.facebook.com/goenalabs' },
    { name: 'YouTube', icon: 'simple-icons:youtube', value: '@goenalabs', href: 'https://youtube.com/@goenalabs' },
    { name: 'TikTok', icon: 'simple-icons:tiktok', value: '@goenalabs', href: 'https://www.tiktok.com/@goenalabs' }
  ]
}
