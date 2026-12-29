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
  programName: 'Growthernship',
  tagline: 'Where Youth Ambition Outgrows the Ordinary',
  aboutShort:
    'YouthGrowth Ventures adalah organisasi dan jejaring kepemudaan di Indonesia yang berfokus pada pengembangan potensi, kesiapan karier, dan pemberdayaan talenta muda melalui program magang Growthernship.',
  aboutGrowthernship:
    'YouthGrowth Ventures adalah organisasi dan jejaring kepemudaan di Indonesia dengan semangat "Where Youth Ambition Outgrows the Ordinary" yang berfokus pada pengembangan potensi, kesiapan karier, dan pemberdayaan generasi muda. Melalui program magang resmi Growthernship yang dijalankan 100% secara Work From Home (WFH) selama ± 2 bulan, pelajar, gap year, mahasiswa semua jurusan, hingga fresh graduate diajak mengerjakan proyek nyata lintas departemen sambil membangun portofolio profesional dan jejaring nasional.',
  batchLabel: 'Batch Terbaru • 2027',
  registrationWindow: 'Terbuka Se-Indonesia',
  onboardingDate: 'Mengikuti Jadwal Batch',
  durationLabel: '± 2 Bulan Intensif',
  workModelLabel: '100% WFH (Full Remote)',
  targetAudience: 'Pelajar SMA/SMK, Gap Year, Mahasiswa & Fresh Grad',
  contactEmail: 'internship@youthgrowthventures.com',
  instagramHandle: '@youthgrowthventures',
  linkedinName: 'YouthGrowth Ventures',
  officeLocation: '100% Work From Home (Seluruh Indonesia)',
};

export const HERO_METRICS = [
  { label: 'Departemen', value: '4 Divisi' },
  { label: 'Durasi', value: '± 2 Bulan' },
  { label: 'Sistem Kerja', value: '100% WFH' },
  { label: 'Fasilitas', value: 'Paid + e-Cert' },
];

export const TRACK_CATEGORIES: TrackCategory[] = [
  'Semua',
  'IT',
  'Marketing',
  'HR',
  'Operations & Finance',
];

export const PROGRAM_BENEFITS: ProgramBenefit[] = [
  {
    id: 'mentorship',
    title: 'Mentoring, Optimasi CV & Simulasi Interview',
    description:
      'Dapatkan bimbingan langsung dari mentor profesional, bedah dan optimasi CV agar dilirik rekruter, serta simulasi interview bersama tim HR.',
    highlight: 'Career Readiness',
    iconName: 'Users',
  },
  {
    id: 'real-impact',
    title: 'Pengalaman Proyek Nyata Lintas Departemen',
    description:
      'Jauh dari tugas pasif—peserta Growthernship mengerjakan studi kasus dan proyek riil di YouthGrowth Ventures bersama rekan tim se-Indonesia.',
    highlight: 'Project-Based',
    iconName: 'Rocket',
  },
  {
    id: 'paid',
    title: 'Uang Saku & Insentif',
    description:
      'Tersedia uang saku (pocket money) serta apresiasi performa selama program.',
    highlight: 'Pocket Money',
    statValue: 'Paid',
    statUnit: 'Allowance',
    iconName: 'Wallet',
  },
  {
    id: 'flexible',
    title: '100% WFH Fleksibel',
    description:
      'Dikerjakan dari rumah di mana saja di Indonesia, ramah jadwal sekolah/kuliah.',
    highlight: 'Full Remote',
    statValue: 'WFH',
    statUnit: 'Se-Indonesia',
    iconName: 'Laptop',
  },
  {
    id: 'certificate',
    title: 'E-Sertifikat & Portofolio',
    description:
      'E-sertifikat resmi, rekomendasi LinkedIn, dan hasil karya nyata untuk CV.',
    highlight: 'Official e-Cert',
    statValue: 'e-Cert',
    statUnit: '+ Portofolio',
    iconName: 'Award',
  },
  {
    id: 'conversion',
    title: 'Jejaring & Peluang Karier',
    description:
      'Networking pemuda nasional serta peluang lanjut part-time atau leadership.',
    highlight: 'Youth Network',
    statValue: 'Nasional',
    statUnit: 'Networking',
    iconName: 'TrendingUp',
  },
];

