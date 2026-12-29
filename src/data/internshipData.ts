import type {
  AlumniStory,
  FaqItem,
  InternProject,
  InternshipPosition,
  ProgramBenefit,
  SelectionStage,
  TrackCategory,
} from '../types/internship';

export const PROGRAM_CONFIG = {
  brandName: 'YouthGrowth Ventures',
  programName: 'YouthGrowth Ventures Internship',
  batchLabel: 'Batch 1 • 2027',
  registrationWindow: '4 – 31 Januari 2027',
  onboardingDate: '1 Maret 2027',
  durationLabel: '4 – 6 Bulan',
  workModelLabel: 'Hybrid (Jakarta) & Remote',
  targetAudience: 'Mahasiswa Semester 5+ & Fresh Graduate',
  stipendHighlight: 'Rp 3,5 Jt+/bln',
  contactEmail: 'internship@youthgrowthventures.com',
  contactWhatsapp: '+62 812-0000-2027',
  officeLocation: 'Jakarta Selatan (Hybrid) / Remote Indonesia',
};

export const HERO_METRICS = [
  { label: 'Divisi Terbuka', value: '6 Role' },
  { label: 'Uang Saku', value: 'Paid Program' },
  { label: 'Mentorship', value: '1-on-1 Weekly' },
  { label: 'Konversi Full-Time', value: '78% Alumni' },
];

export const TRACK_CATEGORIES: TrackCategory[] = [
  'Semua',
  'Engineering',
  'Design & Product',
  'Data & Growth',
];

export const PROGRAM_BENEFITS: ProgramBenefit[] = [
  {
    id: 'mentorship',
    title: 'Mentorship 1-on-1 Terstruktur',
    description:
      'Setiap intern dipasangkan langsung dengan Senior Practitioner untuk code review, design critique, dan diskusi karier mingguan.',
    highlight: 'Weekly Check-in',
    iconName: 'Users',
  },
  {
    id: 'real-impact',
    title: 'Proyek Nyata ke Produksi',
    description:
      'Tidak ada tugas kliping atau proyek fiktif. Karyamu langsung masuk sprint tim produk dan dipakai oleh ribuan pengguna aktif.',
    highlight: 'Production Shipped',
    iconName: 'Rocket',
  },
  {
    id: 'paid',
    title: 'Uang Saku & Tunjangan Kerja',
    description:
      'Kompensasi bulanan yang kompetitif ditambah subsidi internet serta akses akun AI, Figma, dan learning resources berbayar.',
    highlight: 'Rp 3,5 – 4,5 Jt/bln',
    iconName: 'Wallet',
  },
  {
    id: 'flexible',
    title: 'Hybrid & Ramah Jadwal Kuliah',
    description:
      'Jam kerja fleksibel dengan opsi remote atau datang ke hub Jakarta, serta izin khusus saat jadwal ujian atau bimbingan skripsi.',
    highlight: 'Flexible Schedule',
    iconName: 'Laptop',
  },
  {
    id: 'certificate',
    title: 'Sertifikat & Konversi SKS',
    description:
      'Mendukung administrasi Kerja Praktik / Magang Mandiri kampus, sertifikat kelulusan resmi, serta ulasan studi kasus untuk portofolio.',
    highlight: 'MBKM / KP Ready',
    iconName: 'Award',
  },
  {
    id: 'conversion',
    title: 'Jalur Cepat Full-Time',
    description:
      'Evaluasi performa di akhir bulan ke-4 membuka peluang langsung mendapatkan offering posisi Junior sebelum lulus kuliah.',
    highlight: 'Fast-Track Hiring',
    iconName: 'TrendingUp',
  },
];

