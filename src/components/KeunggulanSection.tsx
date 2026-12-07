import React from 'react';
import {
  MessageSquare,
  CheckSquare,
  Lock,
  RefreshCw,
  LayoutGrid,
  Pencil,
} from 'lucide-react';

const advantages = [
  {
    icon: MessageSquare,
    title: 'Komunikasi Transparan',
    description:
      'Kami selalu mengkomunikasikan progres, kendala, dan perubahan secara terbuka sehingga kamu selalu tahu status proyekmu.',
  },
  {
    icon: LayoutGrid,
    title: 'Proses Kerja Terstruktur',
    description:
      'Setiap project dijalankan dengan alur kerja yang jelas: dari konsultasi, perencanaan, pengerjaan, hingga delivery.',
  },
  {
    icon: Pencil,
    title: 'Desain Modern & Responsif',
    description:
      'Hasil desain kami mengikuti tren terkini dan dioptimalkan agar tampil sempurna di semua perangkat dan ukuran layar.',
  },
  {
    icon: CheckSquare,
    title: 'Pengerjaan Sesuai Kesepakatan',
    description:
      'Kami berkomitmen menyelesaikan project sesuai dengan ruang lingkup dan tenggat waktu yang telah disepakati bersama.',
  },
  {
    icon: RefreshCw,
    title: 'Revisi Sesuai Ketentuan',
    description:
      'Setiap layanan menyertakan slot revisi yang jelas agar hasil akhir benar-benar sesuai dengan ekspektasimu.',
  },
  {
    icon: Lock,
    title: 'Privasi & Keamanan Data',
    description:
      'Data dan informasi yang kamu berikan dijaga kerahasiaannya dan tidak dibagikan kepada pihak mana pun tanpa izin.',
  },
];

export const KeunggulanSection: React.FC = () => {
  return (
    <section className="bg-white section-padding py-20">
      <div className="container-max">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FF5A0A] mb-3 flex items-center justify-center gap-2">
            <span className="w-6 h-0.5 bg-[#FF5A0A] inline-block" />
            Mengapa Kreasiq?
            <span className="w-6 h-0.5 bg-[#FF5A0A] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111318] leading-tight">
            Kenapa Memilih <span className="text-[#FF5A0A]">Kreasiq?</span>
          </h2>
          <p className="text-[#686B73] mt-4 text-base leading-relaxed">
            Kami bukan sekadar penyedia jasa — kami mitra yang peduli terhadap kualitas dan keberhasilan proyekmu.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group flex gap-4 p-5 rounded-2xl border border-gray-100 bg-[#F8F5EF]/40 hover:bg-white hover:shadow-lg hover:shadow-orange-50/50 hover:border-[#FF5A0A]/20 transition-all duration-300"
            >
              <div className="mt-0.5 w-10 h-10 rounded-xl bg-[#FF5A0A]/10 flex items-center justify-center shrink-0 group-hover:bg-[#FF5A0A]/15 transition-colors">
                <Icon size={18} className="text-[#FF5A0A]" />
              </div>
              <div>
                <h3 className="font-bold text-[#111318] text-sm mb-1.5">{title}</h3>
                <p className="text-[#686B73] text-sm leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeunggulanSection;
