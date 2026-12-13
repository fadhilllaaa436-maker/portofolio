import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { buildMailtoUrl, buildWhatsAppUrl, copyTextToClipboard } from '../utils/contact';

export function Hero() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [imageError, setImageError] = useState(false);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2500);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(PROFILE.phoneDisplay);
  const mailtoUrl = buildMailtoUrl(PROFILE.email);

  return (
    <section
      id="home"
      className="relative min-h-[88vh] pt-28 pb-16 lg:pt-32 lg:pb-24 flex items-center overflow-hidden bg-white dark:bg-slate-950 transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 sm:-right-12 lg:right-0 top-1/2 -translate-y-1/2 w-[550px] sm:w-[700px] lg:w-[860px] h-[550px] sm:h-[700px] lg:h-[860px] rounded-full bg-gradient-to-br from-sky-50/70 via-slate-50/40 to-transparent dark:from-sky-950/30 dark:via-slate-900/20 dark:to-transparent -z-0 blur-3xl opacity-80"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 lg:space-y-8">
            <div className="space-y-3">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-slate-500 dark:text-slate-400 block">
                Halo, Nama Saya
              </span>
              <div className="w-12 h-[2px] bg-sky-600 dark:bg-sky-400 rounded-full" />
            </div>

            <div className="space-y-4">
              <h1 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08] text-balance">
                {PROFILE.name}
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl font-medium text-slate-700 dark:text-slate-300 max-w-xl leading-relaxed">
                “{PROFILE.tagline}”
              </p>
            </div>

            <div className="pt-1 space-y-3.5">
              <div className="flex flex-wrap items-center gap-3 group">
                <div className="w-9 h-9 flex items-center justify-center border border-sky-500/70 dark:border-sky-400/60 text-sky-600 dark:text-sky-400 rounded-lg bg-sky-50/70 dark:bg-sky-950/60 shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <a
                  href={mailtoUrl}
                  title="Kirim email lewat aplikasi email"
                  className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy('email', PROFILE.email)}
                  aria-label="Salin alamat email"
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100 dark:bg-slate-800/80 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-700 dark:text-emerald-400">Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 group">
                <div className="w-9 h-9 flex items-center justify-center border border-emerald-500/70 dark:border-emerald-400/60 text-emerald-600 dark:text-emerald-400 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/50 shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-sm font-semibold text-slate-800 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors tabular-nums"
                >
                  {PROFILE.phoneDisplay}
                </a>
                <span className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  · WhatsApp
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopy('phone', PROFILE.phoneDisplay)}
                  aria-label="Salin nomor WhatsApp"
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-slate-100 dark:bg-slate-800/80 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-700 dark:text-emerald-400">Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#experience"
                className="px-6 py-3 text-sm font-semibold text-white bg-slate-900 dark:bg-sky-500 dark:text-slate-950 hover:bg-sky-600 dark:hover:bg-sky-400 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <span>Lihat Pengalaman</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3 text-sm font-semibold text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <span>Hubungi Saya</span>
                <ArrowUpRight
                  className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end items-center relative">
            <div className="relative group">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full border border-sky-200/70 dark:border-sky-800/60 -z-10"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-full border border-slate-200/50 dark:border-slate-800/40 -z-10"
              />

              <div className="w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px] rounded-full overflow-hidden bg-sky-700 shadow-2xl shadow-sky-950/20 dark:shadow-black/50 relative border-4 border-white dark:border-slate-800">
                {imageError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-sky-600 to-slate-900 text-white p-6 text-center">
                    <span className="font-editorial text-5xl font-bold tracking-tight">
                      {PROFILE.brandMark}
                    </span>
                    <span className="text-sm mt-2 text-sky-100">{PROFILE.name}</span>
                  </div>
                ) : (
                  <img
                    src={PROFILE.portraitUrl}
                    alt={PROFILE.portraitAlt}
                    loading="eager"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-[center_18%] select-none transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>

              <div className="absolute -bottom-3 -left-2 sm:bottom-4 sm:-left-6 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg max-w-[260px]">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-tight block">
                  {PROFILE.role}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  Universitas Komputama
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
