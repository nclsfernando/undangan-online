# Research

## Latar belakang

Platform web untuk membuat undangan digital, mengelola tamu dan RSVP, menerima hadiah atau donasi digital, serta check-in acara. Setiap acara punya halaman dan tautan unik (contoh: `domainanda.id/nama-acara`).

Model penawaran: paket per acara, atau langganan bulanan/tahunan untuk wedding organizer, event organizer, komunitas, dan perusahaan.

Rincian lengkap: [docs/KONSEP.md](docs/KONSEP.md).

## Kompetitor dan referensi

Belum diriset. Harga dalam konsep adalah usulan dan belum dibandingkan dengan pasar.

## Temuan penting

Belum ada temuan riset pengguna. Arah dari konsep:

- Sistem netral terhadap agama dan budaya; semua teks dan susunan acara dapat diubah.
- Biaya pihak ketiga (WhatsApp/SMS, domain, payment gateway) dinyatakan terpisah jika tidak termasuk paket.
- Data kartu pembayaran tidak disimpan di sistem.

## Risiko dan asumsi

- ASUMSI: pasar awal adalah Indonesia (harga Rupiah, sapaan Bahasa Indonesia).
- ASUMSI: data tamu termasuk data pribadi, sehingga kewajiban UU Pelindungan Data Pribadi perlu diperiksa.
- ASUMSI: integrasi WhatsApp resmi butuh persetujuan penyedia dan berbiaya per pesan.
- Risiko: QR check-in bergantung pada koneksi di lokasi acara; mode offline baru direncanakan bertahap.
