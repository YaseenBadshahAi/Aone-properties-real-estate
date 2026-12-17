import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { COMPANY_INFO, HERO_IMAGE_DAY, HERO_IMAGE_NIGHT } from '../data/estates';
import { NightStarfield } from './NightStarfield';
import { CloudMistOverlay } from './CloudMistOverlay';

interface HeroSectionProps {
  isDark: boolean;
}

export function HeroSection({ isDark }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prevDarkRef = useRef<boolean>(isDark);
  const prefersReduced = Boolean(useReducedMotion());

  const [lightsIgniteKey, setLightsIgniteKey] = useState(0);
  const [sunriseKey, setSunriseKey] = useState(0);
  const [nightError, setNightError] = useState(false);
  const [dayError, setDayError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.3,
  });

  // Big-to-Small scroll typography shrink matching 00:00 -> 00:01 in reference video
  const titleScale = useTransform(smoothScroll, [0, 0.85], [1, 0.72]);
  const titleY = useTransform(smoothScroll, [0, 1], [0, -90]);
  const titleOpacity = useTransform(smoothScroll, [0, 0.75], [1, 0.14]);
  const taglineOpacity = useTransform(smoothScroll, [0, 0.5], [1, 0]);

  // Trigger architectural lights-on or sunrise pulse only when user switches Day <-> Night
  useEffect(() => {
    if (prevDarkRef.current === isDark) return;
    prevDarkRef.current = isDark;
    if (isDark) {
      setLightsIgniteKey((k) => k + 1);
    } else {
      setSunriseKey((k) => k + 1);
    }
  }, [isDark]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[580px] overflow-hidden bg-[#d5e3ef] dark:bg-black select-none transition-colors duration-[1100ms]"
    >
      {/* 1:1 Un-zoomed Day & Night mountain images aligned pixel-for-pixel */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, #0b1024 0%, #161830 50%, #000000 100%)'
            : 'linear-gradient(180deg, #8db3d8 0%, #d8e4ee 55%, #f6f6fa 100%)',
        }}
      >
        {!dayError && (
          <img
            src={HERO_IMAGE_DAY}
            alt="Modern cantilevered mountain-peak luxury residence above clouds in daylight"
            referrerPolicy="no-referrer"
            onError={() => setDayError(true)}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isDark ? 'opacity-0' : 'opacity-100'
            }`}
          />
        )}
        {!nightError && (
          <img
            src={HERO_IMAGE_NIGHT}
            alt="Modern cantilevered mountain-peak luxury residence illuminated beneath a starry Milky Way night sky"
            referrerPolicy="no-referrer"
            onError={() => setNightError(true)}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isDark ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>

      {/* Continuous smoothly floating alpine cloud & mist layer across both Day and Night */}
      <CloudMistOverlay isDark={isDark} />

      {/* Continuous 60fps real blinking & twinkling starfield in Night Mode */}
      <NightStarfield active={isDark} />

      {/* Architectural Lights-On warm golden bloom when transitioning Day -> Night */}
      {lightsIgniteKey > 0 && isDark && (
        <div
          key={`lights-${lightsIgniteKey}`}
          aria-hidden="true"
          className="absolute inset-0 z-[5] pointer-events-none overflow-hidden"
        >
          <div
            className="house-lights-pulse absolute left-[49%] top-[59%] -translate-x-1/2 -translate-y-1/2 w-[56vw] max-w-[780px] aspect-[16/10] rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255, 206, 128, 0.52) 0%, rgba(255, 178, 92, 0.22) 38%, transparent 72%)',
              mixBlendMode: 'screen',
            }}
          />
          <div
            className="house-lights-pulse absolute left-[57%] top-[69%] -translate-x-1/2 -translate-y-1/2 w-[38vw] max-w-[520px] aspect-[16/9] rounded-full"
            style={{
              animationDelay: '180ms',
              background:
                'radial-gradient(ellipse at center, rgba(168, 224, 255, 0.36) 0%, rgba(255, 202, 132, 0.26) 42%, transparent 74%)',
              mixBlendMode: 'screen',
            }}
          />
        </div>
      )}

      {/* Gentle warm sunrise wash when transitioning Night -> Day */}
      {sunriseKey > 0 && !isDark && (
        <div
          key={`sunrise-${sunriseKey}`}
          aria-hidden="true"
          className="sunrise-pulse absolute inset-0 z-[5] pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 75% 45%, rgba(255, 240, 210, 0.55) 0%, rgba(210, 228, 250, 0.2) 55%, transparent 80%)',
            mixBlendMode: 'screen',
          }}
        />
      )}

      {/* Measured contrast scrim connecting hero bottom cleanly into Day (#f6f6fa) or Night (#000000) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-[1100ms]"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.06) 44%, rgba(0,0,0,0.34) 80%, #000000 100%)'
            : 'linear-gradient(180deg, rgba(225,236,246,0.22) 0%, rgba(246,246,250,0) 44%, rgba(246,246,250,0.22) 80%, #f6f6fa 100%)',
        }}
      />

      {/* Foreground Hero Typography with Scroll-Scrubbed Scale (Big -> Small) */}
      <div className="relative z-20 h-full w-full flex flex-col items-center pt-[16vh] sm:pt-[14vh] px-4">
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { scale: titleScale, y: titleY, opacity: titleOpacity }
          }
          className="w-full max-w-[1440px] relative flex flex-col items-center origin-center will-change-transform"
        >
          <h1
            className="hero-title-anim text-center font-medium leading-none tracking-[-0.045em] whitespace-nowrap transition-colors duration-[900ms]"
            style={{
              fontSize: 'clamp(48px, 14vw, 224px)',
              color: isDark ? 'rgba(248, 247, 255, 0.94)' : 'rgba(18, 26, 46, 0.88)',
              textShadow: isDark
                ? '0 8px 36px rgba(4, 6, 18, 0.55)'
                : '0 2px 24px rgba(255, 255, 255, 0.45)',
            }}
          >
            {COMPANY_INFO.heroTitle}
          </h1>

          {/* Side taglines aligned neatly below headline */}
          <motion.div
            style={prefersReduced ? undefined : { opacity: taglineOpacity }}
            className="hero-tag-anim w-full flex flex-col sm:flex-row items-center sm:items-start justify-between gap-2 px-[4%] mt-4 sm:mt-3"
          >
            <span
              className={`text-[12px] sm:text-[clamp(12px,1.1vw,16px)] font-normal tracking-[0.01em] transition-colors duration-[900ms] ${
                isDark
                  ? 'text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]'
                  : 'text-[#121a2e]/85 drop-shadow-[0_1px_12px_rgba(255,255,255,0.65)]'
              }`}
            >
              {COMPANY_INFO.taglineLeft}
            </span>
            <span
              className={`text-[12px] sm:text-[clamp(12px,1.1vw,16px)] font-normal tracking-[0.01em] transition-colors duration-[900ms] ${
                isDark
                  ? 'text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]'
                  : 'text-[#121a2e]/85 drop-shadow-[0_1px_12px_rgba(255,255,255,0.65)]'
              }`}
            >
              {COMPANY_INFO.taglineRight}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
