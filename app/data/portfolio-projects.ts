import type { ProjectContent } from './site'

const portfolio = { label: 'Portofolio Bagas Uwaidha', url: 'https://bagasuwaidha.my.id/#work' }
const professional = {
  attribution: 'Karya profesional Bagas Uwaidha',
  roleLabel: 'Kontribusi Bagas Uwaidha',
  source: portfolio
}
const independent = {
  attribution: 'Proyek mandiri Bagas Uwaidha',
  roleLabel: 'Kontribusi Bagas Uwaidha',
  role: 'Pengembang proyek mandiri',
  source: { label: 'Portofolio Bagas Uwaidha', url: 'https://bagasuwaidha.my.id/#projects' }
}

export const portfolioProjects: ProjectContent[] = [
  {
    slug: 'indora', title: 'Website Yayasan INDORA',
    summary: 'Website Yayasan Indonesia Ramah Anak (INDORA), lembaga yang bergerak dalam perlindungan anak, pemberdayaan perempuan, dan penguatan keluarga.',
    attribution: 'Proyek Bagas Uwaidha', roleLabel: 'Peran dalam proyek',
    role: '[Rincian peran dan kontribusi pada website INDORA]',
    url: 'https://indora.bagasuwaidha.my.id',
    source: { label: 'Website Yayasan INDORA', url: 'https://indora.bagasuwaidha.my.id' },
    image: { src: '/projects/indora.webp', alt: 'Tangkapan layar beranda website Yayasan INDORA' },
    sections: [
      { title: 'Latar belakang', body: 'INDORA merupakan Yayasan Indonesia Ramah Anak. Situs publiknya menjadi rujukan untuk mengenal yayasan dan bidang kegiatannya.' },
      { title: 'Tantangan', body: '[Tantangan pengembangan website INDORA yang telah dikonfirmasi]' },
      { title: 'Pendekatan', body: '[Pendekatan teknis dan lingkup pengembangan website INDORA]' },
      { title: 'Hasil', body: 'Website publik dapat diakses melalui indora.bagasuwaidha.my.id. [Hasil dan kontribusi lain yang boleh dipublikasikan]' }
    ]
  },
  {
    ...professional, slug: 'company-profile-product-catalog', title: 'Company Profile & Product Catalog',
    summary: 'Website perusahaan dan katalog produk responsif untuk menyajikan profil, varian produk, sertifikasi, serta peta produk.',
    role: 'Full-Stack Developer: UI/UX, frontend, backend, implementasi konten, dan deployment.',
    technology: ['Next.js', 'Tailwind CSS', 'Leaflet', 'TypeScript', 'Mantine UI'],
    image: { src: '/projects/javis-profile.webp', alt: 'Website company profile dan katalog produk dari portofolio Bagas Uwaidha' },
    sections: [
      { title: 'Latar belakang', body: 'Website sebelumnya memerlukan penyajian informasi perusahaan dan navigasi katalog yang lebih jelas.' },
      { title: 'Tantangan', body: 'Menata profil perusahaan, produk, varian, dan sertifikasi dalam tampilan yang konsisten serta responsif.' },
      { title: 'Pendekatan', body: 'Mengembangkan halaman profil, katalog, dan detail produk. Konten diimplementasikan langsung dalam kode; pembaruannya dilakukan melalui perubahan kode.' },
      { title: 'Hasil', body: 'Website dan katalog produk dikembangkan dengan antarmuka yang konsisten. Portofolio sumber mencatat status produksi serta fitur Product Map, integrasi Inaproc, dan dark mode.' }
    ]
  },
  {
    ...professional, slug: 'smart-apj', title: 'Smart APJ',
    summary: 'Sistem monitoring Smart APJ yang menghubungkan perangkat fisik, komunikasi MQTT, backend, dan aplikasi mobile.',
    role: 'Full-Stack Developer di bidang R&D: desain API, pengembangan backend, integrasi MQTT, database, dan pengujian.',
    technology: ['Node.js', 'MQTT', 'PostgreSQL', 'REST API', 'Recharts', 'Shadcn UI'],
    image: { src: '/projects/smart-apj.webp', alt: 'Antarmuka monitoring Smart APJ dari portofolio Bagas Uwaidha' },
    sections: [
      { title: 'Latar belakang', body: 'Tim memerlukan koneksi antara perangkat fisik dan aplikasi untuk monitoring serta validasi integrasi data.' },
      { title: 'Tantangan', body: 'Menjaga sinkronisasi data dan status perangkat ketika sistem terhubung dengan beberapa sumber data.' },
      { title: 'Pendekatan', body: 'Mengintegrasikan perangkat melalui MQTT dan menghubungkan aplikasi mobile dengan backend melalui REST API. Pengujian dilakukan pada lingkungan staging dan demonstrasi produk.' },
      { title: 'Hasil', body: 'Integrasi perangkat dan aplikasi dibawa ke staging serta digunakan untuk demonstrasi produk. Proyek ini tidak dipresentasikan sebagai peluncuran produksi.' }
    ]
  },
  {
    ...professional, slug: 'rd-tracker', title: 'R&D Tracker',
    summary: 'Aplikasi internal untuk alur kerja sprint, tugas, blocker, OKR, dan penyusunan laporan mingguan R&D.',
    role: 'Full-Stack Developer: desain workflow, frontend dan backend, database, ekspor PDF, serta pengujian.',
    technology: ['Next.js', 'PostgreSQL', 'REST API', 'PWA'],
    image: { src: '/projects/rd-tracker.webp', alt: 'Antarmuka R&D Tracker untuk tugas dan laporan mingguan' },
    sections: [
      { title: 'Latar belakang', body: 'Tim membutuhkan perencanaan pekerjaan, pemantauan perkembangan, dan penyusunan laporan mingguan yang terstruktur.' },
      { title: 'Tantangan', body: 'Menghubungkan sprint, tugas, blocker, rencana berikutnya, lampiran, draft, dan perubahan status dalam satu alur.' },
      { title: 'Pendekatan', body: 'Menerjemahkan proses R&D menjadi workflow aplikasi, dilengkapi editor Markdown dan pembuatan laporan PDF.' },
      { title: 'Hasil', body: 'Aplikasi menghubungkan tugas dan pelaporan mingguan dengan dukungan ekspor PDF. Portofolio sumber mencatat penggunaannya sebagai sistem internal dalam produksi.' }
    ]
  },
  {
    ...professional, slug: 'fimosa-pos', title: 'Fimosa POS',
    summary: 'Aplikasi point-of-sale berbasis web untuk operasional kasir internal PT Fimosa Technology Indonesia.',
    role: 'Full-Stack Developer: analisis produk, prototyping dengan Figma, serta pengembangan frontend dan backend.',
    technology: ['Nuxt.js', 'Vuetify', 'Express.js', 'MikroORM', 'Redis', 'Pinia'],
    image: { src: '/projects/fimosa-pos.webp', alt: 'Antarmuka Fimosa POS dari portofolio Bagas Uwaidha' },
    sections: [
      { title: 'Latar belakang', body: 'Pengembangan aplikasi web internal untuk mendukung operasional kasir perusahaan.' },
      { title: 'Tantangan', body: '[Rincian tantangan Fimosa POS yang dapat dipublikasikan]' },
      { title: 'Pendekatan', body: 'Mengerjakan analisis produk dan prototipe antarmuka sebelum mengembangkan frontend serta backend.' },
      { title: 'Hasil', body: 'Portofolio sumber mencatat penyelesaian website secara menyeluruh, dari analisis dan prototipe hingga implementasi frontend dan backend.' }
    ]
  },
  {
    ...professional, slug: 'fimosa-erp', title: 'Fimosa ERP',
    summary: 'Aplikasi ERP internal PT Fimosa Technology Indonesia yang mencakup pembelian, penjualan, inventori, keuangan, dan pelaporan.',
    role: 'Full-Stack Developer: analisis produk, prototyping dengan Figma, serta pengembangan frontend dan backend.',
    image: { src: '/projects/fimosa.webp', alt: 'Antarmuka Fimosa' },
    technology: ['Nuxt.js', 'Vuetify', 'Express.js', 'MikroORM', 'Redis', 'Pinia'],
    sections: [
      { title: 'Latar belakang', body: 'Pengembangan sistem ERP berbasis web untuk kebutuhan operasional internal perusahaan.' },
      { title: 'Tantangan', body: '[Rincian tantangan Fimosa ERP yang dapat dipublikasikan]' },
      { title: 'Pendekatan', body: 'Mengerjakan analisis, prototipe, dan implementasi frontend serta backend untuk modul pembelian, penjualan, produk, inventori, jurnal, dan laporan.' },
      { title: 'Hasil', body: 'Portofolio sumber mencatat website ERP selesai dikembangkan dari tahap analisis hingga implementasi. Tidak ada metrik dampak atau data internal perusahaan yang ditambahkan.' }
    ]
  },
  {
    ...professional, slug: 'cv-andita', title: 'CV Andita Company Profile',
    summary: 'Website profil perusahaan responsif dengan konten dinamis yang dikelola melalui headless CMS Strapi.',
    role: 'Full-Stack Developer: desain UI, frontend responsif, integrasi CMS dan REST API, pengujian, serta deployment.',
    technology: ['Next.js', 'Tailwind CSS', 'Strapi', 'REST API', 'Vercel', 'Railway'],
    image: { src: '/projects/cv-andita.webp', alt: 'Website company profile CV Andita dari portofolio Bagas Uwaidha' },
    sections: [
      { title: 'Latar belakang', body: 'Pengembangan website profil CV Andita dengan pengelolaan konten dinamis.' },
      { title: 'Tantangan', body: '[Rincian tantangan pengembangan website CV Andita]' },
      { title: 'Pendekatan', body: 'Merancang antarmuka responsif, mengintegrasikan Strapi melalui REST API, lalu melakukan pengujian dan deployment menggunakan Vercel serta Railway.' },
      { title: 'Hasil', body: 'Website profil perusahaan dikembangkan dan dideploy dengan integrasi CMS untuk pembaruan konten, sebagaimana dicatat dalam portofolio sumber.' }
    ]
  },
  {
    ...independent, slug: 'docugen-ai', title: 'DocuGen AI',
    summary: 'Eksperimen generator README berbantuan AI untuk membantu pengembang menyusun dokumentasi proyek yang lebih terstruktur.',
    technology: ['Next.js', 'AI', 'Tailwind CSS'],
    image: { src: '/projects/docugen-ai.webp', alt: 'Antarmuka proyek DocuGen AI' },
    url: 'https://github.com/indogegewepe/DocuGen-AI',
    sections: [
      { title: 'Latar belakang', body: 'Eksplorasi pemanfaatan AI untuk penyusunan README dan dokumentasi proyek pengembang.' },
      { title: 'Tantangan', body: '[Rincian tantangan pengembangan DocuGen AI]' },
      { title: 'Pendekatan', body: 'Membangun generator README berbasis Next.js dengan antarmuka Tailwind CSS dan bantuan AI.' },
      { title: 'Hasil', body: 'Proyek dan repositorinya dipublikasikan dalam portofolio pribadi. [Hasil evaluasi yang dapat dibuktikan]' }
    ]
  },
  {
    ...independent, slug: 'university-course-timetabling', title: 'University Course Timetabling System',
    summary: 'Sistem penjadwalan kuliah berbasis web yang menggabungkan kendala dinamis dan algoritma Grey Wolf Optimizer.',
    technology: ['Nuxt.js', 'FastAPI', 'Supabase'],
    image: { src: '/projects/timetabling.webp', alt: 'Antarmuka University Course Timetabling System' },
    url: 'https://github.com/indogegewepe/Skripsiku',
    sections: [
      { title: 'Latar belakang', body: 'Proyek penjadwalan perkuliahan untuk University Course Timetabling Problem, yang juga dicantumkan sebagai topik skripsi pada portofolio pribadi.' },
      { title: 'Tantangan', body: 'Menyusun penjadwalan dengan mempertimbangkan kendala dinamis dalam permasalahan penjadwalan kuliah.' },
      { title: 'Pendekatan', body: 'Menggabungkan antarmuka web, backend, database, dan Grey Wolf Optimizer menggunakan Nuxt.js, FastAPI, serta Supabase.' },
      { title: 'Hasil', body: 'Sistem dan repositorinya dicantumkan dalam portofolio pribadi. [Hasil pengujian optimasi yang telah dikonfirmasi]' }
    ]
  },
  {
    ...independent, slug: 'whatsapp-nutrition-bot', title: 'WhatsApp Nutrition Bot',
    summary: 'Bot WhatsApp untuk memberikan informasi gizi dan mendukung pencatatan asupan makanan melalui percakapan.',
    technology: ['WWeb.js', 'Google Translate API', 'QR Code Terminal'],
    image: { src: '/projects/bot-whatsapp.jpg', alt: 'Antarmuka Bot Whatsapp' },
    url: 'https://github.com/indogegewepe/Bot-Whatsapp',
    sections: [
      { title: 'Latar belakang', body: 'Eksplorasi antarmuka percakapan WhatsApp untuk akses informasi nutrisi dan pencatatan asupan makanan.' },
      { title: 'Tantangan', body: '[Rincian tantangan pengembangan WhatsApp Nutrition Bot]' },
      { title: 'Pendekatan', body: 'Mengembangkan bot menggunakan WWeb.js, Google Translate API, dan QR Code Terminal, sesuai teknologi yang dicantumkan pada portofolio sumber.' },
      { title: 'Hasil', body: 'Bot dan repositorinya dicantumkan sebagai proyek mandiri. [Hasil pengujian bot yang telah dikonfirmasi]' }
    ]
  },
  {
    ...independent, slug: 'find-the-different', title: 'Find The Different',
    summary: 'Proyek game edukasi dengan aktivitas pengamatan visual dan latihan fokus untuk anak.',
    technology: ['Unity', 'C#'],
    image: { src: '/projects/find-the-different.webp', alt: 'Tampilan game edukasi Find The Different' },
    url: 'https://github.com/indogegewepe/GameDev',
    sections: [
      { title: 'Latar belakang', body: 'Pengembangan game edukasi yang berpusat pada aktivitas mengamati perbedaan visual.' },
      { title: 'Tantangan', body: '[Rincian tantangan desain dan pengembangan game]' },
      { title: 'Pendekatan', body: 'Membangun game menggunakan Unity dan C#, sesuai teknologi pada portofolio sumber.' },
      { title: 'Hasil', body: 'Repositori dan tautan APK dicantumkan pada portofolio pribadi. Tidak ada klaim efektivitas pembelajaran atau metrik pengguna yang ditambahkan.' }
    ]
  },
  {
    slug: 'radar-emosi',
    title: 'Radar Emosi',
    summary: 'Media pembelajaran berbasis website untuk mengekspresikan perasaan melalui pilihan emotikon. Ditujukan bagi murid kelas 11 SMA pada papan interaktif digital.',
    attribution: 'Media pembelajaran berbasis website',
    roleLabel: 'Peran dalam proyek',
    role: '[Rincian peran dan kontribusi pada Radar Emosi]',
    image: { src: '/projects/emoticon perasaan.png', alt: 'Tampilan website emoticon perasaan' },
    url: 'https://emoticon-perasaan.vercel.app/',
    source: { label: 'Website Radar Emosi', url: 'https://emoticon-perasaan.vercel.app/' },
    sections: [
      { title: 'Latar belakang', body: 'Radar Emosi merupakan media interaktif untuk menggambarkan perasaan murid kelas 11 SMA melalui pilihan emotikon.' },
      { title: 'Tantangan', body: '[Tantangan pengembangan media Radar Emosi]' },
      { title: 'Pendekatan', body: 'Menggunakan pilihan emotikon dalam antarmuka website yang ditujukan untuk papan interaktif digital, sesuai deskripsi situs.' },
      { title: 'Hasil', body: 'Media tersedia melalui emoticon-perasaan.vercel.app. [Hasil penggunaan atau evaluasi pembelajaran yang telah dikonfirmasi]' }
    ]
  },
  {
    slug: 'lorong-waktu-nusantara',
    title: 'Lorong Waktu Nusantara: Misi Sidang 1945',
    summary: 'Game pembelajaran Pendidikan Pancasila berbasis website untuk kelas 11 SMA, dengan latar sidang BPUPKI dan PPKI pada 1945.',
    attribution: 'Media pembelajaran berbasis website',
    roleLabel: 'Peran dalam proyek',
    image: { src: '/projects/lorong waktu nusantara.png', alt: 'Tampilan website game lorong waktu nusantara' },
    role: '[Rincian peran dan kontribusi pada Lorong Waktu Nusantara]',
    url: 'https://gamepancasila.vercel.app/',
    source: { label: 'Website Lorong Waktu Nusantara', url: 'https://gamepancasila.vercel.app/' },
    sections: [
      { title: 'Latar belakang', body: 'Media pembelajaran Pendidikan Pancasila untuk murid kelas 11 SMA dengan konteks sejarah sidang BPUPKI dan PPKI pada 1945.' },
      { title: 'Tantangan', body: '[Tantangan pengembangan game pembelajaran Pancasila]' },
      { title: 'Pendekatan', body: 'Menyajikan materi melalui game interaktif berbasis website. Deskripsi situs menyebut pendekatan Culturally Responsive Teaching (CRT).' },
      { title: 'Hasil', body: 'Media tersedia melalui gamepancasila.vercel.app. [Hasil penggunaan atau evaluasi pembelajaran yang telah dikonfirmasi]' }
    ]
  },
  {
    slug: 'jurnal-penjelajah-pancasila',
    title: 'Jurnal Penjelajah Pancasila',
    summary: 'Media pembelajaran berbasis website berupa flipbook interaktif dan naskah modul Pendidikan Pancasila kelas 10 SMA, dengan materi sejarah perumusan BPUPKI dan PPKI.',
    attribution: 'Media pembelajaran berbasis website',
    roleLabel: 'Peran dalam proyek',
    image: { src: '/projects/flip book pancasila.png', alt: 'Tampilan website flip book pancasila' },
    role: '[Rincian peran dan kontribusi pada Jurnal Penjelajah Pancasila]',
    url: 'https://flipbookpancasila.vercel.app/',
    source: { label: 'Website Jurnal Penjelajah Pancasila', url: 'https://flipbookpancasila.vercel.app/' },
    sections: [
      { title: 'Latar belakang', body: 'Media Pendidikan Pancasila untuk kelas 10 SMA, Bab 1 Unit 1, dengan tema penjelajahan sejarah perumusan BPUPKI dan PPKI.' },
      { title: 'Tantangan', body: '[Tantangan pengembangan flipbook pembelajaran Pancasila]' },
      { title: 'Pendekatan', body: 'Menyajikan bahan pembelajaran melalui flipbook interaktif dan naskah modul berbasis website, sesuai deskripsi situs.' },
      { title: 'Hasil', body: 'Media tersedia melalui flipbookpancasila.vercel.app. [Hasil penggunaan atau evaluasi pembelajaran yang telah dikonfirmasi]' }
    ]
  }
]
