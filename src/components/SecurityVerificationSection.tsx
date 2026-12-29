import { useState } from 'react';
import { Check, Copy, ExternalLink, ShieldCheck } from 'lucide-react';
import type { ApkReleaseInfo, LocalizedContent } from '../data/omniData';

interface SecurityVerificationSectionProps {
  copy: LocalizedContent['securitySection'];
  release: ApkReleaseInfo;
}

export function SecurityVerificationSection({ copy, release }: SecurityVerificationSectionProps) {
  const [copiedHash, setCopiedHash] = useState(false);

  const handleCopyHash = async () => {
    try {
      await navigator.clipboard.writeText(copy.sha256);
    } catch {
      // Ignore clipboard restrictions in sandboxed environments
    }
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2500);
  };

  return (
    <section
      id="security"
      className="border-b border-slate-200/60 py-14 sm:py-20 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="glass-surface grid items-center gap-8 rounded-2xl border p-6 sm:p-10 lg:grid-cols-12"
        >
          {/* Verification Summary */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.kicker}</span>
            </div>

            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {copy.heading}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {copy.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono font-medium text-slate-700 dark:text-slate-200">
                {release.filename}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{release.version}</span>
              <span aria-hidden="true">·</span>
              <span>{copy.providerLabel}</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={copy.proofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="download-gradient-cta inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-md shadow-orange-700/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
              >
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.ctaLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-90" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyHash}
                className="glass-card-subtle inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-3 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] dark:text-white dark:hover:bg-slate-800/70"
              >
                {copiedHash ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{copy.copiedHashLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.copyHashLabel}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Scan Proof Details */}
          <div className="glass-card-subtle min-w-0 rounded-xl border p-6 lg:col-span-5">
            <p className="text-xs font-semibold text-[#0F172A] dark:text-white">
              {copy.detailsHeading}
            </p>

            <dl className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
                <dt className="shrink-0 text-slate-500 dark:text-slate-400">{copy.statusLabel}</dt>
                <dd className="font-semibold text-emerald-700 dark:text-emerald-400">
                  {copy.statusValue}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
                <dt className="shrink-0 text-slate-500 dark:text-slate-400">{copy.sourceLabel}</dt>
                <dd className="font-mono font-medium text-[#0F172A] dark:text-slate-100">
                  VirusTotal
                </dd>
              </div>
              <div className="pt-0.5">
                <dt className="text-slate-500 dark:text-slate-400">{copy.shaLabel}</dt>
                <dd className="mt-1.5 break-all rounded-lg border border-slate-200/80 bg-white/70 px-3 py-2 font-mono text-[11px] leading-relaxed text-[#0F172A] tabular-nums dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-200">
                  {copy.sha256}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
