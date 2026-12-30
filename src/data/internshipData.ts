import citraAvatar from '../assets/citra-avatar.png';
import nadiaAvatar from '../assets/nadia-avatar.png';
import rafiAvatar from '../assets/rafi-avatar.png';
import type {
  AlumniStory,
  DepartmentOverview,
  DepartmentTrack,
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
  instagramHandle: '@youthgrowth_ventures',
  instagramUrl: 'https://www.instagram.com/youthgrowth_ventures/',
  linkedinName: 'YouthGrowth Ventures',
  linkedinUrl:
    'https://www.linkedin.com/search/results/all/?keywords=YouthGrowth%20Ventures',
  linktreeUrl: 'https://linktr.ee/youthgrowthventures',
  officeLocation: '100% Work From Home (Seluruh Indonesia)',
};

export const HERO_METRICS = [
  { label: 'Departemen', value: '5 Divisi' },
  { label: 'Total Posisi', value: '24 Role' },
  { label: 'Sistem Kerja', value: '100% WFH' },
  { label: 'Fasilitas', value: 'Paid + SKS' },
];

export const TRACK_CATEGORIES: TrackCategory[] = [
  'Semua',
  'Marketing',
  'HR',
  'Operations',
  'Finance',
  'IT',
];

export const DEPARTMENT_OVERVIEWS: Record<DepartmentTrack, DepartmentOverview> = {
  Marketing: {
    track: 'Marketing',
    label: 'Marketing Department',
    description:
      'Roles ini berperan dalam membangun brand, audience, dan growth ecosystem YouthGrowth Ventures melalui content, distribution, dan strategic outreach.',
    roleCount: 8,
    accentType: 'green',
  },
  HR: {
    track: 'HR',
    label: 'HR Department',
    description:
      'HR Department berperan dalam membangun people system, development, dan experience di dalam ecosystem YouthGrowth Ventures — memastikan setiap individu tidak hanya bekerja, tetapi juga berkembang secara terarah.',
    roleCount: 6,
    accentType: 'blue',
  },
  Operations: {
    track: 'Operations',
    label: 'Operations Department',
    description:
      'Operations berperan dalam memastikan seluruh aktivitas ecosystem berjalan terstruktur, terkoordinasi, dan impactful — dari event, community, hingga sistem internal.',
    roleCount: 3,
    accentType: 'green',
  },
  Finance: {
    track: 'Finance',
    label: 'Finance Department',
    description:
      'Finance berperan dalam mendukung financial thinking & sustainability dari setiap program dan inisiatif di YouthGrowth Ventures.',
    roleCount: 1,
    accentType: 'blue',
  },
  IT: {
    track: 'IT',
    label: 'IT Department',
    description:
      'IT Department berperan dalam membangun dan mengembangkan digital infrastructure yang mendukung ecosystem YouthGrowth Ventures — memastikan sistem berjalan optimal, scalable, dan data-driven.',
    roleCount: 6,
    accentType: 'blue',
  },
};

export const PROGRAM_BENEFITS: ProgramBenefit[] = [
  {
    id: 'mentorship',
    title: 'Guaranteed Career Support System',
    description:
      'Kami tidak hanya melepas kamu setelah program selesai. Peserta dibimbing lewat career preparation, skill alignment, strategi masuk target company, serta mentor dari dream company hingga posisi impian.',
    highlight: 'After-Program Support',
    iconName: 'Users',
  },
  {
    id: 'real-impact',
    title: 'Proyek Nyata & Jalur Karier Lanjutan',
    description:
      'Jauh dari tugas pasif, peserta Growthernship langsung menangani proyek riil lintas departemen secara WFH sekaligus membuka jalur karier lanjutan ke posisi fixed salary, level manajerial, hingga profit-sharing.',
    highlight: 'Career & Income Track',
    iconName: 'Rocket',
  },
  {
    id: 'paid',
    title: 'Uang Saku & Profit-Sharing',
    description:
      'Tersedia uang saku bulanan, bonus performa, peluang posisi fixed salary, promosi manajer, hingga profit-sharing.',
    highlight: 'Career & Income',
    statValue: 'Paid',
    statUnit: '+ Bonus',
    iconName: 'Wallet',
  },
  {
    id: 'certificate',
    title: '4 E-Sertifikat & LinkedIn',
    description:
      'Raih 4 sertifikat resmi (Completion, Learning Hours, Community, Top Intern) serta rekomendasi khusus LinkedIn.',
    highlight: 'Official Recognition',
    statValue: '4 e-Cert',
    statUnit: '+ LinkedIn',
    iconName: 'Award',
  },
  {
    id: 'academic-sks',
    title: 'Bisa Konversi SKS Kuliah',
    description:
      'Tingkatkan pengalaman profesional sekaligus mendukung kebutuhan akademik lewat fasilitas konversi SKS kampus.',
    highlight: 'Academic Benefit',
    statValue: 'Konversi',
    statUnit: 'SKS Ready',
    iconName: 'GraduationCap',
  },
  {
    id: 'flexible',
    title: '100% WFH & Jejaring Muda',
    description:
      'Dikerjakan penuh dari rumah di mana saja di Indonesia sambil membangun jejaring bersama mentor dan rekan tim.',
    highlight: 'Full Remote',
    statValue: '100% WFH',
    statUnit: 'Nasional',
    iconName: 'Laptop',
  },
];

