import React from 'react';
import { MessageCircle, Mail, ArrowRight } from 'lucide-react';

// Inline Instagram icon (not available in all lucide-react versions)
const InstagramIcon: React.FC<{ size?: number; className?: string }> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
// Inline TikTok icon (lucide-react tidak menyediakan logo brand)
const TikTokIcon: React.FC<{ size?: number; className?: string }> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
  </svg>
);
import { KreasiqLogo } from './KreasiqLogo';
import { siteConfig } from '../data/config';
import { services } from '../data/services';

const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Cara Order', href: '#cara-order' },
  { label: 'FAQ', href: '#faq' },
];

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Halo Kreasiq!')}`;

  const scrollTo = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111318] text-white">
      {/* Main footer */}
      <div className="container-max section-padding py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <button
              onClick={() => scrollTo('#beranda')}
              className="mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A0A] rounded cursor-pointer"
              aria-label="Kembali ke atas"
            >
              <KreasiqLogo variant="full" theme="dark" height={36} />
            </button>
            <p className="text-[#FF5A0A] font-semibold text-sm mb-3">{siteConfig.tagline}</p>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Digital, Creative & Academic Studio. Solusi lengkap untuk kebutuhan digital, kreatif,
              dan akademik kamu.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/5 hover:bg-[#FF5A0A] border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 cursor-pointer"
                aria-label="WhatsApp Kreasiq"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/5 hover:bg-[#FF5A0A] border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 cursor-pointer"
                aria-label="Instagram Kreasiq"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={siteConfig.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/5 hover:bg-[#FF5A0A] border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 cursor-pointer"
                aria-label="TikTok Kreasiq"
              >
                <TikTokIcon size={16} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="w-9 h-9 bg-white/5 hover:bg-[#FF5A0A] border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 cursor-pointer"
                aria-label="Email Kreasiq"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Navigasi</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-400 hover:text-[#FF5A0A] text-sm transition-colors flex items-center gap-1 group cursor-pointer"
                    aria-label={`Pergi ke ${link.label}`}
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0"
                    />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Layanan</h3>
            <ul className="space-y-2.5">
              {services.slice(0, 8).map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => scrollTo('#layanan')}
                    className="text-gray-400 hover:text-[#FF5A0A] text-sm transition-colors flex items-center gap-1 group text-left cursor-pointer"
                    aria-label={`Lihat layanan ${s.title}`}
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0 shrink-0"
                    />
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Kontak</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                  aria-label="Hubungi Kreasiq via WhatsApp"
                >
                  <div className="w-8 h-8 bg-[#FF5A0A]/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#FF5A0A]/20 transition-colors">
                    <MessageCircle size={14} className="text-[#FF5A0A]" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">WhatsApp</p>
                    <p className="text-white text-sm font-medium group-hover:text-[#FF5A0A] transition-colors">
                      {siteConfig.whatsapp === '6285xxxxxxxxx'
                        ? '[Nomor belum dikonfigurasi]'
                        : `+${siteConfig.whatsapp}`}
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 group"
                  aria-label={`Email Kreasiq: ${siteConfig.email}`}
                >
                  <div className="w-8 h-8 bg-[#FF5A0A]/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#FF5A0A]/20 transition-colors">
                    <Mail size={14} className="text-[#FF5A0A]" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">Email</p>
                    <p className="text-white text-sm font-medium group-hover:text-[#FF5A0A] transition-colors">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                  aria-label={`Instagram Kreasiq: ${siteConfig.instagram}`}
                >
                  <div className="w-8 h-8 bg-[#FF5A0A]/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#FF5A0A]/20 transition-colors">
                    <InstagramIcon size={14} className="text-[#FF5A0A]" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">Instagram</p>
                    <p className="text-white text-sm font-medium group-hover:text-[#FF5A0A] transition-colors">
                      {siteConfig.instagram}
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                  aria-label={`TikTok Kreasiq: ${siteConfig.tiktok}`}
                >
                  <div className="w-8 h-8 bg-[#FF5A0A]/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#FF5A0A]/20 transition-colors">
                    <TikTokIcon size={14} className="text-[#FF5A0A]" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs mb-0.5">TikTok</p>
                    <p className="text-white text-sm font-medium group-hover:text-[#FF5A0A] transition-colors">
                      {siteConfig.tiktok}
                    </p>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}      <div className="border-t border-white/5">
        <div className="container-max section-padding py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            © {currentYear} Kreasiq. All rights reserved.
          </p>
          <div className="flex gap-5">
            <button className="text-gray-500 hover:text-gray-300 text-xs transition-colors cursor-pointer" aria-label="Kebijakan Privasi Kreasiq">
              Kebijakan Privasi
            </button>
            <button className="text-gray-500 hover:text-gray-300 text-xs transition-colors cursor-pointer" aria-label="Syarat dan Ketentuan Kreasiq">
              Syarat &amp; Ketentuan
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
