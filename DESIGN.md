# Goena Labs: arah visual

Situs profil untuk calon klien, mitra, talenta, dan pembaca. Bahasa editorial yang matang dan ramah; ENERGY 2 / RHYTHM 3 / MOTION 1. Brief pengguna menjadi sumber arah.

- Kertas hangat `#f6f4ef`, tinta arang `#282c28`, permukaan netral `#e8e6dc`, aksen terakota `#a34128`. Aksen menandai ajakan kontak dan konteks halaman.
- Trebuchet MS pada judul menghadirkan bentuk humanis yang terbuka; Segoe UI pada isi memprioritaskan keterbacaan. Keduanya tersedia lokal pada lingkungan Windows; font cadangan sans-serif menjaga kinerja tanpa unduhan font eksternal.
- Kata Goena Labs menjadi wordmark tipografis. Tidak ada lambang perusahaan, foto tim, atau dokumentasi proyek rekaan.
- Kurung siku menyatukan penandaan konten yang belum tersedia dan ruang visual. Semua visual kosong dilabeli placeholder, bukan mockup produk palsu.
- Hero asimetris, pengantar dengan kolom label kecil, grid proyek, bagian blog, dan penutup kontak memakai ritme yang berbeda sesuai jenis konten. Grid menggantikan offset editorial atas permintaan pengguna setelah jumlah proyek mencapai 16: tiga kolom mulai 1100 px, dua kolom mulai 700 px, dan satu kolom di bawahnya. Sorotan Home menggunakan komponen yang sama.
- Panah pada tautan menuju bagian lain membantu menunjukkan perpindahan; pengguna juga memiliki label tindakan lengkap. Panah kembali menunjukkan perpindahan ke indeks.
- Tema terang dan gelap tersedia melalui toggle di header, termasuk pada ponsel. Tema terang menjadi awal; pilihan pengguna disimpan dalam cookie satu tahun dan diterapkan saat render server. Tema gelap memakai latar arang hijau, teks hangat, dan terakota lebih terang agar tetap terbaca. Ini menggantikan keputusan awal tema terang tetap yang ditolak pengguna.
- Transisi kontrol 150–160 ms; kartu proyek menampilkan overlay gelap dan teks melalui opacity 300 ms saat hover atau fokus keyboard pada perangkat dengan hover dan pointer presisi. Gambar tetap berada di belakang overlay; tidak ada flip atau rotasi. Teks overlay berwarna terang pada kedua tema agar tetap kontras. Perangkat sentuh menampilkan informasi secara statis dan membuka detail dengan satu ketukan. Konten halaman masuk sekali selama 220 ms dengan opacity dan pergeseran 4 px, sebagai penanda halaman baru; halaman sebelumnya memudar 100 ms. Menu mobile masuk 160 ms tanpa mengubah tinggi navbar. Reduced motion menonaktifkan animasi dan transisi. Tidak ada gerak berulang atau animasi scroll pada setiap elemen.
- Navbar fixed dengan latar solid sesuai tema. Ruang halaman dan scroll padding menyesuaikan tinggi navbar, termasuk pada mobile. Baris logo dan kontrol mobile tetap 86 px saat menu dibuka; panel menu fixed terpisah berada tepat di bawahnya dan dapat digulir sendiri pada layar pendek.
- Sudut 2–3 px membedakan kontrol dari bidang editorial yang siku. Tidak ada glassmorphism, gradien, efek cahaya, ikon dekoratif, atau gambar stok.

Palet, wordmark, dan tipografi masih merupakan usulan desain yang perlu konfirmasi Goena Labs sebelum publikasi.
