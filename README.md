# Goena Labs

Website profil perusahaan berbahasa Indonesia menggunakan Nuxt 4 dan Vue 3. Konten asli belum diberikan; semua informasi yang belum diketahui ditandai dengan kurung siku atau empty state.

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

- `/`: Home, pengantar, dua ruang proyek berlabel placeholder, fokus studio, blog, dan ajakan kontak.
- `/projects`: daftar proyek editorial atau empty state.
- `/blog`: daftar artikel atau empty state. Pencarian/filter belum dibutuhkan tanpa artikel.
- `/about`: profil, misi, prinsip, dan pendekatan berbasis placeholder.
- `/contact`: formulir frontend dengan validasi, loading, hasil pemeriksaan, dan kegagalan.
- `/projects/pratinjau`, `/blog/pratinjau`: pratinjau komponen detail. Meta dan header HTTP melarang pengindeksan.
- `/projects/:slug`, `/blog/:slug`: detail konten asli dari data. Slug tidak dikenal mengembalikan 404.

Edit `app/data/site.ts` untuk konten perusahaan, proyek, dan artikel. Komponen presentasi terpisah dari data. Gambar, teknologi, tanggal, penulis, dan tautan hanya ditampilkan jika datanya tersedia.

Light/dark mode tersedia dari header desktop dan mobile. Default terang; pilihan pengguna disimpan pada cookie `goena-theme` selama satu tahun dan diterapkan saat server merender halaman. Uji kedua tema dengan `scripts/verify-theme.mjs` menggunakan konfigurasi Playwright Core yang sama seperti script verifikasi utama.

Folder `content/` dan `content.config.ts` adalah sisa starter sebelumnya. Keduanya tidak dimuat oleh aplikasi. Modul konten, UI, gambar, motion, dan OG generator bawaan starter tidak diaktifkan karena implementasi ini memakai komponen Vue, kontrol HTML semantik, dan metadata Nuxt secara langsung. Tidak ada dependensi aplikasi baru yang ditambahkan.

## Form kontak

Form tidak mengirim permintaan jaringan, email, atau menyimpan isian. Tombol **Periksa isian (pratinjau)** menampilkan **Isian valid. Pesan belum dikirim.** setelah validasi lokal. Jalur kegagalan memiliki pesan yang jelas dan dapat dicoba kembali. Tidak ada alamat kontak yang diasumsikan benar.

Sebelum mengaktifkan pengiriman, tetapkan endpoint, penerima, dan kebijakan privasi; kemudian ganti bagian TODO di `app/components/ContactForm.vue`. Jangan mengubah label menjadi klaim pengiriman sebelum integrasinya diuji.

## Verifikasi

Script `scripts/verify-site.mjs` memakai instalasi Playwright Core yang sudah tersedia di mesin, tanpa dependency produksi tambahan:

```powershell
$env:PLAYWRIGHT_CORE_PATH = 'C:/path/to/playwright-core/index.mjs'
node scripts/verify-site.mjs
```

Jalankan server produksi terlebih dahulu. `SITE_URL` dapat mengganti URL default `http://127.0.0.1:3000`. Hasil terstruktur dan screenshot tersimpan di `docs/qa/`.

Pemeriksaan mencakup tujuh halaman pada empat ukuran layar, tautan, menu mobile, keyboard, fokus, validasi dan status form, reduced motion, serta halaman 404. Tidak ada klaim skor Lighthouse atau bukti deployment dari pemeriksaan lokal.

Grid proyek di Home dan Projects memakai 3 kolom mulai 1100 px, 2 mulai 700 px, dan 1 di bawahnya. Hover mouse dan fokus keyboard menampilkan overlay gelap serta teks dengan transisi opacity 300 ms, tanpa flip. Perangkat sentuh menampilkan informasi secara statis dan membuka detail dengan satu tap. Reduced motion menonaktifkan transisi. Navbar fixed dengan ruang konten dan scroll padding agar tidak menutupi halaman. Jalankan `node scripts/verify-project-grid.mjs` dengan `PLAYWRIGHT_CORE_PATH` untuk pemeriksaan grid, navbar, keyboard, sentuh, tema, dan ukuran layar. Hasil tersimpan di `docs/qa/project-grid-results.json`.

## Sebelum publikasi

Lihat [daftar konten dan keputusan](docs/SEBELUM-PUBLIKASI.md) serta [arah desain](DESIGN.md). Domain, konten resmi, aset brand, dan backend masih perlu ditetapkan.

Skill `nuxt-ui` dipasang untuk Codex di `.agents/skills/nuxt-ui` melalui `npx skills add nuxt/ui --yes --agent codex`. Sumbernya dicatat di `skills-lock.json`.
