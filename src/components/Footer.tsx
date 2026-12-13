import { ArrowUp, Instagram, Mail, Phone } from 'lucide-react';
import { FOOTER_LINKS, PROFILE } from '../data/portfolio';
import { buildInstagramUrl, buildMailtoUrl, buildWhatsAppUrl } from '../utils/contact';
import { ThemeToggle, type ThemeMode } from './ThemeToggle';

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white border-t border-slate-800 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-8 border-b border-slate-800">
          <div className="space-y-1 text-center lg:text-left">
            <span className="font-editorial text-xl font-bold text-white tracking-tight block">
              {PROFILE.name}
            </span>
            <p className="text-xs text-slate-400 italic">“{PROFILE.motto}”</p>
          </div>

          <nav
            aria-label="Navigasi Footer"
            className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-300"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} variant="inline" />

            <a
              href={buildMailtoUrl(PROFILE.email)}
              aria-label="Email Fadhila"
              className="p-2.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={buildWhatsAppUrl(PROFILE.phoneDisplay)}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="WhatsApp Fadhila"
              className="p-2.5 rounded-lg bg-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={buildInstagramUrl(PROFILE.instagramHandle)}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Instagram ${PROFILE.instagramHandle}`}
              className="p-2.5 rounded-lg bg-slate-800 text-slate-300 hover:text-pink-400 hover:bg-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
              title="Kembali ke atas"
              className="p-2.5 rounded-lg bg-sky-500 text-slate-950 hover:bg-sky-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 {PROFILE.name}. Hak cipta dilindungi.</p>
          <p>
            Sistem Informasi Kesehatan · {PROFILE.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
