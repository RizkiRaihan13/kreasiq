import imgWebProfile from "../assets/Web Profile.png";
import imgSma from "../assets/Web Profile SMA Singaparna.png";
import imgDesa from "../assets/Web profile Desa Cijulang.png";
import imgHotel from "../assets/Web Profile Hotel Dewi Asri.png";
import imgClinic from "../assets/System Mini Clinic.png";
import imgKmrt from "../assets/Web KMRT.png";
import imgPmii from "../assets/PMII Kota Tasikmalaya.png";
import imgEvil from "../assets/1.10 EVIL.jpg";
import imgMbr from "../assets/1.10 MBR.jpg";
import imgAzis from "../assets/1.3.jpg";
import imgLiga from "../assets/1.4.jpg";
import imgAlfaiz from "../assets/1.6.jpg";
import imgBanner from "../assets/1.7.jpg";
import imgWalletKu from "../assets/WalletKu_Mobile.jpg";
import imgUiuxWalletku from "../assets/UIUX WalletKu.jpg";
import imgUiuxStore from "../assets/UIUX Store.jpg";
import imgJurnal from "../assets/Jurnal 01.jpg";
import imgSkripsi1 from "../assets/Skripsi1.jpg";
import imgSkripsi2 from "../assets/Skripsi2.jpg";
import imgSkripsi3 from "../assets/Skripsi3.jpg";
import imgPptSatu from "../assets/PPT01.png";
import imgPptDua from "../assets/PPT02.png";
import imgPptTiga from "../assets/PPT03.png";

// Thumbnail WebP ringan hasil `npm run thumbs` (src/assets/thumbs)
const thumbFiles = import.meta.glob<string>("../assets/thumbs/*.webp", {
  eager: true,
  import: "default",
});
const thumb = (name: string): string | undefined =>
  thumbFiles[`../assets/thumbs/${name}.webp`];

export type PortfolioCategory =
  | "Semua"
  | "Website"
  | "Mobile App"
  | "UI/UX Design"
  | "Desain"
  | "PPT"
  | "Skripsi & Jurnal";

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "Semua">;
  description: string;
  tags: string[];
  badge: "Concept Project" | "Demo" | "Client Project";
  gradient: string;
  accentColor: string;
  icon: string;
  // Detail modal fields
  fullDescription: string;
  features: string[];
  client: string;
  duration: string;
  deliverables: string[];
  image?: string; // foto asli (untuk lightbox)
  thumb?: string; // thumbnail ringan (untuk card & banner modal)
  demoUrl?: string;
}

export const portfolioCategories: PortfolioCategory[] = [
  "Semua",
  "Website",
  "Mobile App",
  "UI/UX Design",
  "Desain",
  "PPT",
  "Skripsi & Jurnal",
];

// Gradient yang dipakai ulang
const GRADIENT_BLUE = "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)";
const GRADIENT_INDIGO = "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)";
const GRADIENT_RED = "linear-gradient(135deg, #1a0505 0%, #450a0a 50%, #991b1b 100%)";
const GRADIENT_GREEN = "linear-gradient(135deg, #052e16 0%, #14532d 50%, #16a34a 100%)";
const GRADIENT_PURPLE = "linear-gradient(135deg, #2e1065 0%, #581c87 50%, #a21caf 100%)";
const GRADIENT_EMERALD = "linear-gradient(135deg, #064E3B 0%, #0d6b50 50%, #059669 100%)";

// Gambar per jurusan untuk kategori Skripsi & Jurnal
const naskahImg = {
  ti: { image: imgSkripsi1, thumb: thumb("Skripsi1") },
  pgsd: { image: imgSkripsi2, thumb: thumb("Skripsi2") },
  manajemen: { image: imgSkripsi3, thumb: thumb("Skripsi3") },
  umum: { image: imgJurnal, thumb: thumb("Jurnal 01") },
};
type NaskahImg = (typeof naskahImg)[keyof typeof naskahImg];

// Pabrik item untuk kategori Skripsi & Jurnal (gambar & konten berbeda per jurusan)
const naskahJurnal = (
  id: string,
  jurusan: string,
  topik: string,
  img: NaskahImg = naskahImg.umum,
): PortfolioItem => ({
  id,
  image: img.image,
  thumb: img.thumb,
  title: `Layout, Formatting & Konten Jurnal ${jurusan}`,
  category: "Skripsi & Jurnal",
  description: `Penulisan, layout, dan formatting artikel jurnal ${jurusan} dengan tabel, grafik, dan sitasi yang rapi.`,
  tags: ["Jurnal", jurusan, "Formatting", "Sitasi"],
  badge: "Concept Project",
  gradient: GRADIENT_EMERALD,
  accentColor: "#a7f3d0",
  icon: "FileText",
  fullDescription: `Layanan penulisan, penyempurnaan konten, dan layouting naskah artikel jurnal bidang ${jurusan} (${topik}). Naskah ditata dua kolom lengkap dengan tabel, grafik, dan persamaan, serta disesuaikan dengan author guidelines jurnal tujuan agar siap disubmit.`,
  features: [
    "Layout dua kolom rapi dengan heading, tabel, grafik, dan gambar yang konsisten",
    "Penyesuaian template jurnal tujuan (Sinta, IEEE, atau APA style)",
    "Penyempurnaan konten: abstrak, pendahuluan, metode, hasil, dan kesimpulan",
    "Perapian penomoran tabel, gambar, dan persamaan matematis",
    "Sitasi & daftar pustaka konsisten via Mendeley / Zotero",
  ],
  client: "Mahasiswa, Dosen & Peneliti",
  duration: "2 - 4 Hari Kerja",
  deliverables: [
    "File Microsoft Word (.docx) berformat rapi siap submit",
    "File PDF hasil proofreading layout final",
    "Catatan perbaikan & rekomendasi kelengkapan naskah",
  ],
});