export const INTERNSHIP_POSITIONS: InternshipPosition[] = [
  {
    id: 'frontend-engineer',
    title: 'Frontend Engineer Intern',
    track: 'Engineering',
    workMode: 'Hybrid / Remote',
    duration: '4–6 Bulan',
    quota: 2,
    allowance: 'Rp 4.000.000 / bln',
    summary:
      'Membangun antarmuka web responsif dan komponen desain interaktif menggunakan React, TypeScript, dan Tailwind CSS.',
    skills: ['React', 'TypeScript', 'Tailwind CSS'],
    responsibilities: [
      'Mengimplementasikan desain UI dari Figma menjadi komponen React yang aksesibel dan reusable.',
      'Mengintegrasikan REST API bersama tim Backend dan mengelola state aplikasi secara bersih.',
      'Menulis unit/component test dasar serta berpartisipasi aktif dalam pull request code review.',
    ],
    requirements: [
      'Mahasiswa aktif semester 5+ atau fresh graduate dari bidang terkait (atau otodidak dengan portofolio kuat).',
      'Memahami dasar HTML, CSS, JavaScript modern (ES6+), dan memiliki minimal 1 proyek React di GitHub.',
      'Terbiasa menggunakan Git untuk kolaborasi dan mau menerima umpan balik teknis secara terbuka.',
    ],
    tools: ['React 19', 'TypeScript', 'Tailwind CSS', 'GitHub', 'Figma'],
  },
  {
    id: 'backend-engineer',
    title: 'Backend Engineer Intern',
    track: 'Engineering',
    workMode: 'Hybrid Jakarta',
    duration: '4–6 Bulan',
    quota: 2,
    allowance: 'Rp 4.000.000 / bln',
    summary:
      'Merancang endpoint API yang andal, mengelola skema database relasional, dan menjaga performa layanan backend.',
    skills: ['Node.js / Go', 'PostgreSQL', 'REST API'],
    responsibilities: [
      'Mengembangkan dan mendokumentasikan REST API untuk fitur produk baru bersama Product Squad.',
      'Merancang query PostgreSQL yang efisien serta menulis migrasi database yang aman.',
      'Membantu debugging log produksi dan meningkatkan cakupan automated testing pada layanan inti.',
    ],
    requirements: [
      'Memahami konsep dasar HTTP, REST API, autentikasi (JWT/session), dan database relasional.',
      'Pernah membangun layanan backend sederhana menggunakan Node.js, Go, atau Python.',
      'Mampu menuliskan kode yang terstruktur serta memiliki rasa ingin tahu tinggi terhadap arsitektur sistem.',
    ],
    tools: ['Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Postman'],
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer Intern',
    track: 'Design & Product',
    workMode: 'Hybrid / Remote',
    duration: '4–6 Bulan',
    quota: 2,
    allowance: 'Rp 3.750.000 / bln',
    summary:
      'Melakukan riset pengguna, merancang wireframe hingga prototipe interaktif, dan merawat design system YouthGrowth Ventures.',
    skills: ['Figma', 'User Research', 'Design System'],
    responsibilities: [
      'Menyusun user flow, wireframe, hingga high-fidelity prototype di Figma untuk fitur baru.',
      'Mendampingi Product Designer dalam sesi usability testing dan merangkum temuan pengguna.',
      'Memastikan konsistensi komponen dan dokumentasi token pada design system internal.',
    ],
    requirements: [
      'Memiliki portofolio desain UI/UX (studi kasus kuliah, eksplorasi pribadi, atau proyek freelance).',
      'Mahir menggunakan Figma termasuk Auto Layout, Variants, dan Prototyping.',
      'Peka terhadap hierarki visual, aksesibilitas, serta mampu menjelaskan alasan di balik keputusan desain.',
    ],
    tools: ['Figma', 'FigJam', 'Maze', 'Notion', 'Loom'],
  },
  {
    id: 'product-management',
    title: 'Product Management Intern',
    track: 'Design & Product',
    workMode: 'Hybrid Jakarta',
    duration: '4–6 Bulan',
    quota: 1,
    allowance: 'Rp 3.750.000 / bln',
    summary:
      'Membantu perumusan PRD, prioritas backlog, analisis metrik adopsi fitur, dan koordinasi lintas tim engineering & desain.',
    skills: ['PRD & Spec', 'Product Analytics', 'User Interview'],
    responsibilities: [
      'Menyusun Product Requirement Document (PRD) yang ringkas dan jelas bersama Product Manager.',
      'Mengelola papan sprint, mendampingi proses QA rilis fitur, serta mencatat metrik pasca-peluncuran.',
      'Melakukan riset kompetitor dan wawancara pengguna untuk menggali peluang perbaikan produk.',
    ],
    requirements: [
      'Memiliki kemampuan komunikasi tertulis dan verbal yang terstruktur serta berpikir analitis.',
      'Tertarik pada industri produk digital dan terbiasa membedah alur sebuah aplikasi.',
      'Nilai tambah jika pernah menjadi koordinator proyek kampus, organisasi, atau kompetisi produk.',
    ],
    tools: ['Linear', 'Notion', 'Mixpanel', 'Figma', 'Google Sheets'],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst Intern',
    track: 'Data & Growth',
    workMode: 'Full Remote',
    duration: '4–6 Bulan',
    quota: 1,
    allowance: 'Rp 3.750.000 / bln',
    summary:
      'Mengolah data produk menjadi insight bisnis yang tajam lewat SQL, dashboard interaktif, dan analisis funnel pengguna.',
    skills: ['SQL', 'Looker / Metabase', 'Python'],
    responsibilities: [
      'Menulis query SQL untuk menarik data perilaku pengguna, retensi, dan performa kampanye.',
      'Membangun serta memperbarui dashboard visualisasi mingguan untuk tim manajemen dan growth.',
      'Membantu analisis eksperimen A/B testing sebelum keputusan fitur diimplementasikan.',
    ],
    requirements: [
      'Menguasai SQL dasar hingga menengah (JOIN, CTE, aggregasi) dan pengolahan spreadsheet.',
      'Memiliki kemampuan dasar Python/Pandas atau tools visualisasi seperti Looker Studio / Metabase.',
      'Mampu menerjemahkan angka statistik menjadi rekomendasi praktis yang mudah dipahami tim non-teknis.',
    ],
    tools: ['PostgreSQL', 'Metabase', 'Python', 'BigQuery', 'Sheets'],
  },
  {
    id: 'growth-marketing',
    title: 'Growth & Content Marketing Intern',
    track: 'Data & Growth',
    workMode: 'Hybrid / Remote',
    duration: '4–6 Bulan',
    quota: 2,
    allowance: 'Rp 3.500.000 / bln',
    summary:
      'Merancang kampanye akuisisi pengguna, menulis konten edukatif, dan mengoptimalkan performa kanal organik & komunitas.',
    skills: ['Copywriting', 'Social Media', 'SEO Dasar'],
    responsibilities: [
      'Menulis artikel blog edukatif, materi newsletter, serta copywriting untuk kampanye peluncuran fitur.',
      'Mengelola kalender konten media sosial (LinkedIn & Instagram) bersama tim brand.',
      'Memantau metrik engagement, CTR, dan konversi pendaftaran dari setiap eksperimen konten.',
    ],
    requirements: [
      'Gemar menulis dalam Bahasa Indonesia yang luwes, persuasif, dan bebas jargon berlebih.',
      'Melampirkan contoh karya tulisan, portofolio konten, atau akun komunitas yang pernah dikelola.',
      'Kreatif, teliti terhadap detail bahasa, serta nyaman menganalisis performa konten berbasis angka.',
    ],
    tools: ['Notion', 'Canva / Figma', 'Google Analytics', 'Mailchimp'],
  },
];

