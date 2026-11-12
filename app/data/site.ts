import { portfolioProjects } from "./portfolio-projects";
import { jelajahNusantara } from './jelajah-nusantara'

export const navigation = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Blog", to: "/blog" },
  { label: "About", to: "/about" },
  { label: "Hubungi Kami", to: "/contact" },
];

export const company = {
  heroVisual: {
    src: '/img/visual-goena-labs.webp',
    alt: 'Ilustrasi visual Goena Labs pada ruang kerja digital',
    width: 1408,
    height: 768
  },
  headline: "Building Technology That Moves Businesses Forward.",
  description:
    "GoenaLabs adalah software development dan product studio yang berfokus pada pengembangan solusi digital untuk membantu bisnis berkembang. Kami menggabungkan software engineering, riset, dan pemanfaatan artificial intelligence untuk membangun website, aplikasi, sistem informasi, serta produk digital yang relevan dengan kebutuhan nyata.",
  focus:
    "Software Engineering, AI Integration, and Digital Innovation for Real-World Business Needs.",
  mission:
    "Membantu bisnis, UMKM, dan organisasi memanfaatkan teknologi secara efektif melalui solusi digital yang praktis, terukur, dan berkelanjutan.",
  principles:
    "Kami percaya teknologi harus menyelesaikan masalah nyata. Setiap solusi dibangun dengan mempertimbangkan kebutuhan pengguna, kualitas teknis, kemudahan penggunaan, keamanan, dan keberlanjutan pengembangan.",
  approach:
    "Kami memulai setiap proyek dengan memahami kebutuhan dan permasalahan klien, melakukan analisis serta riset, merancang solusi, mengembangkan dan menguji sistem, kemudian melakukan deployment dan pemeliharaan. Setiap keputusan teknis didasarkan pada kebutuhan proyek, bukan sekadar mengikuti tren.",
  services:
    "Kami mengembangkan website dan aplikasi, sistem informasi, digitalisasi UMKM, integrasi AI, automasi proses bisnis, redesign dan maintenance website, serta software custom sesuai kebutuhan.",
};