export const INTERNSHIP_POSITIONS: InternshipPosition[] = [
  // MARKETING DEPARTMENT (8)
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    track: 'Marketing',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan menciptakan visual content untuk mendukung branding dan campaign, mulai dari desain carousel, poster, serta guide hingga menjaga konsistensi identitas visual brand.',
    youWillLearn: ['Visual storytelling', 'Design thinking', 'Brand consistency'],
    responsibilities: [
      'Mendesain konten visual (carousel, poster, guide).',
      'Mengembangkan visual untuk campaign & event.',
      'Menerjemahkan ide menjadi design yang engaging.',
      'Menjaga konsistensi visual brand.',
    ],
    requirements: [
      'Pelajar SMA/SMK/MA, gap year, mahasiswa (semua jurusan), atau fresh graduate se-Indonesia.',
      'Memiliki minat kuat di bidang desain grafis dan melampirkan contoh karya/portofolio jika ada.',
      'Siap berkomitmen mengikuti program magang WFH secara aktif dan komunikatif.',
    ],
    featured: true,
  },
  {
    id: 'content-writer',
    title: 'Content Writer',
    track: 'Marketing',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan menyusun konten tulisan yang kuat secara insight dan storytelling, mencakup caption, copy carousel, materi edukatif berbasis framework, serta kebutuhan campaign.',
    youWillLearn: ['Copywriting', 'Storytelling', 'Structured thinking'],
    responsibilities: [
      'Menulis caption, carousel copy, dan konten edukatif.',
      'Mengembangkan storytelling & messaging.',
      'Menyusun konten berbasis insight & framework.',
      'Mendukung kebutuhan copy untuk campaign.',
    ],
    requirements: [
      'Terbuka untuk pelajar, gap year, mahasiswa semua jurusan, hingga fresh graduate.',
      'Gemar menulis dan mampu menyusun pesan dalam Bahasa Indonesia yang jelas serta menarik.',
      'Teliti dan mampu bekerja kolaboratif secara daring (100% WFH).',
    ],
  },
  {
    id: 'social-media-officer',
    title: 'Social Media Officer',
    track: 'Marketing',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan mengelola distribusi konten dan aktivitas platform Instagram maupun LinkedIn, mengatur jadwal posting, membuat daily stories, serta menjaga alur konten tetap konsisten.',
    youWillLearn: ['Content distribution', 'Platform management', 'Audience flow'],
    responsibilities: [
      'Mengatur posting schedule dan upload konten.',
      'Mengelola platform (Instagram & LinkedIn).',
      'Membuat daily content seperti stories.',
      'Menjaga konsistensi dan flow konten.',
    ],
    requirements: [
      'Terbiasa menggunakan fitur Instagram & LinkedIn secara aktif.',
      'Terorganisir dalam menjaga jadwal publikasi konten harian.',
      'Terbuka untuk pelajar, gap year, mahasiswa, hingga fresh graduate se-Indonesia.',
    ],
  },
  {
    id: 'content-creator',
    title: 'Content Creator',
    track: 'Marketing',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan menciptakan konten video pendek yang engaging dan relevan, mengembangkan ide kreatif mengikuti tren audiens muda, serta aktif dalam sesi brainstorming tim.',
    youWillLearn: ['Content ideation', 'Storytelling', 'Audience engagement'],
    responsibilities: [
      'Membuat short-form video content.',
      'Mengembangkan ide konten kreatif.',
      'Mengikuti trend & behavior audience.',
      'Berpartisipasi dalam brainstorming.',
    ],
    requirements: [
      'Kreatif, ekspresif, dan peka terhadap tren konten video pendek anak muda.',
      'Nyaman merancang konsep visual atau tampil di depan kamera.',
      'Siap mengikuti rangkaian program dan seleksi dalam Bahasa Indonesia secara daring.',
    ],
  },
  {
    id: 'threads-specialist',
    title: 'Threads Specialist',
    track: 'Marketing',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan membangun engagement lewat konten Threads berbasis insight dan opini seputar topik karier serta isu pemuda untuk memperkuat interaksi dan suara brand.',
    youWillLearn: ['Audience engagement', 'Content positioning', 'Micro-copywriting'],
    responsibilities: [
      'Membuat konten Threads yang engaging.',
      'Mengangkat topik career & youth issues.',
      'Membangun interaksi dengan audience.',
      'Mengembangkan voice & positioning brand.',
    ],
    requirements: [
      'Memahami dinamika diskusi dan gaya penulisan singkat di platform Threads.',
      'Peka terhadap isu karier, perkuliahan, dan pengembangan diri generasi muda.',
      'Terbuka untuk seluruh latar belakang pendidikan di Indonesia.',
    ],
  },
  {
    id: 'capcut-video-editor',
    title: 'CapCut Video Editor',
    track: 'Marketing',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan mengolah dan mengoptimalkan konten video sesuai brief, mengubah materi rekaman panjang menjadi klip sorotan yang selaras dengan alur cerita kampanye.',
    youWillLearn: ['Video editing', 'Storytelling', 'Content optimization'],
    responsibilities: [
      'Mengedit video sesuai brief konten.',
      'Mengolah video panjang menjadi highlight clips.',
      'Menyesuaikan visual dengan storytelling.',
      'Mendukung kebutuhan konten campaign.',
    ],
    requirements: [
      'Terbiasa mengedit video pendek maupun klip sorotan menggunakan CapCut.',
      'Memiliki selera ritme editing, teks/subtitle, dan transisi yang rapi.',
      'Melampirkan contoh hasil edit video pada portofolio menjadi nilai tambah.',
    ],
  },
  {
    id: 'partnership-specialist',
    title: 'Partnership Specialist',
    track: 'Marketing',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan membangun kolaborasi strategis dengan berbagai pihak dengan mengidentifikasi calon mitra potensial, melakukan outreach awal, dan mendukung proses diskusi kerja sama.',
    youWillLearn: ['Business communication', 'Negotiation', 'Strategic thinking'],
    responsibilities: [
      'Mengidentifikasi potential partners.',
      'Melakukan outreach dan komunikasi awal.',
      'Mengembangkan peluang kolaborasi.',
      'Mendukung proses diskusi partnership.',
    ],
    requirements: [
      'Percaya diri membangun komunikasi profesional dengan komunitas, kampus, atau mitra eksternal.',
      'Terstruktur dalam menindaklanjuti peluang kolaborasi.',
      'Terbuka bagi pelajar, gap year, mahasiswa, hingga fresh graduate.',
    ],
  },
  {
    id: 'community-acquisition',
    title: 'Community Acquisition',
    track: 'Marketing',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan mengembangkan pertumbuhan komunitas dan ekosistem audiens melalui strategi outreach untuk menarik anggota baru serta mengarahkan pipeline dari media sosial.',
    youWillLearn: ['Growth strategy', 'Audience acquisition', 'Funnel thinking'],
    responsibilities: [
      'Melakukan outreach untuk menarik member baru.',
      'Mengembangkan strategi pertumbuhan komunitas.',
      'Mengarahkan audience ke platform utama.',
      'Membangun pipeline audience melalui social media.',
    ],
    requirements: [
      'Tertarik pada strategi pertumbuhan audiens (growth) dan pengembangan komunitas.',
      'Komunikatif, proaktif, dan nyaman berinteraksi di berbagai kanal media sosial.',
      'Siap berkolaborasi dengan tim konten dan partnership secara WFH.',
    ],
  },

  // HR DEPARTMENT (6)
  {
    id: 'learning-development',
    title: 'Learning & Development',
    track: 'HR',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan mengembangkan sistem pembelajaran dan kapasitas individu dengan menyusun modul, e-book, serta panduan belajar guna mendukung sesi training maupun webinar.',
    youWillLearn: ['Learning design', 'Content structuring', 'Knowledge development'],
    responsibilities: [
      'Menyusun materi learning (modul, e-book, guide).',
      'Mengembangkan konten pengembangan diri & profesional.',
      'Mendukung pelaksanaan session, training, atau webinar.',
      'Meningkatkan kualitas learning experience dalam ecosystem.',
    ],
    requirements: [
      'Memiliki ketertarikan pada pengembangan SDM, pelatihan, dan penyusunan materi edukasi.',
      'Mampu merangkum materi kompleks menjadi panduan belajar yang mudah dipahami.',
      'Terbuka untuk seluruh jurusan dan domisili di Indonesia.',
    ],
  },
  {
    id: 'talent-acquisition',
    title: 'Talent Acquisition',
    track: 'HR',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan menjalankan proses rekrutmen untuk menjaga kualitas talenta yang masuk melalui screening kandidat, koordinasi jadwal interview, hingga menjaga pengalaman pelamar.',
    youWillLearn: ['Recruitment process', 'Candidate assessment', 'Communication'],
    responsibilities: [
      'Melakukan screening kandidat.',
      'Mengelola koordinasi interview.',
      'Mendukung proses seleksi end-to-end.',
      'Menjaga candidate experience tetap positif.',
    ],
    requirements: [
      'Tertarik mendalami proses rekrutmen dan penilaian kandidat dari awal hingga akhir.',
      'Komunikatif, objektif, dan mampu menjaga kerahasiaan data pelamar.',
      'Terbuka bagi mahasiswa semua jurusan, pelajar tingkat akhir, maupun fresh graduate.',
    ],
    featured: true,
  },
  {
    id: 'employee-engagement',
    title: 'Employee Engagement',
    track: 'HR',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan membangun pengalaman kerja yang positif, aktif, dan solid lewat perancangan program engagement tim, aktivitas team bonding, budaya kerja, serta pengelolaan feedback.',
    youWillLearn: [
      'Building engagement',
      'Communication',
      'Employee experience',
    ],
    responsibilities: [
      'Merancang program engagement tim.',
      'Menyusun aktivitas team bonding.',
      'Menjaga komunikasi dan culture.',
      'Mengelola feedback anggota.',
    ],
    requirements: [
      'Hangat, komunikatif, dan senang menciptakan suasana kerja tim yang positif.',
      'Kreatif merancang aktivitas team bonding daring yang seru dan inklusif.',
      'Siap berkomitmen mengikuti jadwal program secara WFH.',
    ],
  },
  {
    id: 'employer-branding',
    title: 'Employer Branding',
    track: 'HR',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan membangun citra dan posisi YouthGrowth Ventures dengan mengangkat cerita tim internal serta mengemas konten rekrutmen secara menarik di LinkedIn dan Instagram.',
    youWillLearn: ['Brand storytelling', 'Content strategy', 'Employer branding'],
    responsibilities: [
      'Mengembangkan konten employer branding.',
      'Mengangkat story & experience internal team.',
      'Mendukung campaign recruitment & exposure.',
      'Membangun presence di social media (LinkedIn & Instagram).',
    ],
    requirements: [
      'Memahami cara mengemas cerita budaya tim dan pengalaman magang yang autentik.',
      'Terbiasa menggunakan LinkedIn maupun Instagram untuk publikasi konten.',
      'Terbuka untuk seluruh jurusan dengan minat di persimpangan HR & Branding.',
    ],
  },
  {
    id: 'performance-people-analytics',
    title: 'Performance & People Analytics',
    track: 'HR',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan mengelola data performa intern dan menyusun laporan insight untuk mengidentifikasi pola kekuatan, area perbaikan, serta mendukung keputusan berbasis data.',
    youWillLearn: ['Data analysis', 'Performance tracking', 'Insight building'],
    responsibilities: [
      'Mengumpulkan dan mengelola data performa intern.',
      'Menyusun laporan dan insight performa.',
      'Mengidentifikasi pola, strength, dan area improvement.',
      'Mendukung decision-making berbasis data.',
    ],
    requirements: [
      'Teliti dengan angka dan terbiasa mengelola data menggunakan Google Sheets / Excel.',
      'Mampu membaca pola performa dan menyajikannya menjadi insight yang jelas.',
      'Terbuka untuk seluruh jurusan yang tertarik pada People Analytics.',
    ],
  },
  {
    id: 'hr-generalist-admin',
    title: 'HR Generalist & Administration',
    track: 'HR',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan mendukung operasional HR dan sistem administrasi internal dengan mengelola arsip data intern, koordinasi aktivitas tim, serta menjaga dokumentasi tetap rapi.',
    youWillLearn: ['HR operations', 'Administration system', 'Coordination'],
    responsibilities: [
      'Mengelola data dan dokumentasi intern.',
      'Mendukung koordinasi aktivitas HR.',
      'Membantu kebutuhan administratif lintas tim.',
      'Menjaga sistem data tetap terorganisir.',
    ],
    requirements: [
      'Rapi dalam pencatatan dokumen, arsip digital, dan koordinasi jadwal.',
      'Responsif membantu kebutuhan operasional lintas departemen.',
      'Terbuka untuk pelajar, gap year, mahasiswa, maupun fresh graduate.',
    ],
  },

  // OPERATIONS DEPARTMENT (3)
  {
    id: 'event-management-specialist',
    title: 'Event Management Specialist',
    track: 'Operations',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan menyiapkan dan menjalankan acara secara menyeluruh, mulai dari koordinasi pembicara, operator, dan MC, penyusunan rundown, hingga kelancaran pelaksanaan hari H.',
    youWillLearn: ['Event planning', 'Coordination', 'Execution management'],
    responsibilities: [
      'Mengelola persiapan event (speaker, rundown, coordination).',
      'Berkoordinasi dengan MC, operator, dan tim terkait.',
      'Menyusun alur acara yang terstruktur.',
      'Memastikan event berjalan lancar saat hari H.',
    ],
    requirements: [
      'Terorganisir, cekatan, dan siap melakukan koordinasi lintas peran sebelum dan saat hari H.',
      'Pengalaman kepanitiaan acara kampus atau organisasi menjadi nilai tambah.',
      'Terbuka untuk seluruh jurusan di Indonesia (pelaksanaan WFH).',
    ],
    featured: true,
  },
  {
    id: 'community-management-specialist',
    title: 'Community Management Specialist',
    track: 'Operations',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan menjaga keterlibatan dan pengalaman anggota komunitas melalui pembuatan konten interaksi, moderasi diskusi, serta pelaksanaan sesi sharing dan bonding rutin.',
    youWillLearn: ['Community building', 'Engagement strategy', 'Communication'],
    responsibilities: [
      'Membuat konten untuk engagement komunitas.',
      'Mengelola diskusi dan interaksi member.',
      'Menyelenggarakan sharing / bonding session.',
      'Menjaga aktivitas komunitas tetap hidup dan relevan.',
    ],
    requirements: [
      'Komunikatif, ramah, dan antusias membangun diskusi di ruang komunitas daring.',
      'Mampu memoderasi obrolan dan menjaga keterlibatan anggota tetap aktif.',
      'Terbuka untuk pelajar, gap year, mahasiswa, dan fresh graduate.',
    ],
  },
  {
    id: 'administration-officer',
    title: 'Administration Officer',
    track: 'Operations',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan menjaga sistem data dan kebutuhan administratif organisasi dengan merapikan database internal, menyusun dokumentasi operasional, serta mendukung alur lintas tim.',
    youWillLearn: ['Data management', 'Documentation', 'System organization'],
    responsibilities: [
      'Mengelola dan merapikan database internal.',
      'Mendukung kebutuhan administrasi lintas tim.',
      'Menyusun dokumentasi operasional.',
      'Memastikan data dan sistem tetap terorganisir.',
    ],
    requirements: [
      'Teliti, rapi, dan terbiasa menggunakan Google Workspace (Docs, Sheets, Drive).',
      'Mampu menjaga struktur file serta dokumentasi operasional secara konsisten.',
      'Terbuka untuk seluruh latar belakang pendidikan di Indonesia.',
    ],
  },

  // FINANCE DEPARTMENT (1)
  {
    id: 'finance-officer',
    title: 'Finance Officer',
    track: 'Finance',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan mendukung perencanaan dan pemikiran strategis keuangan dengan membantu analisis cashflow sederhana serta menyusun insight finansial untuk keputusan program.',
    youWillLearn: ['Financial thinking', 'Basic strategy', 'Business awareness'],
    responsibilities: [
      'Mendukung diskusi strategi finansial program.',
      'Membantu analisis cashflow sederhana.',
      'Memberikan insight finansial untuk pengambilan keputusan.',
      'Mendukung perencanaan keuangan internal.',
    ],
    requirements: [
      'Memiliki ketelitian tinggi dan minat terhadap perencanaan keuangan serta analisis cashflow.',
      'Terbiasa mengolah angka sederhana di spreadsheet.',
      'Terbuka untuk pelajar, mahasiswa akuntansi/manajemen/umum, maupun fresh graduate.',
    ],
    featured: true,
  },

  // IT DEPARTMENT (6)
  {
    id: 'web-developer',
    title: 'Web Developer',
    track: 'IT',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan mengembangkan dan merawat website platform, mengoptimalkan performa serta kemudahan penggunaan, hingga memastikan fitur berjalan stabil dan responsif di berbagai layar.',
    youWillLearn: ['Web development', 'System thinking', 'Product optimization'],
    responsibilities: [
      'Mengembangkan dan maintain website.',
      'Mengoptimalkan performance dan usability.',
      'Mengimplementasikan fitur sesuai kebutuhan.',
      'Memastikan website berjalan stabil dan responsif.',
    ],
    requirements: [
      'Memahami dasar pengembangan web (HTML, CSS, JavaScript, atau framework modern).',
      'Mau belajar dan berkolaborasi menggunakan Git/GitHub secara WFH.',
      'Terbuka untuk pelajar, gap year, mahasiswa semua jurusan, hingga fresh graduate.',
    ],
    featured: true,
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    track: 'IT',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan mengolah data dari berbagai sumber menjadi insight bermakna untuk pengambilan keputusan melalui proses analisis pola, pelaporan, serta visualisasi sederhana.',
    youWillLearn: ['Data analysis', 'Insight building', 'Analytical thinking'],
    responsibilities: [
      'Mengumpulkan dan mengelola data dari berbagai sumber.',
      'Menganalisis data untuk menemukan insight.',
      'Membuat report dan visualisasi sederhana.',
      'Mendukung keputusan berbasis data.',
    ],
    requirements: [
      'Menguasai pengolahan data dasar dengan spreadsheet, serta nilai tambah jika paham SQL/Python.',
      'Memiliki pola pikir analitis untuk menerjemahkan angka menjadi laporan visual.',
      'Terbuka untuk seluruh jurusan dan wilayah di Indonesia.',
    ],
  },
  {
    id: 'system-administrator',
    title: 'System Administrator',
    track: 'IT',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan menjaga sistem dan infrastruktur digital tetap berjalan lancar dengan mengelola tools internal, mengatur hak akses pengguna, serta memantau keamanan sistem.',
    youWillLearn: [
      'System management',
      'Security awareness',
      'Infrastructure basics',
    ],
    responsibilities: [
      'Mengelola sistem dan tools internal.',
      'Memastikan keamanan dan stabilitas sistem.',
      'Mengatur akses dan user management.',
      'Monitoring performa sistem.',
    ],
    requirements: [
      'Tertarik pada administrasi sistem, pengelolaan akses akun, dan keamanan digital dasar.',
      'Teliti serta sigap melakukan pemantauan teknis saat terjadi kendala.',
      'Terbuka untuk pelajar, mahasiswa, dan fresh graduate se-Indonesia.',
    ],
  },
  {
    id: 'front-end-engineer',
    title: 'Front End Engineer',
    track: 'IT',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan mengembangkan tampilan dan pengalaman pengguna platform dengan membangun antarmuka ramah pengguna, menerapkan desain ke kode, serta kolaborasi dengan desainer.',
    youWillLearn: ['UI implementation', 'User experience', 'Frontend development'],
    responsibilities: [
      'Membangun interface yang user-friendly.',
      'Mengimplementasikan design ke dalam code.',
      'Mengoptimalkan user experience.',
      'Berkolaborasi dengan designer & backend.',
    ],
    requirements: [
      'Memahami HTML, CSS, JavaScript modern, atau React/Tailwind CSS untuk slicing UI.',
      'Peka terhadap detail tata letak responsif dan kenyamanan pengguna.',
      'Terbuka bagi pelajar, gap year, mahasiswa, maupun fresh graduate.',
    ],
  },
  {
    id: 'back-end-engineer',
    title: 'Back End Engineer',
    track: 'IT',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan membangun sistem di balik layar yang mendukung platform dengan merancang logika aplikasi, mengelola API dan database, serta memastikan integrasi sistem efisien.',
    youWillLearn: ['Backend development', 'System architecture', 'Scalability'],
    responsibilities: [
      'Mengembangkan logic dan system architecture.',
      'Mengelola database dan API.',
      'Memastikan sistem berjalan efisien dan scalable.',
      'Mendukung integrasi antar sistem.',
    ],
    requirements: [
      'Memahami logika pemrograman server-side, pengelolaan database, dan konsep REST API.',
      'Terbiasa berkolaborasi dengan tim Front End melalui repositori Git.',
      'Terbuka untuk seluruh jurusan dengan portofolio atau ketertarikan teknis yang kuat.',
    ],
  },
  {
    id: 'prompt-engineer',
    title: 'Prompt Engineer',
    track: 'IT',
    workMode: '100% WFH (Remote)',
    duration: '± 2 Bulan',
    allowance: 'Uang Saku + 4 e-Cert',
    summary:
      'Berperan menyusun prompt terstruktur dan efektif untuk mendukung pekerjaan berbasis AI tools, mengembangkan template prompt kerja, serta mengevaluasi akurasi hasilnya.',
    youWillLearn: ['Prompt Engineering', 'AI & Output Optimization'],
    responsibilities: [
      'Menyusun prompt sesuai kebutuhan.',
      'Membuat prompt terstruktur dan efektif.',
      'Mengembangkan template prompt kerja.',
      'Mengoptimalkan akurasi output AI.',
      'Mengevaluasi kualitas output AI.',
    ],
    requirements: [
      'Aktif mengeksplorasi berbagai AI tools dan memahami cara menyusun instruksi yang terstruktur.',
      'Kritis dalam mengevaluasi akurasi serta kualitas keluaran AI untuk kebutuhan tim.',
      'Terbuka untuk pelajar, gap year, mahasiswa semua jurusan, hingga fresh graduate.',
    ],
    featured: true,
  },
];

