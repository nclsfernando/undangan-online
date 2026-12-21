# Product Requirements Document (PRD)

## 1. Ringkasan
Platform undangan digital dan pengelolaan acara berbasis web. Produk mendukung pembelian per acara dan langganan organizer. Setiap acara memiliki halaman publik dengan slug/tautan unik serta dashboard privat untuk penyelenggara.

## 2. Tujuan produk
- Memungkinkan penyelenggara membuat dan menerbitkan undangan tanpa bantuan teknis.
- Mengelola tamu individual/kelompok, tautan personal, RSVP, dan pendamping.
- Menyediakan QR check-in dan laporan kehadiran.
- Mendukung banyak acara, pengguna tim, dan paket berlangganan.
- Menjaga data antar-organisasi terisolasi.

## 3. Peran pengguna
- **Platform Admin:** paket, tenant, pembayaran, moderasi, konfigurasi platform.
- **Organizer Owner:** profil organisasi, langganan, anggota, seluruh acara tenant.
- **Event Admin:** mengelola acara, desain, tamu, RSVP, laporan.
- **Check-in Staff:** memindai QR dan mencari tamu sesuai hak akses.
- **Guest:** membuka tautan personal, melihat undangan, mengirim RSVP.
Hak akses rinci harus diterapkan di backend, bukan hanya menyembunyikan elemen UI.

## 4. Jenis acara
Pernikahan; ulang tahun; aqiqah/acara keluarga; seminar/konferensi/pelatihan; acara perusahaan/komunitas; dan acara lain melalui template kosong. Template hanya memberi susunan awal. Semua bagian, teks, istilah, doa/salam, dan agenda dapat ditambah, dihapus, atau diedit.

## 5. Kebutuhan fungsional

### P0 — MVP
1. Registrasi/login organizer dan pembuatan organisasi/tenant.
2. Pembuatan acara, slug unik, status draft/published/archived, dan masa aktif.
3. Template responsif dan editor konten dasar; pratinjau sebelum terbit.
4. Informasi acara: nama, tanggal, waktu, lokasi, peta, agenda, kontak, dan gambar.
5. CRUD tamu; impor CSV; sapaan personal; tautan unik per tamu/kelompok; kuota pendamping.
6. RSVP: hadir/tidak hadir/belum pasti, jumlah pendamping, batas waktu, dan rekap.
7. QR unik dan check-in satu kali; pencarian manual; catatan waktu check-in.
8. Dashboard acara: jumlah undangan, RSVP, estimasi hadir, check-in, masa aktif.
9. Paket per acara dan pembayaran paket; status transaksi terverifikasi server-side.
10. Ekspor daftar tamu dan laporan dasar.
11. Isolasi data tenant dan kontrol akses per peran.

### P1 — Setelah MVP
- Galeri foto/video, musik opsional dengan kontrol putar/jeda, buku tamu/ucapan, countdown, live-stream link.
- Pengingat RSVP dan masa aktif (contoh 14 dan 3 hari sebelum berakhir).
- Beberapa petugas/pintu masuk, log aktivitas, laporan lanjutan.
- Amplop digital berupa informasi rekening/e-wallet/link milik penyelenggara.
- Paket bundling, duplikasi acara, template bersama.
- Email notification dan pengiriman tautan melalui kanal yang disetujui pengguna.

### P2 — Lanjutan
- WhatsApp Business Platform/SMS resmi.
- Payment gateway untuk tiket/donasi, jika kebutuhan legal dan operasional sudah ditinjau.
- Sertifikat otomatis, pilihan sesi, daftar tunggu.
- Domain khusus, branding organizer, multi-bahasa dan RTL.
- Check-in offline/sinkronisasi dan integrasi eksternal.

## 6. Aturan bisnis
- Masa aktif mulai dihitung saat undangan diterbitkan, kecuali aturan paket menetapkan lain.
- Paket membatasi fitur, jumlah tamu, storage, acara aktif, dan masa aktif.
- Tautan tamu hanya membuka informasi tamu yang bersangkutan; daftar tamu tidak boleh terlihat publik.
- Satu QR hanya dapat digunakan sesuai kuota/aturan tiket; pemindaian berulang ditolak atau ditandai sebagai duplikat.
- Status pembayaran tidak boleh dipercaya dari browser; verifikasi callback/webhook penyedia.
- Saat masa aktif habis, halaman mengikuti kebijakan: tutup, arsip, atau perpanjang. Data tetap mengikuti kebijakan retensi.
- Biaya pihak ketiga dinyatakan terpisah jika tidak termasuk paket.

## 7. Non-functional requirements
- Mobile-first, responsif, aksesibel, dan performa memadai pada koneksi seluler.
- Tenant isolation pada query, storage, dan API.
- Password disimpan dengan hashing aman; sesi/token dikelola aman.
- Validasi input, rate limiting, proteksi CSRF/XSS/SQL injection, dan audit aktivitas sensitif.
- Backup database, pemantauan error, dan prosedur pemulihan.
- Privasi: minimisasi data, consent yang sesuai, ekspor/penghapusan, retensi terdokumentasi.
- QR berisi token acak/opaque, bukan data pribadi langsung.

## 8. Acceptance criteria MVP
- Organizer dapat membuat acara draft, memilih template, mengisi detail, preview, dan publish.
- Slug acara unik; slug yang sudah digunakan tidak dapat diterbitkan ulang pada tenant/ruang lingkup yang sama.
- Organizer dapat impor CSV dan mengoreksi baris gagal tanpa menggandakan data.
- Tautan personal menampilkan sapaan tamu yang tepat tanpa membocorkan tamu lain.
- RSVP menyimpan status dan jumlah orang serta memperbarui rekap.
- QR valid check-in satu kali; QR tidak valid/kedaluwarsa/duplikat mendapat pesan jelas.
- Petugas hanya dapat mengakses acara yang ditugaskan.
- Tenant A tidak dapat membaca atau mengubah data Tenant B.
- Pembayaran hanya mengaktifkan paket setelah verifikasi server-side.
- Ekspor laporan mengikuti hak akses.

## 9. Di luar cakupan MVP
Integrasi WhatsApp blast resmi, SMS, tiket berbayar, sertifikat otomatis, domain khusus, multi-bahasa/RTL, dan mode offline penuh.

## 10. Metrik awal
- Waktu dari registrasi hingga undangan pertama diterbitkan.
- Persentase organizer yang berhasil menyelesaikan publish.
- Tingkat keberhasilan impor tamu dan RSVP.
- Kecepatan check-in dan tingkat scan duplikat.
- Konversi trial/kunjungan ke pembelian serta perpanjangan.
