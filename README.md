<p align="center">
  <img src="src/assets/youthgrowth-logo.png" alt="Logo YouthGrowth Ventures" height="56" />
</p>

<h1 align="center">Growthernship by YouthGrowth Ventures</h1>

<p align="center">
  Portal informasi resmi untuk program magang berbasis proyek <strong>Growthernship</strong><br />
  <em>"Where Youth Ambition Outgrows the Ordinary"</em> &bull; 100% Work From Home Se-Indonesia
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7.1-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Lucide_Icons-1.96-F56565?style=flat-square&logo=lucide&logoColor=white" alt="Lucide Icons" />
  <img src="https://img.shields.io/badge/Mode-100%25_WFH-80CA69?style=flat-square" alt="100% WFH" />
</p>

---

Aplikasi web satu halaman (*single-page application*) yang ringan, responsif dari `320px` hingga layar desktop lebar, dan terhubung langsung ke portal pendaftaran resmi **YouthGrowth Ventures** melalui [Linktree Resmi](https://linktr.ee/youthgrowthventures).

## 📌 Ringkasan Program

| Informasi Program | Detail |
| :--- | :--- |
| 🏢 **Penyelenggara** | YouthGrowth Ventures |
| 🚀 **Nama Program** | Growthernship |
| 💻 **Sistem Kerja** | 100% Work From Home (*Full Remote*, Se-Indonesia) |
| ⏱️ **Durasi** | ± 2 Bulan Intensif |
| 📊 **Cakupan Divisi** | 5 Departemen • 24 Pilihan Role |
| 🎓 **Peserta Terbuka** | Pelajar SMA/SMK/MA, *Gap Year*, Mahasiswa (D1–D4, S1, S2) semua jurusan, dan *Fresh Graduate* |
| 🎁 **Fasilitas Utama** | Uang Saku + Bonus, Jalur Karier (`Paid Part-Time` → `Manager & Profit-Sharing`), 4 E-Sertifikat, Rekomendasi LinkedIn, *Career Prep* Gratis, dan Konversi SKS Kuliah |

---

## 🏢 5 Departemen & 24 Role Growthernship

| Departemen | Jumlah | Daftar Posisi |
| :--- | :---: | :--- |
| 📣 **Marketing** | 8 | Graphic Designer, Content Writer, Social Media Officer, Content Creator, Threads Specialist, CapCut Video Editor, Partnership Specialist, Community Acquisition |
| 🤝 **HR** | 6 | Learning & Development, Talent Acquisition, Employee Engagement, Employer Branding, Performance & People Analytics, HR Generalist & Administration |
| ⚙️ **Operations** | 3 | Event Management Specialist, Community Management Specialist, Administration Officer |
| 💰 **Finance** | 1 | Finance Officer |
| 👨‍💻 **IT** | 6 | Web Developer, Data Analyst, System Administrator, Front End Engineer, Back End Engineer, Prompt Engineer |

---

## ✨ Fitur & Arsitektur Section

- 🧭 **Navbar Mengambang 3D & Scroll Spy** (`src/components/Navbar.tsx`)
  - *Scroll progress bar* di sisi atas layar digerakkan oleh `transform: scaleX(...)` via `requestAnimationFrame` tanpa memicu re-render per piksel.
  - Deteksi section aktif otomatis (`#tentang`, `#posisi`, `#alur`, `#alumni`, `#faq`) yang tersinkron dengan `ResizeObserver` dan `MutationObserver` saat chunk `React.lazy` selesai dimuat.
  - Menu mobile dengan animasi ikon (`Menu ↔ X`), tirai *slide-down*, dukungan tombol `Escape`, serta penutupan otomatis saat mengetuk di luar header.
- 🎯 **Hero & Bento Showcase Interaktif** (`src/components/HeroSection.tsx`)
  - Ringkasan 4 metrik utama (`5 Divisi`, `24 Role`, `100% WFH`, `Paid + SKS`), grid akses cepat 5 departemen, kartu jejaring alumni, dan *Live Role Spotlight* dengan *running text* (*marquee*) berakselerasi GPU.
- 💼 **Tentang YouthGrowth & Special Benefits** (`src/components/BenefitsSection.tsx`)
  - Kartu *Career Preparation* gratis 4 sesi (*CV Review*, *HR & User Interview*, *FGD Preparation*, *Psychotest Simulation*), jalur progres karier interaktif (*Pocket Money → Paid Part-Time → Manager & Profit*), 4 e-sertifikat resmi, dan informasi konversi SKS akademik.
- 🔍 **Katalog 24 Role, Pencarian Cepat & Deep Link** (`src/components/PositionsSection.tsx`, `src/components/PositionDetailModal.tsx`)
  - Tab filter untuk 5 departemen plus tab `Semua` (ringkas 6 role unggulan dengan tombol lihat seluruh 24 posisi).
  - Kolom pencarian real-time berdasarkan judul, departemen, ringkasan, maupun *skill*, dilengkapi shortcut keyboard `/`, reset otomatis saat berpindah departemen melalui pintasan eksternal, dan chip *You will learn* yang dapat diklik untuk menyaring role serupa.
  - Sinkronisasi query URL (`?track=...&role=...`), modal detail responsif dengan *preload* saat hover/fokus, navigasi **Role Sebelumnya / Berikutnya** (`ArrowLeft` / `ArrowRight`), tombol **Salin Link** role, *focus trap* keyboard, dan tautan pendaftaran **Lamar via Linktree**.
- ⏳ **Alur Rekrutmen 5 Tahap** (`src/components/TimelineSection.tsx`)
  - *Progress rail* interaktif di desktop (`ArrowLeft` / `ArrowRight`), flowchart 3+2 dengan kurva SVG penghubung, serta kartu tahapan yang dapat dipilih via mouse maupun keyboard (`Tab` + `Enter`/`Space`) di semua ukuran layar:
    1. 📝 `01` Registration Period
    2. 📄 `02` CV Screening
    3. 📢 `03` Announcement (Stage 1)
    4. 🎙️ `04` Interview Process
    5. 🏆 `05` Final Announcement
- 💬 **Cerita Alumni, Proyek & FAQ** (`src/components/AlumniProjectsSection.tsx`, `src/components/FaqSection.tsx`)
  - Testimoni alumni per departemen, 3 cuplikan proyek lintas divisi dengan tombol pintasan menuju filter role terkait (`#posisi`), dan akordeon 6 FAQ dengan animasi transisi CSS grid serta tombol **Salin** email rekrutmen.
- 📬 **Footer 3 Kolom & Kanal Resmi** (`src/components/Footer.tsx`)
  - Susunan tautan vertikal menuju Email (`internship@youthgrowthventures.com` + tombol **Salin**), Instagram (`@youthgrowth_ventures`), LinkedIn (`YouthGrowth Ventures`), dan portal resmi Linktree, disandingkan dengan navigasi halaman dan pintasan 5 departemen.
- 📐 **Pembatas Horizon 3D** (`src/components/SectionHorizonDivider.tsx`)
  - Lima variasi lengkungan SVG (`arch`, `valley`, `wave-descend`, `wave-ascend`, `prism-valley`) dengan pendaran radial ringan sebagai transisi visual antar-section.

---

## ⌨️ Pintasan URL & Aksesibilitas Keyboard

| Pintasan | Fungsi |
| :--- | :--- |
| `?track=<Departemen>` | Membuka tab departemen secara langsung (`Marketing`, `HR`, `Operations`, `Finance`, `IT`) |
| `?role=<id-role>` | Membuka langsung modal detail role tertentu (contoh: `?track=IT&role=web-developer`) |
| `/` | Memfokuskan kursor langsung ke kotak pencarian role di `#posisi` |
| `ArrowLeft` / `ArrowRight` | Berpindah antar-role saat modal detail terbuka, atau berpindah tahap di *progress rail* alur seleksi |
| `Enter` / `Space` | Mengaktifkan kartu tahapan seleksi saat difokuskan melalui keyboard |
| `Escape` | Menutup modal detail posisi atau menu navigasi mobile lalu mengembalikan fokus |

---

## ⚡ Optimasi Performa, Aksesibilitas & SEO

- 📦 **Code-Splitting & Prefetch:** Pembagian chunk vendor (`react-vendor`, `icons`) pada [vite.config.ts](vite.config.ts), serta pemuatan malas (*lazy loading*) section bawah layar dan modal detail dengan latar belakang *idle prefetch* (`requestIdleCallback`) di [App.tsx](src/App.tsx) dan [PositionsSection.tsx](src/components/PositionsSection.tsx).
- 🚀 **Optimasi Scroll & Compositor GPU:** Mengganti filter *blur* besar dengan gradien radial mulus, mengisolasi tata letak kartu (`contain: layout style`), memakai `translate3d` untuk animasi *marquee*, membatasi efek hover ke `@media (hover: hover) and (pointer: fine)`, serta mendukung `@media (prefers-reduced-motion: reduce)` dan `@media print` di [index.css](src/index.css).
- 🌐 **SEO & Manifest:** Tag meta Open Graph & Twitter Card dengan banner [og-growthernship.png](public/og-growthernship.png), structured data JSON-LD (`Organization`, `EducationalOccupationalProgram`, `FAQPage`) di [index.html](index.html), [robots.txt](public/robots.txt), serta [manifest.webmanifest](public/manifest.webmanifest).

---

## 🛠️ Teknologi yang Digunakan

- ⚛️ **React 19** (`react@^19.3.1`, `react-dom@^19.3.1`)
- 🔷 **TypeScript** (`typescript@^7.1.2`)
- ⚡ **Vite 8** (`vite@^8.4.6`, `@vitejs/plugin-react@^6.4.0`)
- 🎨 **Tailwind CSS v4** (`tailwindcss@^4.3.5`, `@tailwindcss/vite@^4.3.5`)
- 🧩 **Lucide React** (`lucide-react@^1.96.0`)
- 🧪 **Node.js `node:test`** (pengujian konsistensi data & SEO bawaan tanpa dependensi eksternal tambahan)

---

## 💻 Cara Menjalankan Secara Lokal

**Prasyarat:** Disarankan menggunakan **Node.js v24+** (mendukung eksekusi TypeScript pada `npm test`) dan **npm**.

1. **Clone & pasang dependensi:**
   ```bash
   git clone https://github.com/Kevinpb86/Website-Intern.git
   cd Website-Intern
   npm install
   ```
2. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
3. **Jalankan pengecekan TypeScript, tes data & build produksi:**
   ```bash
   npm run check
   ```
   Atau jalankan script secara terpisah:
   | Script | Perintah | Fungsi |
   | :--- | :--- | :--- |
   | `npm run dev` | `vite` | Menjalankan dev server lokal dengan HMR |
   | `npm run typecheck` | `tsc --noEmit` | Memeriksa tipe TypeScript secara ketat |
   | `npm test` | `node --test tests/*.test.mjs` | Menguji 24 role, kecocokan departemen, URL, JSON-LD, dan manifest |
   | `npm run build` | `tsc --noEmit && vite build` | Memeriksa TypeScript & membuat bundle produksi di `dist/` |
   | `npm run preview` | `vite preview` | Mempratinjau hasil build produksi dari folder `dist/` |

---

## 🧪 Pengujian Otomatis (`npm test`)

Suite pengujian di [tests/internshipData.test.mjs](tests/internshipData.test.mjs) memverifikasi secara otomatis bahwa:
- ✅ Total role tepat **24 posisi** dengan ID unik serta jumlah per departemen selalu sesuai dengan `DEPARTMENT_OVERVIEWS[dept].roleCount`.
- ✅ Setiap posisi memiliki minimal 2 skill (`youWillLearn`), 3 tanggung jawab, dan 2 kualifikasi.
- ✅ Data *benefits*, cerita alumni, `targetTrack` proyek alumni, dan urutan tahapan seleksi (`01`–`05`) konsisten.
- ✅ Seluruh URL eksternal (`instagramUrl`, `linkedinUrl`, `linktreeUrl`) berprotokol `https://` dan alamat email valid.
- ✅ Skema JSON-LD `FAQPage` di `index.html` sinkron jumlah dan pertanyaannya dengan `FAQ_ITEMS`, serta `public/manifest.webmanifest` valid dan merujuk ke aset ikon yang ada.

---

## 🔧 Kustomisasi Konten & Catatan Deploy

- **Memperbarui Data Program & Role:** Seluruh konfigurasi tautan (`PROGRAM_CONFIG`), 24 posisi (`INTERNSHIP_POSITIONS`), *benefits* (`PROGRAM_BENEFITS`), tahapan seleksi (`SELECTION_STAGES`), cerita alumni (`ALUMNI_STORIES`), proyek (`INTERN_PROJECTS`), dan pertanyaan FAQ (`FAQ_ITEMS`) tersentralisasi di [src/data/internshipData.ts](src/data/internshipData.ts).
- **Penyesuaian Saat Deploy ke Domain Final:** Setelah hosting final ditentukan (misalnya Vercel, Netlify, Cloudflare Pages, atau GitHub Pages), disarankan menambahkan `<link rel="canonical">`, memperbarui `og:image` / `twitter:image` di [index.html](index.html) ke URL `https://` penuh agar pratinjau kartu WhatsApp/LinkedIn tampil optimal, serta menambahkan `public/sitemap.xml`.

---

## 📁 Struktur Direktori

```text
├── public/
│   ├── favicon-yg.png                      # Favicon & touch icon YouthGrowth (149x149)
│   ├── manifest.webmanifest                # Web App Manifest (ikon & mode standalone)
│   ├── og-growthernship.png                # Banner pratinjau Open Graph / Twitter (1200x630)
│   └── robots.txt                          # Konfigurasi akses crawler mesin pencari
├── src/
│   ├── assets/                             # Logo YouthGrowth, avatar alumni & ikon tahapan seleksi
│   ├── components/
│   │   ├── AlumniProjectsSection.tsx       # Testimoni alumni & cuplikan proyek lintas departemen
│   │   ├── BenefitsSection.tsx             # Tentang YouthGrowth, Career Prep, jalur karier & SKS
│   │   ├── FaqSection.tsx                  # Akordeon 6 pertanyaan umum & salin email rekrutmen
│   │   ├── Footer.tsx                      # Footer 3 kolom & tautan vertikal kanal resmi
│   │   ├── HeroSection.tsx                 # Hero, metrik program, akses divisi & role spotlight
│   │   ├── Navbar.tsx                      # Header mengambang, progress bar GPU & menu mobile
│   │   ├── PositionDetailModal.tsx         # Modal detail posisi, navigasi prev/next & salin link
│   │   ├── PositionsSection.tsx            # Katalog 24 role, filter divisi, search & chip skill
│   │   ├── SectionHorizonDivider.tsx       # Pembatas lengkung SVG 3D antar-section
│   │   └── TimelineSection.tsx             # Alur rekrutmen 5 tahap & progress rail interaktif
│   ├── data/
│   │   └── internshipData.ts               # Pusat data program, posisi, timeline, alumni & FAQ
│   ├── hooks/
│   │   └── useCopyFeedback.ts              # Helper clipboard & manajemen feedback status salin
│   ├── types/
│   │   └── internship.ts                   # Definisi tipe TypeScript seluruh entitas program
│   ├── utils/
│   │   └── urlParams.ts                    # Sinkronisasi parameter query URL (?track & ?role)
│   ├── App.tsx                             # Komposisi halaman, state global & lazy sections
│   ├── index.css                           # Konfigurasi tema Tailwind v4, gradien, animasi & print
│   └── main.tsx                            # Entry point mounting React root
├── tests/
│   └── internshipData.test.mjs             # Suite uji konsistensi data, SEO JSON-LD & manifest
├── index.html                              # Entry HTML, meta SEO/OG, & structured data JSON-LD
├── package.json                            # Daftar dependensi & script npm
├── tsconfig.json                           # Konfigurasi TypeScript strict mode
└── vite.config.ts                          # Konfigurasi Vite, Tailwind v4 & manualChunks
```