export const SELECTION_STAGES: SelectionStage[] = [
  {
    step: '01',
    shortLabel: 'Registration',
    title: 'Registration Period',
    iconName: 'RegistrationForm',
    focusTag: 'Online Form',
    tipLabel: 'Akses Publik',
    description:
      'Calon peserta mengisi formulir pendaftaran online, menentukan departemen dan role Growthernship pilihan, serta melampirkan tautan CV maupun portofolio terbaik.',
    note: 'Pastikan tautan CV PDF atau portofolio sudah dibuka agar mudah diakses tim HR.',
  },
  {
    step: '02',
    shortLabel: 'CV Screening',
    title: 'CV Screening',
    iconName: 'CvScreening',
    focusTag: 'Review Berkas',
    tipLabel: 'CV & Portofolio',
    description:
      'Tim HR meninjau seluruh berkas pendaftar yang masuk secara menyeluruh untuk menilai kesesuaian profil, pengalaman relevan, serta minat departemen pilihanmu.',
    note: 'Cantumkan proyek, pengalaman organisasi, atau karya nyata yang relevan.',
  },
  {
    step: '03',
    shortLabel: 'Stage 1 Info',
    title: 'Announcement (Stage 1)',
    iconName: 'AnnouncementStage1',
    focusTag: 'Lolos Berkas',
    tipLabel: 'Cek Email & WA',
    description:
      'Kandidat yang berhasil lolos tahap CV Screening akan menerima pengumuman resmi beserta instruksi tahap lanjutan melalui email dan kontak yang terdaftar.',
    note: 'Periksa kotak masuk, folder spam, serta WhatsApp secara berkala.',
  },
  {
    step: '04',
    shortLabel: 'Interview',
    title: 'Interview Process',
    iconName: 'InterviewProcess',
    focusTag: 'Sesi Daring',
    tipLabel: 'Bahasa Indonesia',
    description:
      'Sesi wawancara interaktif secara daring bersama tim rekrutmen dan user divisi untuk menggali motivasi, kesiapan WFH, serta pemahaman atas role pilihan.',
    note: 'Gunakan sesi wawancara untuk mengenal ritme kerja dan ekspektasi proyek tim.',
  },
  {
    step: '05',
    shortLabel: 'Final Result',
    title: 'Final Announcement',
    iconName: 'FinalAnnouncement',
    focusTag: 'Hasil Akhir',
    tipLabel: 'Siap Onboarding',
    description:
      'Pengumuman hasil akhir seleksi peserta terpilih yang resmi bergabung ke program Growthernship selama dua bulan penuh sebelum memulai sesi onboarding nasional.',
    note: 'Peserta terpilih akan diarahkan menuju pembagian mentor dan grup departemen.',
  },
];