export const INTERNSHIP_POSITIONS: InternshipPosition[] = [
  {
    id: 'frontend-web-developer',
    title: 'Web & Front-End Engineer Intern',
    track: 'IT',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    rolesIncluded: 'Web Developer • Front-End Engineer',
    allowance: 'Uang Saku + e-Cert',
    summary:
      'Merancang dan membangun halaman web modern serta antarmuka interaktif untuk mendukung kampanye dan platform YouthGrowth Ventures.',
    skills: ['React / HTML-CSS', 'JavaScript', 'Responsive UI'],
    responsibilities: [
      'Mengembangkan tampilan web resmi program dan landing page interaktif yang responsif di desktop maupun mobile.',
      'Berkolaborasi dengan tim desain dan back-end untuk mengintegrasikan komponen antarmuka secara rapi.',
      'Melakukan perbaikan bug UI serta menjaga konsistensi visual sesuai identitas brand YouthGrowth Ventures.',
    ],
    requirements: [
      'Pelajar SMA/SMK, gap year, mahasiswa (semua jurusan), atau fresh graduate dengan minat kuat di bidang web.',
      'Menguasai dasar HTML, CSS, JavaScript, atau framework seperti React / Tailwind CSS.',
      'Memiliki kemauan belajar tinggi dan mampu bekerja kolaboratif secara daring (WFH).',
    ],
    tools: ['React', 'Tailwind CSS', 'TypeScript / JS', 'GitHub', 'Figma'],
  },
  {
    id: 'backend-sysadmin',
    title: 'Back-End & System Engineer Intern',
    track: 'IT',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    rolesIncluded: 'Back-End Engineer • System Administrator',
    allowance: 'Uang Saku + e-Cert',
    summary:
      'Mengelola logika server, integrasi basis data, serta menjaga stabilitas sistem dan infrastruktur digital program.',
    skills: ['API & Database', 'Node.js / PHP', 'Server Ops'],
    responsibilities: [
      'Membangun endpoint API serta struktur database yang teratur untuk kebutuhan sistem internal dan pendaftaran.',
      'Membantu pemeliharaan sistem, backup data berkala, dan pemantauan performa layanan digital.',
      'Mendokumentasikan alur teknis agar mudah dilanjutkan oleh tim IT pada batch berikutnya.',
    ],
    requirements: [
      'Memahami dasar logika pemrograman back-end, REST API, atau administrasi sistem/hosting.',
      'Terbiasa bekerja mandiri maupun tim secara jarak jauh dengan komunikasi yang responsif.',
      'Terbuka untuk pelajar, mahasiswa, maupun fresh graduate yang ingin mengasah proyek nyata.',
    ],
    tools: ['Node.js / Python', 'SQL / Database', 'Git', 'Cloud / Hosting'],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst Intern',
    track: 'IT',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    rolesIncluded: 'Data Analyst',
    allowance: 'Uang Saku + e-Cert',
    summary:
      'Mengolah data pendaftaran, engagement program, dan metrik pertumbuhan menjadi insight yang mudah ditindaklanjuti.',
    skills: ['Spreadsheet / Excel', 'SQL / Python', 'Visualisasi Data'],
    responsibilities: [
      'Membersihkan dan mengolah data pendaftar serta metrik aktivitas program Growthernship dan YouthGrowth.',
      'Membuat ringkasan laporan visual dan dashboard berkala untuk evaluasi tiap departemen.',
      'Memberikan rekomendasi berbasis data guna meningkatkan efektivitas kampanye dan keterlibatan peserta.',
    ],
    requirements: [
      'Teliti dengan angka serta menguasai rumus spreadsheet (Excel / Google Sheets) dengan baik.',
      'Nilai tambah jika memahami dasar SQL, Python, atau tools visualisasi seperti Looker Studio.',
      'Mampu menyampaikan temuan data secara ringkas dalam Bahasa Indonesia yang jelas.',
    ],
    tools: ['Google Sheets / Excel', 'Looker Studio', 'SQL', 'Python'],
  },
  {
    id: 'graphic-designer-video',
    title: 'Graphic Designer & Video Editor Intern',
    track: 'Marketing',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    rolesIncluded: 'Graphic Designer • CapCut Video Editor',
    allowance: 'Uang Saku + e-Cert',
    summary:
      'Memproduksi aset visual kampanye, feed media sosial, serta video pendek kreatif yang menarik minat generasi muda.',
    skills: ['Canva / Figma', 'CapCut Editing', 'Visual Branding'],
    responsibilities: [
      'Mendesain poster program, carousel edukasi, dan materi publikasi media sosial sesuai palet brand YouthGrowth.',
      'Mengedit video pendek (Reels / TikTok) menggunakan CapCut atau tools sejenis dengan ritme yang menarik.',
      'Menjaga kualitas estetika dan konsistensi tipografi di seluruh aset visual departemen Marketing.',
    ],
    requirements: [
      'Kreatif, peka terhadap tren visual anak muda, dan melampirkan contoh portofolio desain atau video.',
      'Terbiasa menggunakan Figma, Canva, Adobe, atau CapCut untuk produksi konten digital.',
      'Terbuka untuk pelajar, gap year, mahasiswa, maupun fresh graduate dari berbagai jurusan.',
    ],
    tools: ['Figma', 'Canva', 'CapCut', 'Adobe Photoshop / Illustrator'],
  },
  {
    id: 'social-media-content-creator',
    title: 'Social Media & Content Creator Intern',
    track: 'Marketing',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    rolesIncluded: 'Social Media Officer • Content Creator • Threads Specialist',
    allowance: 'Uang Saku + e-Cert',
    summary:
      'Mengelola akun media sosial, merancang ide konten harian, dan membangun interaksi aktif di Instagram, TikTok, maupun Threads.',
    skills: ['Social Media Ops', 'Content Ideation', 'Threads & Reels'],
    responsibilities: [
      'Menyusun kalender konten mingguan dan memproduksi konten relevan seputar karier & kepemudaan.',
      'Mengelola publikasi serta interaksi audiens di kanal Instagram, TikTok, dan Threads YouthGrowth Ventures.',
      'Menganalisis tren dan metrik jangkauan konten untuk memperluas awareness program Growthernship.',
    ],
    requirements: [
      'Aktif mengikuti tren media sosial dan nyaman tampil di depan kamera maupun menyusun utas (Threads).',
      'Komunikatif, kreatif dalam merangkai hook konten, dan konsisten mengikuti jadwal publikasi.',
      'Terbuka untuk seluruh latar belakang pendidikan di Indonesia.',
    ],
    tools: ['Instagram', 'Threads', 'TikTok', 'Notion', 'CapCut'],
  },
  {
    id: 'content-writer-partnership',
    title: 'Content Writer & Partnership Intern',
    track: 'Marketing',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    rolesIncluded: 'Content Writer • Partnership Specialist',
    allowance: 'Uang Saku + e-Cert',
    summary:
      'Menulis copywriting dan artikel informatif sekaligus menjalin kerja sama media partner serta kolaborasi komunitas kampus.',
    skills: ['Copywriting', 'Media Partnership', 'Komunikasi Publik'],
    responsibilities: [
      'Menulis caption, naskah pengumuman program, dan artikel informatif dengan gaya bahasa yang persuasif.',
      'Menghubungi organisasi mahasiswa, komunitas, dan media partner untuk mendukung publikasi program.',
      'Menyusun proposal kerja sama singkat serta memantau realisasi benefit kemitraan.',
    ],
    requirements: [
      'Gemar menulis dalam Bahasa Indonesia yang rapi, luwes, dan minim salah ketik.',
      'Percaya diri membangun komunikasi eksternal melalui email, WhatsApp, maupun DM resmi.',
      'Terbuka bagi pelajar, mahasiswa semua jurusan, gap year, dan fresh graduate.',
    ],
    tools: ['Google Docs', 'Notion', 'Gmail', 'LinkedIn'],
  },
  {
    id: 'hr-talent-branding',
    title: 'Talent Acquisition & Employer Branding Intern',
    track: 'HR',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    rolesIncluded: 'Talent Acquisition • Employer Branding',
    allowance: 'Uang Saku + e-Cert',
    summary:
      'Mengelola proses rekrutmen kandidat Growthernship serta memperkuat citra positif YouthGrowth Ventures bagi pencari magang.',
    skills: ['Screening CV', 'Scheduling Interview', 'Employer Branding'],
    responsibilities: [
      'Melakukan seleksi administrasi berkas pelamar, menjadwalkan interview, dan mendampingi sesi wawancara HR.',
      'Merancang kampanye employer branding yang menampilkan keseruan budaya kerja dan cerita intern.',
      'Menjaga pengalaman kandidat (candidate experience) yang ramah, cepat, dan informatif.',
    ],
    requirements: [
      'Tertarik pada bidang Human Resources, psikologi organisasi, atau manajemen talenta muda.',
      'Terstruktur, komunikatif, dan mampu menjaga kerahasiaan data pelamar.',
      'Terbuka untuk mahasiswa semua jurusan, pelajar tingkat akhir, maupun fresh graduate.',
    ],
    tools: ['Google Workspace', 'Notion', 'LinkedIn', 'Zoom / Meet'],
  },
  {
    id: 'hr-ld-generalist',
    title: 'L&D & HR Generalist Intern',
    track: 'HR',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    rolesIncluded: 'Learning & Development • HR Generalist',
    allowance: 'Uang Saku + e-Cert',
    summary:
      'Menyusun program pelatihan internal, memantau perkembangan peserta magang, dan mendukung operasional HR harian.',
    skills: ['People Development', 'Training Ops', 'HR Administration'],
    responsibilities: [
      'Mengkoordinasikan sesi onboarding, kelas pembekalan skill, optimasi CV, serta simulasi interview intern.',
      'Memantau keterlibatan serta evaluasi performa berkala peserta di tiap departemen.',
      'Membantu administrasi keanggotaan intern, absensi fleksibel, hingga penerbitan e-sertifikat kelulusan.',
    ],
    requirements: [
      'Memiliki empati tinggi, rapi dalam administrasi, dan senang membantu orang lain berkembang.',
      'Mampu memfasilitasi sesi daring secara tertib dan ramah.',
      'Terbuka untuk semua jurusan dan domisili di seluruh Indonesia.',
    ],
    tools: ['Google Sheets', 'Google Forms', 'Zoom / Meet', 'Notion'],
  },
  {
    id: 'ops-finance-community',
    title: 'Operations, Community & Finance Intern',
    track: 'Operations & Finance',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    rolesIncluded:
      'Event Management • Community Management • Administration • Finance Officer',
    allowance: 'Uang Saku + e-Cert',
    summary:
      'Menggerakkan operasional program, mengelola komunitas peserta dan acara daring, serta memastikan tata kelola administrasi & keuangan rapi.',
    skills: ['Event & Community', 'Administrasi', 'Pencatatan Keuangan'],
    responsibilities: [
      'Merancang dan mengeksekusi kegiatan komunitas internal maupun webinar pengembangan diri secara daring.',
      'Mengelola alur administrasi program, surat-menyurat digital, dan dokumentasi kegiatan operasional.',
      'Membantu pencatatan anggaran, arus kas program, dan verifikasi insentif bersama tim inti.',
    ],
    requirements: [
      'Terorganisir, cekatan, dan memiliki inisiatif tinggi dalam menyelesaikan kendala operasional.',
      'Nilai tambah bagi yang pernah aktif di kepanitiaan, organisasi sekolah/kampus, atau bendahara/sekretaris.',
      'Terbuka untuk pelajar, gap year, mahasiswa, maupun fresh graduate.',
    ],
    tools: ['Google Sheets', 'Google Docs', 'Notion', 'Zoom / Meet'],
  },
];

