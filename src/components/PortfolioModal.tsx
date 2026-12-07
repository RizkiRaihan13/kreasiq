import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Calendar,
  User,
  Package,
  MessageCircle,
  Sparkles,
  Globe,
  Smartphone,
  Layout,
  FileText,
  BarChart2,
  Monitor,
  GraduationCap,
  Coffee,
  Palette,
  ExternalLink,
  ShieldCheck,
  Tag,
  Maximize2,
  type LucideIcon,
} from 'lucide-react';
import type { PortfolioItem } from '../data/portfolio';
import { siteConfig } from '../data/config';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  Layout,
  FileText,
  BarChart2,
  Monitor,
  GraduationCap,
  Coffee,
  Palette,
  School: Globe,
};

export const PortfolioModal: React.FC<PortfolioModalProps> = ({ item, onClose }) => {
  const [isFullscreenImage, setIsFullscreenImage] = useState(false);

  // Reset full screen image when item changes
  useEffect(() => {
    setIsFullscreenImage(false);
  }, [item]);

  // Close on Escape key press & lock body scroll
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreenImage) {
          setIsFullscreenImage(false);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [item, onClose, isFullscreenImage]);

  if (!item) return null;

  const Icon = iconMap[item.icon] || Globe;

  const waMessage = encodeURIComponent(
    `Halo Kreasiq! Saya melihat portofolio *${item.title}* (${item.category}). Saya tertarik ingin konsultasi pembuatan project serupa. Boleh minta info alur dan estimasi biayanya?`
  );
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${waMessage}`;

  return (
    <>
      <div
        className="fixed inset-0 z-[999999] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-portfolio-title"
      >
        {/* Modal Dialog Card */}
        <div
          className="relative w-full max-w-2xl max-h-[92vh] flex flex-col bg-[#16181f] border border-white/10 rounded-2xl sm:rounded-3xl shadow-2xl shadow-black/90 overflow-hidden my-auto transform transition-all animate-scale-up"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header / Thumbnail Banner (Pinned) */}
          <div
            className={`relative h-44 sm:h-52 shrink-0 flex items-center justify-center overflow-hidden ${
              item.image ? 'cursor-pointer group/image' : ''
            }`}
            style={{ background: item.gradient }}
            onClick={() => {
              if (item.image) setIsFullscreenImage(true);
            }}
            title={item.image ? 'Klik untuk melihat foto ukuran penuh' : undefined}
          >
            {/* Subtle Grid Pattern Overlay */}
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />

            {item.image ? (
              <>
                <img
                  src={item.thumb ?? item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover/image:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 group-hover/image:bg-black/30 transition-colors" />

                {/* Badge hint: Klik foto untuk lihat full */}
                <div className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-white text-xs font-semibold border border-white/20 shadow-lg group-hover/image:bg-[#FF5A0A] group-hover/image:border-[#FF5A0A] transition-all duration-200">
                  <Maximize2 size={13} />
                  <span>Lihat Foto</span>
                </div>
              </>
            ) : (
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-black/35 backdrop-blur-md border border-white/15 flex items-center justify-center shadow-lg">
                  <Icon size={38} style={{ color: item.accentColor }} />
                </div>
              </div>
            )}

            {/* Badges on top left */}
            <div
              className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 flex flex-wrap gap-2 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="bg-black/60 backdrop-blur-md text-white text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5">
                <Tag size={12} className="text-[#FF5A0A]" />
                {item.category}
              </span>
              <span className="bg-[#FF5A0A] text-white text-[10px] sm:text-[11px] font-bold px-2 sm:px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
                <Sparkles size={11} />
                {item.badge}
              </span>
            </div>

            {/* Close button on top right */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              aria-label="Tutup modal"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 backdrop-blur-md text-white/80 hover:text-white hover:bg-black/90 border border-white/10 flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="flex-1 p-5 sm:p-7 overflow-y-auto space-y-6">
            {/* Title & Full Description */}
            <div>
              <h2
                id="modal-portfolio-title"
                className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-snug"
              >
                {item.title}
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mt-2.5 leading-relaxed">
                {item.fullDescription || item.description}
              </p>
            </div>

            {/* Key Info Cards (Target Klien, Waktu) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3.5 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FF5A0A]/10 text-[#FF5A0A] flex items-center justify-center shrink-0 mt-0.5">
                  <User size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                    Cocok Untuk / Target Klien
                  </p>
                  <p className="text-sm font-medium text-white mt-0.5">{item.client}</p>
                </div>
              </div>

              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3.5 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FF5A0A]/10 text-[#FF5A0A] flex items-center justify-center shrink-0 mt-0.5">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                    Estimasi Pengerjaan
                  </p>
                  <p className="text-sm font-medium text-white mt-0.5">{item.duration}</p>
                </div>
              </div>
            </div>

            {/* Features / Highlights */}
            {item.features && item.features.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#FF5A0A] mb-3 flex items-center gap-2">
                  <ShieldCheck size={14} />
                  Fitur & Keunggulan Utama
                </h3>
                <div className="space-y-2">
                  {item.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 bg-white/[0.02] border border-white/5 rounded-xl p-3"
                    >
                      <CheckCircle2 size={16} className="text-[#FF5A0A] shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-200 leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Output / Deliverables */}
            {item.deliverables && item.deliverables.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-3 flex items-center gap-2">
                  <Package size={14} className="text-[#FF5A0A]" />
                  Yang Diberikan (Deliverables)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {item.deliverables.map((deliv, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 text-xs text-gray-200 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A0A]" />
                      {deliv}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack & Tags */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                Tools & Teknologi
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-white/5 border border-white/10 text-gray-300 text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer Actions (Pinned) */}
          <div className="shrink-0 p-4 sm:p-5 bg-[#111318] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-gray-400 text-center sm:text-left hidden sm:block">
              Tertarik project seperti ini? Konsultasikan bersama kami.
            </p>
            <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="order-3 sm:order-none whitespace-nowrap px-4 py-2.5 text-xs font-semibold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all cursor-pointer"
              >
                Tutup
              </button>
              {item.demoUrl ? (
                <a
                  href={item.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="order-2 sm:order-none whitespace-nowrap inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-xl transition-all"
                >
                  <ExternalLink size={14} />
                  Lihat Demo
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Link demo segera tersedia"
                  className="order-2 sm:order-none whitespace-nowrap inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-gray-500 bg-white/5 border border-white/10 rounded-xl cursor-not-allowed"
                >
                  <ExternalLink size={14} />
                  Lihat Demo
                </button>
              )}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="order-1 sm:order-none col-span-2 sm:col-span-1 whitespace-nowrap inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 text-sm sm:text-xs font-bold text-white bg-[#FF5A0A] hover:bg-[#e04e08] rounded-xl shadow-lg shadow-orange-950/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle size={15} />
                Konsultasi via WA
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Image Preview Lightbox Modal */}
      {isFullscreenImage && item.image && (
        <div
          className="fixed inset-0 z-[1000000] flex flex-col items-center justify-center p-3 sm:p-6 bg-black/95 backdrop-blur-xl animate-fade-in"
          onClick={() => setIsFullscreenImage(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Lihat foto penuh ${item.title}`}
        >
          {/* Top Bar Header */}
          <div
            className="w-full max-w-6xl flex items-center justify-between pb-3 px-2 z-10 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 text-white min-w-0 pr-3">
              <span className="font-bold text-sm sm:text-base truncate">{item.title}</span>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FF5A0A]/20 text-[#FF5A0A] border border-[#FF5A0A]/30 shrink-0 hidden sm:inline-block">
                Ukuran Penuh
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={item.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-colors cursor-pointer"
                title="Buka gambar asli di tab baru"
              >
                <ExternalLink size={14} />
                <span className="hidden sm:inline">Tab Baru</span>
              </a>
              <button
                type="button"
                onClick={() => setIsFullscreenImage(false)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 hover:bg-[#FF5A0A] text-white border border-white/15 flex items-center justify-center transition-all duration-200 cursor-pointer"
                aria-label="Tutup preview foto"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Image Container with Scrollable fallback if height is large */}
          <div
            className="relative max-w-6xl max-h-[82vh] sm:max-h-[85vh] flex items-center justify-center overflow-auto rounded-xl sm:rounded-2xl border border-white/10 shadow-2xl bg-[#111318]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-auto h-auto max-w-full max-h-[82vh] sm:max-h-[85vh] object-contain rounded-xl select-none"
            />
          </div>

          {/* Footer instruction caption */}
          <p className="text-gray-400 text-xs mt-3 text-center select-none">
            Klik area luar gambar atau tekan tombol <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-gray-300 font-mono text-[10px]">Esc</kbd> untuk menutup
          </p>
        </div>
      )}
    </>
  );
};

export default PortfolioModal;
