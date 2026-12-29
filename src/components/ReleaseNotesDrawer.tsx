import { useEffect } from 'react';
import { Calendar, Download, ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { ApkReleaseInfo, LocalizedContent } from '../data/omniData';

interface ReleaseNotesDrawerProps {
  open: boolean;
  copy: LocalizedContent['downloadSection']['releaseNotes'];
  downloadLabel: string;
  release: ApkReleaseInfo;
  proofUrl: string;
  onClose: () => void;
}

export function ReleaseNotesDrawer({
  open,
  copy,
  downloadLabel,
  release,
  proofUrl,
  onClose,
}: ReleaseNotesDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.dialogAria}
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-slate-200 bg-[#F8FAFC] text-[#0F172A] shadow-2xl dark:border-white/10 dark:bg-[#0B1120] dark:text-[#F8FAFC]">
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 dark:border-white/10">
          <div>
            <p className="bg-gradient-to-r from-[#6D28D9] to-[#A21CAF] dark:from-[#C084FC] dark:to-[#F472B6] bg-clip-text text-xs font-semibold tracking-wide text-transparent">
              {copy.kicker}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
              {copy.title}
            </h2>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Calendar className="h-3.5 w-3.5 shrink-0" />
              <span>
                {copy.dateLabel}: {copy.dateValue}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeAria}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {copy.summary}
          </p>

          <div className="rounded-xl border border-slate-200/80 bg-white/70 p-4 text-xs dark:border-white/10 dark:bg-slate-900/60">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 pb-2 dark:border-white/10">
              <span className="text-slate-500 dark:text-slate-400">APK</span>
              <span className="truncate font-mono font-semibold text-[#0F172A] dark:text-white">
                {release.filename}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2">
              <span className="text-slate-500 dark:text-slate-400">Android</span>
              <span className="font-mono font-medium text-[#0F172A] dark:text-slate-100">
                {release.compatibility}
              </span>
            </div>
          </div>

          <div className="space-y-5">
            {copy.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="font-display text-sm font-bold text-[#0F172A] dark:text-white">
                  {section.heading}
                </h3>
                <ul className="mt-2 space-y-2 border-t border-slate-200/70 pt-2.5 text-sm text-slate-600 dark:border-white/10 dark:text-slate-300">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6D28D9] dark:bg-[#C084FC]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white/80 px-6 py-4 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/70">
          <a
            href={proofUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>{copy.verifyLinkLabel}</span>
            <ExternalLink className="h-3 w-3 shrink-0" />
          </a>

          <a
            href={release.downloadUrl}
            download={release.filename}
            rel="noopener noreferrer"
            className="download-gradient-cta inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-orange-700/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>{downloadLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
