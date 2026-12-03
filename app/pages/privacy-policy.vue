<script setup lang="ts">
import { contact } from '~/data/site'

const description = 'Kebijakan privasi Goena Labs, PrivatKu, dan WarungKu, termasuk penggunaan Google Drive untuk backup dan restore data.'
usePageSeo('Kebijakan Privasi', description)
</script>

<template>
  <LegalPage
    title="Kebijakan Privasi"
    :description="description"
  >
    <section>
      <h2>1. Tentang kebijakan ini</h2>
      <p>Kebijakan ini berlaku untuk situs Goena Labs di goenalabs.bagasuwaidha.my.id. Goena Labs adalah brand yang merancang dan mengembangkan website serta aplikasi untuk bisnis, UMKM, dan organisasi. Pertanyaan mengenai pengelolaan data pada situs ini dapat dikirim ke <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>.</p>
      <p>Kebijakan ini mencakup situs Goena Labs serta fitur pencadangan (backup) dan pemulihan (restore) melalui Google Drive pada dua produk Goena Labs: <strong>PrivatKu</strong>, aplikasi pengelolaan les privat, dan <strong>WarungKu</strong>, aplikasi kasir dan pengelolaan usaha. Situs atau layanan pihak lain yang ditautkan dari sini mengikuti kebijakan privasi masing-masing.</p>
    </section>
    <section>
      <h2>2. Informasi yang diproses</h2>
      <ul>
        <li>Informasi yang Anda kirim melalui email, WhatsApp, atau media sosial, seperti nama, alamat kontak, isi pesan, dan rincian kebutuhan proyek. Informasi tersebut diterima melalui kanal yang Anda pilih, bukan melalui formulir pada situs ini.</li>
        <li>Preferensi tema terang atau gelap yang disimpan dalam cookie <strong>goena-theme</strong> di browser Anda.</li>
        <li>Informasi teknis yang dapat diproses oleh penyedia hosting saat melayani permintaan situs, seperti alamat IP, waktu akses, halaman yang diminta, serta informasi browser atau perangkat, untuk operasional dan keamanan layanan.</li>
        <li>Pada fitur Google Drive PrivatKu dan WarungKu: isi berkas cadangan serta informasi berkas yang diperlukan untuk menyimpan, menemukan, dan memulihkan cadangan, seperti nama dan pengenal berkas. Isi cadangan mengikuti data aplikasi yang Anda cadangkan. Pada PrivatKu, data tersebut dapat mencakup siswa, guru, jadwal, kehadiran, dan pembayaran; pada WarungKu, dapat mencakup menu, transaksi, serta catatan keuangan usaha.</li>
      </ul>
      <p>Situs profil Goena Labs tidak menyediakan login Google. Izin Google Drive yang dibahas dalam kebijakan ini digunakan pada PrivatKu dan WarungKu untuk fitur backup dan restore.</p>
    </section>
    <section>
      <h2>3. Tujuan penggunaan informasi</h2>
      <p>Kami menggunakan informasi yang Anda berikan untuk membalas pertanyaan, memahami kebutuhan proyek, menyiapkan penawaran, serta menjalankan komunikasi dan pekerjaan yang disepakati. Preferensi tema digunakan untuk mempertahankan tampilan pilihan Anda. Informasi teknis digunakan sejauh diperlukan untuk menyajikan situs, menangani gangguan, dan menjaga keamanan.</p>
    </section>
    <section>
      <h2>4. Google Drive pada PrivatKu dan WarungKu</h2>
      <p>Akses Google Drive digunakan hanya untuk mencadangkan data aplikasi ke akun Google Drive yang Anda hubungkan dan membaca cadangan untuk memulihkan data ke aplikasi. Akses diberikan melalui persetujuan Google; tinjau izin yang ditampilkan sebelum menyetujuinya. Goena Labs tidak meminta kata sandi akun Google Anda.</p>
      <p>Penggunaan data Google dibatasi pada penyediaan fitur backup dan restore. Data tersebut tidak dijual, digunakan untuk iklan, atau digunakan untuk melatih model kecerdasan buatan. Kami tidak menggunakan akses Drive untuk membaca dokumen pribadi yang tidak berkaitan dengan pencadangan dan pemulihan aplikasi.</p>
      <p>Penggunaan informasi yang diterima melalui Google API oleh PrivatKu dan WarungKu akan mematuhi <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a> dan <a href="https://developers.google.com/workspace/workspace-api-user-data-developer-policy">Google Workspace API User Data and Developer Policy</a>, termasuk persyaratan Limited Use (penggunaan terbatas).</p>
      <p>Kebijakan ini mencakup integrasi Google Drive untuk backup dan restore yang digunakan saat ini. Jika integrasi atau tujuan pemrosesan baru ditambahkan, kami akan memperbarui kebijakan ini dan meminta persetujuan tambahan apabila diperlukan sebelum mengakses atau menggunakan data untuk tujuan baru.</p>
    </section>
    <section>
      <h2>5. Cookie dan pilihan browser</h2>
      <p>Cookie goena-theme menyimpan pilihan tampilan selama paling lama satu tahun. Anda dapat mengubah tema melalui tombol tema situs, atau menghapus dan memblokir cookie melalui pengaturan browser. Menghapus cookie dapat mengembalikan tampilan ke tema bawaan.</p>
      <p>Kode situs ini tidak memasang alat analitik pengunjung atau pelacak iklan.</p>
    </section>
    <section>
      <h2>6. Penyedia layanan dan tautan luar</h2>
      <p>Kami tidak menjual informasi pribadi Anda. Informasi dapat diproses oleh penyedia hosting dan kanal komunikasi yang digunakan untuk menyediakan layanan, atau diungkapkan apabila diperlukan untuk memenuhi kewajiban hukum yang berlaku.</p>
      <p>Untuk fitur backup dan restore, data cadangan dikirim ke dan dibaca dari Google Drive melalui layanan Google. Penyimpanan di Google Drive juga mengikuti ketentuan dan <a href="https://policies.google.com/privacy?hl=id">Kebijakan Privasi Google</a>. Penggunaan atau pembagian data Google oleh kami dibatasi untuk menyediakan fitur tersebut, kebutuhan keamanan, dan kewajiban hukum, sesuai kebijakan Google yang berlaku.</p>
      <p>Ketika Anda membuka WhatsApp, email, media sosial, atau tautan proyek, penyedia layanan tersebut menangani data sesuai kebijakannya masing-masing. Pesan WhatsApp yang telah disiapkan oleh tautan jasa baru dikirim jika Anda sendiri menekan kirim.</p>
    </section>
    <section>
      <h2>7. Penyimpanan dan keamanan</h2>
      <p>Salinan cadangan Google Drive tersimpan pada akun Google yang Anda hubungkan dan tetap ada sampai dihapus. Data yang dipulihkan menjadi bagian dari data aplikasi pada perangkat yang digunakan. Mencabut izin Google atau menghapus aplikasi tidak dengan sendirinya menghapus cadangan yang sudah tersimpan di Drive.</p>
      <p>Informasi komunikasi disimpan selama diperlukan untuk menindaklanjuti pesan, menjalankan pekerjaan yang disepakati, menyelesaikan perselisihan, atau memenuhi kewajiban hukum. Setelah kebutuhan tersebut berakhir, informasi dihapus atau dianonimkan sejauh memungkinkan. Penyimpanan pada penyedia hosting dan kanal komunikasi juga mengikuti ketentuan penyedia masing-masing.</p>
      <p>Kami berupaya membatasi akses informasi untuk kebutuhan tersebut. Tidak ada metode pengiriman atau penyimpanan data yang dapat menjamin keamanan mutlak. Hindari mengirim kata sandi, kode OTP, atau informasi sensitif yang tidak diperlukan dalam percakapan awal.</p>
    </section>
    <section>
      <h2>8. Mencabut akses dan menghapus data</h2>
      <p>Anda dapat mencabut izin PrivatKu atau WarungKu melalui <a href="https://myaccount.google.com/connections">pengaturan koneksi pihak ketiga Akun Google</a>. Pilih aplikasi terkait dan hapus aksesnya. Setelah izin dicabut, fitur backup dan restore melalui koneksi tersebut tidak dapat digunakan sampai Anda memberikan izin kembali.</p>
      <p>Penghapusan cadangan merupakan tindakan terpisah dari pencabutan izin. Kelola cadangan melalui Google Drive atau pengaturan data aplikasi di Drive sesuai tempat cadangan disimpan. Jika Anda tidak menemukan cadangan atau memerlukan bantuan penghapusan data aplikasi, hubungi <a :href="`mailto:${contact.email}`">{{ contact.email }}</a> dengan menyebutkan nama aplikasi. Jangan mengirim kata sandi atau kode akses. Menghapus cadangan di Drive tidak otomatis menghapus data yang sudah dipulihkan pada perangkat, dan sebaliknya.</p>
      <p>Anda dapat meminta informasi mengenai data yang Anda kirimkan kepada kami, koreksi, atau penghapusannya melalui <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>. Sebutkan kanal dan konteks komunikasi agar kami dapat menemukan informasi yang relevan. Kami dapat meminta verifikasi identitas seperlunya sebelum menindaklanjuti permintaan. Kewajiban penyimpanan menurut hukum dapat membatasi penghapusan tertentu.</p>
    </section>
    <section>
      <h2>9. Perubahan dan kontak</h2>
      <p>Kami dapat memperbarui kebijakan ini jika praktik pengelolaan data atau fungsi situs berubah. Versi terbaru diterbitkan di halaman ini dengan tanggal pembaruan. Untuk pertanyaan atau permintaan terkait privasi, hubungi <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>.</p>
    </section>
  </LegalPage>
</template>
