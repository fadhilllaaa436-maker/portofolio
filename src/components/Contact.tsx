import { useState } from 'react';
import { Check, Copy, ExternalLink, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  buildGmailUrl,
  buildInstagramUrl,
  buildMailtoUrl,
  buildMapsUrl,
  buildWhatsAppUrl,
  copyTextToClipboard,
} from '../utils/contact';

export function Contact() {
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | 'instagram' | null>(null);

  const handleCopy = async (key: 'email' | 'phone' | 'instagram', value: string) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2500);
    }
  };

  const mailtoUrl = buildMailtoUrl(PROFILE.email);
  const gmailUrl = buildGmailUrl(PROFILE.email);
  const whatsappUrl = buildWhatsAppUrl(PROFILE.phoneDisplay);
  const instagramUrl = buildInstagramUrl(PROFILE.instagramHandle);
  const mapsUrl = buildMapsUrl(PROFILE.location);

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.16em] text-sky-600 dark:text-sky-400 block">
              06. Informasi Kontak
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Mari Terhubung &amp; Berkolaborasi
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
            Terbuka untuk diskusi seputar sistem informasi kesehatan, peluang magang, proyek
            kolaboratif, maupun konsultasi akademik melalui jalur kontak langsung berikut.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-sky-300 dark:hover:border-sky-600 transition-colors">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-11 h-11 flex items-center justify-center border border-sky-500/70 dark:border-sky-400/60 text-sky-600 dark:text-sky-400 rounded-xl bg-sky-50 dark:bg-sky-950/60 shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                  Email
                </span>
                <a
                  href={mailtoUrl}
                  className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 transition-colors truncate block"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900/70 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <span>Buka Gmail</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => void handleCopy('email', PROFILE.email)}
                aria-label="Salin alamat email Fadhila"
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                {copiedKey === 'email' ? (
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

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-600 transition-colors">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-11 h-11 flex items-center justify-center border border-emerald-500/70 dark:border-emerald-400/60 text-emerald-600 dark:text-emerald-400 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                  Telepon / WhatsApp
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors tabular-nums truncate block"
                >
                  {PROFILE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/70 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <span>Chat WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => void handleCopy('phone', PROFILE.phoneDisplay)}
                aria-label="Salin nomor WhatsApp Fadhila"
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                {copiedKey === 'phone' ? (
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

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-pink-300 dark:hover:border-pink-600 transition-colors">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-11 h-11 flex items-center justify-center border border-pink-500/70 dark:border-pink-400/60 text-pink-600 dark:text-pink-400 rounded-xl bg-pink-50 dark:bg-pink-950/60 shrink-0">
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                  Instagram
                </span>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-pink-600 dark:hover:text-pink-400 transition-colors truncate block"
                >
                  {PROFILE.instagramHandle}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-pink-700 dark:text-pink-300 bg-pink-50 dark:bg-pink-950/60 hover:bg-pink-100 dark:hover:bg-pink-900/70 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
              >
                <span>Kunjungi Profil</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => void handleCopy('instagram', PROFILE.instagramHandle)}
                aria-label="Salin username Instagram Fadhila"
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                {copiedKey === 'instagram' ? (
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

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-11 h-11 flex items-center justify-center border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl bg-slate-100 dark:bg-slate-900 shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                  Lokasi Domisili
                </span>
                <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate block">
                  {PROFILE.location}
                </span>
              </div>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <span>Lihat Peta</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
