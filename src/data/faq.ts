export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'faq1',
    question: 'Berapa lama waktu pengerjaan?',
    answer:
      'Waktu pengerjaan bergantung pada jenis dan kompleksitas layanan. Secara umum: desain grafis dan PPT bisa selesai dalam 2–5 hari kerja, website sederhana 7–14 hari kerja, aplikasi mobile 2–6 minggu, dan layanan akademik seperti skripsi atau jurnal menyesuaikan tahapan dan kebutuhan. Estimasi waktu akan disampaikan saat proses penawaran.',
  },
  {
    id: 'faq2',
    question: 'Bagaimana cara memesan layanan?',
    answer:
      'Kamu cukup menghubungi kami melalui WhatsApp atau mengisi form konsultasi di website ini. Selanjutnya kami akan membahas kebutuhan, ruang lingkup pekerjaan, estimasi biaya, dan waktu pengerjaan sebelum proses dimulai.',
  },
  {
    id: 'faq3',
    question: 'Apakah harga bisa disesuaikan dengan kebutuhan?',
    answer:
      'Ya, harga di Kreasiq bersifat fleksibel dan disesuaikan dengan kebutuhan, ruang lingkup, dan kompleksitas project. Tidak ada harga tetap yang dipaksakan — semuanya didiskusikan terlebih dahulu agar sesuai dengan kebutuhan dan kemampuan kamu.',
  },
  {
    id: 'faq4',
    question: 'Apakah bisa melakukan revisi?',
    answer:
      'Tentu. Revisi tersedia sesuai dengan ketentuan yang disepakati di awal. Jumlah dan cakupan revisi akan dijelaskan dalam penawaran. Revisi di luar ketentuan awal dapat dikenakan biaya tambahan.',
  },
  {
    id: 'faq5',
    question: 'Bagaimana sistem pembayaran?',
    answer:
      'Sistem pembayaran umumnya menggunakan DP (down payment) di awal dan pelunasan setelah pekerjaan selesai atau pada tahapan yang disepakati. Detail pembayaran akan dikonfirmasi saat proses penawaran.',
  },
  {
    id: 'faq6',
    question: 'Apakah bisa request desain sesuai referensi?',
    answer:
      'Bisa. Kamu bebas memberikan referensi visual, warna, gaya desain, atau contoh yang kamu inginkan. Semakin jelas referensi yang diberikan, semakin mudah kami memahami ekspektasimu dan menyesuaikan hasil dengan keinginanmu.',
  },
  {
    id: 'faq7',
    question: 'Bagaimana keamanan data pelanggan?',
    answer:
      'Kami menjaga kerahasiaan data dan informasi yang kamu berikan selama proses pengerjaan. Data tidak akan dibagikan kepada pihak ketiga tanpa izin. Jika diperlukan, kami siap menandatangani Non-Disclosure Agreement (NDA).',
  },
  {
    id: 'faq8',
    question: 'Apakah Kreasiq melayani project di luar daftar layanan?',
    answer:
      'Ya. Jika kebutuhanmu tidak tercantum dalam daftar layanan, kamu tetap bisa menghubungi kami untuk konsultasi. Kami akan mengevaluasi apakah project tersebut dapat dikerjakan dan memberikan informasi yang jelas.',
  },
];
