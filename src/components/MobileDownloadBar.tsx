import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import type { ApkReleaseInfo, LocalizedContent } from '../data/omniData';
import { shouldShowScrollTop } from '../utils/validation';

interface MobileDownloadBarProps {
  release: ApkReleaseInfo;
  copy: LocalizedContent['mobileBar'];
}

export function MobileDownloadBar({ release, copy }: MobileDownloadBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(shouldShowScrollTop(window.scrollY, 360));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 h-14 border-t border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl transition-transform duration-200 md:hidden dark:border-white/10 dark:bg-[#0B1120]/90 ${
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
    >
      <div className="mx-auto flex h-full max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold text-[#0F172A] dark:text-white">
            OmniDownloader{' '}
            <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
              {release.version}
            </span>
          </p>
          <p className="truncate text-[11px] text-slate-600 dark:text-slate-400">
            {copy.subtitle}
          </p>
        </div>

        <a
          href={release.downloadUrl}
          download={release.filename}
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          className="download-gradient-cta inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-orange-700/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
        >
          <Download className="h-3.5 w-3.5 shrink-0" />
          <span>{copy.ctaLabel}</span>
        </a>
      </div>
    </div>
  );
}