export const SELECTION_STAGES: SelectionStage[] = [
  {
    step: '01',
    title: 'Pendaftaran Online',
    period: '4 – 31 Jan 2027',
    description:
      'Lengkapi formulir pendaftaran di bagian bawah halaman ini dengan tautan CV dan portofolio/GitHub terbaikmu.',
    note: 'Tips: Pastikan link Google Drive atau GitHub bisa diakses publik.',
  },
  {
    step: '02',
    title: 'Seleksi Berkas & Mini Challenge',
    period: '2 – 10 Feb 2027',
    description:
      'Kandidat terpilih akan menerima studi kasus singkat sesuai divisi untuk dikerjakan secara fleksibel dalam 4 hari.',
    note: 'Tidak ada live coding mendadak yang kaku; fokus pada cara berpikir.',
  },
  {
    step: '03',
    title: 'Interview HR & Calon Mentor',
    period: '15 – 21 Feb 2027',
    description:
      'Sesi diskusi 45 menit secara daring mengenai motivasi belajar, pembahasan mini challenge, dan kecocokan budaya kerja.',
    note: 'Kesempatan bagus untuk bertanya langsung soal proyek ke tim kami.',
  },
  {
    step: '04',
    title: 'Pengumuman & Onboarding',
    period: '26 Feb – 1 Mar 2027',
    description:
      'Pengiriman offering resmi, penyesuaian surat kampus bila perlu, pengenalan tim, dan hari pertama Batch 1 2027.',
    note: 'Seluruh pelamar mendapat kabar hasil seleksi tanpa ghosting.',
  },
];

export const ALUMNI_STORIES: AlumniStory[] = [
  {
    id: 'nadia',
    name: 'Nadia Putri Pratama',
    initials: 'NP',
    avatarBg: 'bg-gradient-to-br from-blue-600 to-blue-400',
    university: 'Teknik Informatika, ITB',
    roleThen: 'Frontend Intern (Batch 2026)',
    roleNow: 'Junior Frontend Engineer di YouthGrowth Ventures',
    batch: 'Batch 2026',
    quote:
      'Minggu kedua magang saya sudah merilis fitur filter katalog ke produksi. Review PR dari mentornya detail banget, jadi standar ngoding saya naik drastis dalam 5 bulan.',
  },
  {
    id: 'rafi',
    name: 'Rafi Akbar Wijaya',
    initials: 'RA',
    avatarBg: 'bg-gradient-to-br from-emerald-600 to-emerald-400',
    university: 'Desain Produk, ITS',
    roleThen: 'UI/UX Designer Intern (Batch 2026)',
    roleNow: 'Product Designer di Startup Fintech',
    batch: 'Batch 2026',
    quote:
      'Di sini intern diajak langsung dengar keluhan user saat interview riset, bukan cuma disuruh bikin layar cantik. Studi kasusnya jadi portofolio utama saya dapat kerja.',
  },
  {
    id: 'citra',
    name: 'Citra Maharani',
    initials: 'CM',
    avatarBg: 'bg-gradient-to-br from-emerald-500 to-blue-600',
    university: 'Statistika, Universitas Indonesia',
    roleThen: 'Data Analyst Intern (Batch 2025)',
    roleNow: 'Business Intelligence Analyst',
    batch: 'Batch 2025',
    quote:
      'Jadwal magangnya sangat menghargai kuliah dan skripsi. Mentor juga bantu mengarahkan analisis funnel SQL yang hasilnya dipakai langsung saat rapat kuartalan.',
  },
];

