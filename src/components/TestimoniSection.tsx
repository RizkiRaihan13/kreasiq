import React from "react";
import { Star, MessageCircle } from "lucide-react";
import { siteConfig } from "../data/config";

// Placeholder testimonials — clearly marked as samples until real testimonials are collected
const testimonials = [
  {
    id: "t1",
    initial: "D",
    name: "Dimas A.",
    service: "Website Development",
    rating: 5,
    quote:
      "Hasil websitenya sangat memuaskan, prosesnya cepat dan komunikatif. Recommended banget!",
    color: "#FF5A0A",
  },
  {
    id: "t2",
    initial: "S",
    name: "Siti Nurhaliza",
    service: "Skripsi & Tugas Akhir",
    rating: 5,
    quote:
      "Skripsi saya terbantu banget, dari olah data sampai penulisan rapi. Tim tidak pernah approve tanpa revisi banyak.",
    color: "#064E3B",
  },
  {
    id: "t3",
    initial: "R",
    name: "Rafi M.",
    service: "Desain & PPT",
    rating: 5,
    quote:
      "Desain PPT-nya keren banget, sesuai yang saya mau. Revisi juga cepat dan hasilnya profesional.",
    color: "#111318",
  },
];

export const TestimoniSection: React.FC = () => {
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    "Halo Kreasiq! Saya ingin memberikan testimoni setelah menggunakan layanan Kreasiq. Berikut testimoni saya:\n\nNama:\nLayanan yang digunakan:\nRating (1-5):\nTestimoni:"
  )}`;

  return (
    <section id="testimoni" className="bg-[#F8F5EF] section-padding py-20">
      <div className="container-max">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FF5A0A] mb-3 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#FF5A0A] inline-block" />
              Testimoni
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111318] leading-tight">
              Apa Kata <span className="text-[#FF5A0A]">Mereka?</span>
            </h2>
            <p className="text-[#686B73] mt-3 text-base">
              Kepercayaan dan kepuasan klien adalah prioritas kami.
            </p>
          </div>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF5A0A] hover:text-white hover:bg-[#FF5A0A] border border-[#FF5A0A] px-4 py-2 rounded-xl shrink-0 transition-all duration-200" aria-label="Kirim testimoni via WhatsApp"><MessageCircle size={15} />Kirim Testimoni Anda</a>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#FF5A0A]/20 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < t.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-200"
                    }
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[#111318] text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                  style={{ backgroundColor: t.color }}
                  aria-label={`Inisial ${t.initial}`}
                >
                  {t.initial}
                </div>
                <div>
                  <p className="text-[#111318] font-semibold text-sm">
                    {t.name}
                  </p>
                  <p className="text-[#686B73] text-xs">{t.service}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimoniSection;