export const ALUMNI_STORIES: AlumniStory[] = [
  {
    id: 'nadia',
    name: 'Nadia Putri Pratama',
    initials: 'NP',
    avatarBg: 'bg-gradient-to-br from-[#073C8A] via-[#145BAB] to-[#00DFFF]',
    avatarUrl: nadiaAvatar,
    department: 'IT',
    university: 'Mahasiswa Informatika',
    roleThen: 'Front End Engineer Intern',
    roleNow: 'Alumni IT',
    quote:
      'Walaupun sistemnya 100% WFH, ritme proyek di departemen IT terasa nyata banget. Saya belajar kolaborasi Git bersama tim desain dan dapat sesi review CV langsung dari HR.',
  },
  {
    id: 'rafi',
    name: 'Rafi Akbar Wijaya',
    initials: 'RA',
    avatarBg: 'bg-gradient-to-br from-[#042F1E] via-[#418D4D] to-[#88CF71]',
    avatarUrl: rafiAvatar,
    department: 'Marketing',
    university: 'Mahasiswa Komunikasi',
    roleThen: 'Content Creator & Threads Intern',
    roleNow: 'Alumni Marketing',
    quote:
      'Di YouthGrowth Ventures ide konten anak muda benar-benar didengar. Dalam 2 bulan portofolio desain, video CapCut, dan micro-copywriting saya berkembang pesat.',
  },
  {
    id: 'citra',
    name: 'Citra Maharani',
    initials: 'CM',
    avatarBg: 'bg-gradient-to-br from-[#80CA69] via-[#2DC3E4] to-[#145BAB]',
    avatarUrl: citraAvatar,
    department: 'HR',
    university: 'Fresh Graduate Psikologi',
    roleThen: 'Talent Acquisition Intern',
    roleNow: 'Alumni HR',
    quote:
      'Pengalaman screening kandidat, koordinasi jadwal interview, hingga ikut simulasi interview bersama mentor HR bikin saya jauh lebih percaya diri melamar kerja penuh waktu.',
  },
];

