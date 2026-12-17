import React from 'react';
import {
  MessageCircle,
  ArrowRight,
  Zap,
  Star,
  DollarSign,
  Shield,
  Globe,
  Monitor,
  FileText,
  BarChart2,
  Layout,
} from 'lucide-react';
import { siteConfig } from '../data/config';
import { Mascot } from './Mascot';

const floatingCards = [
  { icon: Globe, label: 'Website & Mobile', sub: 'Solusi digital modern', color: '#FF5A0A', top: '8%', right: '-5%' },
  { icon: Layout, label: 'Desain UI/UX', sub: 'Modern dan profesional', color: '#064E3B', top: '35%', right: '-8%' },
  { icon: FileText, label: 'Skripsi & Jurnal', sub: 'Pendampingan akademik', color: '#FF5A0A', bottom: '30%', right: '-5%' },
  { icon: Monitor, label: 'Desain & PPT', sub: 'Presentasi menarik & efektif', color: '#111318', bottom: '8%', right: '5%' },
];

const perks = [
  { icon: Zap, label: 'Proses Cepat' },
  { icon: Star, label: 'Hasil Berkualitas' },
  { icon: DollarSign, label: 'Harga Terjangkau' },
  { icon: Shield, label: 'Privasi Terjamin' },
];

// Decorative mock screens inside the hero visual
const MockScreen: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`bg-[#111318] rounded-xl overflow-hidden shadow-2xl ${className}`}>
    {/* Titlebar */}
    <div className="h-5 bg-[#1f2937] flex items-center px-2 gap-1">
      <div className="w-2 h-2 rounded-full bg-red-500 opacity-60" />
      <div className="w-2 h-2 rounded-full bg-yellow-500 opacity-60" />
      <div className="w-2 h-2 rounded-full bg-green-500 opacity-60" />
    </div>
    {/* Content mock */}
    <div className="p-3 space-y-2">
      {/* Kreasiq brand header */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 bg-[#FF5A0A] rounded flex items-center justify-center">
          <div className="w-2.5 h-2.5 bg-white rounded-sm" />
        </div>
        <div className="text-white text-xs font-bold">Kreasiq</div>
      </div>
      {/* Nav mock */}
      <div className="flex gap-2">
        {['Home', 'About', 'Services', 'Contact'].map((t) => (
          <div key={t} className="h-1.5 rounded-full flex-1" style={{ backgroundColor: t === 'Home' ? '#FF5A0A' : '#374151' }} />
        ))}
      </div>
      {/* Hero mock */}
      <div className="mt-3 space-y-1.5">
        <div className="h-3 bg-gray-700 rounded-full w-4/5" />
        <div className="h-3 bg-gray-700 rounded-full w-3/5" />
        <div className="h-2 bg-gray-800 rounded-full w-full mt-2" />
        <div className="h-2 bg-gray-800 rounded-full w-5/6" />
        <div className="flex gap-2 mt-3">
          <div className="h-5 bg-[#FF5A0A] rounded-lg flex-1" />
          <div className="h-5 border border-gray-600 rounded-lg flex-1" />
        </div>
      </div>
      {/* Stats mock */}
      <div className="grid grid-cols-3 gap-1 mt-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-gray-800 rounded-lg p-1.5 space-y-0.5">
            <div className="h-1.5 bg-[#FF5A0A] rounded w-3/4 opacity-70" />
            <div className="h-1 bg-gray-700 rounded w-full" />
            <div className="h-1 bg-gray-700 rounded w-2/3" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const MobileScreen: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`bg-[#111318] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#1f2937] ${className}`}>
    {/* Status bar */}
    <div className="h-4 bg-[#1f2937] flex items-center justify-between px-3">
      <div className="w-6 h-1 bg-gray-600 rounded" />
      <div className="w-3 h-3 bg-[#FF5A0A] rounded-full" />
    </div>
    <div className="p-2 space-y-1.5">
      {/* App header */}
      <div className="flex items-center justify-between">
        <div className="text-white text-[8px] font-bold">Kreasiq App</div>
        <div className="w-4 h-4 bg-[#FF5A0A] rounded-full" />
      </div>
      {/* Cards */}
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-gray-800 rounded-lg p-1.5 flex items-center gap-1.5">
          <div
            className="w-4 h-4 rounded"
            style={{ backgroundColor: i === 1 ? '#FF5A0A' : i === 2 ? '#064E3B' : '#374151' }}
          />
          <div className="flex-1 space-y-0.5">
            <div className="h-1 bg-gray-600 rounded w-3/4" />
            <div className="h-1 bg-gray-700 rounded w-1/2" />
          </div>
        </div>
      ))}
      <div className="h-12 bg-gradient-to-br from-[#FF5A0A]/20 to-[#FF5A0A]/5 rounded-lg mt-1 flex items-center justify-center">
        <BarChart2 size={16} className="text-[#FF5A0A] opacity-70" />
      </div>
    </div>
  </div>
);

