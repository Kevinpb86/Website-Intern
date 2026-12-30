# Growthernship by YouthGrowth Ventures — Landing Page Program Magang

Landing page satu halaman (*single-page web app*) untuk program magang resmi **Growthernship** dari **YouthGrowth Ventures** (*100% Work From Home*, durasi intensif ± 2 bulan, terbuka untuk pelajar SMA/SMK/MA, peserta *gap year*, mahasiswa semua jurusan, hingga *fresh graduate* di Indonesia).

## Fitur Utama

- **Navbar Mengambang 3D & Scroll Spy** (`Navbar.tsx`): Dilengkapi *scroll progress bar*, deteksi section aktif otomatis, tombol CTA 3D, serta menu navigasi mobile dengan animasi putar ikon (*Menu ↔ X*) dan tirai meluncur ke bawah (*slide-down curtain*).
- **Hero & Bento Showcase Interaktif** (`HeroSection.tsx`): Ringkasan metrik program (`5 Divisi`, `24 Role`, `100% WFH`, `Paid + SKS`), kartu akses 5 departemen, avatar tim alumni, dan pratinjau cepat role dengan *running text*.
- **Tentang YouthGrowth & Special Benefits** (`BenefitsSection.tsx`): Tata letak Bento interaktif untuk *Career Preparation* (4 sesi gratis), jalur penghasilan & karier (*Pocket Money → Paid Part-Time → Manager & Profit*), 4 e-sertifikat resmi, serta konversi SKS (*Academic Benefit*).
- **Katalog 24 Role, Pencarian Cepat & Deep Link** (`PositionsSection.tsx`, `PositionDetailModal.tsx`): Tab filter untuk **5 departemen resmi** (Marketing, HR, Operations, Finance, IT), kolom pencarian kata kunci, chip skill interaktif (*You will learn*), sinkronisasi query URL (`?track=...&role=...`), tombol salin tautan role, serta navigasi prev/next antar-role di dalam modal detail.
- **Selection Timeline 5 Tahap** (`TimelineSection.tsx`): Bagan alur rekrutmen interaktif (*Registration Period*, *CV Screening*, *Announcement Stage 1*, *Interview Process*, *Final Announcement*) dengan *progress rail* di desktop dan ikon kustom tiap tahapan.
- **Cerita Alumni, Proyek & FAQ** (`AlumniProjectsSection.tsx`, `FaqSection.tsx`): Testimoni alumni per departemen, cuplikan proyek lintas divisi dengan tautan langsung ke role terkait, akordeon FAQ berikon tematik, serta tombol salin email cepat.
- **Aksesibilitas, SEO & Tautan Portal Resmi** (`index.html`, `Navbar.tsx`, `Footer.tsx`): Tautan *skip-to-content*, focus ring keyboard `focus-visible`, trap fokus modal, structured data JSON-LD (`Organization`, `EducationalOccupationalProgram`, `FAQPage`), serta tautan Email (beserta tombol salin), Instagram `@youthgrowth_ventures`, LinkedIn, dan Linktree resmi YouthGrowth Ventures.

## Teknologi yang Digunakan

- **React 19** (`react`, `react-dom`) & **TypeScript**
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`)
- **Lucide Icons** (`lucide-react`) + aset SVG/PNG kustom di `src/assets/`

## Menjalankan Proyek Secara Lokal

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Jalankan server development:**
   ```bash
   npm run dev
   ```
3. **Pengecekan TypeScript, pengujian data & build produksi:**
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```
   Atau jalankan ketiganya sekaligus:
   ```bash
   npm run check
   ```
4. **Pratinjau hasil build produksi:**
   ```bash
   npm run preview
   ```

## Struktur Direktori Utama

```text
├── public/
│   ├── favicon-yg.png              # Favicon YouthGrowth
│   ├── manifest.webmanifest        # Manifest Web App (icon & mode standalone)
│   ├── og-growthernship.png        # Gambar pratinjau Open Graph (1200x630)
│   └── robots.txt                  # Konfigurasi crawler mesin pencari
├── src/
│   ├── assets/                     # Logo resmi, avatar alumni, & ikon tahapan seleksi
│   ├── components/                 # Komponen UI tiap section & pembatas 3D
│   ├── data/internshipData.ts      # Konfigurasi program, 24 role, timeline, & FAQ
│   ├── hooks/useCopyFeedback.ts    # Hook clipboard & status salin tautan/email
│   ├── types/internship.ts         # Definisi tipe TypeScript
│   ├── utils/urlParams.ts          # Helper sinkronisasi query URL (?track & ?role)
│   ├── App.tsx                     # Komposisi halaman utama & lazy loading section
│   └── index.css                   # Konfigurasi Tailwind v4, print CSS, & animasi
├── tests/
│   └── internshipData.test.mjs     # Pengujian konsistensi data role, SEO, & manifest
└── index.html                      # Entry HTML, meta SEO/OG, & JSON-LD schema
```
