export type FaqEntry = {
  id: string;
  keywords: string[];
  answer: string;
};

export const faqEntries: FaqEntry[] = [
  {
    id: "sapaan",
    keywords: ["halo", "hai", "hi", "hello", "pagi", "siang", "sore", "malam", "assalamualaikum"],
    answer:
      "Halo, salam kenal! Aku Dayang Sumbi, asisten virtual SMK Sangkuriang 1 Cimahi. Mau tanya soal jurusan, ekstrakurikuler, fasilitas, atau cara daftar PPDB?",
  },
  {
    id: "identitas",
    keywords: ["siapa kamu", "kamu siapa", "nama kamu", "kamu apa", "dayang sumbi itu apa", "dayang sumbi"],
    answer:
      "Aku Dayang Sumbi, maskot digital SMK Sangkuriang 1 Cimahi yang siap bantu jawab pertanyaan seputar sekolah ini. Wujud 3D-ku masih model contoh ya, sekolah bisa gantikan dengan model resmi nanti.",
  },
  {
    id: "jurusan-umum",
    keywords: ["jurusan", "kompetensi keahlian", "kejuruan", "prodi", "jurusan apa saja"],
    answer:
      "Ada 4 jurusan unggulan di sini: PPLG (Pengembangan Perangkat Lunak dan Gim), Pemasaran (Bisnis Digital), Akuntansi dan Keuangan Lembaga, serta Manajemen Perkantoran. Klik salah satu planet di peta untuk lihat detailnya!",
  },
  {
    id: "pplg",
    keywords: ["pplg", "perangkat lunak", "rpl", "gim", "game", "programming", "coding", "ngoding"],
    answer:
      "PPLG (Pengembangan Perangkat Lunak dan Gim) mengajarkan pemrograman web, mobile, UI/UX, sampai pengembangan gim. Cocok buat kamu yang suka ngoding dan bikin aplikasi!",
  },
  {
    id: "pemasaran",
    keywords: ["pemasaran", "marketing", "bisnis digital", "jualan"],
    answer:
      "Jurusan Pemasaran fokus ke bisnis digital: riset pasar, digital marketing, iklan media sosial, sampai strategi penjualan modern.",
  },
  {
    id: "akuntansi",
    keywords: ["akuntansi", "keuangan", "pajak", "accounting"],
    answer:
      "Jurusan Akuntansi dan Keuangan Lembaga melatih laporan keuangan, perpajakan, dan penggunaan software akuntansi yang dipakai dunia industri.",
  },
  {
    id: "perkantoran",
    keywords: ["perkantoran", "administrasi", "kearsipan", "sekretaris"],
    answer:
      "Jurusan Manajemen Perkantoran menyiapkan kamu jadi tenaga administrasi profesional: kearsipan, korespondensi, sampai operasional kantor digital.",
  },
  {
    id: "ekstrakurikuler",
    keywords: ["ekstrakurikuler", "ekskul", "kegiatan", "organisasi", "pramuka", "paskibra", "futsal", "basket", "robotik", "seni", "musik", "silat", "pmr"],
    answer:
      "Ekstrakurikulernya lengkap: Paskibra, Pramuka, Futsal, Basket, Robotik, Seni & Musik, Pencak Silat, sampai PMR. Buka bagian Ekstrakurikuler di peta buat lihat semuanya.",
  },
  {
    id: "fasilitas",
    keywords: ["fasilitas", "sarana", "prasarana", "lab", "laboratorium", "perpustakaan", "lapangan", "aula", "masjid", "kantin"],
    answer:
      "Fasilitas sekolah ada Lab Komputer, Perpustakaan Digital, Lapangan Olahraga, Aula Serbaguna, Masjid, dan Kantin Sehat. Cek bagian Fasilitas di peta ya.",
  },
  {
    id: "ppdb",
    keywords: ["ppdb", "daftar", "pendaftaran", "masuk sekolah", "cara daftar", "syarat masuk", "gelombang"],
    answer:
      "Pendaftaran PPDB dilakukan online: isi formulir, unggah & verifikasi berkas, lalu daftar ulang. Buka bagian PPDB & Kontak di peta untuk info lengkap dan link pendaftarannya.",
  },
  {
    id: "biaya",
    keywords: ["biaya", "spp", "harga", "uang sekolah", "bayaran"],
    answer:
      "Untuk info biaya pendidikan terbaru, silakan hubungi panitia PPDB langsung lewat kontak yang ada di bagian PPDB & Kontak — nanti dijelaskan detail per jurusan.",
  },
  {
    id: "lokasi",
    keywords: ["alamat", "lokasi", "dimana", "cimahi", "peta lokasi", "maps"],
    answer:
      "Sekolah berlokasi di Jl. Sangkuriang, Cimahi, Jawa Barat. Detail kontak lengkap ada di bagian PPDB & Kontak pada peta.",
  },
  {
    id: "kontak",
    keywords: ["kontak", "telepon", "hubungi", "email", "nomor", "whatsapp", "wa"],
    answer:
      "Kamu bisa hubungi sekolah lewat telepon (022) 000-0000 atau email info@smksangkuriang1cimahi.sch.id — semua ada juga di bagian PPDB & Kontak.",
  },
  {
    id: "akreditasi",
    keywords: ["akreditasi", "terakreditasi", "kualitas sekolah"],
    answer:
      "SMK Sangkuriang 1 Cimahi sudah Terakreditasi A sesuai Standar Nasional Pendidikan.",
  },
  {
    id: "terima-kasih",
    keywords: ["terima kasih", "makasih", "thanks", "thank you"],
    answer: "Sama-sama! Kalau ada pertanyaan lain seputar sekolah, tanya aku aja kapan saja. Semangat ya!",
  },
];

export const quickReplies = [
  "Jurusan apa saja?",
  "Ekstrakurikuler apa saja?",
  "Fasilitas sekolah?",
  "Cara daftar PPDB?",
];

export const fallbackAnswer =
  "Hmm, aku belum punya jawaban pasti untuk itu. Coba tanya soal jurusan, ekstrakurikuler, fasilitas sekolah, atau cara daftar PPDB ya!";

export const greetingAnswer =
  "Halo! Aku Dayang Sumbi — asisten virtual SMK Sangkuriang 1 Cimahi. Klik planet di peta untuk jelajah, atau tanya apa saja soal sekolah di sini!";
