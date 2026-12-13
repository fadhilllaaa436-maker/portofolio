export interface HighlightItem {
  label: string;
  value: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  level: string;
  program: string;
  status: string;
}

export interface SkillGroup {
  kicker: string;
  title: string;
  description: string;
  topics: string[];
}

export interface CompetencyItem {
  title: string;
  category: string;
  description: string;
  level: number;
}

export const PROFILE = {
  brandMark: 'FL',
  name: 'Fadhila Lestari',
  role: 'Mahasiswa S1 Sistem Informasi',
  tagline: 'Mahasiswa Sistem Informasi yang tertarik pada sistem informasi kesehatan.',
  motto: 'Ragu itu manusiawi, menyerah itu pilihan.',
  email: 'lestarifadila13@gmail.com',
  phoneDisplay: '0831-6501-4750',
  instagramHandle: '@fadhilalestari_',
  location: 'Cilacap, Jawa Tengah',
  portraitUrl: '/assets/fadhila_pasphoto.jpeg',
  portraitAlt: 'Fadhila Lestari - Mahasiswa Sistem Informasi',
  bio: 'Saya Fadhila Lestari, lulusan SMK Farmasi Majenang yang sekarang kuliah Sistem Informasi di Universitas Komputama. Selama 5 bulan PKL di puskesmas, saya membantu pekerjaan di ruang farmasi dan mengenal e-Puskesmas, sistem digital yang dipakai di sana. Dari pengalaman itu, saya jadi tertarik pada sistem informasi kesehatan dan bercita-cita bekerja di bagian Sistem Informasi Manajemen Rumah Sakit (SIMRS).',
  highlights: [
    { label: 'Latar Belakang', value: 'SMK Farmasi Majenang' },
    { label: 'Pengalaman Nyata', value: '5 Bulan PKL Puskesmas' },
    { label: 'Cita-Cita Karir', value: 'SIMRS Rumah Sakit' },
  ] satisfies HighlightItem[],
};

export const EDUCATION_LIST: EducationItem[] = [
  {
    period: 'Okt 2026 – Sekarang',
    institution: 'Universitas Komputama',
    level: 'Perguruan Tinggi',
    program: 'S1 Sistem Informasi',
    status: 'Sedang Berjalan',
  },
  {
    period: '2023 – 2026',
    institution: 'SMK Farmasi Majenang',
    level: 'Pendidikan Menengah Kejuruan',
    program: 'Jurusan Farmasi',
    status: 'Lulus',
  },
];

export const EXPERIENCE = {
  type: 'Praktik Kerja Lapangan (PKL)',
  duration: '5 bulan',
  place: 'Puskesmas Wanareja 2',
  location: 'Kec. Wanareja, Kab. Cilacap',
  period: 'Juni – November 2025',
  summary:
    'Menjalankan tugas asistensi pelayanan kefarmasian di fasilitas kesehatan primer, serta mengamati dan mempraktikkan alur operasional pencatatan obat melalui platform digital e-Puskesmas.',
  responsibilities: [
    'Membantu pekerjaan di ruang farmasi',
    'Menyiapkan obat sesuai resep dokter dan tenaga medis',
    'Menata dan mengecek stok obat secara teratur',
    'Mencatat pengeluaran obat harian dan mutasi farmasi',
    'Mengenal langsung penggunaan sistem digital e-Puskesmas',
  ],
  digitalSystem: {
    label: 'Sistem Digital Kesehatan yang Dipelajari',
    name: 'e-Puskesmas (Sistem Informasi Manajemen Pelayanan Kesehatan Puskesmas)',
    badge: 'Pengalaman Praktik Langsung',
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    kicker: 'Keahlian Utama 01',
    title: 'Pelayanan Farmasi Dasar',
    description:
      'Memahami alur pelayanan kefarmasian, penyiapan obat sesuai resep dokter, pengecekan tanggal kedaluwarsa, penataan stok obat rapi, dan pencatatan mutasi obat harian.',
    topics: ['Dispensing Obat', 'Manajemen Stok', 'e-Puskesmas'],
  },
  {
    kicker: 'Keahlian Utama 02 (Sedang Ditempuh)',
    title: 'Dasar-Dasar Sistem Informasi',
    description:
      'Sedang aktif mempelajari dasar-dasar sistem informasi di Universitas Komputama: logika algoritma, perancangan basis data, analisis alur proses bisnis kesehatan, dan arsitektur SIMRS.',
    topics: ['Basis Data', 'Analisis Sistem', 'SIMRS'],
  },
];

export const COMPETENCIES: CompetencyItem[] = [
  {
    title: 'Pelayanan Farmasi Dasar',
    category: 'Kefarmasian',
    description:
      'Penyiapan obat sesuai resep dokter, penataan etiket, pengecekan ketersediaan stok, dan pencatatan mutasi obat.',
    level: 90,
  },
  {
    title: 'Dasar-Dasar Sistem Informasi',
    category: 'Teknologi Informasi',
    description:
      'Sedang mendalami struktur basis data, analisis alur proses informasi, logika algoritma, dan arsitektur web modern.',
    level: 75,
  },
  {
    title: 'Pengenalan Sistem e-Puskesmas',
    category: 'Sistem Informasi Kesehatan',
    description:
      'Pemahaman alur pencatatan pengeluaran obat dan data layanan pasien secara terdigitalisasi di puskesmas.',
    level: 85,
  },
  {
    title: 'Manajemen & Pengarsipan Resep',
    category: 'Kefarmasian',
    description:
      'Ketelitian dalam memverifikasi resep, menjaga ketersediaan depo obat, dan pelaporan stok obat berkala.',
    level: 88,
  },
];

export const CONTACT_TOPICS = [
  'Diskusi Sistem Informasi Kesehatan / SIMRS',
  'Peluang Magang / PKL',
  'Kolaborasi Proyek',
  'Konsultasi Akademik',
  'Lainnya',
];

export const NAV_LINKS = [
  { href: '#about', label: 'Tentang' },
  { href: '#education', label: 'Pendidikan' },
  { href: '#experience', label: 'Pengalaman' },
  { href: '#skills', label: 'Keahlian' },
  { href: '#contact', label: 'Kontak' },
];

export const FOOTER_LINKS = [
  { href: '#home', label: 'Beranda' },
  ...NAV_LINKS,
];
