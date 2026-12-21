# User Flow

## 1. Alur organizer — paket per acara
1. Membuka platform dan registrasi/login.
2. Memilih jenis acara dan paket.
3. Membuat acara draft; sistem menyiapkan template dan bagian relevan.
4. Mengisi informasi acara, agenda, lokasi, kontak, serta konten undangan.
5. Mengatur tampilan, mengunggah media, dan melihat pratinjau.
6. Mengimpor/menambahkan tamu; menetapkan sapaan, kuota, dan kelompok.
7. Mengaktifkan RSVP, hadiah digital, serta QR sesuai paket.
8. Menyelesaikan pembayaran dan verifikasi status transaksi.
9. Menerbitkan undangan; sistem membuat URL acara dan tautan personal.
10. Memantau RSVP, mengirim/membagikan tautan, dan mengunduh laporan.
11. Saat acara, petugas melakukan check-in.
12. Setelah acara, organizer mengarsipkan, mengekspor, memperpanjang, atau menghapus data sesuai kebijakan.

## 2. Alur organizer SaaS
1. Owner membuat akun organisasi/tenant.
2. Memilih paket langganan dan membayar.
3. Mengundang anggota tim dan menetapkan peran.
4. Membuat banyak acara sesuai kuota langganan.
5. Menggunakan template bersama, branding, dan laporan lintas acara sesuai paket.
6. Mengelola tagihan, upgrade/downgrade, pembatalan, dan masa langganan.

## 3. Alur tamu
1. Menerima URL personal melalui kanal yang dipilih organizer.
2. Membuka halaman undangan; sistem menampilkan sapaan personal.
3. Melihat detail, lokasi, agenda, dan informasi tambahan.
4. Memilih hadir/tidak hadir/belum pasti.
5. Mengisi jumlah pendamping dan pertanyaan tambahan jika tersedia.
6. Mendapat konfirmasi RSVP dan QR/tiket jika fitur aktif.
7. Menunjukkan QR saat tiba di acara.

## 4. Alur petugas check-in
1. Login dengan akun petugas.
2. Memilih acara/pintu masuk yang ditugaskan.
3. Memindai QR melalui kamera ponsel.
4. Sistem memvalidasi token, acara, kuota, dan status check-in.
5. Menampilkan hasil valid/duplikat/tidak valid.
6. Jika QR gagal dibaca, cari nama atau kode secara manual.
7. Catatan check-in dan waktu disimpan.
8. Dashboard memperbarui jumlah kehadiran.

## 5. State penting
- Acara: draft → published → expired/archived.
- Pembayaran: pending → paid/failed/expired/refunded (sesuai dukungan provider).
- Undangan tamu: not_sent → sent/shared → opened (jika tracking diaktifkan).
- RSVP: pending → attending / not_attending / tentative.
- Check-in: not_checked_in → checked_in; scan ulang menghasilkan duplicate.
- Masa aktif: active → reminder_due → expired; dapat renewed atau archived.

## 6. Edge cases
- Slug acara bentrok.
- CSV memiliki kolom tidak cocok, baris kosong, nomor/karakter tidak valid, atau duplikasi.
- Tamu membuka tautan personal yang sudah dicabut.
- RSVP melewati batas waktu atau kapasitas acara penuh.
- Jumlah pendamping melebihi kuota.
- QR dipindai dua kali, di acara yang salah, atau token tidak dikenal.
- Koneksi buruk saat check-in; gunakan pencarian manual/daftar cadangan sampai mode offline dibangun.
- Webhook pembayaran terlambat atau dikirim ulang; proses harus idempotent.
- Masa aktif habis saat acara masih berlangsung; tentukan aturan grace period.
- Petugas kehilangan akses atau mencoba membuka acara tenant lain.

## 7. Peta halaman
- Publik: landing, pricing, halaman undangan, RSVP, halaman informasi pembayaran/hadiah.
- Organizer: dashboard, acara, editor, tamu, RSVP, laporan, anggota, paket/tagihan, pengaturan organisasi.
- Petugas: login, pilih acara yang ditugaskan, scanner, pencarian tamu, hasil check-in.
- Platform admin: tenant, paket, transaksi, konfigurasi, audit.
