import { useState } from 'react';
import { History, Menu, Moon, Play, Sun, X } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  historyCount: number;
  onOpenHistory: () => void;
}

const NAV_LINKS = [
  { href: '#top', label: 'الرئيسية' },
  { href: '#platforms', label: 'المنصات المدعومة' },
  { href: '#how-it-works', label: 'كيفية الاستخدام' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

export function Header({ isDark, onToggleTheme, historyCount, onOpenHistory }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200 dark:border-[#1F2937] bg-white/85 dark:bg-[#0B0F19]/85 backdrop-blur-md">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1 (RTL start): Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-l from-indigo-500 to-cyan-500 flex items-center justify-center shadow-md shadow-indigo-500/25">
            <Play className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-white" aria-hidden="true" />
          </span>
          <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-[#EEF0FE]">
            Vidownloader
          </span>
        </a>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-6 lg:gap-8 min-w-0">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm lg:text-[15px] font-semibold text-slate-600 dark:text-[#A8ABB7] hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-indigo-500 dark:hover:border-cyan-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3 (RTL end): Theme Toggle + Download History */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#131A2A] border border-slate-200 dark:border-[#1F2937] text-slate-700 dark:text-[#A8ABB7] hover:text-slate-900 dark:hover:text-white hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            {isDark ? <Sun className="w-[18px] h-[18px]" aria-hidden="true" /> : <Moon className="w-[18px] h-[18px]" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            aria-label={`سجل التنزيلات (${historyCount})`}
            className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 h-10 rounded-xl bg-slate-100 dark:bg-[#131A2A] border border-slate-200 dark:border-[#1F2937] text-slate-800 dark:text-[#EEF0FE] text-xs sm:text-sm font-bold hover:border-cyan-500/60 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            <History className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">سجل التنزيلات</span>
            {historyCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md bg-gradient-to-l from-indigo-500 to-cyan-500 text-white font-mono text-[11px] font-bold tabular-nums">
                {historyCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#131A2A] border border-slate-200 dark:border-[#1F2937] text-slate-700 dark:text-[#EEF0FE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="md:hidden border-t border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#0B0F19]"
        >
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-semibold text-start text-slate-700 dark:text-[#EEF0FE] hover:bg-slate-100 dark:hover:bg-[#131A2A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
