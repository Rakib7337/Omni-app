import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { AppFeatureShowcase, LocalizedContent } from '../data/omniData';
import { stepLightboxIndex } from '../utils/validation';

interface ScreenshotLightboxProps {
  items: AppFeatureShowcase[];
  activeIndex: number | null;
  copy: LocalizedContent['lightbox'];
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function ScreenshotLightbox({
  items,
  activeIndex,
  copy,
  onChangeIndex,
  onClose,
}: ScreenshotLightboxProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex(stepLightboxIndex(activeIndex, 1, items.length));
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex(stepLightboxIndex(activeIndex, -1, items.length));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (activeIndex === null || !items[activeIndex]) {
    return null;
  }

  const current = items[activeIndex];
  const handlePrev = () => onChangeIndex(stepLightboxIndex(activeIndex, -1, items.length));
  const handleNext = () => onChangeIndex(stepLightboxIndex(activeIndex, 1, items.length));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.dialogAria}
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/88 backdrop-blur-md"
    >
      {/* Backdrop click target */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        onClick={onClose}
      />

      {/* Top Toolbar */}
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-slate-950/70 px-4 py-3 text-white sm:px-6">
        <div className="min-w-0">
          <p className="font-mono text-xs text-purple-300">
            {current.index} {activeIndex + 1} / {items.length}
          </p>
          <p className="truncate font-display text-sm font-semibold sm:text-base">
            {current.title}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((prev) => !prev)}
            aria-pressed={zoomed}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
          >
            {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            <span className="hidden sm:inline">
              {zoomed ? copy.zoomOutLabel : copy.zoomInLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center gap-3 overflow-hidden px-3 py-4 sm:gap-6 sm:px-6">
        {/* Prev Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label={copy.prevAria}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-slate-900/80 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Image Stage */}
        <div
          className={`flex max-h-full min-w-0 flex-1 items-center justify-center ${
            zoomed ? 'h-full overflow-auto' : 'h-full overflow-hidden'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setZoomed((prev) => !prev)}
            aria-label={zoomed ? copy.zoomOutLabel : copy.zoomInLabel}
            className={`relative block overflow-hidden rounded-2xl border border-white/15 bg-[#090D16] shadow-2xl transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400 ${
              zoomed ? 'cursor-zoom-out' : 'max-h-[68vh] cursor-zoom-in'
            }`}
          >
            <img
              src={current.imageSrc}
              alt={current.imageAlt}
              referrerPolicy="no-referrer"
              className={
                zoomed
                  ? 'h-auto w-[460px] max-w-none object-contain sm:w-[540px]'
                  : 'max-h-[68vh] w-auto object-contain'
              }
            />
          </button>
        </div>

        {/* Next Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label={copy.nextAria}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-slate-900/80 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Caption & Thumbnail Strip */}
      <div className="relative z-10 shrink-0 border-t border-white/10 bg-slate-950/75 px-4 py-3 text-white sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="min-w-0 text-center sm:text-left">
            <p className="text-xs font-medium text-slate-200">{current.subtitle}</p>
            <p className="mt-0.5 text-[11px] text-slate-400">{copy.hintText}</p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {items.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={item.tabLabel}
                  aria-pressed={selected}
                  className={`relative h-12 w-7 overflow-hidden rounded-md border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 ${
                    selected
                      ? 'scale-105 border-purple-400 ring-2 ring-purple-400/50'
                      : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.imageSrc}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