export interface ProjectContent {
  slug: string;
  title: string;
  summary: string;
  role: string;
  roleDescription?: string
  attribution?: string;
  roleLabel?: string;
  source?: { label: string; url: string };
  technology?: string[];
  image?: { src: string; alt: string };
  url?: string;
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
  slug: string;
  title: string;
  summary: string;
  author?: string;
  date?: string;
  category?: string;
  image?: { src: string; alt: string };
  sections: { title: string; body: string }[];
}
export const projects: ProjectContent[] = [
  {
    slug: "warungku",
    title: "WarungKu — Teman Usaha Anda",
    summary:
      "Aplikasi kasir Android untuk membantu pemilik usaha kuliner mengelola transaksi, menu, keuangan, dan laporan usaha dalam satu aplikasi yang praktis.",
    role: "Founder, Product Developer & Software Engineer",
    attribution: 'Produk Goena Labs',
    roleLabel: 'Peran Goena Labs',
    technology: [
      "Android",
      "Local-First Architecture",
      "Excel Reporting",
      "Offline Data Management",
    ],
    image: {
      src: "/img/Gambar fitur Gratis.png",
      alt: "WarungKu Android Point of Sale Application",
    },
    url: "https://warungku.bagasuwaidha.my.id",
    sections: [
      {
        title: "Latar belakang",
        body: "Banyak pelaku UMKM kuliner masih mengandalkan pencatatan manual untuk mengelola transaksi, pemasukan, pengeluaran, dan laporan usaha. Solusi kasir yang tersedia terkadang membutuhkan perangkat tambahan, koneksi internet, atau biaya berlangganan.",
      },
      {
        title: "Tantangan",
        body: "Membangun aplikasi kasir yang mudah digunakan oleh pemilik usaha kecil, tetap dapat beroperasi tanpa koneksi internet, dan menyediakan fitur pengelolaan keuangan tanpa menambah kompleksitas operasional.",
      },
      {
        title: "Pendekatan",
        body: "Mengembangkan aplikasi Android dengan pendekatan local-first. Data transaksi dan operasional disimpan di perangkat pengguna. Fitur mencakup pencatatan penjualan, pengelolaan menu, pengeluaran, piutang pelanggan, laporan Excel, riwayat transaksi, serta pembuatan dan pembagian struk digital.",
      },
      {
        title: "Hasil",
        body: "Menghasilkan aplikasi kasir Android yang dapat digunakan untuk membantu operasional usaha kuliner, termasuk ketika tidak tersedia koneksi internet. WarungKu dirancang agar pelaku UMKM dapat memulai digitalisasi usaha tanpa harus berinvestasi pada perangkat kasir khusus.",
      },
    ],
  },
  jelajahNusantara,
  ...portfolioProjects,
];
export const articles: ArticleContent[] = [
  {
    slug: "digitalisasi-umkm-tidak-harus-mahal",
    title: "Digitalisasi UMKM Tidak Harus Mahal: Mulai dari Masalah yang Tepat",
    summary:
      "Digitalisasi bisnis bukan tentang menggunakan teknologi sebanyak mungkin. Pelajari bagaimana UMKM dapat memulai transformasi digital melalui solusi sederhana yang benar-benar membantu operasional.",
    author: "GoenaLabs",
    date: "2026-11-10",
    category: "Digital Transformation",
    image: {
      src: "/img/Digital Transformasi.jpg",
      alt: "Digital transformation for small and medium businesses",
    },
    sections: [
      {
        title: "Digitalisasi dimulai dari kebutuhan",
        body: "Banyak pelaku usaha menganggap digitalisasi harus dimulai dengan investasi besar. Padahal, langkah pertama justru memahami aktivitas bisnis yang paling sering menimbulkan masalah, seperti pencatatan transaksi, pengelolaan pelanggan, laporan keuangan, atau proses pemesanan.",
      },
      {
        title: "Pilih teknologi yang sesuai",
        body: "Tidak semua bisnis membutuhkan sistem yang kompleks. Website sederhana, aplikasi kasir, sistem informasi, atau automasi pekerjaan administratif dapat menjadi langkah awal yang memberikan manfaat nyata.",
      },
      {
        title: "Bangun secara bertahap",
        body: "Transformasi digital sebaiknya dilakukan secara bertahap. Mulai dari kebutuhan paling penting, evaluasi hasil implementasi, kemudian kembangkan sistem berdasarkan pertumbuhan bisnis.",
      },
      {
        title: "Teknologi sebagai investasi",
        body: "Teknologi yang tepat dapat membantu mengurangi pekerjaan berulang, meningkatkan akurasi pencatatan, dan memberikan informasi yang lebih baik untuk pengambilan keputusan bisnis.",
      },
    ],
  },
  {
    slug: "ai-dalam-pengembangan-software",
    title: "AI dalam Software Development: Lebih dari Sekadar Chatbot",
    summary:
      "Artificial Intelligence membuka peluang baru dalam pengembangan software, mulai dari integrasi layanan cerdas hingga automasi proses bisnis dan pengolahan data.",
    author: "GoenaLabs",
    date: "2026-11-10",
    category: "Artificial Intelligence",
    image: {
      src: "/img/AI dalam Software Development.jpg",
      alt: "Artificial intelligence integrated into software development",
    },
    sections: [
      {
        title: "Perubahan cara membangun software",
        body: "Artificial Intelligence mengubah cara developer merancang dan mengembangkan aplikasi. AI dapat membantu analisis kebutuhan, pembuatan dokumentasi, pengujian, hingga pengembangan fitur yang lebih cerdas.",
      },
      {
        title: "Integrasi AI dalam sistem bisnis",
        body: "AI dapat diintegrasikan ke dalam sistem yang sudah digunakan bisnis. Contohnya adalah customer support otomatis, pengolahan dokumen, klasifikasi data, rekomendasi produk, dan automasi pekerjaan administratif.",
      },
      {
        title: "Pentingnya pendekatan engineering",
        body: "Implementasi AI bukan hanya tentang menghubungkan aplikasi ke model AI. Sistem tetap membutuhkan validasi data, pengelolaan akses, keamanan, monitoring, penanganan kesalahan, dan evaluasi hasil.",
      },
      {
        title: "Membangun solusi yang relevan",
        body: "Teknologi AI sebaiknya diterapkan ketika memberikan manfaat yang terukur. Fokus utama bukan membuat sistem terlihat canggih, melainkan menyelesaikan permasalahan pengguna secara efektif dan berkelanjutan.",
      },
    ],
  },
];
export const projectPreview: ProjectContent = {
  slug: "pratinjau",
  title: "[Nama Proyek]",
  summary: "[Ringkasan masalah atau tujuan proyek]",
  role: "[Peran Goena Labs yang telah dikonfirmasi]",
  sections: [
    { title: "Latar belakang", body: "[Konteks dan tujuan proyek]" },
    { title: "Tantangan", body: "[Tantangan yang dihadapi dalam proyek]" },
    { title: "Pendekatan", body: "[Pendekatan dan keputusan yang diambil]" },
    {
      title: "Hasil",
      body: "[Hasil yang dapat dibuktikan dan diizinkan untuk dipublikasikan]",
    },
  ],
};
export const articlePreview: ArticleContent = {
  slug: "pratinjau",
  title: "[Judul Artikel]",
  summary: "[Ringkasan artikel]",
  sections: [
    { title: "[Judul bagian pembuka]", body: "[Isi pembuka artikel]" },
    {
      title: "[Judul pembahasan]",
      body: "[Pembahasan utama dan sumber pendukung yang relevan]",
    },
    { title: "[Judul penutup]", body: "[Isi penutup artikel]" },
  ],
};
export const contact = {
  email: "bagasuwaidha007@gmail.com",
  phone: "+62 896-1699-2877",
  address: null,
  social: {
    thread: "@goenalabs",
    instagram: "@goenalab",
  },
};
