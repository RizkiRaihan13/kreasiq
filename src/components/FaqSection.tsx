import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqItems } from '../data/faq';
import { siteConfig } from '../data/config';
import { Mascot } from './Mascot';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white section-padding py-20">
      <div className="container-max">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20">
          {/* Left */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FF5A0A] mb-3 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#FF5A0A] inline-block" />
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111318] leading-tight mb-4">
              Pertanyaan yang{' '}
              <span className="text-[#FF5A0A]">Sering Ditanyakan</span>
            </h2>
            <p className="text-[#686B73] text-base leading-relaxed">
              Tidak menemukan jawaban yang kamu cari? Hubungi kami langsung melalui WhatsApp.
            </p>
            <div className="relative mt-32 p-4 bg-[#F8F5EF] rounded-xl border border-orange-100">
              <div className="absolute right-2 bottom-full -mb-2 w-[114px]">
                <Mascot
                  pose={openId ? 'idea' : 'think'}
                  className="w-full"
                  bubblePosition="left"
                  showBubbleDefault
                  messages={
                    openId
                      ? [
                          'Semoga terjawab ya! ✨',
                          'Masih penasaran? Chat WA di bawah 👇',
                          'Kiq siap bantu kapan aja 😸',
                        ]
                      : [
                          'Ada yang bikin bingung? 🤔',
                          'Coba buka pertanyaannya di samping!',
                          'Atau langsung tanya via WA 👇',
                        ]
                  }
                />
              </div>
              <p className="text-[#111318] text-sm font-semibold mb-1">Ada pertanyaan lain?</p>
              <p className="text-[#686B73] text-xs mb-3">Kami siap membantu kamu.</p>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent('Halo Kreasiq, saya ada pertanyaan.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-semibold text-[#FF5A0A] hover:text-[#e04e09] cursor-pointer"
                aria-label="Hubungi Kreasiq via WhatsApp untuk pertanyaan lain"
              >
                Hubungi via WhatsApp →
              </a>
            </div>
          </div>

          {/* Accordion */}
          <div className="space-y-3" role="list" aria-label="Daftar pertanyaan yang sering ditanyakan">
            {faqItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`border rounded-xl overflow-hidden transition-all duration-200 ${
                    isOpen
                      ? 'border-[#FF5A0A]/40 shadow-md shadow-orange-50'
                      : 'border-gray-100 hover:border-gray-200'
                  }`}
                  role="listitem"
                >
                  <button
                    onClick={() => toggle(item.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-white hover:bg-[#F8F5EF]/50 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    id={`faq-question-${item.id}`}
                  >
                    <span className="text-[#111318] font-semibold text-sm sm:text-base pr-2">
                      {item.question}
                    </span>
                    <span
                      className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#FF5A0A] text-white'
                          : 'bg-gray-100 text-[#686B73]'
                      }`}
                    >
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-question-${item.id}`}
                    className={`faq-content ${isOpen ? 'open' : ''}`}
                  >
                    <div className="px-5 pb-4 pt-1 bg-white">
                      <p className="text-[#686B73] text-sm leading-relaxed">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
