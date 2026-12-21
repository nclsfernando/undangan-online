# Flow

## Alur pengguna

1. Penyelenggara memilih jenis acara dan paket, lalu membayar (ASUMSI: bayar sebelum terbit).
2. Mengisi detail acara, memilih template, menyesuaikan desain.
3. Mengimpor daftar tamu, mengatur kuota dan tautan unik.
4. Melihat pratinjau, lalu menerbitkan.
5. Tamu membuka tautan dan mengisi RSVP.
6. Panitia memantau dashboard.
7. Petugas memindai QR di lokasi.
8. Penyelenggara mengunduh laporan, lalu mengarsipkan atau menghapus data.

## Alur data

ASUMSI, belum ada arsitektur atau stack yang dipilih:

- Acara -> tamu (tautan unik) -> RSVP -> QR -> catatan check-in.
- Pembayaran diproses penyedia; sistem hanya menerima status transaksi.
- Saat masa aktif habis: halaman ditutup, diarsipkan, atau diperpanjang. Data tamu mengikuti kebijakan retensi.

## Halaman dan komponen

ASUMSI:

- Publik: halaman utama, daftar paket, halaman undangan, formulir RSVP, tampilan QR tamu.
- Penyelenggara: masuk/daftar, pembayaran, editor undangan, daftar tamu, dashboard, laporan.
- Petugas: pemindai QR dan pencarian nama.