export const HeroSection: React.FC = () => {
  const waMessage = encodeURIComponent(
    'Halo Kreasiq! Saya ingin konsultasi gratis mengenai kebutuhan digital/kreatif/akademik saya.'
  );
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${waMessage}`;

  const scrollToServices = () => {
    document.getElementById('layanan')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="beranda"
      className="min-h-screen bg-[#F8F5EF] relative overflow-hidden flex items-center"
    >
      {/* Decorative bg shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#FF5A0A]/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FF5A0A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-max section-padding pt-24 pb-16 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left column */}
          <div className="space-y-5 sm:space-y-6 max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 bg-white border border-[#FF5A0A]/20 text-[#FF5A0A] text-xs font-semibold tracking-[0.15em] uppercase px-4 py-2 rounded-full shadow-sm">
              <span className="w-1.5 h-1.5 bg-[#FF5A0A] rounded-full pulse-dot" />
              Digital • Creative • Academic
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-extrabold text-[#111318] leading-[1.1] tracking-tight">
              Ide Kamu,
              <br />
              Kreasi{' '}
              <span className="text-[#FF5A0A] relative">
                Kita.
                <span className="absolute -bottom-1 left-0 w-full h-1 bg-[#FF5A0A]/20 rounded-full" />
              </span>
            </h1>

            {/* Description */}
            <p className="text-[#686B73] text-base sm:text-lg leading-relaxed">
              Solusi lengkap untuk segala kebutuhan digital, kreatif, dan akademik. Mulai dari
              pembuatan website, aplikasi mobile, desain UI/UX, hingga pendampingan skripsi,
              jurnal, proposal, dan presentasi.{' '}
              <span className="font-semibold text-[#111318]">Semua dalam satu tempat</span>,
              dengan hasil berkualitas dan tepat waktu.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#FF5A0A] hover:bg-[#e04e09] text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-orange-200 hover:-translate-y-0.5 text-sm sm:text-base cursor-pointer"
                aria-label="Konsultasi gratis via WhatsApp dengan Kreasiq"
              >
                <MessageCircle size={18} />
                Konsultasi Gratis
                <ArrowRight size={16} />
              </a>
              <button
                onClick={scrollToServices}
                className="inline-flex items-center justify-center gap-2 border-2 border-[#111318] text-[#111318] hover:border-[#FF5A0A] hover:text-[#FF5A0A] font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 text-sm sm:text-base cursor-pointer"
                aria-label="Lihat layanan Kreasiq"
              >
                Lihat Layanan
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Perks */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-2">
              {perks.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-white rounded-lg px-3 py-2.5 shadow-sm border border-gray-100"
                >
                  <Icon size={14} className="text-[#FF5A0A] shrink-0" />
                  <span className="text-[#111318] text-xs font-semibold">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — device mockups (Responsive for both Mobile and Desktop) */}
          <div className="relative mt-4 sm:mt-6 lg:mt-0">
            {/* Desktop Mockups (>= lg) */}
            <div className="relative hidden lg:block h-[540px]">
              {/* Laptop mock */}
              <div className="absolute top-[120px] left-1/2 -translate-x-1/2 w-[420px] float-anim">
                {/* Screen */}
                <MockScreen className="w-full h-[260px]" />
                {/* Laptop base */}
                <div className="h-3 bg-gradient-to-b from-[#1f2937] to-[#111318] rounded-b-lg mx-4 shadow-xl" />
                <div className="h-1.5 bg-[#0d1117] rounded-b-xl mx-0 shadow-lg" />
              </div>

              {/* Mobile mock */}
              <div className="absolute bottom-12 right-4 w-[100px] float-anim-delay">
                <MobileScreen className="w-full" />
              </div>

              {/* Maskot Kreasiq ("Kiq") — interaktif */}
              <div className="absolute bottom-0 -left-2 w-[215px] z-20">
                <Mascot
                  pose="wave"
                  className="w-full"
                  bubblePosition="top-right"
                  showBubbleDefault
                  messages={[
                    'Hai! Aku Kiq 👋 Ada ide apa hari ini?',
                    'Web, desain, atau skripsi? Beres! ✨',
                    'Klik aku lagi dong, hehe 😸',
                    'Konsultasi gratis kok, yuk ngobrol! 💬',
                  ]}
                />
              </div>
              {/* Floating info cards */}
              {floatingCards.map((card) => {
                const Icon = card.icon;
                const style: React.CSSProperties = {
                  position: 'absolute',
                  ...(card.top ? { top: card.top } : {}),
                  ...(card.bottom ? { bottom: card.bottom } : {}),
                  ...(card.right ? { right: card.right } : {}),
                };
                return (
                  <div
                    key={card.label}
                    style={style}
                    className="bg-white/95 backdrop-blur-md shadow-xl border border-gray-100 rounded-xl px-3 py-2.5 flex items-center gap-2.5 max-w-[180px] animate-pulse"
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${card.color}15` }}
                    >
                      <Icon size={15} style={{ color: card.color }} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-[#111318] leading-tight">{card.label}</p>
                      <p className="text-[9px] text-[#686B73] leading-tight">{card.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile / Tablet Mockup Showcase (< lg) */}
            <div className="block lg:hidden relative w-full max-w-[335px] sm:max-w-[420px] mx-auto pt-2 pb-10 px-1">
              {/* Central Glowing Blur Background */}
              <div className="absolute inset-0 bg-[#FF5A0A]/10 rounded-full blur-2xl pointer-events-none" />

              {/* Top 2 Cards: Website & Mobile + Desain UI/UX */}
              <div className="grid grid-cols-2 gap-2 mb-3.5 relative z-20">
                {floatingCards.slice(0, 2).map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="bg-white/95 backdrop-blur-md shadow-md border border-gray-100 rounded-xl p-2 sm:p-2.5 flex items-center gap-1.5 sm:gap-2 hover:border-[#FF5A0A]/30 transition-all duration-300"
                    >
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${card.color}15` }}
                      >
                        <Icon size={14} style={{ color: card.color }} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] sm:text-xs font-bold text-[#111318] truncate leading-tight">
                          {card.label}
                        </p>
                        <p className="text-[8px] sm:text-[9px] text-[#686B73] truncate leading-tight mt-0.5">
                          {card.sub}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Main Devices Showcase: Laptop + Overlapping Mobile Screen */}
              <div className="relative z-10 w-full max-w-[290px] sm:max-w-[340px] mx-auto my-2">
                {/* Main Laptop Screen Mockup */}
                <div className="relative w-[90%] mx-auto float-anim">
                  <MockScreen className="w-full h-[170px] sm:h-[195px]" />
                  <div className="h-2.5 bg-gradient-to-b from-[#1f2937] to-[#111318] rounded-b-lg mx-3 shadow-xl" />
                  <div className="h-1 bg-[#0d1117] rounded-b-xl mx-0 shadow-lg" />
                </div>

                {/* Maskot Kreasiq (mobile) */}
                <div className="absolute -bottom-4 -left-3 sm:left-0 z-30 w-[104px] sm:w-[122px]">
                  <Mascot
                    pose="wave"
                    className="w-full"
                    bubblePosition="top-right"
                    messages={[
                      'Hai! Aku Kiq 👋',
                      'Yuk konsultasi gratis! ✨',
                      'Siap bantu project kamu 😸',
                    ]}
                  />
                </div>

                {/* Overlapping Mobile Phone Mockup */}
                <div className="absolute -bottom-2 -right-1 sm:right-2 z-20 w-[80px] sm:w-[90px] float-anim-delay">
                  <MobileScreen className="w-full" />
                </div>
              </div>

              {/* Bottom 2 Cards: Skripsi & Jurnal + Desain & PPT */}
              <div className="grid grid-cols-2 gap-2 mt-3.5 relative z-20">
                {floatingCards.slice(2, 4).map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="bg-white/95 backdrop-blur-md shadow-md border border-gray-100 rounded-xl p-2 sm:p-2.5 flex items-center gap-1.5 sm:gap-2 hover:border-[#FF5A0A]/30 transition-all duration-300"
                    >
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${card.color}15` }}
                      >
                        <Icon size={14} style={{ color: card.color }} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] sm:text-xs font-bold text-[#111318] truncate leading-tight">
                          {card.label}
                        </p>
                        <p className="text-[8px] sm:text-[9px] text-[#686B73] truncate leading-tight mt-0.5">
                          {card.sub}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 48L1440 48L1440 24C1200 48 720 0 0 24L0 48Z" fill="white" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
