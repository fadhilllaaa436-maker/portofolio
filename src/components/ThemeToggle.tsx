import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'light' | 'dark';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
  variant?: 'floating' | 'inline';
}

export function ThemeToggle({ theme, onToggle, variant = 'floating' }: ThemeToggleProps) {
  const isDark = theme === 'dark';
  const label = isDark ? 'Mode Terang' : 'Mode Gelap';
  const ariaLabel = isDark ? 'Ubah ke tema terang' : 'Ubah ke tema gelap';

  if (variant === 'inline') {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={ariaLabel}
        aria-pressed={isDark}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-400 dark:hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {isDark ? (
          <Sun className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
        ) : (
          <Moon className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
        )}
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={ariaLabel}
      aria-pressed={isDark}
      data-testid="floating-theme-toggle"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md text-slate-800 dark:text-slate-100 shadow-lg shadow-slate-900/10 dark:shadow-black/40 hover:border-sky-500 dark:hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-400 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
      )}
      <span className="text-xs font-semibold tracking-wide">{label}</span>
    </button>
  );
}
