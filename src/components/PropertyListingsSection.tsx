import { useMemo, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Home,
  Maximize2,
  Search,
  X,
} from 'lucide-react';
import { PROPERTY_LISTINGS, type PropertyCity, type PropertyListing } from '../data/properties';

interface PropertyListingsSectionProps {
  onSelectProperty: (property: PropertyListing) => void;
}

type CityFilter = 'All' | PropertyCity;
type PlanFilter = 'All' | 'Installments';

const PAGE_SIZE = 6;

function PropertyThumbnail({ item }: { item: PropertyListing }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#e2dff0] via-[#eceaf6] to-[#f6f6fa] dark:from-[#161426] dark:via-[#0e0d18] dark:to-[#050508]">
      {!failed ? (
        <img
          src={item.image}
          alt={`${item.title} in ${item.location}`}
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
          <span className="text-xs text-[#141422]/65 dark:text-white/60">{item.title}</span>
        </div>
      )}
    </div>
  );
}

export function PropertyListingsSection({ onSelectProperty }: PropertyListingsSectionProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const dockRef = useRef<HTMLFormElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const [city, setCity] = useState<CityFilter>('All');
  const [plan, setPlan] = useState<PlanFilter>('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const { scrollYProgress: dockScroll } = useScroll({
    target: dockRef,
    offset: ['start end', 'end start'],
  });
  const smoothDock = useSpring(dockScroll, { stiffness: 150, damping: 26, mass: 0.3 });
  const dockScale = useTransform(smoothDock, [0, 0.35, 0.72, 1], [0.88, 1.01, 1, 0.92]);
  const dockY = useTransform(smoothDock, [0, 0.35, 0.75, 1], [28, 0, 0, -18]);

  const { scrollYProgress: gridScroll } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  });
  const smoothGrid = useSpring(gridScroll, { stiffness: 150, damping: 26, mass: 0.3 });
  const gridScale = useTransform(smoothGrid, [0, 0.25, 0.78, 1], [0.92, 1, 1, 0.94]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROPERTY_LISTINGS.filter((item) => {
      if (city !== 'All' && item.city !== city) return false;
      if (plan === 'Installments' && item.paymentPlan !== 'Easy Installments') return false;
      if (!q) return true;

      return (
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.plotSize.toLowerCase().includes(q)
      );
    });
  }, [city, plan, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleCityChange = (next: CityFilter) => {
    setCity(next);
    setPage(1);
  };

  const handlePlanChange = (next: PlanFilter) => {
    setPlan(next);
    setPage(1);
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setPage(1);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setPage(1);
  };

  const clearFilters = () => {
    setCity('All');
    setPlan('All');
    setQuery('');
    setPage(1);
  };

  return (
    <section
      id="properties"
      className="px-[6%] py-[9vh] max-w-[1160px] mx-auto overflow-x-clip"
    >
      {/* Frosted-Glass Property Search Dock with Scroll-Scrubbed Scale */}
      <motion.form
        ref={dockRef}
        onSubmit={handleSubmit}
        style={prefersReduced ? undefined : { scale: dockScale, y: dockY }}
        aria-label="Search and filter properties"
        className="w-full max-w-[820px] mx-auto mb-10 rounded-2xl sm:rounded-full p-2.5 sm:pl-6 sm:pr-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4 will-change-transform origin-center"
        initial={prefersReduced ? false : { opacity: 0.4 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div
          className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4 rounded-2xl sm:rounded-full p-2.5 sm:pl-6 sm:pr-2.5"
          style={{
            background: 'var(--glass)',
            border: '1px solid var(--glass-line)',
            boxShadow: 'var(--glass-shadow)',
            backdropFilter: 'blur(24px) saturate(185%)',
            WebkitBackdropFilter: 'blur(24px) saturate(185%)',
          }}
        >
          <div className="grid grid-cols-2 sm:flex sm:flex-1 items-center gap-3 sm:gap-4 px-2 sm:px-0">
            <div className="flex-1 min-w-0">
              <label
                htmlFor="properties-city"
                className="block text-[10px] font-medium text-[#141422]/60 dark:text-white/55"
              >
                Location
              </label>
              <select
                id="properties-city"
                value={city}
                onChange={(e) => handleCityChange(e.target.value as CityFilter)}
                className="w-full bg-transparent text-xs sm:text-[13px] font-medium text-[#141422] dark:text-white focus:outline-none cursor-pointer"
              >
                <option value="All" className="bg-white text-[#141422] dark:bg-[#0d0c16] dark:text-white">
                  All Cities
                </option>
                <option value="Islamabad" className="bg-white text-[#141422] dark:bg-[#0d0c16] dark:text-white">
                  Islamabad
                </option>
                <option value="Mardan" className="bg-white text-[#141422] dark:bg-[#0d0c16] dark:text-white">
                  Mardan
                </option>
                <option value="Swat" className="bg-white text-[#141422] dark:bg-[#0d0c16] dark:text-white">
                  Swat
                </option>
              </select>
            </div>

            <div className="hidden sm:block w-px h-7 bg-[#141422]/12 dark:bg-white/15 shrink-0" />

            <div className="flex-1 min-w-0">
              <label
                htmlFor="properties-plan"
                className="block text-[10px] font-medium text-[#141422]/60 dark:text-white/55"
              >
                Payment
              </label>
              <select
                id="properties-plan"
                value={plan}
                onChange={(e) => handlePlanChange(e.target.value as PlanFilter)}
                className="w-full bg-transparent text-xs sm:text-[13px] font-medium text-[#141422] dark:text-white focus:outline-none cursor-pointer"
              >
                <option value="All" className="bg-white text-[#141422] dark:bg-[#0d0c16] dark:text-white">
                  Any Plan
                </option>
                <option value="Installments" className="bg-white text-[#141422] dark:bg-[#0d0c16] dark:text-white">
                  Easy Installments
                </option>
              </select>
            </div>

            <div className="hidden sm:block w-px h-7 bg-[#141422]/12 dark:bg-white/15 shrink-0" />

            <div className="col-span-2 sm:flex-[1.3] min-w-0 relative">
              <label
                htmlFor="properties-query"
                className="block text-[10px] font-medium text-[#141422]/60 dark:text-white/55"
              >
                Society or Plot
              </label>
              <div className="relative flex items-center">
                <input
                  id="properties-query"
                  type="text"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="Faisal Town, Divine City..."
                  className="w-full pr-6 bg-transparent text-xs sm:text-[13px] font-medium text-[#141422] dark:text-white placeholder:text-[#141422]/45 dark:placeholder:text-white/40 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => handleQueryChange('')}
                    aria-label="Clear property search"
                    className="absolute right-0 p-0.5 rounded-full text-[#141422]/50 hover:text-[#141422] dark:text-white/50 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            aria-label="Search matching properties"
            className="inline-flex items-center justify-center gap-2 h-10 sm:w-11 sm:h-11 px-5 sm:px-0 rounded-xl sm:rounded-full bg-[#232046] text-white hover:bg-[#353166] dark:bg-[#d9d7ff] dark:text-[#1a1a2e] dark:hover:bg-white text-xs font-medium shrink-0 transition-transform duration-200 hover:scale-[1.03] cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span className="sm:hidden">Search Properties</span>
          </button>
        </div>
      </motion.form>

      {/* Empty Search State */}
      {pageItems.length === 0 ? (
        <div className="rounded-2xl border border-[#141422]/10 dark:border-white/10 bg-white dark:bg-[#0c0a18] py-14 px-6 text-center">
          <p className="text-base font-medium text-[#141422] dark:text-white">
            No properties matched your search.
          </p>
          <p className="mt-1.5 text-sm text-[#141422]/60 dark:text-white/55">
            Try clearing your filter or searching another city such as Islamabad, Mardan, or Swat.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 px-5 py-2 rounded-full text-xs font-medium bg-[#232046] text-white dark:bg-[#d9d7ff] dark:text-[#1a1a2e] cursor-pointer"
          >
            Show All Properties
          </button>
        </div>
      ) : (
        <>
          {/* Clean 3-Column Property Grid with Scroll-Linked Stage Scale */}
          <motion.div
            ref={gridRef}
            style={prefersReduced ? undefined : { scale: gridScale }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 will-change-transform origin-center"
          >
            {pageItems.map((item, idx) => (
              <motion.article
                key={`${item.id}-${safePage}-${city}-${plan}`}
                initial={prefersReduced ? false : { opacity: 0, y: 34, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.14 }}
                transition={{
                  duration: 0.62,
                  delay: prefersReduced ? 0 : (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReduced ? undefined : { y: -5 }}
                onClick={() => onSelectProperty(item)}
                className="group rounded-2xl border border-[#141422]/10 dark:border-white/10 bg-white dark:bg-[#0c0a18] p-3.5 flex flex-col justify-between transition-colors duration-300 hover:border-[#5243a8]/40 dark:hover:border-[#a48cff]/60 shadow-[0_8px_28px_rgba(20,20,40,0.04)] dark:shadow-none cursor-pointer"
              >
                <div>
                  <PropertyThumbnail item={item} />

                  {/* Row 1: Left Title + Location | Right Price */}
                  <div className="pt-3.5 px-1 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[#141422] dark:text-white group-hover:text-[#5243a8] dark:group-hover:text-[#d9d7ff] transition-colors truncate">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#141422]/55 dark:text-white/50 truncate">
                        {item.location}
                      </p>
                    </div>

                    <div className="text-right shrink-0 tabular-nums">
                      <span className="block text-[15px] font-semibold tracking-[-0.01em] text-[#141422] dark:text-white">
                        {item.priceLabel}
                      </span>
                      <span className="block text-[11px] text-[#5243a8] dark:text-[#cfc4ff]">
                        {item.priceContext}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Row 2: Clean Bottom Micro-Specs Bar */}
                <div className="mt-3.5 pt-3 px-1 border-t border-[#141422]/8 dark:border-white/10 flex items-center justify-between gap-2 text-[11px] text-[#141422]/65 dark:text-white/60">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Maximize2 className="w-3 h-3 shrink-0 opacity-70" aria-hidden="true" />
                    <span>{item.plotSize}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Home className="w-3 h-3 shrink-0 opacity-70" aria-hidden="true" />
                    <span>Plot</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 truncate">
                    <CalendarClock className="w-3 h-3 shrink-0 opacity-70" aria-hidden="true" />
                    <span>
                      {item.paymentPlan === 'Easy Installments' ? 'Installments' : item.city}
                    </span>
                  </span>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* Clean Minimalist Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Property pages"
              className="mt-10 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                aria-label="Previous property page"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#141422]/12 dark:border-white/14 text-[#141422] dark:text-white disabled:opacity-35 hover:border-[#141422]/30 dark:hover:border-white/30 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const isCurrent = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`w-10 h-10 rounded-full text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#232046] text-white dark:bg-[#d9d7ff] dark:text-[#1a1a2e]'
                        : 'border border-[#141422]/12 dark:border-white/14 text-[#141422]/75 dark:text-white/75 hover:border-[#141422]/30 dark:hover:border-white/30'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                aria-label="Next property page"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#141422]/12 dark:border-white/14 text-[#141422] dark:text-white disabled:opacity-35 hover:border-[#141422]/30 dark:hover:border-white/30 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  );
}
