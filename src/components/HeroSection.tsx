import { ArrowRight } from 'lucide-react';
import type { ApkReleaseInfo, LocalizedContent } from '../data/omniData';
import type { AppLanguage } from '../utils/validation';
import { PhoneMockup } from './PhoneMockup';

interface HeroSectionProps {
  lang: AppLanguage;
  copy: LocalizedContent['hero'];
  release: ApkReleaseInfo;
  onNavigate: (sectionId: string) => void;
  onOpenLightbox: (index: number) => void;
}

export function HeroSection({
  lang,
  copy,
  release,
  onNavigate,
  onOpenLightbox,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-slate-200/60 pt-6 pb-12 sm:pt-8 sm:pb-16 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Quiet Top Metadata Strip */}
        <div className="mb-7 border-b border-slate-200/70 pb-4 dark:border-white/10">
          <p className="text-xs font-medium leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
            <span className="inline-block">{copy.metaParts[0]}</span>
            <span aria-hidden="true" className="mx-2 text-slate-400">
              ·
            </span>
            <span className="inline-block">{copy.metaParts[1]}</span>
            <span aria-hidden="true" className="mx-2 text-slate-400">
              ·
            </span>
            <span className="inline-block">{copy.metaParts[2]}</span>
          </p>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
            <h1
              className="max-w-2xl font-display font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]"
              style={{
                fontSize: 'clamp(2.15rem, 3.9vw, 3.65rem)',
                lineHeight: lang === 'bn' ? 1.18 : 1.07,
                textWrap: 'balance',
              }}
            >
              {copy.headlineBefore}
              <span className="bg-gradient-to-r from-[#6D28D9] via-[#A21CAF] to-[#DB2777] bg-clip-text text-transparent dark:from-[#A78BFA] dark:via-[#E879F9] dark:to-[#F472B6]">
                {copy.headlineHighlight}
              </span>
              {copy.headlineAfter}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {copy.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={release.downloadUrl}
                download={release.filename}
                rel="noopener noreferrer"
                className="download-gradient-cta inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-700/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
              >
                {copy.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#features"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('features');
                }}
                className="glass-card-subtle inline-flex shrink-0 items-center whitespace-nowrap rounded-xl border px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] dark:text-slate-100 dark:hover:bg-slate-800/70"
              >
                {copy.secondaryCta}
              </a>
            </div>

            <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-400">
              {copy.footnote}
            </p>
          </div>

          {/* Device Preview with Soft Gradient Halo */}
          <div className="relative flex min-w-0 flex-col items-center justify-center lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#0288D1]/20 via-[#06B6D4]/15 to-[#6366F1]/20 blur-3xl"
            />
            <div className="relative w-full">
              <PhoneMockup
                primaryImgAlt={copy.primaryMockupAlt}
                inspectHint={copy.inspectHint}
                onInspectIndex={onOpenLightbox}
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Glassmorphic Trust Strip Below Hero Split */}
        <div className="glass-surface mt-10 grid grid-cols-1 divide-y divide-slate-200/70 rounded-2xl border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 dark:divide-white/10">
          {copy.trustStats.map((stat) => (
            <div key={stat.label} className="p-5 sm:p-6">
              <p className="font-display text-xl font-bold tracking-tight text-[#0F172A] tabular-nums dark:text-white">
                {stat.value}
              </p>
              <p className="mt-1 bg-gradient-to-r from-[#6D28D9] to-[#A21CAF] dark:from-[#C084FC] dark:to-[#F472B6] bg-clip-text text-sm font-semibold text-transparent">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
