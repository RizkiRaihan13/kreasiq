import React, { useMemo, useState } from 'react';
import {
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
  ArrowRight,
  ChevronUp,
} from 'lucide-react';
import { portfolioItems, portfolioCategories, type PortfolioCategory, type PortfolioItem } from '../data/portfolio';
import { PortfolioModal } from './PortfolioModal';

import type { LucideIcon } from 'lucide-react';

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

const INITIAL_COUNT = 6;

// Urutkan item bergiliran per kategori (1 Website, 1 Mobile App, 1 UI/UX, ...)
// supaya tab "Semua" menampilkan setiap kategori, bukan hanya kategori pertama.
const interleaveByCategory = (items: PortfolioItem[]): PortfolioItem[] => {
  const groups = portfolioCategories
    .filter((c) => c !== 'Semua')
    .map((c) => items.filter((p) => p.category === c));
  const maxLen = Math.max(0, ...groups.map((g) => g.length));
  const result: PortfolioItem[] = [];
  for (let i = 0; i < maxLen; i++) {
    for (const g of groups) {
      if (g[i]) result.push(g[i]);
    }
  }
  return result;
};

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('Semua');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const allInterleaved = useMemo(() => interleaveByCategory(portfolioItems), []);

  const filtered =
    activeCategory === 'Semua'
      ? allInterleaved
      : portfolioItems.filter((p) => p.category === activeCategory);

  const visibleItems = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);
  const remainingCount = Math.max(0, filtered.length - INITIAL_COUNT);

  const handleCategoryChange = (cat: PortfolioCategory) => {
    setActiveCategory(cat);
    setShowAll(false);
  };

  const handleToggleShowAll = () => {
    if (showAll) {
      // Smoothly scroll back to portofolio header when collapsing
      const el = document.getElementById('portofolio');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setShowAll((prev) => !prev);
  };

  return (
    <section id="portofolio" className="bg-[#111318] section-padding py-20 relative overflow-hidden">
      {/* Decorative orange glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF5A0A]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#FF5A0A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-max relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FF5A0A] mb-3 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#FF5A0A] inline-block" />
              Portofolio
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Hasil Karya <span className="text-[#FF5A0A]">Kami</span>
            </h2>
            <p className="text-gray-400 mt-3 text-base leading-relaxed">
              Beberapa contoh project yang pernah kami kerjakan. Klik salah satu untuk melihat detail lengkap.
            </p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter portofolio">
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#FF5A0A] text-white shadow-lg shadow-orange-900/30'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => {
            const Icon = iconMap[item.icon] || Globe;
            const isRevealed = idx >= INITIAL_COUNT;

            return (
              <div
                key={item.id}
                className={`portfolio-card group relative bg-[#1c1f27] rounded-2xl overflow-hidden border border-white/5 hover:border-[#FF5A0A]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-950/50 flex flex-col justify-between ${
                  isRevealed ? 'animate-card-reveal' : ''
                }`}
                style={
                  isRevealed
                    ? { animationDelay: `${(idx - INITIAL_COUNT) * 100}ms` }
                    : undefined
                }
              >
                {/* Thumbnail */}
                <div
                  className="relative h-44 flex items-center justify-center overflow-hidden cursor-pointer"
                  style={{ background: item.gradient }}
                  onClick={() => setSelectedItem(item)}
                >
                  {/* Grid overlay */}
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                    }}
                  />
                  {item.image ? (
                    <img
                      src={item.thumb ?? item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <Icon size={48} style={{ color: item.accentColor }} className="opacity-30 group-hover:scale-110 transition-transform duration-300" />
                  )}
                  
                  {/* Hover overlay */}
                  <div className="portfolio-overlay absolute inset-0 bg-[#FF5A0A]/80 opacity-0 transition-opacity duration-300 flex flex-col items-center justify-center gap-1.5 cursor-pointer">
                    <ExternalLink size={24} className="text-white" />
                    <span className="text-white text-xs font-bold tracking-wide">Buka Detail</span>
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold px-2.5 py-1 rounded-full pointer-events-none">
                    {item.category}
                  </div>
                  {/* Demo badge */}
                  <div className="absolute top-3 right-3 bg-[#FF5A0A]/90 text-white text-[9px] font-bold px-2 py-1 rounded-full uppercase tracking-wide pointer-events-none">
                    {item.badge}
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      onClick={() => setSelectedItem(item)}
                      className="text-white font-bold text-base mb-1.5 group-hover:text-[#FF5A0A] transition-colors cursor-pointer"
                    >
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{item.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-white/5 border border-white/10 text-gray-300 text-[10px] font-medium px-2 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5A0A] hover:text-orange-400 group/link pt-2 transition-colors cursor-pointer"
                      onClick={() => setSelectedItem(item)}
                      aria-label={`Lihat detail portofolio ${item.title}`}
                    >
                      Lihat Detail
                      <ArrowRight size={13} className="transition-transform group-hover/link:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Button to toggle all / show initial 6 */}
        {filtered.length > INITIAL_COUNT && (
          <div className="text-center mt-12">
            <button
              onClick={handleToggleShowAll}
              className="group inline-flex items-center gap-2.5 border border-[#FF5A0A] bg-[#FF5A0A]/5 hover:bg-[#FF5A0A] text-[#FF5A0A] hover:text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 text-sm cursor-pointer shadow-lg shadow-orange-950/20 hover:shadow-orange-500/25 hover:scale-[1.02] active:scale-[0.98]"
              aria-label={showAll ? "Tampilkan lebih sedikit portofolio" : `Lihat semua portofolio (+${remainingCount})`}
            >
              {showAll ? (
                <>
                  <span>Tampilkan Lebih Sedikit</span>
                  <ChevronUp size={16} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                </>
              ) : (
                <>
                  <span>Lihat Semua Portofolio</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#FF5A0A]/20 group-hover:bg-white/20 text-[#FF5A0A] group-hover:text-white text-xs font-bold border border-[#FF5A0A]/30 group-hover:border-white/30 transition-colors">
                    +{remainingCount}
                  </span>
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Portfolio Detail Modal */}
      <PortfolioModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
};

export default PortfolioSection;
