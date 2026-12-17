# Goena Labs

Website profil perusahaan berbahasa Indonesia menggunakan Nuxt 4 dan Vue 3. Konten proyek, artikel, dan layanan dapat dibaca dari data lokal atau Firestore. Lihat [panduan migrasi Firestore dan R2](CONTENT.md).

## Menjalankan

Dependensi sudah tersedia pada workspace ini. Untuk checkout baru, jalankan `bun install --frozen-lockfile`.

```sh
bun run dev
```

Buka URL lokal yang dicetak Nuxt, biasanya `http://localhost:3000`.

```sh
bun run typecheck
bun run build
node .output/server/index.mjs
```

## Halaman dan konten

- `/`: Home, pengantar, tiga proyek pilihan, fokus studio, blog, dan ajakan kontak.
- `/projects`: daftar proyek editorial atau empty state.
- `/blog`: daftar artikel atau empty state. Pencarian/filter belum dibutuhkan tanpa artikel.
- `/about`: profil, misi, prinsip, dan pendekatan yang sudah diisi.
- `/contact`: tautan email, WhatsApp, Threads, Instagram, Facebook, YouTube, dan TikTok dari sumber kontak terpusat.
- `/projects/pratinjau`, `/blog/pratinjau`: tidak ditampilkan; mengembalikan 404.
- `/projects/:slug`, `/blog/:slug`: detail konten asli dari data. Slug tidak dikenal mengembalikan 404.

Edit `app/data/site.ts` untuk profil perusahaan dan kontak. Data proyek, layanan, dan artikel lokal menjadi sumber awal migrasi. Komponen presentasi terpisah dari data. Gambar, teknologi, tanggal, penulis, dan tautan hanya ditampilkan jika datanya tersedia.

Konten dalam kurung siku disaring pada tampilan melalui `app/utils/publishedContent.ts`. Bagian dan heading yang hanya berisi placeholder tidak dirender. Jika paragraf berisi informasi nyata dan catatan placeholder, informasi nyatanya dipertahankan. Data mentah tetap tersedia untuk dilengkapi kemudian. Gambar yang belum tersedia tidak menampilkan ilustrasi atau kotak placeholder.

Light/dark mode tersedia dari header desktop dan mobile. Default terang; pilihan pengguna disimpan pada cookie `goena-theme` selama satu tahun dan diterapkan saat server merender halaman. Uji kedua tema dengan `scripts/verify-theme.mjs` menggunakan konfigurasi Playwright Core yang sama seperti script verifikasi utama.

Folder `content/` dan `content.config.ts` adalah sisa starter sebelumnya. Keduanya tidak dimuat oleh aplikasi. Modul konten, UI, gambar, motion, dan OG generator bawaan starter tidak diaktifkan karena implementasi ini memakai komponen Vue, kontrol HTML semantik, dan metadata Nuxt secara langsung.

## Kontak langsung

Halaman kontak menyediakan email bagasuwaidha007@gmail.com, WhatsApp +62 896-1699-2877, Threads @geonalabs, serta Instagram @geonalab sesuai data yang dikonfirmasi pengguna. Seluruhnya berasal dari objek contact pada app/data/site.ts.

Form pratinjau telah dihapus. Mailto membuka aplikasi email; WhatsApp dan profil sosial dibuka pada tab baru. Tidak ada pengiriman otomatis, penyimpanan data kontak pengunjung, atau backend formulir. Jika formulir ditambahkan di kemudian hari, integrasi pengiriman dan pemrosesan datanya perlu ditetapkan serta diuji terlebih dahulu.

## Verifikasi

Script `scripts/verify-site.mjs` memakai instalasi Playwright Core yang sudah tersedia di mesin, tanpa dependency produksi tambahan:

```powershell
$env:PLAYWRIGHT_CORE_PATH = 'C:/path/to/playwright-core/index.mjs'
node scripts/verify-site.mjs
```

Jalankan server produksi terlebih dahulu. `SITE_URL` dapat mengganti URL default `http://127.0.0.1:3000`. Hasil terstruktur dan screenshot tersimpan di `docs/qa/`.

Pemeriksaan mencakup tujuh halaman pada empat ukuran layar, tautan, menu mobile, keyboard, fokus, validasi dan status form, reduced motion, serta halaman 404. Tidak ada klaim skor Lighthouse atau bukti deployment dari pemeriksaan lokal.

