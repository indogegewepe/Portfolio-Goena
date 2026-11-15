# Goena Labs: arah visual

## Identitas dan arah

Situs untuk calon klien, mitra, talenta, dan pembaca. Bahasa Indonesia yang ramah dan konkret. Referensi Axion yang diberikan pengguna menjadi arah komposisi, dengan identitas dan konten Goena tetap dipertahankan. Cakupan redesign mencakup seluruh halaman, bukan hanya Home.

ENERGY 2 / RHYTHM 3 / MOTION 2. Energi berasal dari judul besar, wordmark, dan aksen terakota; ritme membedakan katalog, proyek, profil dan artikel; gerak terbatas pada shader Home serta respons kontrol.

- Palet terang tetap: paper #f6f4ef, ink #282c28, surface #e8e6dc, accent #a34128. Warna hangat mempertahankan identitas Goena; terakota menandai tindakan utama.
- Palet gelap tetap: paper #1f2421, ink #f0eee6, surface #2d352f, accent #e2a088. Tema terang menjadi default; pilihan tersimpan pada cookie satu tahun dan diterapkan saat SSR.
- Trebuchet MS untuk judul, Segoe UI untuk isi, dengan fallback sans-serif. Font lokal mempertahankan karakter humanis dan menghindari permintaan font eksternal.
- Wordmark goena labs tetap menjadi identitas utama. Goena Labs adalah brand; tautan bagasuwaidha.my.id tetap berlabel Portofolio Bagas Uwaidha.
- Seluruh data, atribusi, urutan proyek, artikel, rute, kanal kontak dan aset existing dipertahankan. PrivatKu dan WarungKu merupakan Produk Goena Labs. Tidak membuat klaim partner, penghargaan atau foto dokumentasi baru dari referensi.

## Komposisi dan komponen bersama

- Container maksimum 1440 px dengan padding 48 px desktop, 32 px tablet dan 20 px ponsel. Judul besar memberi arah baca, isi panjang dibatasi sekitar 70 karakter per baris.
- Navbar fixed berupa pill berlatar solid sesuai tema, berjarak 16 px dari tepi desktop. Bentuk membulat membedakan navigasi yang mengambang dari isi halaman. Scroll padding dan ruang awal halaman melindungi judul dari navbar.
- Navigasi desktop mulai 1024 px. Di bawahnya, menu dialog berupa bottom sheet dengan backdrop, focus trap, scroll lock dan pengembalian fokus. Escape, tombol Tutup, backdrop, perpindahan halaman dan resize ke desktop menutup menu.
- Tombol tindakan memakai pill dan lingkaran panah agar arah perpindahan terbaca. Teks bergulir 500 ms pada hover/fokus; hanya satu salinan menjadi nama aksesibel. Lingkaran panah berputar 45 derajat. CTA memakai tujuan yang nyata.
- Radius 14–24 px membingkai media dan panel; radius pill dipakai untuk navigasi, tombol dan label bagian. Bayangan, glow dan efek kaca pada panel tidak diperlukan.
- Nomor 01–04 pada Home menandai urutan katalog, karya, pengantar dan blog. Label jenis proyek, kategori dan tanggal menyampaikan konteks yang nyata.
- Ikon Lucide yang sudah dibundel dipakai untuk arah dan kontak; logo WhatsApp, Threads dan Instagram membedakan kanal. Ikon dekoratif disembunyikan dari pembaca layar.

## Home dan shader

- Hero minimal 100svh; teks dan CTA berada di bagian bawah seperti referensi. Shader menjadi aksen material di ruang atas, dengan lapisan paper yang semakin solid di area teks untuk menjaga keterbacaan. Ilustrasi Goena existing dipindahkan ke bagian pengantar, bukan dihapus.
- Shader memakai paket shaders, ekspor shaders/vue, dalam komponen client-only yang dimuat lewat LazyHeroShader hanya di Home. Tidak memerlukan React atau migrasi framework.
- Urutan efek: Swirl, ChromaFlow, FlutedGlass, FilmGrain. Parameter mengikuti referensi pengguna, kecuali warna yang disesuaikan menjadi paper, surface dan accent pada tema aktif.
- Canvas dekoratif tidak menangkap pointer dan tidak dibaca pembaca layar. Rendering dibatasi 30 fps dengan resolution scale 0.75; ini pengaturan runtime, bukan klaim performa terukur.
- Kontrol Jeda animasi menghentikan rendering. Hero di luar viewport dan tab tidak aktif juga menjeda engine. Reduced motion tidak memasang canvas; ketidaktersediaan GPU, kegagalan awal dan kehilangan GPU kembali ke latar statis. Engine dibersihkan saat keluar halaman.
- Urutan Home: hero, katalog, proyek pilihan, profil studio, blog, kontak. Katalog tetap di awal agar jasa mudah ditemukan. Tiga kelompok daftar sesuai jenis kebutuhan menjaga sepuluh jasa mudah dipindai tanpa sepuluh kartu dekoratif.
- Teks katalog persis seperti brief pengguna. Tujuan WhatsApp berasal dari contact.phone; nama jasa mengisi draf pesan, bukan dikirim otomatis.

## Halaman lain

- Projects dan sorotan Home tetap tiga kolom mulai 1100 px, dua kolom mulai 700 px dan satu kolom di bawahnya, sesuai pilihan pengguna. Judul, atribusi, ringkasan dan tindakan selalu terlihat. Gambar memakai object-fit contain agar screenshot tidak terpotong. Hover mengubah warna kontrol tanpa mengubah ukuran kartu.
- Blog memakai kartu editorial dua kolom desktop dan satu kolom ponsel. Media existing, kategori, tanggal, judul dan ringkasan tetap terlihat. Gambar berisi teks memakai contain agar isi ilustrasi terjaga.
- About menyeimbangkan wordmark besar dengan profil, lalu misi, prinsip dan cara kerja dalam kolom editorial. Halaman detail memakai header besar, cover membulat dan isi yang leluasa dibaca. Metadata proyek dibedakan lewat panel surface.
- Contact menampilkan empat kanal yang sudah ada dalam panel yang mudah dipindai; tidak menambah form atau backend. Footer memakai wordmark besar, navigasi ringkas dan tautan portofolio personal.
- Perpindahan halaman masuk 220 ms dan keluar 100 ms; tidak ada animasi scroll berulang. Reduced motion meniadakan transisi, pergeseran dan animasi.

## Verifikasi

Periksa seluruh rute dan dua tema pada 320, 390, 768, 1024 dan 1440 px. Uji keyboard, menu, tema tersimpan, sepuluh draf WhatsApp, dan status 404. Uji shader berjalan dengan perubahan piksel antarframe, jeda, lanjut, offscreen, reduced motion dan fallback tanpa WebGPU secara terpisah. Bukti lokal disimpan di docs/qa/redesign; ini bukan bukti deployment atau pengiriman pesan WhatsApp.
