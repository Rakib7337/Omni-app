import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ClipboardPaste,
  FolderOpen,
  SlidersHorizontal,
  Sparkles,
  Tv,
  ZoomIn,
  type LucideIcon,
} from 'lucide-react';
import type { LocalizedContent } from '../data/omniData';
import { resolveScrollGuideState } from '../utils/validation';

interface ScrollGuideInfographicProps {
  copy: LocalizedContent['infographicGuide'];
  onOpenLightbox: (index: number) => void;
}

const STEP_ICONS: Record<LocalizedContent['infographicGuide']['steps'][number]['id'], LucideIcon> = {
  paste: ClipboardPaste,
  format: SlidersHorizontal,
  watch: Tv,
  library: FolderOpen,
};

const STEP_ANGLES = [
  { rotateY: -18, rotateX: 11, tiltZ: -1.5 },
  { rotateY: 16, rotateX: 8, tiltZ: 1.5 },
  { rotateY: -13, rotateX: 6, tiltZ: -1 },
  { rotateY: 9, rotateX: 4, tiltZ: 0.5 },
];

export function ScrollGuideInfographic({
  copy,
  onOpenLightbox,
}: ScrollGuideInfographicProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMqChange);

    let rafId = 0;

    const measure = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const state = resolveScrollGuideState(
        rect.top,
        rect.height,
        window.innerHeight,
        copy.steps.length
      );
      setProgress(state.progress);
      setActiveStep(state.activeStep);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measure();
      });
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [copy.steps.length]);

  const scrollToStep = (stepIndex: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scrollable = Math.max(rect.height - window.innerHeight, 1);
    const targetProgress = (stepIndex + 0.12) / copy.steps.length;
    const targetScrollY = window.scrollY + rect.top + targetProgress * scrollable;
    window.scrollTo({
      top: targetScrollY,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const currentStep = copy.steps[activeStep] ?? copy.steps[0];
  const CurrentIcon = STEP_ICONS[currentStep.id];

  // Smooth continuous interpolation between keyframes for 3D device rotation
  const scaled = progress * (copy.steps.length - 1);
  const segIdx = Math.min(Math.floor(scaled), copy.steps.length - 2);
  const localT = Math.min(Math.max(scaled - segIdx, 0), 1);
  const easedT = localT * localT * (3 - 2 * localT);
  const fromAngle = STEP_ANGLES[Math.max(0, segIdx)] ?? STEP_ANGLES[0];
  const toAngle = STEP_ANGLES[Math.max(0, segIdx + 1)] ?? STEP_ANGLES[STEP_ANGLES.length - 1];

  const rotateY = reducedMotion ? -10 : fromAngle.rotateY + (toAngle.rotateY - fromAngle.rotateY) * easedT;
  const rotateX = reducedMotion ? 6 : fromAngle.rotateX + (toAngle.rotateX - fromAngle.rotateX) * easedT;
  const rotateZ = reducedMotion ? 0 : fromAngle.tiltZ + (toAngle.tiltZ - fromAngle.tiltZ) * easedT;
  const floatY = reducedMotion ? 0 : Math.sin(progress * Math.PI * 3) * 8;

  return (
    <section
      id="guide"
      className="relative scroll-mt-20 border-b border-slate-200/60 dark:border-white/10"
    >
      {/* DESKTOP: Scroll-Choreographed Sticky 3D Infographic Stage */}
      <div
        ref={trackRef}
        className="relative hidden lg:block"
        style={{ minHeight: `${copy.steps.length * 68}vh` }}
      >
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center overflow-x-clip py-10">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-8">
            {/* Left Column: Header + Interactive Vertical Infographic Rail */}
            <div className="flex min-w-0 flex-col lg:col-span-6">
              <p className="bg-gradient-to-r from-[#6D28D9] to-[#A21CAF] bg-clip-text text-xs font-semibold tracking-wide text-transparent dark:from-[#C084FC] dark:to-[#F472B6]">
                {copy.kicker}
              </p>
              <h2
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] xl:text-4xl dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                {copy.heading}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 xl:text-base dark:text-slate-300">
                {copy.subtitle}
              </p>

              {/* Vertical Progress Rail + 4 Step Cards */}
              <div className="relative mt-7 pl-12">
                {/* Base Rail Line */}
                <div
                  aria-hidden="true"
                  className="absolute top-5 bottom-5 left-[19px] w-0.5 rounded-full bg-slate-200 dark:bg-slate-800"
                />
                {/* Animated Gradient Progress Fill */}
                <div
                  aria-hidden="true"
                  className="absolute top-5 left-[19px] w-0.5 origin-top rounded-full bg-gradient-to-b from-[#6D28D9] via-[#A21CAF] to-[#C2410C] transition-all duration-200"
                  style={{ height: `calc((100% - 2.5rem) * ${Math.max(0.08, progress)})` }}
                />

                <div className="space-y-3">
                  {copy.steps.map((step, idx) => {
                    const isActive = idx === activeStep;
                    const isPassed = idx < activeStep;
                    const Icon = STEP_ICONS[step.id];

                    return (
                      <div key={step.id} className="relative">
                        {/* 3D Extruded Step Node on Rail */}
                        <span
                          aria-hidden="true"
                          className={`absolute top-4 -left-12 inline-flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-xs font-bold transition-all duration-200 ${
                            isActive
                              ? 'scale-110 border-[#6D28D9]/60 bg-gradient-to-br from-[#6D28D9] via-[#A21CAF] to-[#DB2777] text-white shadow-[0_10px_24px_-6px_rgba(109,40,217,0.55)]'
                              : isPassed
                                ? 'border-[#C2410C]/40 bg-gradient-to-br from-[#9A3412] to-[#C2410C] text-white shadow-sm'
                                : 'border-slate-300/80 bg-white/80 text-slate-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-400'
                          }`}
                        >
                          {step.number}
                        </span>

                        <button
                          type="button"
                          onClick={() => scrollToStep(idx)}
                          aria-current={isActive ? 'step' : undefined}
                          className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] ${
                            isActive
                              ? 'glass-surface -translate-y-0.5 border-[#6D28D9]/45 shadow-[0_16px_34px_-12px_rgba(109,40,217,0.22)] dark:border-[#C084FC]/40 dark:shadow-[0_16px_34px_-12px_rgba(192,132,252,0.18)]'
                              : 'border-transparent bg-transparent opacity-65 hover:bg-white/35 hover:opacity-90 dark:hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="flex items-center gap-2 font-display text-base font-bold text-[#0F172A] dark:text-white">
                              <Icon
                                className={`h-4 w-4 shrink-0 ${
                                  isActive
                                    ? 'text-[#6D28D9] dark:text-[#C084FC]'
                                    : 'text-slate-500 dark:text-slate-400'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{step.title}</span>
                            </span>
                            <span
                              className={`font-mono text-[11px] font-semibold tabular-nums ${
                                isActive
                                  ? 'text-[#C2410C] dark:text-[#F472B6]'
                                  : 'text-slate-400 dark:text-slate-500'
                              }`}
                            >
                              {step.statValue}
                            </span>
                          </div>
                          {isActive && (
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                              {step.description}
                            </p>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quiet Scroll Prompt */}
              <div className="mt-5 flex items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                <ChevronDown className="h-4 w-4 text-[#6D28D9] dark:text-[#C084FC]" aria-hidden="true" />
                <span>{copy.scrollHint}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-[#0F172A] dark:text-slate-200">
                  {copy.stepLabelPrefix} {currentStep.number} / {copy.steps[copy.steps.length - 1]?.number}
                </span>
              </div>
            </div>

            {/* Right Column: Live CSS 3D Isometric Device & Floating Callout Stage */}
            <div className="perspective-stage relative flex h-[540px] items-center justify-center lg:col-span-6">
              {/* Isometric 3D Perspective Grid Floor */}
              <div
                aria-hidden="true"
                className="iso-grid-floor pointer-events-none absolute inset-x-4 bottom-2 h-64 rounded-full"
                style={{
                  transform: 'rotateX(68deg) translateZ(-90px)',
                }}
              />

              {/* Grounded Contact Shadow Under Floating 3D Phone */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-12 h-12 w-56 rounded-full bg-slate-950/20 blur-2xl transition-transform duration-200 dark:bg-black/60"
                style={{
                  transform: `translateX(${rotateY * -1.4}px) scale(${1 - Math.abs(floatY) * 0.01})`,
                }}
              />

              {/* Interactive 3D Rotating Container */}
              <div
                className="preserve-3d relative flex items-center justify-center"
                style={{
                  transform: `translateY(${floatY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
                  transition: reducedMotion ? 'none' : 'transform 120ms ease-out',
                }}
              >
                {/* Thick 3D Backplate Slab for Realistic Depth Extrusion */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-slate-400 via-slate-600 to-slate-800 shadow-2xl dark:from-slate-600 dark:via-slate-800 dark:to-black"
                  style={{ transform: 'translateZ(-18px)' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[40px] bg-slate-500/70 dark:bg-slate-700/70"
                  style={{ transform: 'translateZ(-9px)' }}
                />

                {/* Clickable Sculpted Front Phone Display */}
                <button
                  type="button"
                  onClick={() => onOpenLightbox(currentStep.lightboxIndex)}
                  aria-label={`${copy.inspectLabel}: ${currentStep.title}`}
                  className="group relative block w-[240px] rounded-[40px] bg-gradient-to-br from-slate-100 via-white to-slate-400 p-[3px] shadow-[0_32px_70px_-18px_rgba(15,23,42,0.38)] ring-1 ring-slate-900/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9] dark:from-slate-400/70 dark:via-slate-700/80 dark:to-slate-900 dark:ring-white/15 dark:shadow-[0_34px_80px_-18px_rgba(0,0,0,0.88)]"
                >
                  <div className="rounded-[37px] bg-[#0B101B] p-[6px] ring-1 ring-inset ring-white/20">
                    <div className="relative aspect-[9/20] overflow-hidden rounded-[31px] bg-slate-900">
                      {copy.steps.map((step, idx) => (
                        <img
                          key={step.id}
                          src={step.imageSrc}
                          alt={idx === activeStep ? step.imageAlt : ''}
                          aria-hidden={idx !== activeStep}
                          referrerPolicy="no-referrer"
                          className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-300 ${
                            idx === activeStep
                              ? 'scale-100 opacity-100'
                              : 'pointer-events-none scale-105 opacity-0'
                          }`}
                        />
                      ))}

                      {/* Top Camera Lens */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1.5 left-1/2 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-[#090D16] ring-1 ring-black/25"
                      >
                        <div className="h-1 w-1 rounded-full bg-slate-700" />
                      </div>

                      {/* Specular Glass Glare */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.16]"
                      />

                      {/* Hover Zoom Cue */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </button>

                {/* Floating 3D Infographic Stat Card (Top-Left, Z+68px) */}
                <div
                  aria-hidden="true"
                  className="glass-surface pointer-events-none absolute top-14 -left-44 w-40 rounded-2xl border p-3.5 shadow-[0_20px_40px_-14px_rgba(109,40,217,0.3)]"
                  style={{ transform: 'translateZ(68px)' }}
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#6D28D9] to-[#DB2777] text-white">
                      <CurrentIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-display text-base font-bold text-[#0F172A] tabular-nums dark:text-white">
                      {currentStep.statValue}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    {currentStep.statLabel}
                  </p>
                </div>

                {/* Floating 3D Infographic Feature Chip (Top-Right, Z+52px) */}
                <div
                  aria-hidden="true"
                  className="glass-surface pointer-events-none absolute top-28 -right-44 max-w-[168px] rounded-2xl border px-3.5 py-2.5 shadow-[0_18px_36px_-14px_rgba(194,65,12,0.28)]"
                  style={{ transform: 'translateZ(52px)' }}
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C2410C] dark:text-[#F472B6]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>{currentStep.number}</span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-[#0F172A] dark:text-white">
                    {currentStep.calloutTop}
                  </p>
                </div>

                {/* Floating 3D Infographic Bottom Callout (Bottom-Right, Z+62px) */}
                <div
                  aria-hidden="true"
                  className="glass-surface pointer-events-none absolute -right-40 bottom-14 max-w-[172px] rounded-2xl border px-3.5 py-2.5 shadow-[0_20px_40px_-14px_rgba(15,23,42,0.25)]"
                  style={{ transform: 'translateZ(62px)' }}
                >
                  <p className="text-[11px] font-semibold text-[#0F172A] dark:text-white">
                    {currentStep.calloutBottom}
                  </p>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#9A3412] via-[#C2410C] to-[#BE123C] transition-all duration-300"
                      style={{ width: `${Math.round(((activeStep + 1) / copy.steps.length) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET: Clean Vertical 3D-Card Infographic Timeline */}
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:hidden">
        <div className="max-w-xl" data-aos="fade-up">
          <p className="bg-gradient-to-r from-[#6D28D9] to-[#A21CAF] bg-clip-text text-xs font-semibold tracking-wide text-transparent dark:from-[#C084FC] dark:to-[#F472B6]">
            {copy.kicker}
          </p>
          <h2
            className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            {copy.heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {copy.subtitle}
          </p>
        </div>

        <div className="relative mt-10 space-y-6 pl-10">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[15px] w-0.5 rounded-full bg-gradient-to-b from-[#6D28D9] via-[#A21CAF] to-[#C2410C]"
          />

          {copy.steps.map((step, idx) => {
            const Icon = STEP_ICONS[step.id];
            return (
              <div
                key={step.id}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="perspective-stage relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-5 -left-10 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#6D28D9] via-[#A21CAF] to-[#DB2777] font-mono text-[11px] font-bold text-white shadow-md"
                >
                  {step.number}
                </span>

                <article
                  className="glass-surface grid grid-cols-12 items-center gap-4 rounded-2xl border p-4 shadow-[0_14px_30px_-14px_rgba(109,40,217,0.2)]"
                  style={{ transform: 'rotateX(2deg)' }}
                >
                  <div className="col-span-8 min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C2410C] dark:text-[#F472B6]">
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{step.statValue} · {step.statLabel}</span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-[#0F172A] dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {step.description}
                    </p>
                    <p className="mt-2 font-mono text-[11px] font-medium text-[#6D28D9] dark:text-[#C084FC]">
                      {step.calloutTop}
                    </p>
                  </div>

                  <div className="col-span-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(step.lightboxIndex)}
                      aria-label={`${copy.inspectLabel}: ${step.title}`}
                      className="group relative w-[78px] overflow-hidden rounded-[18px] bg-[#0B101B] p-[3px] shadow-lg ring-1 ring-slate-900/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9]"
                      style={{ transform: 'rotateY(-8deg) rotateX(4deg)' }}
                    >
                      <div className="relative aspect-[9/20] overflow-hidden rounded-[15px] bg-slate-900">
                        <img
                          src={step.imageSrc}
                          alt={step.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </button>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
