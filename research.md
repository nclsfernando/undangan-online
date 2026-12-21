# Research

## Latar belakang

Platform web untuk membuat undangan digital, mengelola tamu dan RSVP, menerima hadiah atau donasi digital, serta check-in acara. Setiap acara punya halaman dan tautan unik (contoh: `domainanda.id/nama-acara`).

Model penawaran: paket per acara, atau langganan bulanan/tahunan untuk wedding organizer, event organizer, komunitas, dan perusahaan.

Rincian lengkap: [docs/KONSEP.md](docs/KONSEP.md).

## Kompetitor dan referensi

Harga dapat berubah. "Dicek" berarti dibaca dari situs resmi pada 21 Desember 2026.

| Produk | Sorotan | Harga | Status |
|---|---|---|---|
| [Wevitation](https://www.wevitation.com/) | QR, RSVP, kado, event planner, AI | Gratis 14 hari (25 tamu); Premium Rp69.000, aktif selamanya | Dicek |
| [Our Wedding Link](https://our-wedding.link/) | 95+ desain, editor drag-and-drop, buku tamu digital | Rp50.000 sampai Rp280.000, aktif selamanya | Dicek |
| [Katsudoto](https://katsudoto.id/) | Smart WhatsApp, sesi/pax, check-in selfie | - | Belum dicek |
| [Mengoendang](https://mengoendang.com/) | 170+ tema, blast WhatsApp 800 tamu | Sampai Rp299.999 | Belum dicek |
| [Linkundangan](https://www.linkundangan.com/) | Buat cepat via HP, reseller | Premium Rp50.000, 1,5 tahun | Belum dicek |
| [Undangan Digital ID](https://undangandigital.id/) | Dibantu pengerjaan | Rp79.000 sampai Rp99.000, 1 tahun | Belum dicek |
| [ChungDoi](https://chungdoi.com/id) | Multibahasa, ganti desain tanpa ubah tautan | Uji coba 3 hari | Belum dicek |

Fitur yang dianggap wajib untuk versi lengkap:

- Tamu: nama per tautan, kuota, grup sesi, kirim massal WhatsApp.
- Hari-H: QR check-in, rekap RSVP, Google Maps dan Calendar.
- Konten: galeri, hitung mundur, musik, ucapan, live streaming, amplop digital atau wishlist.
- Masa aktif: melewati tanggal acara (selamanya, atau minimal 6-12 bulan).

## Temuan penting

Belum ada temuan riset pengguna. Harga usulan (Bronze Rp99.000-249.000 untuk 30 hari) lebih tinggi dan lebih singkat daripada dua kompetitor yang sudah dicek; perlu ditinjau.

Arah dari konsep:

- Sistem netral terhadap agama dan budaya; semua teks dan susunan acara dapat diubah.
- Biaya pihak ketiga (WhatsApp/SMS, domain, payment gateway) dinyatakan terpisah jika tidak termasuk paket.
- Data kartu pembayaran tidak disimpan di sistem.

## Risiko dan asumsi

- ASUMSI: pasar awal adalah Indonesia (harga Rupiah, sapaan Bahasa Indonesia).
- ASUMSI: data tamu termasuk data pribadi, sehingga kewajiban UU Pelindungan Data Pribadi perlu diperiksa.
- ASUMSI: integrasi WhatsApp resmi butuh persetujuan penyedia dan berbiaya per pesan.
- Risiko: QR check-in bergantung pada koneksi di lokasi acara; mode offline baru direncanakan bertahap.