export const INTERN_PROJECTS: InternProject[] = [
  {
    id: 'growthernship-portal',
    title: 'Pengembangan Portal Informasi & Pendaftaran Magang',
    category: 'IT Department',
    targetTrack: 'IT',
    iconName: 'Code2',
    internRole: 'Web Developer, Front End & Prompt Engineer',
    summary:
      'Membangun antarmuka website informasi program magang yang modern, responsif, dan didukung alur kerja AI yang efisien.',
    impact: 'Akses Informasi Terpusat',
    stack: ['Web Development', 'UI Implementation', 'Prompt Engineering'],
  },
  {
    id: 'youth-campaign-reels',
    title: 'Kampanye Konten Digital & Kolaborasi Ekosistem',
    category: 'Marketing Dept',
    targetTrack: 'Marketing',
    iconName: 'Clapperboard',
    internRole: 'Graphic Designer, CapCut, Threads & Partnership',
    summary:
      'Memproduksi seri konten visual, video pendek, dan utas Threads yang dipadukan dengan outreach mitra komunitas nasional.',
    impact: 'Jangkauan Audiens Nasional',
    stack: ['Visual Storytelling', 'Video Editing', 'Growth Strategy'],
  },
  {
    id: 'career-readiness-cohort',
    title: 'Program Onboarding, CV Clinic & Community Experience',
    category: 'HR, Ops & Finance',
    targetTrack: 'HR',
    iconName: 'CalendarCheck2',
    internRole: 'Talent Acquisition, L&D, Event & Finance Officer',
    summary:
      'Merancang alur seleksi kandidat dan pembekalan karier (CV, interview, FGD, psikotes) bersama eksekusi event dan tata kelola program.',
    impact: 'Ratusan Peserta Terbantu',
    stack: ['People System', 'Event Execution', 'Financial Thinking'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'about-growthernship',
    iconName: 'Sparkles',
    question:
      'Apa itu Growthernship dan hubungannya dengan YouthGrowth Ventures?',
    answer:
      'Growthernship adalah program magang resmi berbasis proyek nyata yang diselenggarakan oleh YouthGrowth Ventures (jejaring dan organisasi kepemudaan di Indonesia) untuk membekali generasi muda pengalaman kerja profesional sebelum memasuki dunia karier penuh waktu.',
  },
  {
    id: 'eligibility',
    iconName: 'Users',
    question: 'Siapa saja yang boleh mendaftar Growthernship?',
    answer:
      'Program ini terbuka luas untuk pelajar SMA/SMK/MA aktif, peserta gap year, mahasiswa (D1–D4, S1, hingga S2) dari semua jurusan, maupun fresh graduate di seluruh wilayah Indonesia.',
  },
  {
    id: 'wfh-duration',
    iconName: 'Laptop',
    question: 'Bagaimana sistem kerja dan berapa lama durasi magangnya?',
    answer:
      'Seluruh posisi di Growthernship dijalankan 100% secara Work From Home (WFH / remote) dengan durasi intensif sekitar 2 bulan, sehingga fleksibel dijalankan dari daerah mana pun sambil sekolah atau kuliah.',
  },
  {
    id: 'benefits-paid',
    iconName: 'Award',
    question: 'Apa saja Special Benefits & fasilitas untuk peserta magang?',
    answer:
      'Peserta mendapatkan uang saku (pocket money) per bulan, bonus performa, peluang lanjut ke Paid Part-Time Permanent Position (fixed salary), promosi hingga Manager/Head level, hingga program Profit-Sharing. Tersedia juga 4 e-sertifikat resmi (Completion, Professional Learning Hours, Community Contribution, Outstanding Performance / Top Intern), rekomendasi & endorsement LinkedIn, gratis CV review, HR & User interview simulation, FGD & psikotes preparation, serta Guaranteed Career Support System dengan mentor dari dream company.',
  },
  {
    id: 'academic-sks',
    iconName: 'GraduationCap',
    question: 'Apakah magang Growthernship bisa dikonversi ke SKS kuliah?',
    answer:
      'Bisa. Program Growthernship mendukung konversi SKS (Academic Benefit) sehingga mahasiswa dapat memperoleh pengalaman profesional nyata sekaligus memenuhi kebutuhan akademik dari kampus masing-masing.',
  },
  {
    id: 'departments',
    iconName: 'Layers',
    question: 'Departemen dan role apa saja yang tersedia di program magang ini?',
    answer:
      'Tersedia 5 departemen utama (24 role): Marketing (Graphic Designer, Content Writer, Social Media Officer, Content Creator, Threads Specialist, CapCut Video Editor, Partnership Specialist, Community Acquisition), HR (Learning & Development, Talent Acquisition, Employee Engagement, Employer Branding, Performance & People Analytics, HR Generalist & Administration), Operations (Event Management Specialist, Community Management Specialist, Administration Officer), Finance (Finance Officer), dan IT (Web Developer, Data Analyst, System Administrator, Front End Engineer, Back End Engineer, Prompt Engineer).',
  },
];
