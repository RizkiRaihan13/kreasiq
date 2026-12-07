export interface Service {
  id: string;
  icon: string; // lucide icon name
  title: string;
  description: string;
  color: string; // icon background color
}

export const services: Service[] = [
  {
    id: "website",
    icon: "Globe",
    title: "Website Development",
    description:
      "Pembuatan website company profile, landing page, sistem informasi, website bisnis, dan e-commerce dengan teknologi modern.",
    color: "#FF5A0A",
  },
  {
    id: "mobile",
    icon: "Smartphone",
    title: "Mobile App Development",
    description:
      "Pengembangan aplikasi Android dan iOS sesuai kebutuhan bisnis dan fungsionalitas yang diinginkan.",
    color: "#064E3B",
  },
  {
    id: "uiux",
    icon: "Layers",
    title: "UI/UX Design",
    description:
      "Desain antarmuka aplikasi Mobile dan website, wireframe, prototype interaktif, serta desain Figma yang user-friendly.",
    color: "#FF5A0A",
  },
  {
    id: "skripsi",
    icon: "BookOpen",
    title: "Skripsi & Tugas Akhir",
    description:
      "Pendampingan penelitian, konsultasi metodologi, pengolahan data, analisis hasil, dan penyusunan laporan tugas akhir.",
    color: "#064E3B",
  },
  {
    id: "jurnal",
    icon: "FileText",
    title: "Jurnal & Publikasi",
    description:
      "Pendampingan penulisan ilmiah, proofreading, formatting sesuai template jurnal, dan persiapan naskah publikasi.",
    color: "#FF5A0A",
  },
  {
    id: "proposal",
    icon: "ClipboardList",
    title: "Proposal & Laporan",
    description:
      "Bantuan penyusunan proposal kegiatan, laporan PKL, laporan bisnis, laporan keuangan, dan dokumen formal lainnya.",
    color: "#064E3B",
  },
  {
    id: "desain",
    icon: "Palette",
    title: "Desain Grafis",
    description:
      "Desain logo, poster, banner, flyer, konten media sosial, branding, dan kebutuhan visual kreatif lainnya.",
    color: "#FF5A0A",
  },
  {
    id: "ppt",
    icon: "Monitor",
    title: "PPT & Presentasi",
    description:
      "Pembuatan slide presentasi yang menarik, profesional, terstruktur, dan sesuai tema kebutuhan.",
    color: "#064E3B",
  },
  {
    id: "lainnya",
    icon: "Sparkles",
    title: "Layanan Lainnya",
    description:
      "Layanan digital dan kreatif lain yang dapat dikonsultasikan secara khusus sesuai kebutuhan spesifik kamu.",
    color: "#FF5A0A",
  },
];
