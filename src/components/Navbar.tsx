import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, ArrowUpRight, ChevronRight, Sparkles } from 'lucide-react';
import { KreasiqLogo } from './KreasiqLogo';
import { siteConfig } from '../data/config';

const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Cara Order', href: '#cara-order' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Active section tracking with offset
      const sections = navLinks.map((l) => l.href.replace('#', ''));
      const scrollPos = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const waMessage = encodeURIComponent(
    'Halo Kreasiq, saya ingin konsultasi mengenai layanan digital & kreatif yang tersedia.'
  );
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${waMessage}`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-3 sm:px-6 lg:px-8 pt-3 pb-2">
      <div
        className={`mx-auto max-w-7xl transition-all duration-300 rounded-2xl ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl border border-white/80 shadow-[0_12px_36px_-6px_rgba(17,19,24,0.09),0_1px_3px_rgba(0,0,0,0.04)] py-2 sm:py-2.5 px-4 sm:px-6'
            : 'bg-white/70 backdrop-blur-lg border border-gray-100/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] py-3 px-4 sm:px-6'
        }`}
      >
        <nav className="flex items-center justify-between">
          {/* Left: Brand Logo & Status Indicator */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('#beranda')}
              className="group flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A] rounded-lg transition-transform cursor-pointer"
              aria-label="Kreasiq — Ke beranda"
            >
              <KreasiqLogo variant="full" height={36} />
            </button>

            {/* Live status badge (Desktop only) */}
            <div className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/60 text-[11px] font-semibold text-emerald-700 select-none">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Online • Siap Bantu</span>
            </div>
          </div>

          {/* Center: Desktop Nav Pills */}
          <div className="hidden lg:flex items-center">
            <ul className="flex items-center gap-1 bg-[#111318]/[0.03] p-1 rounded-full border border-black/[0.04]">
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <li key={link.href}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#FF5A0A] font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.06)]'
                          : 'text-[#111318]/80 hover:text-[#111318] hover:bg-white/60'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: CTA & Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Desktop WhatsApp CTA Button */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-[#FF5A0A] to-[#ff732e] hover:from-[#e04e09] hover:to-[#FF5A0A] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-200 shadow-[0_4px_16px_rgba(255,90,10,0.28)] hover:shadow-[0_6px_22px_rgba(255,90,10,0.42)] hover:-translate-y-0.5 active:translate-y-0"
              aria-label="Konsultasi via WhatsApp"
            >
              <MessageCircle size={16} className="text-white" />
              <span>Konsultasi Gratis</span>
              <ArrowUpRight size={14} className="opacity-80" />
            </a>

            {/* Mobile quick WhatsApp icon button */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden p-2 rounded-xl bg-orange-50 text-[#FF5A0A] hover:bg-orange-100 transition-colors"
              aria-label="Chat WhatsApp"
            >
              <MessageCircle size={20} />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-xl text-[#111318] hover:bg-gray-100/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A] cursor-pointer"
              aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Floating Dropdown Card */}
      <div
        className={`lg:hidden fixed left-3 right-3 top-[72px] z-50 transition-all duration-300 ease-out origin-top ${
          isOpen
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 -translate-y-3 pointer-events-none'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-gray-100/90 p-5 overflow-hidden">
          {/* Header info in mobile menu */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-gray-700">Studio Buka • Respon Cepat</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-[#FF5A0A] bg-orange-50 px-2 py-0.5 rounded-full">
              <Sparkles size={10} /> Kreasiq
            </span>
          </div>

          {/* Navigation Links */}
          <ul className="flex flex-col gap-1.5 mb-4">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-orange-50 text-[#FF5A0A] font-semibold'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-[#111318]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight
                      size={15}
                      className={isActive ? 'text-[#FF5A0A]' : 'text-gray-400'}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Action Button */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#FF5A0A] to-[#ff732e] text-white text-sm font-semibold px-4 py-3 rounded-xl shadow-[0_4px_16px_rgba(255,90,10,0.3)] active:scale-[0.99] transition-transform"
            onClick={() => setIsOpen(false)}
          >
            <MessageCircle size={18} />
            <span>Chat WhatsApp (Konsultasi Gratis)</span>
          </a>

          {/* Mobile contact info footer */}
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <span>WA: +{siteConfig.whatsapp}</span>
            <span>{siteConfig.email}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
