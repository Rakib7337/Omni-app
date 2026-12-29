import { ZoomIn } from 'lucide-react';

interface PhoneMockupProps {
  primaryImgAlt: string;
  inspectHint: string;
  onInspectIndex?: (index: number) => void;
}

interface StackedPhoneItem {
  index: number;
  src: string;
  alt: string;
  label: string;
  className: string;
  bezelClass: string;
  isPrimary?: boolean;
}

export function PhoneMockup({
  primaryImgAlt,
  inspectHint,
  onInspectIndex,
}: PhoneMockupProps) {
  const baseUrl = import.meta.env.BASE_URL;

  const phones: StackedPhoneItem[] = [
    {
      index: 1,
      src: `${baseUrl}assets/aistudio/Screenshot_20261125-094305_d4891960.png`,
      alt: '',
      label: 'Quality Picker',
      className:
        'left-4 top-11 z-10 w-[112px] -rotate-[8deg] hover:z-40 hover:-translate-y-2 hover:rotate-[-3deg] hover:scale-[1.06] sm:left-1 sm:top-12 sm:w-[168px] sm:-rotate-[10deg]',
      bezelClass: 'p-[2px] rounded-[26px] sm:rounded-[32px]',
    },
    {
      index: 3,
      src: `${baseUrl}assets/aistudio/Screenshot_20261125-093912_2a27c156.png`,
      alt: '',
      label: 'Offline Library',
      className:
        'right-4 top-13 z-10 w-[110px] rotate-[9deg] hover:z-40 hover:-translate-y-2 hover:rotate-[4deg] hover:scale-[1.06] sm:right-1 sm:top-16 sm:w-[166px] sm:rotate-[11deg]',
      bezelClass: 'p-[2px] rounded-[26px] sm:rounded-[32px]',
    },
    {
      index: 2,
      src: `${baseUrl}assets/aistudio/Screenshot_20261125-093815_4d5f2d65.png`,
      alt: '',
      label: 'Ad-Free Feeds',
      className:
        'right-[18%] top-6 z-20 w-[124px] rotate-[4deg] hover:z-40 hover:-translate-y-2 hover:rotate-[1deg] hover:scale-[1.05] sm:right-[16%] sm:top-7 sm:w-[184px] sm:rotate-[5deg]',
      bezelClass: 'p-[2.5px] rounded-[28px] sm:rounded-[35px]',
    },
    {
      index: 0,
      src: `${baseUrl}assets/aistudio/Screenshot_20261125-093746_81ca962f.png`,
      alt: primaryImgAlt,
      label: 'Link Saver',
      className:
        'left-[19%] top-2 z-30 w-[142px] -rotate-[1deg] hover:z-40 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.03] sm:left-[18%] sm:top-2 sm:w-[206px]',
      bezelClass: 'p-[3px] rounded-[32px] sm:rounded-[40px]',
      isPrimary: true,
    },
  ];

  return (
    <div className="relative mx-auto h-[330px] w-full max-w-[356px] sm:h-[470px] sm:max-w-[500px]">
      {phones.map((phone) => (
        <button
          key={phone.index}
          type="button"
          onClick={() => onInspectIndex?.(phone.index)}
          aria-label={`${inspectHint} — ${phone.label}`}
          className={`group absolute origin-bottom bg-gradient-to-br from-slate-200 via-white to-slate-400 text-left ring-1 ring-slate-900/10 transition-all duration-200 focus-visible:z-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9] dark:from-slate-500/75 dark:via-slate-700/70 dark:to-slate-900 dark:ring-white/10 ${phone.bezelClass} ${phone.className} ${
            phone.isPrimary
              ? 'shadow-[0_28px_65px_-16px_rgba(15,23,42,0.34)] dark:shadow-[0_32px_75px_-16px_rgba(2,6,23,0.92)]'
              : 'shadow-[0_20px_44px_-14px_rgba(15,23,42,0.24)] dark:shadow-[0_24px_50px_-14px_rgba(2,6,23,0.8)]'
          }`}
        >
          {/* Hardware Side Keys on Primary Frame */}
          {phone.isPrimary && (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-20 -right-[3px] h-10 w-[3px] rounded-r-sm bg-slate-400/90 dark:bg-slate-600"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-34 -right-[3px] h-6 w-[3px] rounded-r-sm bg-slate-400/90 dark:bg-slate-600"
              />
            </>
          )}

          {/* Recessed OLED Glass Bezel */}
          <div
            className={`bg-[#0B101B] ring-1 ring-inset ring-white/20 ${
              phone.isPrimary
                ? 'rounded-[31px] p-[5px] sm:rounded-[37px] sm:p-[6px]'
                : 'rounded-[26px] p-[4px] sm:rounded-[30px] sm:p-[5px]'
            }`}
          >
            {/* Edge-to-Edge Real App Screenshot Display */}
            <div
              className={`relative aspect-[9/20] overflow-hidden bg-slate-100 dark:bg-slate-900 ${
                phone.isPrimary
                  ? 'rounded-[26px] sm:rounded-[31px]'
                  : 'rounded-[22px] sm:rounded-[25px]'
              }`}
            >
              <img
                src={phone.src}
                alt={phone.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />

              {/* Subtle Top Punch-Hole Camera Lens */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1 left-1/2 flex h-2 w-2 -translate-x-1/2 items-center justify-center rounded-full bg-[#090D16] ring-1 ring-black/20 sm:top-1.5 sm:h-2.5 sm:w-2.5"
              >
                <div className="h-0.5 w-0.5 rounded-full bg-slate-700 sm:h-1 sm:w-1" />
              </div>

              {/* Subtle Glass Reflection Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.12]"
              />

              {/* Interactive Hover Zoom Badge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-950/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
