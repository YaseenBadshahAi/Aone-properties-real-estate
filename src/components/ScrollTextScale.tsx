import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

interface ScrollScaleTextProps {
  children: ReactNode;
  className?: string;
  minScale?: number;
  peakScale?: number;
  exitScale?: number;
}

/**
 * Continuously scrubs element scale (small -> big -> small) and subtle vertical
 * drift directly with page scroll progress, matching kinetic typography transitions.
 */
export function ScrollScaleText({
  children,
  className = '',
  minScale = 0.78,
  peakScale = 1.02,
  exitScale = 0.86,
}: ScrollScaleTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.3,
  });

  const scale = useTransform(
    smoothProgress,
    [0, 0.36, 0.55, 1],
    [minScale, peakScale, 1, exitScale]
  );
  const y = useTransform(smoothProgress, [0, 0.38, 0.68, 1], [34, 0, 0, -24]);
  const opacity = useTransform(smoothProgress, [0, 0.24, 0.76, 1], [0.18, 1, 1, 0.28]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className="overflow-x-clip">
      <motion.div
        style={{ scale, y, opacity }}
        className={`will-change-transform origin-center ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