const naskahSkripsi = (
  id: string,
  jurusan: string,
  topik: string,
  img: NaskahImg = naskahImg.umum,
): PortfolioItem => ({
  id,
  image: img.image,
  thumb: img.thumb,
  title: `Layout, Formatting & Konten Skripsi ${jurusan}`,
  category: "Skripsi & Jurnal",
  description: `Pendampingan penulisan, layout, dan formatting skripsi ${jurusan} sesuai pedoman penulisan kampus.`,
  tags: ["Skripsi", jurusan, "Formatting", "Pedoman Kampus"],
  badge: "Concept Project",
  gradient: GRADIENT_EMERALD,
  accentColor: "#a7f3d0",
  icon: "FileText",
  fullDescription: `Pendampingan penulisan dan perapian skripsi bidang ${jurusan} (${topik}) dari BAB I hingga BAB V. Mencakup penataan format sesuai pedoman penulisan kampus, daftar isi/tabel/gambar otomatis, serta konsistensi sitasi dan daftar pustaka.`,
  features: [
    "Penulisan & perapian konten BAB I - BAB V sesuai pedoman kampus",
    "Format otomatis: daftar isi, daftar tabel, daftar gambar, dan penomoran halaman",
    "Sitasi & daftar pustaka konsisten (APA / IEEE) via Mendeley / Zotero",
    "Perapian tabel, gambar, dan persamaan agar seragam di seluruh bab",
    "Revisi lanjutan sesuai masukan dosen pembimbing",
  ],
  client: "Mahasiswa Tingkat Akhir (S1)",
  duration: "1 - 3 Minggu",
  deliverables: [
    "File Microsoft Word (.docx) skripsi dengan format rapi",
    "File PDF final siap cetak & unggah",
    "Template format yang bisa dipakai untuk revisi berikutnya",
  ],
});

