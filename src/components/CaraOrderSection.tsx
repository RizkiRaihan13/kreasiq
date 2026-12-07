import React from 'react';
import { MessageCircle, FileSearch, Wrench, CheckCircle, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/config';

const steps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Konsultasi',
    description:
      'Ceritakan kebutuhanmu: referensi, target, dan detail project yang ingin dikerjakan.',
    color: '#FF5A0A',
  },
  {
    number: '02',
    icon: FileSearch,
    title: 'Penawaran',
    description:
      'Kami memberikan estimasi biaya, ruang lingkup pekerjaan, dan waktu pengerjaan yang transparan.',
    color: '#064E3B',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Pengerjaan',
    description:
      'Project dikerjakan setelah kesepakatan dan pembayaran DP sesuai ketentuan yang berlaku.',
    color: '#FF5A0A',
  },
  {
    number: '04',
    icon: CheckCircle,
    title: 'Hasil & Revisi',
    description:
      'Kamu menerima hasil pekerjaan dan dapat mengajukan revisi sesuai ketentuan yang disepakati.',
    color: '#064E3B',
  },
];

export const CaraOrderSection: React.FC = () => {
  const waMessage = encodeURIComponent(
    'Halo Kreasiq! Saya ingin mulai konsultasi untuk project saya.'
  );
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${waMessage}`;

  return (
    <section id="cara-order" className="bg-[#F8F5EF] section-padding py-20 relative">
      <div className="container-max">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FF5A0A] mb-3 flex items-center justify-center gap-2">
            <span className="w-6 h-0.5 bg-[#FF5A0A] inline-block" />
            Cara Order
            <span className="w-6 h-0.5 bg-[#FF5A0A] inline-block" />
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111318] leading-tight">
            Proses <span className="text-[#FF5A0A]">Pemesanan</span>
          </h2>
          <p className="text-[#686B73] mt-4 text-base leading-relaxed">
            Mudah, cepat, dan jelas dari awal sampai selesai.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Connector line (desktop only) behind icons */}
          <div
            className="hidden lg:block absolute top-[32px] left-[12%] right-[12%] h-[2px] z-0 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, #FF5A0A 0%, #FF5A0A 20%, #064E3B 40%, #FF5A0A 70%, #064E3B 100%)',
              opacity: 0.35,
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group flex flex-col items-center text-center h-full"
                >
                  {/* Icon Circle with attached Step Number Badge */}
                  <div className="relative mb-6 inline-flex items-center justify-center">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
                      style={{ backgroundColor: step.color }}
                    >
                      <Icon size={26} className="text-white" />
                    </div>

                    {/* Step Number Badge anchored directly to top-right of the icon */}
                    <span
                      className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 font-extrabold text-xs flex items-center justify-center shadow-md select-none group-hover:scale-105 transition-transform"
                      style={{
                        borderColor: step.color,
                        color: step.color,
                      }}
                    >
                      {idx + 1}
                    </span>
                  </div>

                  {/* Card Content — Uniform Height across all columns */}
                  <div className="w-full flex-1 flex flex-col justify-start bg-white rounded-2xl p-6 shadow-sm border border-gray-100/90 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="mb-2">
                      <span
                        className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase"
                        style={{
                          backgroundColor: step.color === '#FF5A0A' ? '#FFF3EB' : '#E6F4EA',
                          color: step.color,
                        }}
                      >
                        Tahap {step.number}
                      </span>
                    </div>

                    <h3 className="font-bold text-[#111318] text-lg mb-2 group-hover:text-[#FF5A0A] transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-[#686B73] text-sm leading-relaxed flex-1">
                      {step.description}
                    </p>
                  </div>

                  {/* Mobile downward indicator between steps */}
                  {idx < steps.length - 1 && (
                    <div className="lg:hidden flex items-center justify-center my-3 text-[#FF5A0A]/50">
                      <ArrowRight size={18} className="rotate-90" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF5A0A] to-[#ff732e] hover:from-[#e04e09] hover:to-[#FF5A0A] text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-[0_4px_16px_rgba(255,90,10,0.28)] hover:shadow-[0_8px_24px_rgba(255,90,10,0.4)] hover:-translate-y-0.5 text-sm sm:text-base"
            aria-label="Mulai konsultasi dengan Kreasiq via WhatsApp"
          >
            <MessageCircle size={18} />
            Mulai Konsultasi
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaraOrderSection;
