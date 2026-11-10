# Konten dan keputusan sebelum publikasi

Website saat ini adalah implementasi lokal dengan placeholder. Tidak ada backend pengiriman pesan. Tidak ada statistik, klien, testimoni, tim, layanan, ataupun hasil proyek yang direka.

1. Konfirmasi headline, deskripsi, fokus, misi, prinsip, cara kerja, dan daftar layanan. Isi `app/data/site.ts` pada objek `company`.
2. Berikan proyek yang boleh dipublikasikan: nama, konteks, tantangan, pendekatan, hasil yang terbukti, peran Goena Labs, teknologi yang diketahui, gambar asli, dan tautan yang sah. Tambahkan ke array `projects`; daftar dan detail akan menggunakan data tersebut.
3. Berikan artikel asli, ringkasan, kategori, penulis, tanggal publikasi, dan sampul jika tersedia. Isi array `articles`. Tidak ada pencarian/filter sampai jumlah konten mendukungnya.
4. Berikan email resmi. Nomor telepon, alamat, profil tim, foto, dan media sosial hanya akan ditambahkan jika disediakan. `[Email Kontak]` di halaman kontak belum berupa mailto.
5. Konfirmasi palet dan wordmark tipografis atau berikan aset brand resmi. Berikan domain final dan gambar Open Graph untuk konfigurasi canonical, sitemap, dan pratinjau berbagi yang sesuai.
6. Tentukan endpoint kontak, alamat penerima, penyimpanan/retensi data, dan kebijakan privasi. Implementasikan integrasi backend beserta penanganan kegagalan dan perlindungan spam sebelum mengubah tombol menjadi pengiriman pesan.
7. Hapus atau batasi tautan pratinjau `/projects/pratinjau` dan `/blog/pratinjau` setelah materi asli tersedia. Kedua rute saat ini diberi `noindex, nofollow` melalui meta dan HTTP header.
8. Tetapkan hosting dan lakukan deployment setelah konten ditinjau. Uji lagi pengiriman pesan dan URL pada domain produksi. Build lokal bukan bukti deployment atau email diterima.

Data contoh dalam folder `content/` berasal dari starter sebelumnya dan tidak dimuat oleh aplikasi ini. Sumber konten aktif adalah `app/data/site.ts`.
