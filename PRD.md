# PRD

## 1. Ringkasan dan tujuan

Platform undangan digital berbasis web: pembuat undangan, daftar tamu per orang, RSVP, QR check-in, dashboard penyelenggara, dan pembayaran paket.

ASUMSI: tujuan versi pertama adalah penyelenggara bisa membayar paket, menerbitkan undangan, menerima RSVP, dan memeriksa tamu di lokasi tanpa bantuan admin.

## 2. Target pengguna

- Penyelenggara acara pribadi: pernikahan, ulang tahun, aqiqah, syukuran.
- Wedding organizer, event organizer, komunitas, dan perusahaan.
- Petugas check-in.
- Tamu (tanpa akun — ASUMSI).

## 3. Fitur utama

Versi pertama:

- Pembuat undangan dengan template responsif dan pratinjau.
- Daftar tamu per orang, impor CSV/spreadsheet, tautan personal, kuota pendamping.
- RSVP: hadir, tidak hadir, belum pasti, dan jumlah pendamping.
- QR check-in sekali pakai, dengan pencarian nama manual.
- Dashboard penyelenggara: rekap RSVP, check-in, status publikasi, masa aktif.
- Pembayaran paket (Bronze, Silver, Gold, Platinum; lihat [docs/KONSEP.md](docs/KONSEP.md)).

## 4. Di luar cakupan

Ditunda ke tahap berikutnya:

- Integrasi WhatsApp resmi.
- Tiket berbayar dan sertifikat otomatis.
- Multi-bahasa (termasuk teks kanan-ke-kiri — ASUMSI).
- Domain khusus.
- Check-in offline.

Belum diputuskan: amplop digital.

## 5. Kriteria selesai

ASUMSI, perlu disetujui:

- Penyelenggara dapat memilih paket, membayar, dan menerbitkan undangan.
- Tamu dapat membuka tautan personal di ponsel dan mengirim RSVP.
- QR yang sudah dipakai ditolak saat dipindai ulang.
- Penyelenggara tidak dapat melihat data acara milik pihak lain.
- Daftar tamu tidak terlihat oleh tamu lain.
