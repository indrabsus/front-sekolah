export const site = {
  name: "SMK Sangkuriang 1 Cimahi",
  shortName: "Sangkuriang 1",
  tagline: "Sekolah Vokasi Berbasis Teknologi",
  address: "Jl. Sangkuriang, Cimahi, Jawa Barat",
  phone: "(022) 000-0000",
  email: "info@smksangkuriang1cimahi.sch.id",
  socials: {
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    tiktok: "https://tiktok.com",
    facebook: "https://facebook.com",
  },
};

export const navLinks = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#jurusan", label: "Jurusan" },
  { href: "#ekstrakurikuler", label: "Ekstrakurikuler" },
  { href: "#fasilitas", label: "Fasilitas" },
  { href: "#kontak", label: "Kontak" },
];

export type Jurusan = {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  color: string;
  colorSoft: string;
  skills: string[];
};

export const jurusanList: Jurusan[] = [
  {
    slug: "pplg",
    code: "01",
    name: "Pengembangan Perangkat Lunak dan Gim",
    shortName: "PPLG",
    description:
      "Membekali siswa membangun aplikasi web, mobile, dan gim sejak dini — mulai dari logika pemrograman, UI/UX, hingga deployment produk digital nyata.",
    image: "/images/jurusan-pplg.svg",
    color: "#6366f1",
    colorSoft: "rgba(99,102,241,0.18)",
    skills: ["Web & Mobile Dev", "UI/UX Design", "Game Development", "Cloud & Database"],
  },
  {
    slug: "pemasaran",
    code: "02",
    name: "Bisnis Digital dan Pemasaran",
    shortName: "Pemasaran",
    description:
      "Mencetak talenta pemasaran modern yang mahir riset pasar, branding, dan strategi digital marketing untuk bisnis konvensional maupun online.",
    image: "/images/jurusan-pemasaran.svg",
    color: "#f59e0b",
    colorSoft: "rgba(245,158,11,0.18)",
    skills: ["Digital Marketing", "Social Media Ads", "Sales Strategy", "Brand Management"],
  },
  {
    slug: "akuntansi",
    code: "03",
    name: "Akuntansi dan Keuangan Lembaga",
    shortName: "Akuntansi",
    description:
      "Melatih ketelitian mengelola laporan keuangan, perpajakan, dan sistem akuntansi berbasis software modern yang siap pakai di dunia industri.",
    image: "/images/jurusan-akuntansi.svg",
    color: "#10b981",
    colorSoft: "rgba(16,185,129,0.18)",
    skills: ["Laporan Keuangan", "Perpajakan", "Software Akuntansi", "Audit Dasar"],
  },
  {
    slug: "perkantoran",
    code: "04",
    name: "Manajemen Perkantoran",
    shortName: "Perkantoran",
    description:
      "Menyiapkan tenaga administrasi profesional yang cakap mengelola arsip, korespondensi, dan operasional kantor secara digital dan efisien.",
    image: "/images/jurusan-perkantoran.svg",
    color: "#a855f7",
    colorSoft: "rgba(168,85,247,0.18)",
    skills: ["Administrasi Digital", "Kearsipan", "Korespondensi", "Manajemen Kantor"],
  },
];

export type Ekskul = {
  name: string;
  image: string;
};

export const ekskulList: Ekskul[] = [
  { name: "Paskibra", image: "/images/ekskul-paskibra.svg" },
  { name: "Pramuka", image: "/images/ekskul-pramuka.svg" },
  { name: "Futsal", image: "/images/ekskul-futsal.svg" },
  { name: "Basket", image: "/images/ekskul-basket.svg" },
  { name: "Robotik", image: "/images/ekskul-robotik.svg" },
  { name: "Seni & Musik", image: "/images/ekskul-seni-musik.svg" },
  { name: "Pencak Silat", image: "/images/ekskul-pencak-silat.svg" },
  { name: "PMR", image: "/images/ekskul-pmr.svg" },
];

export type Fasilitas = {
  name: string;
  description: string;
  image: string;
};

export const fasilitasList: Fasilitas[] = [
  {
    name: "Lab Komputer",
    description: "Unit komputer spesifikasi tinggi dengan koneksi internet cepat untuk praktik coding & desain.",
    image: "/images/fasilitas-lab-komputer.svg",
  },
  {
    name: "Perpustakaan Digital",
    description: "Koleksi buku fisik dan digital lengkap dengan area baca yang nyaman.",
    image: "/images/fasilitas-perpustakaan.svg",
  },
  {
    name: "Lapangan Olahraga",
    description: "Lapangan multifungsi untuk futsal, basket, dan upacara.",
    image: "/images/fasilitas-lapangan.svg",
  },
  {
    name: "Aula Serbaguna",
    description: "Ruang aula ber-AC untuk kegiatan seminar, pentas seni, dan acara sekolah.",
    image: "/images/fasilitas-aula.svg",
  },
  {
    name: "Masjid Sekolah",
    description: "Tempat ibadah yang luas dan asri untuk mendukung kegiatan keagamaan siswa.",
    image: "/images/fasilitas-masjid.svg",
  },
  {
    name: "Kantin Sehat",
    description: "Kantin bersih dengan menu bergizi dan harga terjangkau bagi siswa.",
    image: "/images/fasilitas-kantin.svg",
  },
];

export const stats = [
  { label: "Siswa Aktif", value: 1200, suffix: "+" },
  { label: "Tenaga Pengajar", value: 85, suffix: "+" },
  { label: "Alumni Terserap Kerja", value: 92, suffix: "%" },
  { label: "Mitra Industri", value: 40, suffix: "+" },
];
