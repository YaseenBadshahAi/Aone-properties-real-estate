import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, ESTATES } from '../data/estates';
import { ScrollScaleText } from './ScrollTextScale';

interface WordRevealIntroProps {
  onOpenInquiry: () => void;
}

export function WordRevealIntro({ onOpenInquiry }: WordRevealIntroProps) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const bentoRef = useRef<HTMLDivElement>(null);
  const words = useMemo(() => COMPANY_INFO.about.split(' '), []);
  const [progress, setProgress] = useState(0);
  const prefersReduced = Boolean(useReducedMotion());
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress: bentoScroll } = useScroll({
    target: bentoRef,
    offset: ['start end', 'end start'],
  });

  const smoothBento = useSpring(bentoScroll, {
    stiffness: 150,
    damping: 26,
    mass: 0.3,
  });

  // Scroll-scrubbed depth and scale choreography matching 00:01 -> 00:05 in video
  const centerScale = useTransform(smoothBento, [0, 0.38, 0.65, 1], [0.82, 1.02, 1, 0.85]);
  const centerY = useTransform(smoothBento, [0, 0.38, 0.7, 1], [54, 0, 0, -36]);
  const centerOpacity = useTransform(smoothBento, [0, 0.24, 0.8, 1], [0.22, 1, 1, 0.35]);

  const badgeY = useTransform(smoothBento, [0, 0.42, 0.7, 1], [76, 0, -10, -56]);
  const badgeScale = useTransform(smoothBento, [0, 0.42, 0.72, 1], [0.82, 1.04, 1, 0.86]);

  const leftX = useTransform(smoothBento, [0, 0.38, 0.72, 1], [-44, 0, 0, -28]);
  const rightX = useTransform(smoothBento, [0, 0.38, 0.72, 1], [44, 0, 0, 28]);
  const sideScale = useTransform(smoothBento, [0, 0.38, 0.72, 1], [0.86, 1, 1, 0.88]);
  const sideOpacity = useTransform(smoothBento, [0, 0.24, 0.78, 1], [0.18, 1, 1, 0.3]);

  useEffect(() => {
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const paint = () => {
      if (!paragraphRef.current) return;
      const rect = paragraphRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.48 + rect.height)));
      setProgress(p);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(paint);
      }
    };

    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  return (
    <section
      id="about"
      className="relative bg-[#f6f6fa] dark:bg-black px-[6%] pt-[14vh] sm:pt-[16vh] pb-[6vh] text-center transition-colors duration-300 overflow-x-clip"
    >
      <div className="mb-[7vh]">
        <button
          type="button"
          onClick={onOpenInquiry}
          className="inline-flex items-center justify-center bg-[#232046] text-white hover:bg-[#353166] dark:bg-[#d9d7ff] dark:text-[#1a1a2e] dark:hover:bg-white text-[13px] font-medium px-6 py-2.5 rounded-full whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          Get in touch
        </button>
      </div>

      <ScrollScaleText minScale={0.82} peakScale={1.03} exitScale={0.86}>
        <p
          ref={paragraphRef}
          className="max-w-[760px] mx-auto text-[clamp(22px,2.6vw,36px)] font-medium leading-[1.28] tracking-[-0.02em] text-[#141422] dark:text-white text-balance transition-colors duration-300"
        >
          {words.map((word, index) => {
            const isRevealed = prefersReduced || index / words.length < progress;
            return (
              <span
                key={`${word}-${index}`}
                className="inline-block transition-opacity duration-300 mr-[0.26em] last:mr-0"
                style={{ opacity: isRevealed ? 1 : 0.18 }}
              >
                {word}
              </span>
            );
          })}
        </p>
      </ScrollScaleText>

      {/* Video-inspired 3-Column Feature Bento with Scroll-Linked Depth & Scale */}
      <div
        ref={bentoRef}
        className="max-w-[1060px] mx-auto mt-[10vh] grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left"
      >
        {/* Left Column: Experience Card + Personalized Matches */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { x: leftX, scale: sideScale, opacity: sideOpacity }
          }
          className="md:col-span-3 flex flex-row md:flex-col justify-between gap-6 will-change-transform origin-left"
        >
          <div className="inline-flex flex-col rounded-2xl border border-[#141422]/10 dark:border-white/12 bg-white dark:bg-[#0c0a18] px-5 py-4 self-start shadow-[0_6px_24px_rgba(20,20,40,0.04)] dark:shadow-none">
            <span className="text-3xl font-medium tracking-[-0.03em] text-[#5243a8] dark:text-[#d9d7ff] tabular-nums">
              12+
            </span>
            <span className="mt-1 text-xs text-[#141422]/60 dark:text-white/55">
              Years of Experience
            </span>
          </div>

          <div>
            <h3 className="text-base font-medium tracking-[-0.015em] text-[#141422] dark:text-white">
              Personalized Property Matches
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#141422]/60 dark:text-white/55">
              We tailor verified plots and homes across Islamabad, Mardan, and Swat to fit your exact budget and timeline.
            </p>
          </div>
        </motion.div>

        {/* Center Column: Architectural Showcase + Floating Highlight Box */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { scale: centerScale, y: centerY, opacity: centerOpacity }
          }
          className="md:col-span-6 relative will-change-transform origin-center"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#141422]/10 dark:border-white/12 bg-gradient-to-br from-[#ded9f4] via-[#eae7f8] to-[#f6f6fa] dark:from-[#231d47] dark:via-[#100d20] dark:to-black shadow-[0_16px_42px_rgba(20,20,40,0.08)] dark:shadow-[0_18px_48px_rgba(0,0,0,0.55)]">
            {!imgError && (
              <img
                src={ESTATES[0].image}
                alt="Curated luxury interior residence presented by A Square Properties"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Floating Accent Corner Card with differential scroll speed */}
          <motion.button
            type="button"
            onClick={onOpenInquiry}
            style={prefersReduced ? undefined : { y: badgeY, scale: badgeScale }}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            className="group mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-4 z-10 w-full sm:w-56 rounded-2xl bg-[#232046] text-white dark:bg-[#d9d7ff] dark:text-[#1a1a2e] p-4 text-left shadow-xl flex items-end justify-between gap-3 cursor-pointer will-change-transform"
          >
            <span className="text-sm font-medium leading-snug">
              Real Estate Made Remarkably Simple
            </span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/15 dark:bg-[#1a1a2e]/12 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </motion.button>
        </motion.div>

        {/* Right Column: Expert Guidance */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { x: rightX, scale: sideScale, opacity: sideOpacity }
          }
          className="md:col-span-3 md:self-start md:pt-4 will-change-transform origin-right"
        >
          <h3 className="text-base font-medium tracking-[-0.015em] text-[#141422] dark:text-white">
            Expert Guidance at Every Step
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#141422]/60 dark:text-white/55">
            From plot verification and installment schedules to registry transfer, our advisory team stands beside you with full transparency.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