export const portfolioItems: PortfolioItem[] = [
  // ───────────────────────── WEBSITE ─────────────────────────
  {
    id: "p2",
    demoUrl: "https://sma-1-singaparna.vercel.app/",
    image: imgSma,
    thumb: thumb("Web Profile SMA Singaparna"),
    title: "Website Profil SMA Negeri 1 Singaparna",
    category: "Website",
    description:
      "Website profil sekolah dengan informasi visi misi, tenaga pendidik, berita, dan kegiatan sekolah.",
    tags: ["Profil Sekolah", "Berita Sekolah", "Responsive"],
    badge: "Demo",
    gradient: "linear-gradient(135deg, #064E3B 0%, #065f46 50%, #047857 100%)",
    accentColor: "#ffffff",
    icon: "School",
    fullDescription:
      "Website profil SMA Negeri 1 Singaparna yang menampilkan identitas sekolah, status akreditasi, statistik siswa dan tenaga pendidik, visi & misi, daftar guru, berita, hingga dokumentasi kegiatan. Dirancang dengan tampilan modern bernuansa biru-kuning dan responsif di semua perangkat.",
    features: [
      "Hero informatif: akreditasi, alamat, jam belajar, dan kontak sekolah dalam satu kartu",
      "Statistik sekolah: jumlah siswa aktif, tenaga pendidik, dan tahun berdiri",
      "Halaman Profil, Visi & Misi, dan Daftar Guru yang rapi",
      "Portal Berita & Kegiatan sekolah yang mudah diperbarui",
      "Responsif di ponsel, tablet, dan desktop",
    ],
    client: "Sekolah (SD/SMP/SMA/SMK) & Instansi Pendidikan",
    duration: "1 - 2 Minggu",
    deliverables: [
      "Source code lengkap",
      "Setup hosting & deployment",
      "Panduan pengelolaan konten berita & kegiatan",
    ],
  },
  {
    id: "p10",
    demoUrl: "https://website-desa-cijulang.vercel.app/",
    image: imgDesa,
    thumb: thumb("Web profile Desa Cijulang"),
    title: "Website Profil Desa Cijulang",
    category: "Website",
    description:
      "Website profil desa untuk menampilkan informasi, lembaga masyarakat, UMKM, dan kegiatan desa.",
    tags: ["React", "Tailwind", "Profil Desa"],
    badge: "Demo",
    gradient: GRADIENT_BLUE,
    accentColor: "#FF5A0A",
    icon: "Globe",
    fullDescription:
      "Website profil Desa Cijulang (Kec. Cihaurbeuti, Kab. Ciamis) yang menyajikan informasi tentang desa, lembaga masyarakat, UMKM warga, serta kegiatan desa. Dilengkapi statistik desa dan tombol kontak langsung dengan tampilan modern yang mudah diakses.",
    features: [
      "Hero profil desa lengkap dengan lambang daerah dan statistik (usia desa, jumlah penduduk, dusun)",
      "Halaman Lembaga Masyarakat dan Tentang Desa",
      "Showcase UMKM warga untuk mendukung ekonomi lokal",
      "Dokumentasi Kegiatan Desa dan halaman Kontak",
      "Desain modern, responsif, dan cepat diakses",
    ],
    client: "Pemerintah Desa & Instansi Publik",
    duration: "1 - 2 Minggu",
    deliverables: [
      "Source code lengkap",
      "Setup hosting & deployment",
      "Panduan pengelolaan konten",
    ],
  },
  {
    id: "p11",
    demoUrl: "https://web-hotel-dewi-asri.vercel.app/",
    image: imgHotel,
    thumb: thumb("Web Profile Hotel Dewi Asri"),
    title: "Website Profil Hotel Dewi Asri",
    category: "Website",
    description:
      "Website hotel dengan tampilan elegan, showcase kamar, fasilitas, galeri, dan tombol booking.",
    tags: ["React", "Tailwind", "Hotel"],
    badge: "Demo",
    gradient: GRADIENT_BLUE,
    accentColor: "#FF5A0A",
    icon: "Globe",
    fullDescription:
      "Website profil Hotel Dewi Asri dengan tampilan elegan bernuansa gelap dan emas. Menampilkan tipe kamar, fasilitas, galeri foto, serta tombol Booking Sekarang yang terarah untuk menarik calon tamu.",
    features: [
      "Hero visual berkelas dengan headline dan tombol Booking Sekarang",
      "Halaman Kamar, Fasilitas, dan Galeri hotel",
      "Call to action reservasi dan kontak yang jelas",
      "Tipografi serif elegan yang menguatkan kesan premium",
      "Responsif di semua perangkat",
    ],
    client: "Hotel, Penginapan & Bisnis Hospitality",
    duration: "1 - 2 Minggu",
    deliverables: [
      "Source code lengkap",
      "Setup hosting & deployment",
      "Panduan pengelolaan konten",
    ],
  },
  {
    id: "p12",
    demoUrl: "https://mini-clinic-information-system-dswz-lsfgbwemi.vercel.app/",
    image: imgClinic,
    thumb: thumb("System Mini Clinic"),
    title: "Sistem Informasi Mini Clinic",
    category: "Website",
    description:
      "Dashboard klinik untuk pendaftaran, antrean, pemeriksaan SOAP, pembayaran, dan master harga.",
    tags: ["Dashboard", "Rekam Medis SOAP", "Antrean Pasien"],
    badge: "Demo",
    gradient: GRADIENT_BLUE,
    accentColor: "#2dd4bf",
    icon: "Globe",
    fullDescription:
      "Sistem informasi klinik mini dengan dashboard administrator untuk mengelola data pasien, pendaftaran, antrean, pemeriksaan SOAP, pembayaran, dan master harga secara terpusat. Dashboard menampilkan ringkasan statistik klinik dan keuangan harian dalam satu layar.",
    features: [
      "Dashboard ringkasan: total pasien, antrean hari ini, pasien menunggu, dan yang selesai dilayani",
      "Ringkasan keuangan harian: total pendapatan dan tagihan belum dibayar",
      "Modul Master Pasien, Pendaftaran, dan Antrean Pasien",
      "Pemeriksaan SOAP, Pembayaran, dan Master Harga",
      "Tampilan dark mode modern dengan navigasi sidebar yang jelas",
    ],
    client: "Klinik Pratama & Praktik Mandiri",
    duration: "1 - 2 Minggu",
    deliverables: [
      "Source code lengkap",
      "Setup hosting & deployment",
      "Panduan penggunaan untuk administrator",
    ],
  },
  {
    id: "p3",
    demoUrl: "https://kmrt-project.vercel.app/",
    image: imgKmrt,
    thumb: thumb("Web KMRT"),
    title: "Website Portal Organisasi KMRT",
    category: "Website",
    description:
      "Portal organisasi pergerakan untuk keterbukaan informasi publik, kabar advokasi, dan pelaporan pengaduan masyarakat.",
    tags: ["React", "Tailwind CSS", "Portal Berita", "Pengaduan Online"],
    badge: "Demo",
    gradient: "linear-gradient(135deg, #18181b 0%, #27272a 50%, #991b1b 100%)",
    accentColor: "#ef4444",
    icon: "Globe",
    fullDescription:
      "Website portal resmi Koalisi Mahasiswa dan Rakyat Tasikmalaya (KMRT) yang hadir sebagai wadah independen kontrol sosial, transparansi kebijakan daerah, dan advokasi masyarakat. Dilengkapi fitur pusat pengaduan online yang aman dan menjaga kerahasiaan identitas pelapor, publikasi kabar perjuangan & pers rilis, sejarah organisasi sejak 2004, struktur kepengurusan, serta galeri aksi gerakan.",
    features: [
      "Pusat Pengaduan Kejahatan & Ketidakadilan dengan kerahasiaan identitas pelapor",
      "Portal Berita & Kabar Perjuangan untuk rilis pers dan artikel advokasi publik daerah",
      "Halaman Profil Lengkap: Sejarah 2004, Visi, Misi, 4 Pilar Integritas, dan Struktur Organisasi",
      "Galeri Dokumentasi Aksi Massa, audiensi kebijakan, dan kegiatan advokasi lapangan",
      "Desain modern, cepat, serta responsif diakses dari ponsel maupun desktop",
    ],
    client: "Lembaga Swadaya Masyarakat (LSM) & Organisasi Advokasi",
    duration: "1 - 2 Minggu",
    deliverables: [
      "Source code lengkap portal web",
      "Sistem formulir lapor pengaduan masyarakat online",
      "Modul manajemen publikasi berita & galeri foto kegiatan",
      "Setup hosting, domain, dan deployment siap pakai",
    ],
  },
  {
    id: "p13",
    demoUrl: "https://www.pmiikotatasikmalaya.or.id/",
    image: imgPmii,
    thumb: thumb("PMII Kota Tasikmalaya"),
    title: "Website Resmi PC PMII Kota Tasikmalaya",
    category: "Website",
    description:
      "Website resmi cabang dengan database kader, publikasi kabar pergerakan, agenda kegiatan, dan perpustakaan digital.",
    tags: ["Web Portal", "Tailwind CSS", "Database Kader", "Organisasi"],
    badge: "Demo",
    gradient: "linear-gradient(135deg, #0c4a6e 0%, #1e3a8a 50%, #1d4ed8 100%)",
    accentColor: "#38bdf8",
    icon: "GraduationCap",
    fullDescription:
      "Platform website resmi Pengurus Cabang Pergerakan Mahasiswa Islam Indonesia (PC PMII) Kota Tasikmalaya. Menjadi pusat literasi digital organisasi dengan sistem database kaderisasi terintegrasi (mencakup 12 komisariat & 11 rayon), kalender agenda kegiatan pergerakan, media publikasi kabar/opini kader, profil kelembagaan Ahlussunnah wal Jama'ah, serta fitur e-library perpustakaan digital.",
    features: [
      "Database & Pendataan Kader terintegrasi per komisariat, rayon, serta jenjang kaderisasi (MAPABA, PKD, PKL, PKN)",
      "Blog & Kabar Pergerakan untuk publikasi opini, pemikiran kader, dan siaran pers kegiatan cabang",
      "Kalender Agenda & Kegiatan untuk memonitor jadwal kaderisasi dan pelatihan kepengurusan",
      "Katalog Perpustakaan Digital (E-Library) untuk referensi materi literasi dan modul kaderisasi",
      "Struktur Pengurus Cabang, sambutan Ketua Cabang, serta profil visi-misi organisasi",
    ],
    client: "Organisasi Kemahasiswaan & Organisasi Kepemudaan (OKP/Ormas)",
    duration: "2 - 3 Minggu",
    deliverables: [
      "Source code lengkap web portal & sistem informasi organisasi",
      "Modul database kader dan filtering jenjang kaderisasi",
      "Sistem artikel blog, kalender agenda & perpustakaan digital",
      "Setup domain resmi .or.id & deployment cloud",
    ],
  },
  {
    id: "p1",
    demoUrl: "https://rizki-raihan-13.vercel.app/",
    image: imgWebProfile,
    thumb: thumb("Web Profile"),
    title: "Website Portofolio Personal — Rizki Raihan",
    category: "Website",
    description:
      "Website portofolio personal untuk developer dengan hero interaktif, layanan, showcase project, dan kontak.",
    tags: ["React", "Tailwind", "Portofolio", "Dark Mode"],
    badge: "Concept Project",
    gradient: GRADIENT_BLUE,
    accentColor: "#3b82f6",
    icon: "Globe",
    fullDescription:
      "Website portofolio personal bergaya modern untuk seorang web developer & system analyst. Menampilkan hero dengan efek mengetik, foto profil berbentuk organik, bagian About Me, Service, Portfolio, dan Contact, lengkap dengan tombol ganti tema terang/gelap.",
    features: [
      "Hero interaktif dengan efek mengetik dan foto profil bentuk organik",
      "Navigasi lengkap: Home, About Me, Service, Portfolio, dan Contact",
      "Tombol ganti tema terang / gelap (dark mode)",
      "Call to action jelas: Explore Profile dan Contact Me",
      "Responsif dan cepat diakses di semua perangkat",
    ],
    client: "Freelancer, Developer & Profesional Kreatif",
    duration: "5 - 7 Hari Kerja",
    deliverables: [
      "Source code lengkap (React + Tailwind)",
      "Setup hosting & deployment siap pakai",
      "Panduan ringkas pengelolaan konten",
    ],
  },

  // ───────────────────────── MOBILE APP ─────────────────────────
  {
    id: "p19",
    image: imgWalletKu,
    thumb: thumb("WalletKu_Mobile"),
    title: "Aplikasi Mobile WalletKu — Manajemen Keuangan Pribadi",
    category: "Mobile App",
    description:
      "Aplikasi pencatat keuangan pribadi dengan saldo, target anggaran bulanan, transaksi, dan statistik pengeluaran.",
    tags: ["Mobile App", "Keuangan Pribadi", "Dark Mode"],
    badge: "Concept Project",
    gradient: GRADIENT_INDIGO,
    accentColor: "#a5b4fc",
    icon: "Smartphone",
    fullDescription:
      "WalletKu adalah aplikasi mobile untuk mencatat dan memantau keuangan pribadi. Beranda menampilkan total saldo, pemasukan, dan pengeluaran bulan ini, target anggaran bulanan, serta transaksi terbaru. Halaman Statistik menyajikan grafik donat per kategori dan grafik batang pengeluaran 7 hari terakhir dengan tema gelap yang nyaman di mata.",
    features: [
      "Kartu Total Saldo lengkap dengan ringkasan pemasukan & pengeluaran bulanan",
      "Target Anggaran Bulanan untuk membatasi pengeluaran",
      "Aksi cepat: tambah pemasukan, pengeluaran, lihat statistik, dan kelola kategori",
      "Daftar transaksi terbaru dengan tombol tambah transaksi",
      "Statistik pengeluaran: grafik donat per kategori dan grafik batang 7 hari terakhir",
    ],
    client: "Pengguna Personal & Startup Fintech",
    duration: "2 - 3 Minggu",
    deliverables: [
      "Source code aplikasi lengkap",
      "Build aplikasi siap instal di perangkat mobile",
      "Dokumentasi & panduan penggunaan",
    ],
  },

  // ───────────────────────── UI/UX DESIGN ─────────────────────────
  {
    id: "p4",
    image: imgUiuxWalletku,
    thumb: thumb("UIUX WalletKu"),
    title: "UI/UX Aplikasi WalletKu — Manajemen Keuangan",
    category: "UI/UX Design",
    description:
      "Desain UI/UX aplikasi keuangan pribadi di Figma: 5 layar utama plus design system lengkap.",
    tags: ["Figma", "Mobile Design", "Design System"],
    badge: "Concept Project",
    gradient: GRADIENT_INDIGO,
    accentColor: "#a5b4fc",
    icon: "Layout",
    fullDescription:
      "Desain antarmuka aplikasi WalletKu di Figma yang mencakup layar Login, Beranda, Daftar Transaksi, Statistik & Laporan, dan Pengaturan. Dilengkapi design system berisi palet warna ungu-gelap, tipografi Inter, serta komponen UI seperti tombol, kolom pencarian, checkbox, dan radio button.",
    features: [
      "5 layar utama: Login, Beranda, Daftar Transaksi, Statistik & Laporan, Pengaturan",
      "Tema gelap dengan aksen ungu yang konsisten di semua layar",
      "Design System: palet warna, tipografi Inter, dan komponen UI siap pakai",
      "Visualisasi data: grafik tren 6 bulan, distribusi kategori, dan ringkasan saldo",
      "Pilihan tampilan (ikuti sistem / terang / gelap) di layar Pengaturan",
    ],
    client: "Startup Fintech & Aplikasi Keuangan",
    duration: "4 - 6 Hari Kerja",
    deliverables: [
      "Master file Figma (.fig) lengkap dengan komponen",
      "Link prototipe interaktif siap uji coba",
      "Dokumentasi Design System & Style Guide",
    ],
  },
  {
    id: "p20",
    image: imgUiuxStore,
    thumb: thumb("UIUX Store"),
    title: "UI/UX Aplikasi E-Commerce BelanjaKu",
    category: "UI/UX Design",
    description:
      "Desain UI/UX aplikasi belanja online di Figma: beranda, detail produk, keranjang, hingga lacak pesanan.",
    tags: ["Figma", "E-Commerce", "Design System"],
    badge: "Concept Project",
    gradient: GRADIENT_INDIGO,
    accentColor: "#a5b4fc",
    icon: "Layout",
    fullDescription:
      "Desain antarmuka aplikasi e-commerce BelanjaKu di Figma dengan alur belanja yang lengkap: beranda dengan promo dan flash sale, detail produk, keranjang, checkout, hingga detail & status pengiriman pesanan. Dilengkapi design system berisi palet warna ungu, tipografi Inter, dan komponen UI.",
    features: [
      "Beranda dengan banner promo, kategori produk, dan Flash Sale berbatas waktu",
      "Halaman detail produk: pilihan warna, harga coret, rating, dan tombol masukkan keranjang",
      "Keranjang & Checkout dengan voucher promo dan total belanja",
      "Detail Pesanan dengan pelacakan status pengiriman",
      "Design System: palet warna, tipografi Inter, dan komponen UI siap pakai",
    ],
    client: "Startup E-Commerce & Retail Digital",
    duration: "4 - 6 Hari Kerja",
    deliverables: [
      "Master file Figma (.fig) lengkap dengan komponen",
      "Link prototipe interaktif siap uji coba",
      "Dokumentasi Design System & Style Guide",
    ],
  },
  {
    id: "p5",
    title: "Dashboard Admin",
    category: "UI/UX Design",
    description:
      "Desain dashboard analytics untuk platform SaaS dengan visualisasi data dan dark mode.",
    tags: ["Figma", "Dashboard", "Dark Mode"],
    badge: "Demo",
    gradient: "linear-gradient(135deg, #111318 0%, #1f2937 50%, #374151 100%)",
    accentColor: "#FF5A0A",
    icon: "BarChart2",
    fullDescription:
      "Desain dashboard analytics data yang kompleks namun tetap nyaman di mata berkat tema dark-mode elegan. Dirancang untuk membantu pengambil keputusan memantau metrik performa bisnis, konversi, dan revenue secara real-time.",
    features: [
      "Visualisasi data interaktif: line chart, bar chart, dan doughnut chart",
      "Tabel data modular dengan filter tanggal, pencarian, dan paginasi",
      "Desain responsif yang tetap rapi diakses dari laptop maupun tablet",
      "Kontras warna teruji memenuhi standar aksesibilitas WCAG",
      "Komponen UI modular siap konversi ke Tailwind / CSS-in-JS",
    ],
    client: "Platform SaaS & Solusi Finansial",
    duration: "5 - 8 Hari Kerja",
    deliverables: [
      "Figma Master File dengan komponen modular terstruktur",
      "Aset grafis vektor dan ikon dalam format SVG",
      "Panduan desain interaksi dan status hover/active",
    ],
  },

  // ───────────────────────── PPT ─────────────────────────
  {
    id: "p6",
    image: imgPptDua,
    thumb: thumb("PPT02"),
    title: "PPT Sidang Skripsi Teknik Informatika",
    category: "PPT",
    description:
      "Presentasi sidang skripsi bertema data mining & clustering K-Means dengan tampilan futuristik dan alur runut.",
    tags: ["PowerPoint", "Sidang Skripsi", "Data Mining"],
    badge: "Demo",
    gradient: "linear-gradient(135deg, #020617 0%, #1e1b4b 50%, #1d4ed8 100%)",
    accentColor: "#22d3ee",
    icon: "Monitor",
    fullDescription:
      "Slide presentasi sidang skripsi bidang Teknik Informatika bertema implementasi data mining untuk clustering dengan algoritma K-Means. Tampil dengan latar bertema teknologi berwarna biru gelap dan aksen cyan, serta alur slide yang runut dari latar belakang hingga kesimpulan.",
    features: [
      "Cover futuristik bertema teknologi dengan judul, nama, dan NIM yang jelas",
      "Alur slide baku: Latar Belakang, Rumusan Masalah, Tujuan, Metodologi, hingga Kesimpulan",
      "Diagram alur penelitian dan tahapan algoritma yang mudah dipahami penguji",
      "Tabel dan visualisasi hasil clustering yang ringkas",
      "Navigasi menu (Home, About, Content, Others) di setiap slide",
    ],
    client: "Mahasiswa Tingkat Akhir (S1 Teknik Informatika)",
    duration: "1 - 2 Hari Kerja",
    deliverables: [
      "File .pptx siap pakai dan mudah disesuaikan isinya",
      "File PDF untuk cadangan presentasi",
      "Tips ringkas penyampaian presentasi sidang",
    ],
  },
  {
    id: "p21",
    image: imgPptTiga,
    thumb: thumb("PPT03"),
    title: "PPT Sidang Skripsi PGSD",
    category: "PPT",
    description:
      "Presentasi sidang skripsi PGSD bernuansa biru-kuning dengan layout bersih dan struktur penelitian tindakan kelas.",
    tags: ["PowerPoint", "Sidang Skripsi", "PGSD"],
    badge: "Demo",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #f59e0b 100%)",
    accentColor: "#fcd34d",
    icon: "GraduationCap",
    fullDescription:
      "Slide presentasi sidang skripsi Pendidikan Guru Sekolah Dasar (PGSD) dengan identitas biru-kuning kampus. Disusun rapi mengikuti struktur penelitian tindakan kelas: daftar isi, latar belakang, rumusan masalah, tujuan & manfaat, kerangka pemikiran, metode, pelaksanaan tindakan, dan hasil penelitian.",
    features: [
      "Cover formal dengan latar foto kampus, judul, nama, dan NIM",
      "Struktur lengkap: Daftar Isi hingga Hasil Penelitian",
      "Bagan metode penelitian dan kerangka pemikiran yang rapi",
      "Tabel dan dokumentasi hasil tindakan yang mudah dibaca",
      "Warna dan logo kampus yang konsisten di seluruh slide",
    ],
    client: "Mahasiswa Tingkat Akhir (S1 PGSD)",
    duration: "1 - 2 Hari Kerja",
    deliverables: [
      "File .pptx siap pakai dan mudah disesuaikan isinya",
      "File PDF untuk cadangan presentasi",
      "Tips ringkas penyampaian presentasi sidang",
    ],
  },
  {
    id: "p7",
    image: imgPptSatu,
    thumb: thumb("PPT01"),
    title: "Template PPT Sidang Skripsi (Tugas Akhir)",
    category: "PPT",
    description:
      "Template presentasi tugas akhir bergaya buku catatan spiral yang hangat, rapi, dan mudah disesuaikan.",
    tags: ["PowerPoint", "Template", "Sidang Skripsi"],
    badge: "Demo",
    gradient: "linear-gradient(135deg, #292524 0%, #78350f 50%, #b45309 100%)",
    accentColor: "#fcd34d",
    icon: "GraduationCap",
    fullDescription:
      "Template slide presentasi sidang skripsi / tugas akhir bergaya buku catatan spiral dengan latar kertas krem dan aksen cokelat tembaga. Tampil hangat dan formal, dengan ikon-ikon ilustratif untuk tiap bagian dan struktur slide akademik yang sudah siap diisi.",
    features: [
      "Cover bergaya buku catatan spiral dengan efek kertas terlipat",
      "Struktur akademik siap isi: Daftar Isi, Latar Belakang, Rumusan Masalah, Tujuan, Metodologi",
      "Ikon ilustratif untuk setiap bagian agar slide tidak membosankan",
      "Palet krem & cokelat tembaga yang hangat dan konsisten",
      "Mudah diedit di PowerPoint maupun Google Slides",
    ],
    client: "Mahasiswa Tingkat Akhir (S1/S2)",
    duration: "1 - 2 Hari Kerja",
    deliverables: [
      "File .pptx siap pakai dan mudah disesuaikan isinya",
      "File PDF cetak untuk pegangan saat presentasi",
      "Tips ringkas penyampaian presentasi sidang",
    ],
  },

  // ───────────────────────── SKRIPSI & JURNAL ─────────────────────────
  naskahJurnal(
    "p8",
    "Teknik Informatika",
    "contoh: data mining, sistem informasi, machine learning, rekayasa perangkat lunak",
    naskahImg.ti,
  ),
  naskahJurnal(
    "p22",
    "PGSD",
    "contoh: penelitian tindakan kelas, model pembelajaran SD, literasi dan numerasi",
    naskahImg.pgsd,
  ),
  naskahJurnal(
    "p23",
    "Manajemen",
    "contoh: manajemen keuangan, SDM, pemasaran, dan kewirausahaan",
    naskahImg.manajemen,
  ),
  {
    ...naskahSkripsi(
      "p24",
      "Teknik Informatika",
      "contoh: implementasi data mining clustering K-Means pada menu makanan dan minuman Coffee Shop, lengkap dengan evaluasi Davies-Bouldin Index",
      naskahImg.ti,
    ),
    title: "Skripsi Teknik Informatika: Clustering K-Means Menu Coffee Shop",
    description:
      "Laporan skripsi implementasi data mining K-Means untuk clustering menu favorit Coffee Shop, lengkap dengan visualisasi cluster dan tabel hasil.",
    tags: ["Skripsi", "Teknik Informatika", "K-Means", "Data Mining"],
  },
  {
    ...naskahSkripsi(
      "p25",
      "PGSD",
      "contoh: penelitian tindakan kelas peningkatan keterampilan membaca nyaring metode latihan berulang pada pembelajaran Bahasa Indonesia kelas II SD",
      naskahImg.pgsd,
    ),
    title: "Skripsi PGSD: Peningkatan Membaca Nyaring Kelas II SD",
    description:
      "Laporan skripsi PTK peningkatan keterampilan membaca nyaring dengan metode latihan berulang, dilengkapi grafik pre-test hingga siklus II.",
    tags: ["Skripsi", "PGSD", "PTK", "Membaca Nyaring"],
  },
  {
    ...naskahSkripsi(
      "p26",
      "Manajemen",
      "contoh: implementasi strategi branding dalam meningkatkan daya saing perusahaan, dengan analisis kuantitatif brand awareness",
      naskahImg.manajemen,
    ),
    title: "Skripsi Manajemen: Strategi Branding & Daya Saing",
    description:
      "Laporan skripsi implementasi strategi branding untuk meningkatkan daya saing perusahaan, lengkap dengan grafik dan tabel analisis kinerja.",
    tags: ["Skripsi", "Manajemen", "Branding", "Daya Saing"],
  },
  {
    ...naskahJurnal(
      "p27",
      "Jurusan Lainnya",
      "disesuaikan dengan bidang dan pedoman penulisan masing-masing jurusan",
    ),
    title: "Layout, Formatting & Konten Jurnal dan Skripsi Jurusan Lainnya",
    description:
      "Penulisan, layout, dan formatting jurnal maupun skripsi untuk berbagai jurusan sesuai pedoman masing-masing.",
    tags: ["Jurnal", "Skripsi", "Semua Jurusan", "Formatting"],
  },

  // ───────────────────────── DESAIN ─────────────────────────
  {
    id: "p9",
    image: imgEvil,
    thumb: thumb("1.10 EVIL"),
    title: "Social Media Post Esports — Team EVIL",
    category: "Desain",
    description:
      "Desain matchday, match result, line-up, dan giveaway untuk tim esports Mobile Legends (M7 & MPL SG Season 11).",
    tags: ["Photoshop", "Esports", "Social Media", "Matchday"],
    badge: "Client Project",
    gradient: GRADIENT_RED,
    accentColor: "#ef4444",
    icon: "Palette",
    fullDescription:
      "Kumpulan desain konten media sosial untuk Team EVIL, tim esports Mobile Legends yang berlaga di M7 World Championship dan MPL Singapore Season 11. Mencakup poster open trial, matchday, hasil pertandingan, pengumuman line-up pemain, ucapan terima kasih, hingga giveaway kolaborasi sponsor, semuanya dengan nuansa merah-hitam yang agresif dan konsisten.",
    features: [
      "10 desain feed Instagram: Open Trial, Matchday, Match Result, Line-up, Thank You, hingga Giveaway",
      "Visual sinematik dengan olah foto pemain, efek cahaya, dan tipografi tebal bergaya esports",
      "Konsistensi identitas: palet merah-hitam, logo tim, sponsor, dan logo turnamen",
      "Informasi pertandingan jelas: jadwal, skor, lawan, dan jam tayang",
      "Siap dipakai untuk feed maupun story media sosial",
    ],
    client: "Tim Esports & Organisasi Gaming",
    duration: "1 - 2 Hari Kerja / Konten",
    deliverables: [
      "File master Photoshop (.psd) yang dapat diedit",
      "Export PNG/JPG resolusi tinggi untuk Instagram",
      "Template berulang untuk konten matchday berikutnya",
    ],
  },
  {
    id: "p14",
    image: imgMbr,
    thumb: thumb("1.10 MBR"),
    title: "Social Media Post Esports — MBR Esports",
    category: "Desain",
    description:
      "Desain jadwal, battle report, dan konten interaktif untuk tim FFML Season 8 dan Woman Star League Season 6.",
    tags: ["Photoshop", "Esports", "Social Media", "Engagement"],
    badge: "Client Project",
    gradient: GRADIENT_RED,
    accentColor: "#f87171",
    icon: "Palette",
    fullDescription:
      "Desain konten media sosial untuk MBR Esports. Terdiri dari dua gaya visual: tema merah-hitam modern untuk jadwal & battle report FFML Season 8, serta tema hitam-putih bergaya sobekan kertas dan mawar untuk konten interaktif Woman Star League Season 6 seperti polling, voting, dan hasil pertandingan.",
    features: [
      "8 desain feed: jadwal pertandingan, battle report, polling, vote, hingga hasil pertandingan",
      "Dua gaya visual berbeda sesuai karakter turnamen (FFML dan WSL)",
      "Konten interaktif untuk meningkatkan engagement, seperti Pilih Mana? dan Vote for MBR",
      "Tabel poin & klasemen (battle report) yang mudah dibaca",
      "Logo sponsor dan penyelenggara tertata rapi di setiap desain",
    ],
    client: "Tim Esports & Organisasi Gaming",
    duration: "1 - 2 Hari Kerja / Konten",
    deliverables: [
      "File master Photoshop (.psd) yang dapat diedit",
      "Export PNG/JPG resolusi tinggi untuk Instagram",
      "Template berulang untuk jadwal & hasil pertandingan",
    ],
  },
  {
    id: "p15",
    image: imgAzis,
    thumb: thumb("1.3"),
    title: "Social Media Template — Azisstore.id",
    category: "Desain",
    description:
      "Desain promo top up game: Summon Event, skin gratis, serta kolaborasi PUBG Mobile dan Honor of Kings.",
    tags: ["Photoshop", "Top Up Game", "Promo", "Social Media"],
    badge: "Client Project",
    gradient: GRADIENT_RED,
    accentColor: "#fbbf24",
    icon: "Palette",
    fullDescription:
      "Template konten promosi media sosial untuk Azisstore.id, toko top up game. Mencakup poster event kolaborasi PUBG Mobile, Summon Event Mobile Legends, promo skin gratis, informasi top up tanpa biaya admin dengan QRIS, hingga pengumuman hero dan skin baru Honor of Kings.",
    features: [
      "8 desain feed: event kolaborasi, summon event, skin gratis, promo QRIS, hingga hero baru",
      "Daftar harga top up yang jelas dan mudah dibaca",
      "Footer kontak konsisten: WhatsApp, Instagram, dan TikTok",
      "Warna merah-kuning yang menarik perhatian dan seragam di semua desain",
      "Cocok untuk feed, story, banner, dan iklan digital",
    ],
    client: "Toko Top Up Game & Voucher Digital",
    duration: "1 - 2 Hari Kerja / Konten",
    deliverables: [
      "File master Photoshop (.psd) yang dapat diedit",
      "Export PNG/JPG resolusi tinggi",
      "Template promo yang dapat dipakai ulang tiap event",
    ],
  },
  {
    id: "p16",
    image: imgLiga,
    thumb: thumb("1.4"),
    title: "Konten Media Sosial — Liga Esports Pelajar Priangan Timur",
    category: "Desain",
    description:
      "Konten jadwal, hasil, dan pendaftaran turnamen esports pelajar dengan hasil +686,5K views dan +128 followers.",
    tags: ["Photoshop", "Esports", "Turnamen", "Social Media"],
    badge: "Client Project",
    gradient: GRADIENT_RED,
    accentColor: "#f87171",
    icon: "Palette",
    fullDescription:
      "Desain konten media sosial untuk Liga Esports Pelajar Priangan Timur, liga esports tingkat pelajar di wilayah Priangan Timur. Konten mencakup jadwal pertandingan, lokasi playoff, pembukaan pendaftaran, hasil pertandingan, hingga ucapan juara. Konten ini berkontribusi pada pertumbuhan akun hingga +686,5K views dan +128 followers baru.",
    features: [
      "+686,5K views dan rata-rata 10K views per postingan",
      "+128 followers baru dalam waktu singkat",
      "9 desain: Champions, hasil playoff, jadwal pertandingan, lokasi playoff, dan info pendaftaran",
      "Poster pendaftaran dengan QR code dan informasi biaya serta sistem kualifikasi",
      "Barisan logo sponsor dan media partner yang tertata rapi",
    ],
    client: "Penyelenggara Turnamen & Liga Esports",
    duration: "1 - 2 Hari Kerja / Konten",
    deliverables: [
      "File master Photoshop (.psd) yang dapat diedit",
      "Export PNG/JPG resolusi tinggi untuk Instagram",
      "Template jadwal, hasil, dan pendaftaran untuk musim berikutnya",
    ],
  },
  {
    id: "p17",
    image: imgAlfaiz,
    thumb: thumb("1.6"),
    title: "Social Media Template — Alfaiz Gaming Store",
    category: "Desain",
    description:
      "Template promo top up diamond Mobile Legends bernuansa hijau: skin baru, weekly pass, event, dan ucapan Ramadan.",
    tags: ["Photoshop", "Top Up Game", "Promo", "Social Media"],
    badge: "Client Project",
    gradient: GRADIENT_GREEN,
    accentColor: "#4ade80",
    icon: "Palette",
    fullDescription:
      "Template konten promosi media sosial untuk Alfaiz Gaming Store, toko top up game. Mencakup promo skin baru, daftar harga diamond dan weekly pass, polling karakter, event kolaborasi (MLBB x Naruto), hingga ucapan Ramadan, dilengkapi karakter maskot 3D khas toko.",
    features: [
      "8 desain feed: skin baru, premium supply, polling hero, surprise box, kolaborasi, dan ucapan Ramadan",
      "Daftar harga diamond & weekly pass yang jelas dan rapi",
      "Karakter maskot 3D sebagai identitas visual toko",
      "Palet hijau yang segar dan konsisten di semua desain",
      "Footer website toko dan tagline di setiap desain",
    ],
    client: "Toko Top Up Game & Voucher Digital",
    duration: "1 - 2 Hari Kerja / Konten",
    deliverables: [
      "File master Photoshop (.psd) yang dapat diedit",
      "Export PNG/JPG resolusi tinggi",
      "Template promo yang dapat dipakai ulang tiap event",
    ],
  },
  {
    id: "p18",
    image: imgBanner,
    thumb: thumb("1.7"),
    title: "Banner Website — Platform Top Up Game",
    category: "Desain",
    description:
      "Banner promosi website top up game (Atta Cell, Onecash, Azisstore.id, dll) dengan pesan yang kuat dan menarik.",
    tags: ["Photoshop", "Banner Web", "Top Up Game", "Promo"],
    badge: "Client Project",
    gradient: GRADIENT_PURPLE,
    accentColor: "#e879f9",
    icon: "Palette",
    fullDescription:
      "Kumpulan banner promosi website untuk berbagai platform top up game seperti Atta Cell, Onecash, Azisstore.id, dan Terjoruk.id. Berfokus pada layout visual yang menarik, tipografi yang tegas, dan pesan berkonversi tinggi seperti top up lewat WhatsApp, transaksi QRIS, dan promo member.",
    features: [
      "8 banner berukuran lebar untuk slider/header website",
      "Mockup penerapan banner langsung pada tampilan website",
      "Headline kuat dan ringkas, seperti Topup Games Cepat & Hemat dan Transaksi Pakai QRIS",
      "Warna dan karakter game disesuaikan dengan identitas masing-masing platform",
      "Informasi layanan dan kontak yang jelas di setiap banner",
    ],
    client: "Platform Top Up Game & Toko Voucher Digital",
    duration: "1 - 2 Hari Kerja / Banner",
    deliverables: [
      "File master Photoshop (.psd) yang dapat diedit",
      "Export PNG/JPG/WebP ukuran siap pakai untuk website",
      "Variasi ukuran banner desktop dan mobile",
    ],
  },
];
