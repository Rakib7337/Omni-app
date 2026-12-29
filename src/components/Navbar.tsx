import { useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import type { ApkReleaseInfo, LocalizedContent, NavItem } from '../data/omniData';
import type { AppLanguage, AppTheme } from '../utils/validation';

interface NavbarProps {
  activeSection: string;
  navItems: NavItem[];
  copy: LocalizedContent['navbar'];
  release: ApkReleaseInfo;
  theme: AppTheme;
  onToggleTheme: (nextTheme: AppTheme) => void;
  lang: AppLanguage;
  onChangeLang: (nextLang: AppLanguage) => void;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({
  activeSection,
  navItems,
  copy,
  release,
  theme,
  onToggleTheme,
  lang,
  onChangeLang,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  const nextLang: AppLanguage = lang === 'bn' ? 'en' : 'bn';
  const nextTheme: AppTheme = theme === 'light' ? 'dark' : 'light';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-[#0B1120]/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Title + Logo Mark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-base font-bold tracking-tight text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9] sm:gap-2.5 sm:text-lg dark:text-[#F8FAFC]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 28 28"
            className="h-7 w-7 shrink-0"
            fill="none"
          >
            <defs>
              <linearGradient id="omni-logo-grad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#9A3412" />
                <stop offset="52%" stopColor="#C2410C" />
                <stop offset="100%" stopColor="#BE123C" />
              </linearGradient>
            </defs>
            <rect width="28" height="28" rx="7" fill="url(#omni-logo-grad)" />
            <path
              d="M14 7v10m0 0-4-4m4 4 4-4M8.5 20.5h11"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>OmniDownloader</span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label={copy.primaryNavAria} className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9] ${
                  isActive
                    ? 'text-[#6D28D9] dark:text-[#C084FC]'
                    : 'text-slate-600 hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#6D28D9] to-[#C084FC]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Compact Language/Theme Icon Toggles + Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => onChangeLang(nextLang)}
            aria-label={lang === 'bn' ? copy.switchToEnAria : copy.switchToBnAria}
            title={lang === 'bn' ? copy.switchToEnAria : copy.switchToBnAria}
            className="inline-flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200/90 bg-white/70 px-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] sm:px-2.5 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Globe className="h-3.5 w-3.5 shrink-0 text-[#6D28D9] dark:text-[#C084FC]" aria-hidden="true" />
            <span>{lang === 'bn' ? copy.langToggleTextEn : copy.langToggleTextBn}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleTheme(nextTheme)}
            aria-label={theme === 'light' ? copy.switchToDarkAria : copy.switchToLightAria}
            title={theme === 'light' ? copy.switchToDarkAria : copy.switchToLightAria}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-white/70 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" />
            )}
          </button>

          <a
            href={release.downloadUrl}
            download={release.filename}
            rel="noopener noreferrer"
            className="download-gradient-cta hidden shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-orange-700/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] sm:inline-flex"
          >
            {copy.downloadCta}
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? copy.closeMenuAria : copy.openMenuAria}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] lg:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-[#F8FAFC] px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-[#0F172A]"
        >
          <nav aria-label={copy.mobileNavAria} className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#6D28D9]/10 text-[#6D28D9] dark:bg-[#C084FC]/15 dark:text-[#C084FC]'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={release.downloadUrl}
              download={release.filename}
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="download-gradient-cta mt-2 inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
            >
              {copy.downloadCta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
