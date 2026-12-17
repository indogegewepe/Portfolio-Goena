# Mengaktifkan Firestore dan R2

Production memakai branch `main` di Vercel dan domain https://goenalabs.bagasuwaidha.my.id. Firestore dan bucket R2 yang sudah digunakan di Preview juga menjadi sumber data produksi. Perubahan data dari lingkungan mana pun dengan akses tulis dapat memengaruhi pengunjung. Gunakan emulator untuk pengujian tulis.

Konfigurasi aktif menggunakan `NUXT_CONTENT_SOURCE=firestore` dan `NUXT_FIREBASE_AUTH_MODE=key`. Simpan kunci Firebase dan secret R2 sebagai variabel sensitif di Vercel Production. Jangan masukkan variabel migrasi ke Vercel. Biarkan `NUXT_PUBLIC_SITE_INDEXABLE` mengikuti nilai bawaan Production. Gunakan `false` untuk lokal dan Preview.

Aturan di [firestore.rules](firestore.rules) menutup akses klien langsung. Nuxt membaca melalui IAM. Perubahan file aturan perlu diterapkan tersendiri melalui Firebase. Gambar diakses melalui rute Nuxt `/media/` dengan token R2 pembaca.

Mode awal `NUXT_CONTENT_SOURCE=local` membaca konten lama tanpa kredensial. Halaman publik memakai API yang sama untuk kedua mode. Dashboard admin dan Firebase Auth belum diperlukan.

## 1. Siapkan layanan

