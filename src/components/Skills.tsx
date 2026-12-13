import { ArrowRight, Database, Pill, Wrench } from 'lucide-react';
import { COMPETENCIES, SKILL_GROUPS } from '../data/portfolio';

const SKILL_ICONS = [Pill, Database];

export function Skills() {
  return (
    <section
      id="skills"
      className="py-24 sm:py-28 bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.16em] text-sky-600 dark:text-sky-400 inline-flex items-center gap-1.5">
              <Wrench className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>05. Keahlian &amp; Fokus</span>
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Kompetensi &amp; Minat Belajar
            </h2>
          </div>

          <p className="text-slate-600 dark:text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
            Perpaduan kompetensi dasar farmasi praktis dengan proses pembelajaran mendalam di bidang
            sistem informasi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = SKILL_ICONS[idx] ?? Pill;
            return (
              <div
                key={group.title}
                className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 hover:border-sky-300 dark:hover:border-sky-600 transition-colors space-y-5"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    idx === 1
                      ? 'bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950'
                      : 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300'
                  }`}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>

                <div>
                  <span className="text-xs font-semibold text-sky-600 dark:text-sky-400 block mb-1">
                    {group.kicker}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {group.description}
                </p>

                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                  {group.topics.map((topic, topicIdx) => (
                    <span key={topic} className="inline-flex items-center gap-2">
                      {topicIdx > 0 && <span aria-hidden="true">·</span>}
                      <span>{topic}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 space-y-6">
          <h3 className="font-editorial text-2xl font-bold text-slate-900 dark:text-white">
            Rincian Kompetensi
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPETENCIES.map((item) => (
              <div
                key={item.title}
                className="bg-white dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-slate-900 dark:text-white">{item.title}</span>
                  <span className="text-xs font-mono tabular-nums font-semibold text-sky-700 dark:text-sky-400 shrink-0">
                    {item.category} · {item.level}%
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-slate-900 dark:bg-sky-400 rounded-full transition-all duration-300"
                    style={{ width: `${item.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs text-slate-600 dark:text-slate-400">
              Bercita-cita berkontribusi pada pengembangan sistem informasi rumah sakit (SIMRS) yang
              terintegrasi dan efisien.
            </span>
            <a
              href="#contact"
              className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
            >
              <span>Hubungi Fadhila Lestari</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