export const SELECTION_STAGES: SelectionStage[] = [
  {
    step: '01',
    title: 'Pendaftaran Online',
    period: 'Fase Registrasi',
    description:
      'Isi formulir di bagian bawah halaman ini, pilih departemen serta posisi Growthernship yang diminati, dan lampirkan tautan CV.',
    note: 'Tips: Pastikan link CV / portofolio bisa diakses publik tanpa permintaan izin.',
  },
  {
    step: '02',
    title: 'Seleksi Berkas & Study Case',
    period: 'Penilaian Awal',
    description:
      'Tim HR meninjau profilmu dan memberikan studi kasus singkat sesuai bidang (IT, Marketing, HR, atau Operations & Finance).',
    note: 'Seluruh proses seleksi menggunakan Bahasa Indonesia.',
  },
  {
    step: '03',
    title: 'Interview HR & User',
    period: 'Sesi Daring',
    description:
      'Obrolan interaktif secara online seputar motivasi, komitmen WFH, dan pembahasan hasil studi kasus bersama tim YouthGrowth.',
    note: 'Gunakan kesempatan ini untuk mengenal ritme kerja departemen pilihanmu.',
  },
  {
    step: '04',
    title: 'Pengumuman & Onboarding',
    period: 'Mulai Growthernship',
    description:
      'Peserta terpilih menerima undangan resmi onboarding, pembagian mentor departemen, dan langsung memulai proyek magang ± 2 bulan.',
    note: 'Terhubung bersama intern muda se-Indonesia sejak hari pertama.',
  },
];

