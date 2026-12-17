import { useEffect, useRef } from 'react';

interface NightStarfieldProps {
  active: boolean;
}

interface StarParticle {
  nx: number;
  ny: number;
  coreRadius: number;
  glowRadius: number;
  minAlpha: number;
  maxAlpha: number;
  f1: number;
  f2: number;
  f3: number;
  p1: number;
  p2: number;
  p3: number;
  rgb: string;
}

// Natural stellar color temperatures (cool blue-white, pure white, soft warm-white)
const STAR_RGB = [
  '255, 255, 255',
  '232, 240, 255',
  '214, 228, 255',
  '246, 238, 255',
  '255, 246, 228',
];

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function isInSkyRegion(nx: number, ny: number): boolean {
  if (ny > 0.56) return false;
  if (nx > 0.24 && nx < 0.74 && ny > 0.39) return false;
  if (nx > 0.32 && nx < 0.66 && ny > 0.34) return false;
  return true;
}

function createStars(count: number): StarParticle[] {
  const rand = seededRandom(89137);
  const stars: StarParticle[] = [];

  let attempts = 0;
  while (stars.length < count && attempts < count * 10) {
    attempts++;
    const nx = 0.015 + rand() * 0.97;
    const ny = 0.025 + rand() * 0.52;
    if (!isInSkyRegion(nx, ny)) continue;

    // Slight natural clustering along the Milky Way arc
    const milkyWayDist = Math.abs((nx - 0.45) * 1.15 + (ny - 0.22) * 0.55);
    const inBand = milkyWayDist < 0.22;
    if (!inBand && rand() > 0.58) continue;

    const tier = rand();
    const isProminent = tier > 0.86;
    const isMedium = tier > 0.48 && !isProminent;

    stars.push({
      nx,
      ny,
      coreRadius: isProminent ? 1.15 + rand() * 0.45 : isMedium ? 0.75 + rand() * 0.35 : 0.45 + rand() * 0.3,
      glowRadius: isProminent ? 5.5 + rand() * 3.5 : isMedium ? 3.2 + rand() * 2.0 : 2.0 + rand() * 1.2,
      minAlpha: isProminent ? 0.12 : 0.06,
      maxAlpha: isProminent ? 0.95 : isMedium ? 0.72 : 0.48,
      // Three irrational-ratio frequencies for organic non-repeating atmospheric scintillation
      f1: 0.65 + rand() * 1.35,
      f2: 1.41 + rand() * 1.85,
      f3: 2.73 + rand() * 2.15,
      p1: rand() * Math.PI * 2,
      p2: rand() * Math.PI * 2,
      p3: rand() * Math.PI * 2,
      rgb: STAR_RGB[Math.floor(rand() * STAR_RGB.length)],
    });
  }

  return stars;
}

const STARS = createStars(140);

export function NightStarfield({ active }: NightStarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number) => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      // Additive optical light blending so stars illuminate naturally into the night sky
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const t = now * 0.001;

      for (let i = 0; i < STARS.length; i++) {
        const s = STARS[i];

        // Multi-harmonic wave normalized to [0..1], then shaped with power curve for realistic sparkle peaks
        const raw =
          0.5 +
          0.26 * Math.sin(t * s.f1 + s.p1) +
          0.15 * Math.sin(t * s.f2 + s.p2) +
          0.09 * Math.sin(t * s.f3 + s.p3);
        const clamped = Math.max(0, Math.min(1, raw));
        const shimmer = Math.pow(clamped, 1.85);

        const horizonFade = s.ny > 0.43 ? Math.max(0, 1 - (s.ny - 0.43) / 0.13) : 1;
        const alpha = (s.minAlpha + (s.maxAlpha - s.minAlpha) * shimmer) * horizonFade;
        if (alpha <= 0.015) continue;

        const x = s.nx * width;
        const y = s.ny * height;
        const glowR = s.glowRadius * (0.78 + 0.36 * shimmer);
        const coreR = s.coreRadius * (0.85 + 0.25 * shimmer);

        // Soft optical radial light falloff (no hard geometric circles or lines)
        const grad = ctx.createRadialGradient(x, y, 0, x, y, glowR);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        grad.addColorStop(0.22, `rgba(${s.rgb}, ${alpha * 0.68})`);
        grad.addColorStop(0.55, `rgba(${s.rgb}, ${alpha * 0.16})`);
        grad.addColorStop(1, `rgba(${s.rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Pinpoint luminous star center
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 1.05)})`;
        ctx.beginPath();
        ctx.arc(x, y, coreR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (!active) {
      ctx.clearRect(0, 0, width, height);
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    if (prefersReducedMotion) {
      drawFrame(1200);
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    const loop = (now: number) => {
      drawFrame(now);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 z-[4] w-full h-full pointer-events-none transition-opacity duration-[1200ms] ease-out ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
