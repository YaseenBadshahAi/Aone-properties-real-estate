import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ESTATES, type EstateItem, type ProjectStatus } from '../data/estates';
import { ScrollScaleText } from './ScrollTextScale';

interface SignatureEstatesProps {
  onSelectEstate: (estate: EstateItem) => void;
}

type FilterOption = 'All' | ProjectStatus;
const FILTERS: FilterOption[] = ['All', 'Completed', 'Ongoing'];

function EstateCardMedia({ estate }: { estate: EstateItem }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#e2dff0] via-[#eceaf6] to-[#f6f6fa] dark:from-[#161426] dark:via-[#0e0d18] dark:to-[#050508]">
      {!failed ? (
        <img
          src={estate.image}
          alt={`${estate.name} residential project in ${estate.location}`}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#ded9f4] via-[#eae7f8] to-[#f6f6fa] dark:from-[#231d47] dark:via-[#100d20] dark:to-black">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.3}
            className="w-8 h-8 text-[#6e56cf] dark:text-[#a48cff]/70 mb-2"
            aria-hidden="true"
          >
            <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
          </svg>
          <span className="text-xs text-[#141422]/65 dark:text-white/60">{estate.name}</span>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 dark:from-black/65 via-transparent to-transparent"
      />
    </div>
  );
}

export function SignatureEstates({ onSelectEstate }: SignatureEstatesProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const visibleEstates =
    activeFilter === 'All'
      ? ESTATES
      : ESTATES.filter((estate) => estate.status === activeFilter);

  return (
    <section id="projects2" className="px-[6%] py-[10vh] max-w-[1160px] mx-auto overflow-x-clip">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <ScrollScaleText minScale={0.78} peakScale={1.03} exitScale={0.86}>
          <h2 className="text-[clamp(26px,3.2vw,44px)] font-medium tracking-[-0.03em] text-[#141422] dark:text-white text-balance">
            Our Projects
          </h2>
          <p className="mt-2 text-sm text-[#141422]/60 dark:text-white/55 max-w-xl">
            Completed and ongoing residential developments across Mingora, Saidu Sharif, and Fizagat.
          </p>
        </ScrollScaleText>

        {/* Interactive Status Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter projects by delivery status"
          className="inline-flex items-center gap-1 p-1 rounded-full border border-[#141422]/12 dark:border-white/12 bg-[#141422]/[0.04] dark:bg-white/[0.03] self-start md:self-auto"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#232046] text-white dark:bg-[#d9d7ff] dark:text-[#1a1a2e]'
                    : 'text-[#141422]/65 hover:text-[#141422] dark:text-white/65 dark:hover:text-white'
                }`}
              >
                {filter === 'All' ? 'All Projects' : filter}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleEstates.map((estate, idx) => (
          <motion.button
            key={`${estate.id}-${activeFilter}`}
            type="button"
            onClick={() => onSelectEstate(estate)}
            initial={prefersReduced ? false : { opacity: 0, y: 34, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.16 }}
            transition={{
              duration: 0.62,
              delay: prefersReduced ? 0 : idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={prefersReduced ? undefined : { y: -5 }}
            className="group text-left rounded-2xl border border-[#141422]/10 dark:border-white/10 bg-white dark:bg-[#08080c] p-4 transition-colors duration-300 hover:border-[#141422]/25 hover:bg-[#fcfcff] dark:hover:border-[#a48cff]/70 dark:hover:bg-[#0d0d14] cursor-pointer flex flex-col shadow-[0_6px_24px_rgba(20,20,40,0.04)] dark:shadow-none"
          >
            <EstateCardMedia estate={estate} />

            <div className="pt-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5243a8] dark:text-[#cfc4ff] tabular-nums mb-1.5">
                  <span className="font-medium">{estate.status}</span>
                  <span aria-hidden="true" className="text-[#141422]/35 dark:text-white/30">
                    ·
                  </span>
                  <span className="text-[#141422]/60 dark:text-white/55">{estate.location}</span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-medium tracking-[-0.015em] text-[#141422] group-hover:text-[#5243a8] dark:text-white dark:group-hover:text-[#d9d7ff] transition-colors">
                    {estate.name}
                  </h3>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#141422]/45 group-hover:text-[#141422] dark:text-white/45 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#141422]/55 dark:text-white/50 tabular-nums">
                  <span>{estate.areaSqFt}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#141422]/85 dark:text-white/80 font-medium">
                    {estate.price}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-[13px] leading-relaxed text-[#141422]/65 dark:text-white/60 line-clamp-2">
                {estate.summary}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
