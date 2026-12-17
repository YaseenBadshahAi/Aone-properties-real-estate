import { MARQUEE_PARTNERS } from '../data/estates';

function PartnerMark({ index }: { index: number }) {
  const shapes = [
    <path key="0" d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" />,
    <polygon key="1" points="12 3 21 19 3 19" />,
    <path key="2" d="M4 16c3-6 5-6 8 0s5 6 8 0M4 9c3-4 5-4 8 0s5 4 8 0" />,
    <circle key="3" cx="12" cy="12" r="5" />,
    <path key="4" d="M13 3L5 14h7l-1 7 8-11h-7z" />,
    <path key="5" d="M6 6l12 12M18 6L6 18" />,
  ];

  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4 shrink-0 stroke-current fill-none"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[index % shapes.length]}
    </svg>
  );
}

export function PartnerMarquee() {
  const repeated = [...MARQUEE_PARTNERS, ...MARQUEE_PARTNERS, ...MARQUEE_PARTNERS, ...MARQUEE_PARTNERS];

  return (
    <div id="estates" className="py-[8vh] overflow-hidden marquee-mask marquee-wrap">
      <div className="marquee-track gap-[70px]">
        {repeated.map((partner, idx) => (
          <div
            key={`${partner}-${idx}`}
            className="flex items-center gap-2 text-[14px] text-[#141422]/55 hover:text-[#141422] dark:text-white/55 dark:hover:text-white/90 whitespace-nowrap select-none transition-colors"
          >
            <PartnerMark index={idx % MARQUEE_PARTNERS.length} />
            <span>{partner}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