Grid proyek di Home dan Projects memakai 3 kolom mulai 1100 px, 2 mulai 700 px, dan 1 di bawahnya. Hover mouse dan fokus keyboard menampilkan overlay gelap serta teks dengan transisi opacity 300 ms, tanpa flip. Perangkat sentuh menampilkan informasi secara statis dan membuka detail dengan satu tap. Reduced motion menonaktifkan transisi. Navbar fixed dengan ruang konten dan scroll padding agar tidak menutupi halaman. Jalankan `node scripts/verify-project-grid.mjs` dengan `PLAYWRIGHT_CORE_PATH` untuk pemeriksaan grid, navbar, keyboard, sentuh, tema, dan ukuran layar. Hasil tersimpan di `docs/qa/project-grid-results.json`.

## Animasi minimal

Seluruh halaman konten memakai animasi masuk CSS 220 ms (opacity dan pergeseran 4 px), termasuk kunjungan pertama. Navigasi Nuxt memakai fade keluar 100 ms dan masuk 220 ms; header/footer tidak ikut bergerak. Menu mobile memakai fade 160 ms, sementara overlay proyek tetap 300 ms. Reduced motion menonaktifkan seluruh animasi/transisi. Tidak ada library tambahan, observer scroll, atau konten yang harus menunggu JavaScript agar terlihat.

`node scripts/verify-motion.mjs` dengan PLAYWRIGHT_CORE_PATH memeriksa 22 halaman dalam skenario desktop terang, mobile gelap, dan reduced motion; hasil tersedia di docs/qa/motion-results.json.

## SEO

Base URL produksi adalah `https://goenalabs.bagasuwaidha.my.id`, dapat diatur melalui `NUXT_PUBLIC_SITE_URL` pada Vercel. Nilai dipakai bersama oleh canonical, og:url, JSON-LD, robots, dan sitemap. Canonical memakai path tanpa query/hash dan tanpa trailing slash selain beranda.

`/sitemap.xml` dibuat otomatis dari lima halaman utama serta data proyek/artikel. Tidak ada lastmod rekaan; tanggal publikasi artikel tidak dianggap sebagai tanggal modifikasi semua halaman. `/robots.txt` mengacu ke sitemap. Rute pratinjau dan proyek yang dihapus tidak tercantum.

Judul dan deskripsi unik tersedia pada HTML SSR. Open Graph/Twitter memakai gambar proyek/artikel jika ada, atau JPEG brand 1200×630 px pada `/og/goena-labs.jpg`. Gambar brand berasal dari aset pengguna dan mempertahankan isi utuh. Schema Organization/WebSite memakai fakta yang sudah diberikan; BlogPosting memakai judul, penulis, dan tanggal asli artikel, tanpa dateModified atau rating rekaan.

Deployment dengan `VERCEL_ENV=preview` atau `development` default tidak dapat diindeks: meta noindex, header X-Robots-Tag, dan robots Disallow. `NUXT_PUBLIC_SITE_INDEXABLE=false` bisa dipakai sebagai override saat memeriksa preview; jangan set true pada preview. Error 404 juga memiliki meta noindex. Tidak ada redirect paksa dari localhost atau URL preview ke domain produksi.

Jalankan `node scripts/verify-seo.mjs` dengan `PLAYWRIGHT_CORE_PATH` setelah server produksi lokal berjalan. Untuk memeriksa mode preview, jalankan server kedua memakai PORT=3001 dan NUXT_PUBLIC_SITE_INDEXABLE=false, lalu set PREVIEW_URL=http://127.0.0.1:3001 saat pengujian. Hasil berada pada `docs/qa/seo-results.json`.

Setelah deploy, pasang domain pada Vercel, pastikan HTTPS dan domain utama/redirect alias benar, lalu verifikasi sitemap serta submit di Google Search Console. Pengaturan kode tidak membuktikan DNS, deployment, pengindeksan, atau peringkat Google.

## Sebelum publikasi

Lihat [daftar konten dan keputusan](docs/SEBELUM-PUBLIKASI.md) serta [arah desain](DESIGN.md). Verifikasi domain, deployment, konten, dan seluruh temuan audit produksi yang belum diselesaikan sebelum rilis publik.

Skill `nuxt-ui` dipasang untuk Codex di `.agents/skills/nuxt-ui` melalui `npx skills add nuxt/ui --yes --agent codex`. Sumbernya dicatat di `skills-lock.json`.
