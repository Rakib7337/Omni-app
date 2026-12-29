import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Copy,
  Download,
  FileText,
  Smartphone,
} from 'lucide-react';
import type { LocalizedContent } from '../data/omniData';

interface DownloadReleaseSectionProps {
  copy: LocalizedContent['downloadSection'];
  onOpenReleaseNotes: () => void;
}

export function DownloadReleaseSection({
  copy,
  onOpenReleaseNotes,
}: DownloadReleaseSectionProps) {
  const [downloadStarted, setDownloadStarted] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [openTroubleshootId, setOpenTroubleshootId] = useState<string | null>(null);
  const { release } = copy;

  const toggleStep = (idx: number) => {
    setCompletedSteps((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(release.downloadUrl);
    } catch {
      // Clipboard fallback ignored in restricted sandboxes
    }
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  const handleDownloadClick = () => {
    setDownloadStarted(true);
    setCompletedSteps((prev) => (prev.includes(0) ? prev : [...prev, 0]));
  };

  return (
    <section
      id="download"
      className="border-b border-slate-200/60 py-16 sm:py-24 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="glass-surface grid items-start gap-10 rounded-2xl border p-6 sm:p-10 lg:grid-cols-12"
        >
          {/* Left Column: Primary CTA, Release Notes trigger & Scannable QR Code */}
          <div className="min-w-0 lg:col-span-6">
            <p className="bg-gradient-to-r from-[#6D28D9] to-[#A21CAF] dark:from-[#C084FC] dark:to-[#F472B6] bg-clip-text text-xs font-semibold tracking-wide text-transparent">
              {copy.kickerPrefix} {release.version}
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {copy.heading}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {copy.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={release.downloadUrl}
                download={release.filename}
                rel="noopener noreferrer"
                onClick={handleDownloadClick}
                className="download-gradient-cta inline-flex max-w-full shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-700/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>{copy.downloadCta}</span>
              </a>

              <button
                type="button"
                onClick={onOpenReleaseNotes}
                className="glass-card-subtle inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-5 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] dark:text-slate-100 dark:hover:bg-slate-800/70"
              >
                <FileText className="h-4 w-4 shrink-0 text-[#6D28D9] dark:text-[#C084FC]" />
                <span>{copy.releaseNotesBtnLabel}</span>
              </button>
            </div>

            {downloadStarted && (
              <div
                role="status"
                className="mt-4 rounded-xl border border-[#6D28D9]/30 bg-[#6D28D9]/10 px-4 py-3 text-xs font-medium text-[#6D28D9] dark:border-[#C084FC]/30 dark:bg-[#C084FC]/10 dark:text-[#C084FC]"
              >
                {copy.downloadingPrefix} {release.filename} {copy.downloadingSuffix}
              </div>
            )}

            {/* Real SVG QR Code for Phone Scanning */}
            <div className="glass-card-subtle mt-7 flex flex-col items-start gap-4 rounded-xl border p-4 sm:flex-row sm:items-center sm:p-5">
              <div className="shrink-0 rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm">
                <QRCodeSVG
                  value={release.downloadUrl}
                  size={104}
                  level="M"
                  fgColor="#0F172A"
                  bgColor="#FFFFFF"
                  title={copy.qrTitle}
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-bold text-[#0F172A] dark:text-white">
                  {copy.qrTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {copy.qrSubtitle}
                </p>
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{copy.copiedUrlLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copy.copyUrlLabel}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: App Info, Interactive Checkable Install Steps & Troubleshooting */}
          <div className="glass-card-subtle flex min-w-0 flex-col justify-between rounded-xl border p-6 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A] dark:text-white">
                <Smartphone className="h-4 w-4 text-[#6D28D9] dark:text-[#C084FC]" />
                <span>{copy.detailsTitle}</span>
              </div>

              <dl className="mt-4 space-y-3 text-xs">
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-2 dark:border-slate-800">
                  <dt className="shrink-0 text-slate-500 dark:text-slate-400">
                    {copy.installerFileLabel}
                  </dt>
                  <dd className="truncate font-mono font-medium text-[#0F172A] dark:text-slate-100">
                    {release.filename}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-2 dark:border-slate-800">
                  <dt className="shrink-0 text-slate-500 dark:text-slate-400">
                    {copy.appVersionLabel}
                  </dt>
                  <dd className="font-mono font-medium text-[#0F172A] dark:text-slate-100">
                    {release.version}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-2 dark:border-slate-800">
                  <dt className="shrink-0 text-slate-500 dark:text-slate-400">
                    {copy.compatibilityLabel}
                  </dt>
                  <dd className="font-mono font-medium text-[#0F172A] dark:text-slate-100">
                    {release.compatibility}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {release.notes}
              </p>
            </div>

            {/* Interactive Install Steps Checklist */}
            <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {copy.stepsTitle}
                </p>
                <span className="font-mono text-[11px] font-semibold text-[#6D28D9] tabular-nums dark:text-[#C084FC]">
                  {completedSteps.length}/{copy.steps.length} {copy.stepsProgressLabel}
                </span>
              </div>

              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#9A3412] to-[#BE123C] transition-all duration-200"
                  style={{ width: `${(completedSteps.length / copy.steps.length) * 100}%` }}
                />
              </div>

              <ul className="mt-3 space-y-2 text-xs">
                {copy.steps.map((step, idx) => {
                  const checked = completedSteps.includes(idx);
                  return (
                    <li key={step}>
                      <button
                        type="button"
                        onClick={() => toggleStep(idx)}
                        aria-pressed={checked}
                        className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] ${
                          checked
                            ? 'border-emerald-500/40 bg-emerald-50/70 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200'
                            : 'border-slate-200/80 bg-white/60 text-slate-700 hover:bg-white dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:bg-slate-900/70'
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                        )}
                        <span className={checked ? 'line-through decoration-emerald-600/50' : ''}>
                          {step}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Expandable Troubleshooting Accordions */}
            <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {copy.troubleshootingTitle}
              </p>

              <div className="mt-2.5 divide-y divide-slate-200/70 rounded-lg border border-slate-200/80 bg-white/50 dark:divide-white/10 dark:border-white/10 dark:bg-slate-900/30">
                {copy.troubleshootingItems.map((item) => {
                  const isOpen = openTroubleshootId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`troubleshoot-panel-${item.id}`}
                        id={`troubleshoot-trigger-${item.id}`}
                        onClick={() => setOpenTroubleshootId(isOpen ? null : item.id)}
                        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-medium text-slate-700 transition-colors hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6D28D9] dark:text-slate-200 dark:hover:bg-white/5"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[#6D28D9] dark:text-[#C084FC]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div
                          id={`troubleshoot-panel-${item.id}`}
                          role="region"
                          aria-labelledby={`troubleshoot-trigger-${item.id}`}
                          className="px-3 pb-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
