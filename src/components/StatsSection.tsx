import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { PROVEN_STATS } from '../data/estates';
import { ScrollScaleText } from './ScrollTextScale';

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const inView = useInView(sectionRef, { amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.3,
  });

  // Oversized numerals scrub smoothly small -> huge -> small with scroll (Video 00:03 -> 00:05)
  const numScale = useTransform(smoothScroll, [0, 0.38, 0.65, 1], [0.64, 1.06, 1, 0.8]);
  const numOpacity = useTransform(smoothScroll, [0, 0.24, 0.78, 1], [0.16, 1, 1, 0.28]);
  const badgeSlideLeft = useTransform(smoothScroll, [0, 0.4, 0.7, 1], [-30, 0, 0, 14]);
  const badgeSlideRight = useTransform(smoothScroll, [0, 0.4, 0.7, 1], [30, 0, 0, -14]);

  const [statNumbers, setStatNumbers] = useState<number[]>(() =>
    prefersReduced ? PROVEN_STATS.map((s) => s.value) : PROVEN_STATS.map(() => 0)
  );

  useEffect(() => {
    if (prefersReduced) {
      setStatNumbers(PROVEN_STATS.map((s) => s.value));
      return;
    }

    if (!inView) return;

    let rafId = 0;
    const start = performance.now();
    const duration = 1450;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      setStatNumbers(PROVEN_STATS.map((stat) => Math.round(stat.value * eased)));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [inView, prefersReduced]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="px-[6%] pt-[8vh] pb-[10vh] max-w-[1100px] mx-auto text-center overflow-x-clip"
    >
      <ScrollScaleText minScale={0.76} peakScale={1.04} exitScale={0.86}>
        <h2 className="text-[clamp(20px,2vw,28px)] font-medium tracking-[-0.02em] text-[#141422] dark:text-white mb-[6vh] text-balance">
          Only the proven results here
        </h2>
      </ScrollScaleText>

      {/* Scroll-Scrubbed Oversized Architectural Numerals + Sliding Label Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 items-center">
        {PROVEN_STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className="relative py-4 flex flex-col items-center justify-center"
          >
            <motion.b
              style={
                prefersReduced
                  ? undefined
                  : { scale: numScale, opacity: numOpacity }
              }
              className="block text-[clamp(48px,6.2vw,86px)] font-light tracking-[-0.05em] text-[#141422]/24 dark:text-white/26 tabular-nums leading-none select-none will-change-transform origin-center"
            >
              {stat.prefix ?? ''}
              {statNumbers[idx]}
              {stat.suffix ?? '+'}
            </motion.b>

            <motion.span
              style={
                prefersReduced
                  ? undefined
                  : { x: idx % 2 === 0 ? badgeSlideLeft : badgeSlideRight }
              }
              className="-mt-4 relative z-10 inline-flex items-center px-3.5 py-1.5 rounded-lg bg-[#141422] text-white dark:bg-[#d9d7ff] dark:text-[#1a1a2e] text-xs font-medium shadow-md whitespace-nowrap will-change-transform"
            >
              {stat.label}
            </motion.span>
          </div>
        ))}
      </div>
    </section>
  );
}