export const ALUMNI_STORIES: AlumniStory[] = [
  {
    id: 'nadia',
    name: 'Nadia Putri Pratama',
    initials: 'NP',
    avatarBg: 'bg-gradient-to-br from-blue-600 to-blue-400',
    university: 'Mahasiswa Informatika • Alumni IT',
    roleThen: 'Front-End Engineer Intern',
    roleNow: 'Growthernship Alumni',
    batch: 'Batch Sebelumnya',
    quote:
      'Walaupun sistemnya 100% WFH, ritme proyek di departemen IT terasa nyata banget. Saya belajar kolaborasi Git bersama tim desain dan dapat sesi review CV langsung dari HR.',
  },
  {
    id: 'rafi',
    name: 'Rafi Akbar Wijaya',
    initials: 'RA',
    avatarBg: 'bg-gradient-to-br from-emerald-600 to-emerald-400',
    university: 'Mahasiswa Komunikasi • Alumni Marketing',
    roleThen: 'Social Media & Content Creator Intern',
    roleNow: 'Growthernship Alumni',
    batch: 'Batch Sebelumnya',
    quote:
      'Di YouthGrowth Ventures ide konten anak muda benar-benar didengar. Dalam 2 bulan portofolio desain, video CapCut, dan analitik media sosial saya berkembang pesat.',
  },
  {
    id: 'citra',
    name: 'Citra Maharani',
    initials: 'CM',
    avatarBg: 'bg-gradient-to-br from-emerald-500 to-blue-600',
    university: 'Fresh Graduate Psikologi • Alumni HR',
    roleThen: 'Talent Acquisition Intern',
    roleNow: 'Growthernship Alumni',
    batch: 'Batch Sebelumnya',
    quote:
      'Pengalaman screening kandidat, koordinasi jadwal interview, hingga ikut simulasi interview bersama mentor HR bikin saya jauh lebih percaya diri melamar kerja penuh waktu.',
  },
];

