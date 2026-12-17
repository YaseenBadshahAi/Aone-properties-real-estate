import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ThemeToggleProps {
  isDark: boolean;
  onSetTheme: (dark: boolean) => void;
}

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 28,
  mass: 0.85,
};

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function AnimatedSunIcon({ active, reduced }: { active: boolean; reduced: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="w-4 h-4 shrink-0 overflow-visible"
      fill="none"
      aria-hidden="true"
      animate={
        reduced
          ? undefined
          : active
            ? { rotate: 0, scale: 1 }
            : { rotate: -45, scale: 0.86 }
      }
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Warm solar glow behind core when active */}
      <motion.circle
        cx="12"
        cy="12"
        r="7"
        fill="rgba(245, 158, 11, 0.25)"
        animate={reduced ? { opacity: active ? 1 : 0 } : { scale: active ? 1.25 : 0.4, opacity: active ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Sun core */}
      <motion.circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.75"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.18 : 0}
        animate={reduced ? undefined : { scale: active ? 1 : 0.9 }}
        transition={SPRING_TRANSITION}
      />

      {/* 8 radiating sun rays */}
      <motion.g
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        animate={
          reduced
            ? { opacity: active ? 1 : 0.65 }
            : {
                scale: active ? 1 : 0.62,
                opacity: active ? 1 : 0.55,
              }
        }
        style={{ originX: '12px', originY: '12px' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {RAY_ANGLES.map((angle) => (
          <line
            key={angle}
            x1="12"
            y1="2.4"
            x2="12"
            y2="4.6"
            transform={`rotate(${angle} 12 12)`}
          />
        ))}
      </motion.g>
    </motion.svg>
  );
}

function AnimatedMoonIcon({ active, reduced }: { active: boolean; reduced: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="w-4 h-4 shrink-0 overflow-visible"
      fill="none"
      aria-hidden="true"
      animate={
        reduced
          ? undefined
          : active
            ? { rotate: 0, scale: 1 }
            : { rotate: 28, scale: 0.86 }
      }
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Cool lunar halo when active */}
      <motion.circle
        cx="11.5"
        cy="12.5"
        r="7.5"
        fill="rgba(164, 140, 255, 0.28)"
        animate={reduced ? { opacity: active ? 1 : 0 } : { scale: active ? 1.2 : 0.4, opacity: active ? 1 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Crescent moon */}
      <motion.path
        d="M20.2 14.2A8.2 8.2 0 0 1 9.8 3.8a8.2 8.2 0 1 0 10.4 10.4Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.16 : 0}
        transition={SPRING_TRANSITION}
      />

      {/* Two subtle celestial twinkle accents beside crescent */}
      <motion.circle
        cx="17.5"
        cy="6.2"
        r="1"
        fill="currentColor"
        animate={
          reduced
            ? { opacity: active ? 0.95 : 0.2 }
            : active
              ? { scale: [0.3, 1.3, 1], opacity: [0, 1, 0.9] }
              : { scale: 0.4, opacity: 0.2 }
        }
        transition={{ duration: 0.55, delay: active ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="20.4"
        cy="9.2"
        r="0.7"
        fill="currentColor"
        animate={
          reduced
            ? { opacity: active ? 0.85 : 0.15 }
            : active
              ? { scale: [0.2, 1.35, 1], opacity: [0, 0.95, 0.75] }
              : { scale: 0.3, opacity: 0.15 }
        }
        transition={{ duration: 0.55, delay: active ? 0.22 : 0, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.svg>
  );
}

export function ThemeToggle({ isDark, onSetTheme }: ThemeToggleProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const prevDarkRef = useRef(isDark);
  const [sweepKey, setSweepKey] = useState(0);

  useEffect(() => {
    if (prevDarkRef.current !== isDark) {
      prevDarkRef.current = isDark;
      setSweepKey((k) => k + 1);
    }
  }, [isDark]);

  return (
    <div
      role="group"
      aria-label="Day and Night appearance mode"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center p-1 rounded-full overflow-hidden transition-colors duration-500"
      style={{
        background: 'var(--glass)',
        border: '1px solid var(--glass-line)',
        boxShadow: 'var(--glass-shadow)',
        backdropFilter: 'blur(24px) saturate(185%)',
        WebkitBackdropFilter: 'blur(24px) saturate(185%)',
      }}
    >
      {/* Subtle diagonal glass sheen sweep when toggling Day <-> Night */}
      {sweepKey > 0 && !prefersReduced && (
        <motion.span
          key={sweepKey}
          aria-hidden="true"
          initial={{ x: '-130%', opacity: 0 }}
          animate={{ x: '240%', opacity: [0, 0.65, 0] }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(255,255,255,0.48), transparent)',
          }}
        />
      )}

      {/* Day Button */}
      <button
        type="button"
        onClick={() => onSetTheme(false)}
        aria-pressed={!isDark}
        aria-label="Switch to Day Mode"
        className={`relative z-10 inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-300 cursor-pointer ${
          !isDark
            ? 'text-[#141422]'
            : 'text-white/70 hover:text-white'
        }`}
      >
        {!isDark && (
          <motion.span
            layoutId="theme-glass-pill"
            transition={prefersReduced ? { duration: 0 } : SPRING_TRANSITION}
            className="absolute inset-0 -z-10 rounded-full bg-white/80 border border-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_2px_10px_rgba(18,24,48,0.14)]"
          />
        )}
        <AnimatedSunIcon active={!isDark} reduced={prefersReduced} />
        <span>Day</span>
      </button>

      {/* Night Button */}
      <button
        type="button"
        onClick={() => onSetTheme(true)}
        aria-pressed={isDark}
        aria-label="Switch to Night Mode"
        className={`relative z-10 inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-300 cursor-pointer ${
          isDark
            ? 'text-white'
            : 'text-[#141422]/70 hover:text-[#141422]'
        }`}
      >
        {isDark && (
          <motion.span
            layoutId="theme-glass-pill"
            transition={prefersReduced ? { duration: 0 } : SPRING_TRANSITION}
            className="absolute inset-0 -z-10 rounded-full bg-white/22 border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_14px_rgba(0,0,0,0.3)]"
          />
        )}
        <AnimatedMoonIcon active={isDark} reduced={prefersReduced} />
        <span>Night</span>
      </button>
    </div>
  );
}
