import { Calendar, CheckCircle2, Clock, MapPin, Monitor } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';

export function Experience() {
  return (
    <section
      id="experience"
      className="py-24 sm:py-28 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.16em] text-sky-600 dark:text-sky-400 block">
              04. Pengalaman Lapangan
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Praktik Kerja Lapangan (PKL)
            </h2>
          </div>

          <p className="text-slate-600 dark:text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
            Pengalaman langsung di fasilitas pelayanan kesehatan primer yang memicu ketertarikan
            mendalam pada sistem informasi kesehatan.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-700 dark:text-sky-400">
                <span>{EXPERIENCE.type}</span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{EXPERIENCE.duration}</span>
                </span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                {EXPERIENCE.place}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{EXPERIENCE.location}</span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 tabular-nums self-start lg:self-auto">
              <Calendar className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
              <span>{EXPERIENCE.period}</span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
            {EXPERIENCE.summary}
          </p>

          <div className="space-y-4">
            <span className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 block">
              Tugas &amp; Tanggung Jawab Utama
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 pt-1">
              {EXPERIENCE.responsibilities.map((task) => (
                <div
                  key={task}
                  className="flex items-start gap-3 py-2.5 border-b border-slate-100 dark:border-slate-800/80"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">
                    {task}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-sky-600 dark:bg-sky-500 text-white dark:text-slate-950 flex items-center justify-center shrink-0">
                <Monitor className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-sky-900 dark:text-sky-300">
                  {EXPERIENCE.digitalSystem.label}
                </h4>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  {EXPERIENCE.digitalSystem.name}
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-sky-700 dark:text-sky-300 whitespace-nowrap shrink-0">
              {EXPERIENCE.digitalSystem.badge}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