Jika konsol menampilkan **Starter Tier project**, kembali ke daftar proyek dan pilih **Create a project** untuk membuat proyek Firebase terpisah yang Anda kelola sendiri. Hindari tombol Upgrade pada proyek Starter Tier jika Anda tidak ingin menautkan billing. Periksa bahwa proyek baru menggunakan [Spark](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans) sebelum membuat database. [Starter Tier](https://docs.cloud.google.com/docs/starter-tier) membatasi pengelolaan proyek dan akses IAM.

1. Di [Firebase Console](https://console.firebase.google.com/), buat proyek Goena Labs dengan paket Spark. Catat **Project ID**. Di Build → Firestore Database, buat database Standard `(default)` di Jakarta (`asia-southeast2`) dalam Production mode. Pertahankan aturan yang menolak akses langsung klien. Lihat [panduan Firestore](https://firebase.google.com/docs/firestore/quickstart).
2. Di [Google Cloud IAM](https://console.cloud.google.com/iam-admin/serviceaccounts) pilih proyek yang sama. Buat service account goena-web dengan **Cloud Datastore Viewer** (`roles/datastore.viewer`). Untuk migrasi, gunakan identitas lokal dengan **Cloud Datastore User** (`roles/datastore.user`). Lihat [izin IAM Firestore](https://docs.cloud.google.com/firestore/native/docs/security/iam). Jangan memberi Owner kepada akun website.
3. Di [Cloudflare](https://dash.cloudflare.com/), buka R2 Object Storage dan selesaikan aktivasi billing. Periksa [kuota dan biaya](https://developers.cloudflare.com/r2/pricing/). Buat bucket Standard privat `goena-labs`. Biarkan akses publik dan r2.dev nonaktif.
4. Catat Account ID Cloudflare. Buat [dua token R2 untuk bucket ini](https://developers.cloudflare.com/r2/api/tokens/). Gunakan Object Read only untuk website dan Object Read & Write untuk migrasi. Simpan **Access Key ID** dan **Secret Access Key** dari setiap token.

## 2. Konfigurasi lokal

Gunakan Node 22.23+ atau Node 24. Salin `.env.example` ke `.env` jika belum ada. Biarkan sumber konten lokal dahulu. Untuk migrasi saja, salin `migration.env.example` ke `.env.migration`. Simpan semua variabel dengan nama yang mengandung `_MIGRATION_` di sana. Skrip hanya membaca file tersebut saat memakai `--apply` di luar emulator. Website hanya memerlukan `.env`.

| Variabel | Nilai |
|---|---|
| `NUXT_FIREBASE_PROJECT_ID` | Project ID Firebase |
| `NUXT_FIREBASE_CLIENT_EMAIL`, `NUXT_FIREBASE_PRIVATE_KEY` | `client_email` dan `private_key` JSON pembaca |
| `FIREBASE_MIGRATION_CLIENT_EMAIL`, `FIREBASE_MIGRATION_PRIVATE_KEY` | Nilai yang sama dari JSON penulis |
| `NUXT_R2_ACCOUNT_ID`, `NUXT_R2_BUCKET_NAME` | Account ID Cloudflare dan nama bucket |
| `NUXT_R2_ACCESS_KEY_ID`, `NUXT_R2_SECRET_ACCESS_KEY` | Pasangan kunci baca R2 |
| `R2_MIGRATION_ACCESS_KEY_ID`, `R2_MIGRATION_SECRET_ACCESS_KEY` | Pasangan kunci tulis R2 |

Kolom private key hanya dipakai dalam mode `key` bila sudah memiliki JSON. Di .env, bungkus nilai private_key dalam tanda petik ganda dan pertahankan urutan `\n` dari JSON. Jangan menyalin koma penutup. Jangan gunakan awalan `NUXT_PUBLIC_` untuk kredensial. Pastikan `FIRESTORE_EMULATOR_HOST` tidak disetel saat memakai layanan asli.

### Opsi beralih ke autentikasi tanpa private key Firebase

**Lokal**. Gunakan [Google Cloud CLI dan Application Default Credentials](https://docs.cloud.google.com/docs/authentication/set-up-adc-local-dev-environment). Jalankan `gcloud auth application-default login` dengan akun yang memiliki akses ke proyek. Set `NUXT_FIREBASE_AUTH_MODE=adc` untuk website lokal dan `FIREBASE_MIGRATION_AUTH_MODE=adc` untuk migrasi. Project ID tetap wajib. Jangan salin file kredensial ADC ke Vercel.

**Vercel**. Gunakan [Vercel OIDC](https://vercel.com/docs/oidc/gcp) dan [Workload Identity Federation](https://docs.cloud.google.com/iam/docs/workload-identity-federation) untuk akses baca tanpa mengunggah private key Google.

1. Aktifkan OIDC dengan issuer Team di Vercel. Di Google Cloud aktifkan IAM Service Account Credentials API dan Security Token Service. Buat Workload Identity Pool khusus Goena dengan provider OIDC.
2. Isi issuer `https://oidc.vercel.com/TEAM_SLUG` dan pilih **Allowed audiences** dengan nilai `https://vercel.com/TEAM_SLUG`. Petakan `google.subject` ke `assertion.sub`. Ganti TEAM_SLUG dan PROJECT_NAME dengan nilai dari Vercel.
3. Untuk Production, berikan **Workload Identity User** pada service account pembaca untuk principal berikut. Gunakan nomor numerik proyek Google dan ID pool yang dibuat. Siapkan binding terpisah untuk Preview jika diperlukan.

```text
principal://iam.googleapis.com/projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL_ID/subject/owner:TEAM_SLUG:project:PROJECT_NAME:environment:production
```

4. Atur variabel server ini beserta empat variabel baca R2 di Vercel. Hilangkan `NUXT_FIREBASE_PRIVATE_KEY` serta seluruh kredensial migrasi dari environment Vercel. Akun Firebase Admin SDK memiliki akses luas dan tidak diperlukan untuk produksi.

```dotenv
NUXT_CONTENT_SOURCE=firestore
NUXT_PUBLIC_SITE_INDEXABLE=true
NUXT_FIREBASE_AUTH_MODE=vercel
NUXT_FIREBASE_PROJECT_ID=PROJECT_ID
NUXT_FIREBASE_CLIENT_EMAIL=goena-web@PROJECT_ID.iam.gserviceaccount.com
NUXT_FIREBASE_AUDIENCE=//iam.googleapis.com/projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL_ID/providers/PROVIDER_ID
```

## 3. Migrasi dan peralihan

Jalankan dari root repo. Perintah pertama hanya membaca data dan gambar lokal. Perintah kedua menulis ke cloud. Ganti PROJECT_ID dengan ID sebenarnya.

```sh
npm run content:migrate
npm run content:migrate -- --apply --project=PROJECT_ID --bucket=goena-labs
```

- Dataset awal berisi 18 proyek, 2 artikel, 3 kelompok, 10 layanan, dan 20 gambar. Pratinjau tidak dimigrasikan. Gambar disimpan tanpa mengubah isi dalam pola `projects/<slug>/<sha256>.<ext>` atau `articles/<slug>/<sha256>.<ext>`.
- Skrip memeriksa konflik dokumen, mengunggah gambar yang belum ada, memeriksa ulang hash dan MIME, lalu membuat dokumen yang belum ada dalam satu batch. Gambar yang sudah terunggah tetap tersedia bila batch gagal. Jalankan ulang untuk melanjutkan. Dokumen yang berubah menghentikan proses agar suntingan tidak tertimpa.
- Setelah migrasi, ubah `NUXT_CONTENT_SOURCE=firestore`, jalankan ulang `npm run dev`, periksa beranda, daftar, detail, gambar, dan `/sitemap.xml`. Cabut kunci penulis setelah verifikasi dan hapus kredensial yang sudah dicabut dari `.env.migration`.
- Uji akses sesuai mode autentikasi dan environment Vercel yang dipilih. Perubahan environment memerlukan deployment baru. Perubahan konten terbaca setelah cache kedaluwarsa.
- Untuk kembali ke salinan bawaan repo, set `NUXT_CONTENT_SOURCE=local` lalu restart atau deploy ulang. Periksa salinan lokal sebelum rollback karena isinya bisa berbeda dari publikasi terbaru. Kegagalan cloud tidak mengaktifkan rollback otomatis.

## 4. Pengelolaan konten

Hanya dokumen dengan `status: published` dibaca. Gunakan `draft` untuk menyembunyikan. `order` terkecil tampil dahulu. ID dokumen proyek dan artikel menjadi slug. Pertahankan format `sections` dan `image.alt`. Layanan merujuk ID kelompok melalui `groupId`. Gunakan `createdAt` dan `updatedAt` bertipe timestamp.

API baca tersedia di `/api/projects`, `/api/articles`, detail dengan akhiran `/<slug>`, dan `/api/services`. Cache Nitro per instance berlaku 1 jam untuk proyek, 15 menit untuk artikel, dan 24 jam untuk layanan. Perubahan status juga mengikuti durasi tersebut. Konten kosong berbeda dari galat 503. Detail yang tidak dikenal menghasilkan 404.

URL `/media/<key>` hanya melayani gambar yang direferensikan konten terbit. Gunakan nama baru berbasis hash ketika mengganti gambar. Cache publik gambar dapat bertahan setahun meski dokumen kemudian disembunyikan. Jangan gunakan untuk berkas rahasia. Gambar lama di public tetap tersedia untuk mode lokal.

## Uji lokal tanpa akun cloud

Jalankan Firestore Emulator di 127.0.0.1 port 8787 dengan project `demo-goena`. Versi 1.19.8 dapat dijalankan menggunakan Java 21. Contoh PowerShell dengan JAR yang sudah diunduh oleh Firebase CLI:

```powershell
java -jar "$HOME\.cache\firebase\emulators\cloud-firestore-emulator-v1.19.8.jar" --host 127.0.0.1 --port 8787 --project_id demo-goena
```

Di terminal kedua jalankan `npm run build` lalu `npm run content:verify`. Skrip memakai server lokal port 3197, simulasi S3 dalam memori di port 9198, dan emulator. Pengujian mencakup migrasi berulang, draft, gambar, urutan, layanan, SSR dan sitemap. Pengujian ini tidak memvalidasi izin IAM, kunci R2, atau CDN produksi.
