import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolio';

export function Education() {
  return (
    <section
      id="education"
      className="py-24 sm:py-28 bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.16em] text-sky-600 dark:text-sky-400 block">
              03. Riwayat Pendidikan
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Jejak Akademik &amp; Pembelajaran
            </h2>
          </div>

          <p className="text-slate-600 dark:text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
            Memadukan fondasi kefarmasian dari sekolah kejuruan dengan studi sistem informasi di
            perguruan tinggi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EDUCATION_LIST.map((edu, index) => (
            <article
              key={edu.institution}
              className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 hover:border-sky-300 dark:hover:border-sky-600 transition-colors flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono tabular-nums font-medium text-sky-700 dark:text-sky-400">
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{edu.period}</span>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      index === 0
                        ? 'text-sky-700 dark:text-sky-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 block mb-1">
                    {edu.level}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    {edu.institution}
                  </h3>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                <GraduationCap
                  className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0"
                  aria-hidden="true"
                />
                <span>{edu.program}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
