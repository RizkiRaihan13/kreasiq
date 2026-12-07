import React from "react";
import {
  Globe,
  Smartphone,
  Layers,
  BookOpen,
  FileText,
  ClipboardList,
  Palette,
  Monitor,
  Sparkles,
} from "lucide-react";
import { services } from "../data/services";

import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  Layers,
  BookOpen,
  FileText,
  ClipboardList,
  Palette,
  Monitor,
  Sparkles,
};

export const ServicesSection: React.FC = () => {

  return (
    <section id="layanan" className="bg-white px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-20">
      <div className="container-max">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FF5A0A] mb-2 sm:mb-3 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#FF5A0A] inline-block" />
              Layanan Kami
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111318] leading-tight">
              Solusi Lengkap untuk{" "}
              <span className="text-[#FF5A0A]">Kebutuhan Kamu</span>
            </h2>
            <p className="text-[#686B73] mt-2 sm:mt-3 text-sm sm:text-base leading-relaxed">
              Berbagai layanan profesional dengan hasil berkualitas dan sesuai
              kebutuhan.
            </p>
          </div>
        </div>

        {/* Grid: 2 columns on mobile, 3 columns on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <div
                key={service.id}
                className="group bg-white border border-gray-100 rounded-xl sm:rounded-2xl p-3.5 sm:p-6 hover:border-[#FF5A0A]/30 hover:shadow-xl hover:shadow-orange-50 transition-all duration-300 hover:-translate-y-1 cursor-default flex flex-col justify-between"
              >
                <div>
                  {/* Icon */}
                  <div
                    className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${service.color}12` }}
                  >
                    <Icon
                      size={18}
                      className="transition-colors duration-300 sm:w-5 sm:h-5"
                      style={{ color: service.color }}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xs sm:text-base font-bold text-[#111318] mb-1 sm:mb-2 group-hover:text-[#FF5A0A] transition-colors leading-snug">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#686B73] text-[11px] sm:text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
