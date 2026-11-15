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
    summary: 'Website perusahaan untuk mengenalkan profil usaha, pilihan produk, sertifikasi, dan peta produk.',
    role: 'Merancang tampilan, mengembangkan website, menata isi, dan membantu peluncuran.',
    image: { src: '/projects/javis-profile.webp', alt: 'Website company profile dan katalog produk dari portofolio Bagas Uwaidha' },
    sections: [
      { title: 'Latar belakang', body: 'Website sebelumnya memerlukan penyajian informasi perusahaan dan navigasi katalog yang lebih jelas.' },
      { title: 'Tantangan', body: 'Menata informasi perusahaan dan produk agar mudah ditemukan serta nyaman dibaca di berbagai ukuran layar.' },
      { title: 'Pendekatan', body: 'Menyusun halaman profil perusahaan, katalog, dan rincian produk agar pengunjung dapat menemukan informasi yang dibutuhkan. Pembaruan isi dilakukan oleh pengembang website.' },
      { title: 'Hasil', body: 'Website dan katalog produk telah digunakan, dengan peta produk, keterhubungan dengan Inaproc, dan pilihan tampilan gelap.' }
    ]
  },
  {
    ...professional, slug: 'smart-apj', title: 'Smart APJ',
    summary: 'Aplikasi untuk memantau perangkat dan melihat informasinya melalui ponsel.',
    role: 'Mengembangkan hubungan antara perangkat dan aplikasi, mengelola penyimpanan informasi, serta melakukan pengujian.',
    image: { src: '/projects/smart-apj.webp', alt: 'Tampilan pemantauan Smart APJ dari portofolio Bagas Uwaidha' },
    sections: [
      { title: 'Latar belakang', body: 'Tim membutuhkan cara untuk melihat informasi perangkat melalui aplikasi dan memastikan catatannya sesuai.' },
      { title: 'Tantangan', body: 'Menjaga agar informasi dan kondisi perangkat yang ditampilkan aplikasi sesuai dengan catatan dari berbagai sumber.' },
      { title: 'Pendekatan', body: 'Menghubungkan perangkat dengan aplikasi ponsel, lalu memeriksa pertukaran informasinya dalam uji coba dan peragaan produk.' },
      { title: 'Hasil', body: 'Perangkat dan aplikasi telah dihubungkan untuk uji coba dan peragaan produk. Penggunaannya masih pada tahap pengujian.' }
    ]
  },
  {
    ...professional, slug: 'rd-tracker', title: 'R&D Tracker',
    summary: 'Aplikasi internal untuk merencanakan tugas, mencatat kendala, memantau sasaran kerja, dan menyusun laporan mingguan tim riset dan pengembangan.',
    role: 'Merancang alur kerja, mengembangkan aplikasi dan laporan, serta melakukan pengujian.',
    image: { src: '/projects/rd-tracker.webp', alt: 'Tampilan R&D Tracker untuk tugas dan laporan mingguan' },
    sections: [
      { title: 'Latar belakang', body: 'Tim membutuhkan perencanaan pekerjaan, pemantauan perkembangan, dan penyusunan laporan mingguan yang terstruktur.' },
      { title: 'Tantangan', body: 'Menghubungkan rencana kerja, tugas, kendala, lampiran, dan perkembangan pekerjaan agar mudah diikuti oleh tim.' },
      { title: 'Pendekatan', body: 'Menyesuaikan aplikasi dengan cara kerja tim riset dan pengembangan, termasuk penulisan catatan dan pembuatan laporan yang dapat diunduh.' },
      { title: 'Hasil', body: 'Tim menggunakan aplikasi ini untuk mengelola tugas dan menyusun laporan mingguan yang dapat diunduh.' }
    ]
  },
  {
    ...professional, slug: 'fimosa-pos', title: 'Fimosa POS',
    summary: 'Aplikasi kasir yang digunakan melalui website untuk kebutuhan internal PT Fimosa Technology Indonesia.',
    role: 'Mempelajari kebutuhan, merancang tampilan awal, dan mengembangkan aplikasi.',
    image: { src: '/projects/fimosa-pos.webp', alt: 'Tampilan Fimosa POS dari portofolio Bagas Uwaidha' },
    sections: [
      { title: 'Latar belakang', body: 'Pengembangan aplikasi web internal untuk mendukung operasional kasir perusahaan.' },
      { title: 'Tantangan', body: '[Rincian tantangan Fimosa POS yang dapat dipublikasikan]' },
      { title: 'Pendekatan', body: 'Mempelajari kebutuhan kasir dan menyusun rancangan tampilan sebelum membuat aplikasi.' },
      { title: 'Hasil', body: 'Aplikasi kasir selesai dikembangkan, mulai dari mempelajari kebutuhan hingga membuat tampilan dan fungsi aplikasi.' }
    ]
  },
  {
    ...professional, slug: 'fimosa-erp', title: 'Fimosa ERP',
    summary: 'Aplikasi pengelolaan usaha internal PT Fimosa Technology Indonesia untuk pembelian, penjualan, persediaan, keuangan, dan laporan.',
    role: 'Mempelajari kebutuhan, merancang tampilan awal, dan mengembangkan aplikasi.',
    image: { src: '/projects/fimosa.webp', alt: 'Tampilan Fimosa' },
    sections: [
      { title: 'Latar belakang', body: 'Perusahaan membutuhkan aplikasi yang dapat diakses melalui website untuk mengelola kegiatan internalnya.' },
      { title: 'Tantangan', body: '[Rincian tantangan Fimosa ERP yang dapat dipublikasikan]' },
      { title: 'Pendekatan', body: 'Mempelajari kebutuhan perusahaan, menyusun rancangan, lalu membuat bagian pembelian, penjualan, produk, persediaan, pencatatan keuangan, dan laporan.' },
      { title: 'Hasil', body: 'Aplikasi pengelolaan usaha selesai dikembangkan dari tahap mempelajari kebutuhan hingga pembuatan aplikasi.' }
    ]
  },
  {
    ...professional, slug: 'cv-andita', title: 'CV Andita Company Profile',
    summary: 'Website profil perusahaan dengan isi yang dapat diperbarui melalui halaman pengelolaan.',
    role: 'Merancang tampilan, mengembangkan website dan pengelolaan isinya, melakukan pengujian, serta membantu peluncuran.',
    image: { src: '/projects/cv-andita.webp', alt: 'Website company profile CV Andita dari portofolio Bagas Uwaidha' },
    sections: [
      { title: 'Latar belakang', body: 'CV Andita membutuhkan website profil perusahaan dengan isi yang dapat diperbarui.' },
      { title: 'Tantangan', body: '[Rincian tantangan pengembangan website CV Andita]' },
      { title: 'Pendekatan', body: 'Merancang tampilan yang menyesuaikan ukuran layar, menyediakan halaman pengelolaan isi, lalu memeriksa dan meluncurkan website.' },
      { title: 'Hasil', body: 'Website profil perusahaan telah diluncurkan dengan halaman pengelolaan untuk memperbarui isinya.' }
    ]
  },
  {
    ...independent, slug: 'docugen-ai', title: 'DocuGen AI',
    summary: 'Proyek percobaan untuk membantu pembuat aplikasi menyusun panduan proyek dengan bantuan kecerdasan buatan.',
    image: { src: '/projects/docugen-ai.webp', alt: 'Tampilan proyek DocuGen AI' },
    url: 'https://github.com/indogegewepe/DocuGen-AI',
    sections: [
      { title: 'Latar belakang', body: 'Mencoba penggunaan kecerdasan buatan untuk membantu menulis penjelasan dan panduan proyek aplikasi.' },
      { title: 'Tantangan', body: '[Rincian tantangan pengembangan DocuGen AI]' },
      { title: 'Pendekatan', body: 'Membuat alat bantu penulisan panduan proyek dengan kecerdasan buatan.' },
      { title: 'Hasil', body: 'Proyek dan bahan pengembangannya tersedia melalui portofolio pribadi.' }
    ]
  },
  {
    ...independent, slug: 'university-course-timetabling', title: 'University Course Timetabling System',
    summary: 'Aplikasi website untuk menyusun jadwal kuliah dengan mempertimbangkan berbagai batasan penjadwalan.',
    image: { src: '/projects/timetabling.webp', alt: 'Tampilan University Course Timetabling System' },
    url: 'https://github.com/indogegewepe/Skripsiku',
    sections: [
      { title: 'Latar belakang', body: 'Proyek penyusunan jadwal kuliah yang menjadi topik skripsi dan dicantumkan dalam portofolio pribadi.' },
      { title: 'Tantangan', body: 'Menyusun jadwal kuliah dengan mempertimbangkan batasan yang dapat berubah.' },
      { title: 'Pendekatan', body: 'Membuat aplikasi yang mengolah kebutuhan perkuliahan dan berbagai batasannya untuk menyusun jadwal.' },
      { title: 'Hasil', body: 'Aplikasi penjadwalan dan bahan pengembangannya dicantumkan dalam portofolio pribadi.' }
    ]
  },
  {
    ...independent, slug: 'whatsapp-nutrition-bot', title: 'WhatsApp Nutrition Bot',
    summary: 'Layanan percakapan WhatsApp untuk memberikan informasi gizi dan membantu mencatat asupan makanan.',
    image: { src: '/projects/bot-whatsapp.jpg', alt: 'Tampilan Bot Whatsapp' },
    url: 'https://github.com/indogegewepe/Bot-Whatsapp',
    sections: [
      { title: 'Latar belakang', body: 'Mencoba layanan percakapan WhatsApp untuk mencari informasi gizi dan mencatat asupan makanan.' },
      { title: 'Tantangan', body: '[Rincian tantangan pengembangan WhatsApp Nutrition Bot]' },
      { title: 'Pendekatan', body: 'Membuat layanan percakapan WhatsApp untuk membantu pengguna mencari informasi gizi dan mencatat asupan makanan.' },
      { title: 'Hasil', body: 'Layanan percakapan dan bahan pengembangannya dicantumkan sebagai proyek mandiri dalam portofolio pribadi.' }
    ]
  },
  {
    ...independent, slug: 'find-the-different', title: 'Find The Different',
    summary: 'Proyek game edukasi dengan aktivitas pengamatan visual dan latihan fokus untuk anak.',
    image: { src: '/projects/find-the-different.webp', alt: 'Tampilan game edukasi Find The Different' },
    url: 'https://github.com/indogegewepe/GameDev',
    sections: [
      { title: 'Latar belakang', body: 'Pengembangan game edukasi yang berpusat pada aktivitas mengamati perbedaan visual.' },
      { title: 'Tantangan', body: '[Rincian tantangan desain dan pengembangan game]' },
      { title: 'Pendekatan', body: 'Membuat permainan yang mengajak anak mengamati perbedaan visual.' },
      { title: 'Hasil', body: 'Bahan pengembangan dan tautan unduhan permainan tersedia melalui portofolio pribadi.' }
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
      { title: 'Pendekatan', body: 'Menggunakan pilihan emotikon dalam tampilan website yang ditujukan untuk papan interaktif digital, sesuai deskripsi situs.' },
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
      { title: 'Pendekatan', body: 'Menyajikan materi melalui permainan di website dengan pendekatan belajar yang mempertimbangkan latar budaya murid.' },
      { title: 'Hasil', body: 'Media tersedia melalui gamepancasila.vercel.app. [Hasil penggunaan atau evaluasi pembelajaran yang telah dikonfirmasi]' }
    ]
  },
  {
    slug: 'jurnal-penjelajah-pancasila',
    title: 'Jurnal Penjelajah Pancasila',
    summary: 'Buku digital yang dapat dibuka per halaman dan modul Pendidikan Pancasila kelas 10 SMA tentang sejarah perumusan BPUPKI dan PPKI.',
    attribution: 'Media pembelajaran berbasis website',
    roleLabel: 'Peran dalam proyek',
    image: { src: '/projects/flip book pancasila.png', alt: 'Tampilan website flip book pancasila' },
    role: '[Rincian peran dan kontribusi pada Jurnal Penjelajah Pancasila]',
    url: 'https://flipbookpancasila.vercel.app/',
    source: { label: 'Website Jurnal Penjelajah Pancasila', url: 'https://flipbookpancasila.vercel.app/' },
    sections: [
      { title: 'Latar belakang', body: 'Media Pendidikan Pancasila untuk kelas 10 SMA, Bab 1 Unit 1, dengan tema penjelajahan sejarah perumusan BPUPKI dan PPKI.' },
      { title: 'Tantangan', body: '[Tantangan pengembangan flipbook pembelajaran Pancasila]' },
      { title: 'Pendekatan', body: 'Menyajikan bahan belajar melalui buku digital yang dapat dibuka per halaman dan naskah modul di website.' },
      { title: 'Hasil', body: 'Media tersedia melalui flipbookpancasila.vercel.app. [Hasil penggunaan atau evaluasi pembelajaran yang telah dikonfirmasi]' }
    ]
  }
]
