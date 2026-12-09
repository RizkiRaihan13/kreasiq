import React, { useState } from 'react';
import { MessageCircle, ArrowRight, CheckCircle, X, Mail, Loader2 } from 'lucide-react';
import { siteConfig } from '../data/config';
import { services } from '../data/services';

interface FormData {
  nama: string;
  whatsapp: string;
  layanan: string;
  kebutuhan: string;
  target: string;
}

const initialForm: FormData = {
  nama: '',
  whatsapp: '',
  layanan: '',
  kebutuhan: '',
  target: '',
};

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => (
  <div
    className="toast-enter fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl max-w-sm"
    style={{
      backgroundColor: type === 'success' ? '#064E3B' : '#dc2626',
      color: 'white',
    }}
    role="alert"
    aria-live="polite"
  >
    {type === 'success' ? (
      <CheckCircle size={20} className="shrink-0" />
    ) : (
      <X size={20} className="shrink-0" />
    )}
    <p className="text-sm font-medium flex-1">{message}</p>
    <button
      onClick={onClose}
      className="shrink-0 opacity-70 hover:opacity-100"
      aria-label="Tutup notifikasi"
    >
      <X size={16} />
    </button>
  </div>
);

export const CtaSection: React.FC = () => {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isSending, setIsSending] = useState(false);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.nama.trim()) newErrors.nama = 'Nama wajib diisi.';
    if (!form.whatsapp.trim()) {
      newErrors.whatsapp = 'Nomor WhatsApp wajib diisi.';
    } else if (!/^[0-9+\s-]{8,15}$/.test(form.whatsapp.trim())) {
      newErrors.whatsapp = 'Format nomor tidak valid.';
    }
    if (!form.layanan) newErrors.layanan = 'Pilih layanan terlebih dahulu.';
    if (!form.kebutuhan.trim() || form.kebutuhan.trim().length < 20) {
      newErrors.kebutuhan = 'Deskripsikan kebutuhanmu minimal 20 karakter.';
    }
    if (!form.target) newErrors.target = 'Pilih target waktu pengerjaan.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    if (!validate()) {
      showToast('Mohon lengkapi semua kolom yang diperlukan.', 'error');
      return;
    }

    setIsSending(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000); // batas tunggu 20 detik
    try {
      const subject = `Konsultasi Baru dari ${form.nama} - ${form.layanan}`;
      const fields = {
        Nama: form.nama,
        'Nomor WhatsApp': form.whatsapp,
        Layanan: form.layanan,
        'Target Pengerjaan': form.target,
        'Deskripsi Kebutuhan': form.kebutuhan,
      };

      // Web3Forms (cepat, 1-3 detik). Fallback ke FormSubmit bila access key belum diisi.
      const useWeb3 = Boolean(siteConfig.web3formsKey);
      const res = await fetch(
        useWeb3
          ? 'https://api.web3forms.com/submit'
          : `https://formsubmit.co/ajax/${siteConfig.email}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          signal: controller.signal,
          body: JSON.stringify(
            useWeb3
              ? {
                  access_key: siteConfig.web3formsKey,
                  subject,
                  from_name: 'Website Kreasiq',
                  botcheck: '', // honeypot anti-spam
                  ...fields,
                }
              : { _subject: subject, _template: 'table', _captcha: 'false', _honey: '', ...fields }
          ),
        }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Gagal mengirim');
      }
      showToast('Terkirim! Kami akan menghubungi kamu lewat WhatsApp secepatnya.', 'success');
      setForm(initialForm);
      setErrors({});
    } catch {
      showToast(
        `Gagal mengirim form. Coba lagi atau hubungi kami di ${siteConfig.email}.`,
        'error'
      );
    } finally {
      clearTimeout(timeout);
      setIsSending(false);
    }
  };
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const waDirectUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    'Halo Kreasiq! Saya ingin konsultasi gratis mengenai layanan yang tersedia.'
  )}`;

  return (
    <>
      {/* CTA Banner */}
      <section className="bg-[#111318] section-padding py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-1/3 h-full bg-[#FF5A0A]/3 pointer-events-none" />
        <div className="absolute top-1/2 right-0 w-96 h-96 -translate-y-1/2 bg-[#FF5A0A]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-6 right-12 w-24 h-24 border border-[#FF5A0A]/20 rounded-full pointer-events-none" />
        <div className="absolute bottom-8 left-8 w-16 h-16 border border-[#FF5A0A]/15 rounded-full pointer-events-none" />
        <div className="absolute top-12 left-1/3 w-3 h-3 bg-[#FF5A0A]/40 rounded-full pointer-events-none" />
        <div className="absolute bottom-16 right-1/3 w-2 h-2 bg-[#FF5A0A]/30 rounded-full pointer-events-none" />

        <div className="container-max relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#FF5A0A] mb-4 flex items-center justify-center gap-2">
              <span className="w-6 h-0.5 bg-[#FF5A0A] inline-block" />
              Mulai Sekarang
              <span className="w-6 h-0.5 bg-[#FF5A0A] inline-block" />
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              Siap Wujudkan{' '}
              <span className="text-[#FF5A0A]">Ide Kamu?</span>
            </h2>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
              Konsultasikan kebutuhanmu sekarang. Kami siap membantu menemukan solusi digital dan
              kreatif yang sesuai dengan kebutuhanmu.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href={waDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#FF5A0A] hover:bg-[#e04e09] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-2xl hover:shadow-orange-900/40 hover:-translate-y-0.5 text-base"
              aria-label="Konsultasi gratis via WhatsApp"
            >
              <MessageCircle size={20} />
              Konsultasi Gratis via WhatsApp
            </a>
            <button
              onClick={() => document.getElementById('layanan')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center justify-center gap-2 border-2 border-white/20 text-white hover:border-[#FF5A0A] hover:text-[#FF5A0A] font-semibold px-8 py-4 rounded-xl transition-all duration-200 text-base"
              aria-label="Lihat layanan Kreasiq"
            >
              Lihat Layanan
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 max-w-2xl mx-auto mb-12">
            <div className="flex-1 h-px bg-white/10" />
            <p className="text-white/40 text-sm font-medium">atau isi form konsultasi</p>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Consultation form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 max-w-2xl mx-auto"
            noValidate
            aria-label="Form konsultasi Kreasiq"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              {/* Nama */}
              <div>
                <label htmlFor="nama" className="block text-sm font-semibold text-gray-300 mb-1.5">
                  Nama <span className="text-[#FF5A0A]">*</span>
                </label>
                <input
                  id="nama"
                  name="nama"
                  type="text"
                  value={form.nama}
                  onChange={handleChange}
                  placeholder="Nama lengkap kamu"
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5A0A] transition-colors ${
                    errors.nama ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                  }`}
                  aria-required="true"
                  aria-describedby={errors.nama ? 'nama-error' : undefined}
                />
                {errors.nama && (
                  <p id="nama-error" className="mt-1 text-red-400 text-xs" role="alert">
                    {errors.nama}
                  </p>
                )}
              </div>

              {/* WhatsApp */}
              <div>
                <label htmlFor="whatsapp" className="block text-sm font-semibold text-gray-300 mb-1.5">
                  Nomor WhatsApp <span className="text-[#FF5A0A]">*</span>
                </label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  type="tel"
                  value={form.whatsapp}
                  onChange={handleChange}
                  placeholder="08xxxxxxxxxx"
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5A0A] transition-colors ${
                    errors.whatsapp ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                  }`}
                  aria-required="true"
                  aria-describedby={errors.whatsapp ? 'wa-error' : undefined}
                />
                {errors.whatsapp && (
                  <p id="wa-error" className="mt-1 text-red-400 text-xs" role="alert">
                    {errors.whatsapp}
                  </p>
                )}
              </div>

              {/* Layanan */}
              <div>
                <label htmlFor="layanan" className="block text-sm font-semibold text-gray-300 mb-1.5">
                  Pilih Layanan <span className="text-[#FF5A0A]">*</span>
                </label>
                <select
                  id="layanan"
                  name="layanan"
                  value={form.layanan}
                  onChange={handleChange}
                  className={`w-full bg-[#1f2937] border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5A0A] transition-colors ${
                    errors.layanan ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                  }`}
                  aria-required="true"
                  aria-describedby={errors.layanan ? 'layanan-error' : undefined}
                >
                  <option value="" disabled className="text-gray-500 bg-[#1f2937]">
                    Pilih layanan...
                  </option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title} className="bg-[#1f2937]">
                      {s.title}
                    </option>
                  ))}
                </select>
                {errors.layanan && (
                  <p id="layanan-error" className="mt-1 text-red-400 text-xs" role="alert">
                    {errors.layanan}
                  </p>
                )}
              </div>

              {/* Target */}
              <div>
                <label htmlFor="target" className="block text-sm font-semibold text-gray-300 mb-1.5">
                  Target Pengerjaan <span className="text-[#FF5A0A]">*</span>
                </label>
                <select
                  id="target"
                  name="target"
                  value={form.target}
                  onChange={handleChange}
                  className={`w-full bg-[#1f2937] border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5A0A] transition-colors ${
                    errors.target ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                  }`}
                  aria-required="true"
                  aria-describedby={errors.target ? 'target-error' : undefined}
                >
                  <option value="" disabled className="text-gray-500 bg-[#1f2937]">
                    Pilih estimasi waktu...
                  </option>
                  {['Kurang dari 1 minggu', '1–2 minggu', '2–4 minggu', '1–2 bulan', 'Lebih dari 2 bulan', 'Fleksibel'].map(
                    (t) => (
                      <option key={t} value={t} className="bg-[#1f2937]">
                        {t}
                      </option>
                    )
                  )}
                </select>
                {errors.target && (
                  <p id="target-error" className="mt-1 text-red-400 text-xs" role="alert">
                    {errors.target}
                  </p>
                )}
              </div>

              {/* Kebutuhan */}
              <div className="sm:col-span-2">
                <label htmlFor="kebutuhan" className="block text-sm font-semibold text-gray-300 mb-1.5">
                  Deskripsi Kebutuhan <span className="text-[#FF5A0A]">*</span>
                </label>
                <textarea
                  id="kebutuhan"
                  name="kebutuhan"
                  value={form.kebutuhan}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Ceritakan kebutuhanmu secara singkat: referensi, fitur yang diinginkan, target audience, dll."
                  className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5A0A] resize-none transition-colors ${
                    errors.kebutuhan ? 'border-red-500' : 'border-white/10 hover:border-white/20'
                  }`}
                  aria-required="true"
                  aria-describedby={errors.kebutuhan ? 'kebutuhan-error' : undefined}
                />
                {errors.kebutuhan && (
                  <p id="kebutuhan-error" className="mt-1 text-red-400 text-xs" role="alert">
                    {errors.kebutuhan}
                  </p>
                )}
                <p className="mt-1 text-gray-500 text-xs">{form.kebutuhan.length} / min. 20 karakter</p>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full mt-6 flex items-center justify-center gap-2 bg-[#FF5A0A] hover:bg-[#e04e09] disabled:opacity-70 disabled:hover:translate-y-0 text-white font-semibold py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-orange-900/40 hover:-translate-y-0.5 text-sm"
              aria-label="Kirim form konsultasi ke email Kreasiq"
            >
              {isSending ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Mengirim...
                </>
              ) : (
                <>
                  <Mail size={18} />
                  Kirim Konsultasi
                  <ArrowRight size={16} />
                </>
              )}
            </button>
            <p className="text-center text-gray-500 text-xs mt-3">
              Pesan kamu akan dikirim ke email tim Kreasiq, lalu kami hubungi lewat WhatsApp.
            </p>
          </form>
        </div>
      </section>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
};

export default CtaSection;