export const INTERN_PROJECTS: InternProject[] = [
  {
    id: 'growthernship-portal',
    title: 'Pengembangan Portal Informasi & Pendaftaran Magang',
    category: 'Departemen IT',
    internRole: 'Web & Front-End + Back-End Intern',
    summary:
      'Membangun antarmuka website informasi program magang yang modern, responsif, dan mudah diakses calon peserta dari berbagai daerah.',
    impact: 'Akses Informasi Terpusat',
    stack: ['React', 'Tailwind CSS', 'TypeScript', 'Git'],
  },
  {
    id: 'youth-campaign-reels',
    title: 'Kampanye Konten Digital & Media Partner Nasional',
    category: 'Departemen Marketing',
    internRole: 'Graphic Designer, CapCut & Content Intern',
    summary:
      'Memproduksi seri konten visual, Threads, serta video pendek edukatif yang dikombinasikan dengan kolaborasi media partner kampus.',
    impact: 'Jangkauan Audiens Nasional',
    stack: ['Figma', 'CapCut', 'Threads', 'Copywriting'],
  },
  {
    id: 'career-readiness-cohort',
    title: 'Program Onboarding, CV Clinic & Simulasi Interview',
    category: 'Departemen HR & Operations',
    internRole: 'HR, L&D & Community Intern',
    summary:
      'Merancang alur seleksi kandidat yang terstruktur sekaligus menyelenggarakan sesi pembekalan karier dan community bonding daring.',
    impact: 'Ratusan Peserta Terbantu',
    stack: ['Notion', 'Google Workspace', 'HR Ops', 'Event'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'about-growthernship',
    question:
      'Apa itu Growthernship dan hubungannya dengan YouthGrowth Ventures?',
    answer:
      'Growthernship adalah program magang resmi berbasis proyek nyata yang diselenggarakan oleh YouthGrowth Ventures (jejaring dan organisasi kepemudaan di Indonesia) untuk membekali generasi muda pengalaman kerja profesional sebelum memasuki dunia karier penuh waktu.',
  },
  {
    id: 'eligibility',
    question: 'Siapa saja yang boleh mendaftar Growthernship?',
    answer:
      'Program ini terbuka luas untuk pelajar SMA/SMK/MA aktif, peserta gap year, mahasiswa (D1–D4, S1, hingga S2) dari semua jurusan, maupun fresh graduate di seluruh wilayah Indonesia.',
  },
  {
    id: 'wfh-duration',
    question: 'Bagaimana sistem kerja dan berapa lama durasi magangnya?',
    answer:
      'Seluruh posisi di Growthernship dijalankan 100% secara Work From Home (WFH / remote) dengan durasi intensif sekitar 2 bulan, sehingga fleksibel dijalankan dari daerah mana pun sambil sekolah atau kuliah.',
  },
  {
    id: 'benefits-paid',
    question: 'Apakah peserta mendapatkan uang saku dan sertifikat?',
    answer:
      'Ya. Peserta Growthernship berkesempatan memperoleh uang saku (pocket money) / insentif, e-sertifikat resmi, mentoring profesional, fasilitas optimasi CV, simulasi interview bersama HR, serta jejaring nasional.',
  },
  {
    id: 'departments',
    question: 'Departemen apa saja yang tersedia di program magang ini?',
    answer:
      'Tersedia 4 departemen utama: IT (Web/Front-End, Back-End, System Admin, Data Analyst), Marketing (Graphic Designer, Content Writer, Social Media, Content Creator, Threads, CapCut Editor, Partnership), HR (Talent Acquisition, L&D, Employer Branding, HR Generalist), serta Operations & Finance (Event, Community, Administration, Finance).',
  },
  {
    id: 'selection-language',
    question: 'Bahasa dan dokumen apa yang dibutuhkan saat mendaftar?',
    answer:
      'Rangkaian seleksi umumnya menggunakan Bahasa Indonesia. Cukup siapkan tautan CV terbaru (pastikan akses link publik) dan tautan portofolio/karya jika melamar posisi desain, video, penulisan, atau IT.',
  },
];
