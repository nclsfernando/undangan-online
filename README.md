# Undangan Online

Platform SaaS berbasis web untuk membuat undangan digital, mengelola tamu dan RSVP, serta registrasi dan QR check-in acara. Mendukung pembelian per acara dan langganan organizer (WO, EO, komunitas, dan perusahaan).

> Status: tahap perencanaan dan dokumentasi produk. Stack dan implementasi aplikasi belum diputuskan.

## Dokumentasi
- [Research](research.md) — target pengguna, kebutuhan, hipotesis, kompetitor, dan risiko.
- [PRD](PRD.md) — ruang lingkup, peran, kebutuhan, aturan bisnis, dan acceptance criteria.
- [User Flow](flow.md) — alur organizer, tamu, petugas, state, dan edge cases.
- [Design System](DESIGN.md) — prinsip visual, token awal, komponen, dan aksesibilitas.
- [System Architecture](ARCHITECTURE.md) — modul, multi-tenancy, integrasi, dan keamanan.
- [Database Design](DATABASE.md) — entitas, relasi, indeks, dan privasi.
- [Business Model](BUSINESS-MODEL.md) — paket, add-on, bundling, dan unit economics.
- [Roadmap](ROADMAP.md) — fase validasi, MVP, dan pengembangan lanjutan.
- [Konsep lengkap](docs/KONSEP.md) — spesifikasi produk dan fitur awal.

## Product direction
- Jenis acara fleksibel: pernikahan, ulang tahun, keluarga, seminar, perusahaan/komunitas, dan acara khusus.
- Konten dan template dapat disunting; tidak mengunci pengguna pada satu tradisi/agama.
- Privasi tamu, tenant isolation, dan kontrol akses menjadi persyaratan inti.
- Biaya layanan pihak ketiga ditampilkan secara transparan.

## Running locally
Belum tersedia. Framework, dependency, dan instruksi setup akan ditambahkan setelah keputusan teknologi dan implementasi dimulai.

## AI-assisted development rules (Cursor)

Project-wide AI coding instructions and quality guardrails:
- [AGENTS.md](AGENTS.md) — master project contract, security/privacy invariants, workflow, and verification requirements.
- [Anti-Slop rule](.cursor/rules/00-core-anti-slop.mdc) — blocks placeholders, invented APIs, generic AI UI, fake data, and unverified claims.
- [Frontend + Ponytail routing](.cursor/rules/20-frontend.mdc) — discovers and uses Ponytail when it is actually installed; defines responsive and accessibility expectations.
- [Automatic skill routing](.cursor/rules/60-skills-routing.mdc) — selects relevant installed skills without requiring slash commands and explicitly avoids claiming unavailable skills.

**Note:** These files configure project instructions; they do not install Ponytail or other external skills. Cursor must have the relevant skill installed and accessible for it to be loaded.