export const INTERN_PROJECTS: InternProject[] = [
  {
    id: 'checkout-revamp',
    title: 'Redesain Alur Checkout & Ringkasan Pembayaran',
    category: 'Design & Frontend Squad',
    internRole: 'UI/UX & Frontend Intern',
    summary:
      'Menyederhanakan langkah pembayaran dari 4 halaman menjadi 1 tampilan ringkas dengan validasi otomatis dan estimasi biaya real-time.',
    impact: '+18,4% Konversi Checkout',
    stack: ['Figma', 'React', 'TypeScript', 'A/B Testing'],
  },
  {
    id: 'retention-dashboard',
    title: 'Dashboard Retensi Kohort & Alert Anomali',
    category: 'Data & Backend Squad',
    internRole: 'Data Analyst & Backend Intern',
    summary:
      'Membangun pipeline agregasi SQL harian dan visualisasi kohort pengguna baru sehingga tim produk dapat memantau drop-off setiap minggu.',
    impact: '4 Jam/Minggu Waktu Tim Hemat',
    stack: ['PostgreSQL', 'Metabase', 'Node.js', 'Cron'],
  },
  {
    id: 'campus-ambassador-playbook',
    title: 'Portal Panduan & Otomasi Onboarding Mitra Kampus',
    category: 'Product & Growth Squad',
    internRole: 'PM & Growth Intern',
    summary:
      'Merancang halaman alur pendaftaran mandiri dan seri konten onboarding yang menaikkan aktivasi mitra mahasiswa baru secara organik.',
    impact: '2,3x Pendaftar Organik',
    stack: ['Notion', 'Mixpanel', 'Copywriting', 'SEO'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'paid',
    question:
      'Apakah program magang di YouthGrowth Ventures berbayar (paid internship)?',
    answer:
      'Ya, seluruh posisi magang di YouthGrowth Ventures mendapatkan uang saku bulanan mulai dari Rp 3.500.000 hingga Rp 4.000.000 tergantung divisi, ditambah tunjangan internet dan akses perangkat/software kerja.',
  },
  {
    id: 'eligibility',
    question: 'Siapa saja yang boleh mendaftar? Apakah fresh graduate diperbolehkan?',
    answer:
      'Program terbuka untuk mahasiswa aktif minimal semester 5 (S1/D4/D3), mahasiswa tingkat akhir yang sedang menyusun tugas akhir, maupun fresh graduate (maksimal 1 tahun setelah lulus) dari seluruh Indonesia.',
  },
  {
    id: 'schedule',
    question: 'Bagaimana sistem kerjanya dan apakah bisa sambil kuliah?',
    answer:
      'Kami menerapkan sistem Hybrid (kantor Jakarta Selatan) dan Full Remote tergantung posisi. Jam kerja standar adalah 35–40 jam/minggu dengan fleksibilitas izin untuk jadwal kuliah wajib, UAS, atau bimbingan skripsi.',
  },
  {
    id: 'documents',
    question: 'Dokumen apa saja yang wajib disiapkan saat mengisi form?',
    answer:
      'Cukup siapkan tautan CV terbaru (format PDF di Google Drive dengan akses publik) dan tautan portofolio/GitHub/Behance sesuai bidang yang dilamar. Transkrip nilai atau surat pengantar kampus baru diminta setelah dinyatakan lolos.',
  },
  {
    id: 'mbkm',
    question: 'Apakah magang ini bisa dikonversi ke SKS (Kerja Praktik / Magang Mandiri)?',
    answer:
      'Bisa. Tim People kami siap membantu penandatanganan dokumen Kerja Praktik, laporan penilaian mentor industri, dan kebutuhan administrasi konversi SKS dari kampus masing-masing.',
  },
  {
    id: 'multiple-roles',
    question: 'Bolehkah saya melamar lebih dari satu posisi sekaligus?',
    answer:
      'Kami menyarankan memilih 1 posisi yang paling sesuai dengan minat dan kekuatan portofoliomu saat ini agar fokus saat mengerjakan Mini Challenge. Jika tim melihat potensi lebih cocok di divisi lain, rekruter akan menawarkannya saat tahap seleksi.',
  },
];
