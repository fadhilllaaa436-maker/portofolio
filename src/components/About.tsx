import { ArrowRight, Briefcase, GraduationCap, HeartPulse, Quote } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const HIGHLIGHT_ICONS = [GraduationCap, Briefcase, HeartPulse];

export function About() {
  return (
    <section
      id="about"
      className="py-24 sm:py-28 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.16em] text-sky-600 dark:text-sky-400 block">
              02. Tentang Saya
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Menjembatani Farmasi &amp; Teknologi Informasi
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 block">
                Biografi Singkat
              </span>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                {PROFILE.bio}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {PROFILE.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx] ?? GraduationCap;
                return (
                  <div key={item.label} className="flex items-start gap-3">
                    <Icon
                      className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 block">
                        {item.label}
                      </span>
                      <span className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 block">
                        {item.value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 dark:bg-gradient-to-br dark:from-slate-800 dark:to-sky-950/90 border border-slate-800 dark:border-sky-900/60 text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-sky-500/15 blur-2xl pointer-events-none"
            />

            <div>
              <Quote className="w-9 h-9 text-sky-400/50 mb-6" aria-hidden="true" />
              <span className="text-xs tracking-widest text-sky-400 font-semibold block mb-3">
                Motto Hidup
              </span>
              <blockquote className="font-editorial text-2xl sm:text-3xl font-bold text-white tracking-wide leading-snug italic">
                “{PROFILE.motto}”
              </blockquote>
            </div>

            <div className="pt-8 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-300">
                {PROFILE.name} · {PROFILE.role}
              </span>
              <a
                href="#education"
                className="text-xs font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
              >
                <span>Pendidikan</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
