import { useEffect, useRef } from 'react';

interface CloudMistOverlayProps {
  isDark: boolean;
}

interface CloudLobe {
  ox: number;
  oy: number;
  rx: number;
  ry: number;
  weight: number;
}

interface CloudCluster {
  x: number; // normalized [0..1]
  y: number; // normalized [0..1]
  speed: number; // normalized units per second
  bobFreq: number;
  bobAmp: number;
  phase: number;
  dayAlpha: number;
  nightAlpha: number;
  scaleX: number;
  scaleY: number;
  skyOnlyDay?: boolean;
  lobes: CloudLobe[];
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildClusterLobes(rand: () => number, count: number): CloudLobe[] {
  const lobes: CloudLobe[] = [];
  for (let i = 0; i < count; i++) {
    lobes.push({
      ox: (rand() - 0.5) * 1.4,
      oy: (rand() - 0.5) * 0.45,
      rx: 0.45 + rand() * 0.55,
      ry: 0.38 + rand() * 0.42,
      weight: 0.45 + rand() * 0.55,
    });
  }
  return lobes;
}

function createCloudClusters(): CloudCluster[] {
  const rand = seededRandom(73519);
  const clusters: CloudCluster[] = [];

  // 1. Sea-of-clouds valley puffs gliding smoothly across lower half (y: 0.58 - 0.96)
  for (let i = 0; i < 20; i++) {
    const isForeground = i >= 14;
    clusters.push({
      x: rand() * 1.3 - 0.15,
      y: isForeground ? 0.78 + rand() * 0.18 : 0.57 + rand() * 0.24,
      speed: (isForeground ? 0.011 : 0.0065) + rand() * 0.007,
      bobFreq: 0.2 + rand() * 0.25,
      bobAmp: 0.004 + rand() * 0.006,
      phase: rand() * Math.PI * 2,
      dayAlpha: isForeground ? 0.16 + rand() * 0.1 : 0.18 + rand() * 0.12,
      nightAlpha: isForeground ? 0.11 + rand() * 0.07 : 0.12 + rand() * 0.09,
      scaleX: (isForeground ? 0.22 : 0.18) + rand() * 0.14,
      scaleY: (isForeground ? 0.08 : 0.065) + rand() * 0.045,
      lobes: buildClusterLobes(rand, 5),
    });
  }

  // 2. High-altitude delicate cirrus wisps in upper sky (visible gently in Day Mode)
  for (let i = 0; i < 8; i++) {
    clusters.push({
      x: rand() * 1.3 - 0.15,
      y: 0.1 + rand() * 0.3,
      speed: 0.0045 + rand() * 0.0045,
      bobFreq: 0.15 + rand() * 0.2,
      bobAmp: 0.003 + rand() * 0.004,
      phase: rand() * Math.PI * 2,
      dayAlpha: 0.12 + rand() * 0.08,
      nightAlpha: 0.025 + rand() * 0.02,
      scaleX: 0.2 + rand() * 0.16,
      scaleY: 0.045 + rand() * 0.03,
      skyOnlyDay: true,
      lobes: buildClusterLobes(rand, 4),
    });
  }

  return clusters;
}

const CLOUDS = createCloudClusters();

export function CloudMistOverlay({ isDark }: CloudMistOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetDarkRef = useRef<number>(isDark ? 1 : 0);

  useEffect(() => {
    targetDarkRef.current = isDark ? 1 : 0;
  }, [isDark]);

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
    let lastTime = performance.now();
    let darkBlend = targetDarkRef.current;

    // Clone positions locally so drift updates smoothly per instance
    const positions = CLOUDS.map((c) => c.x);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) * 0.001));
      lastTime = now;

      // Smoothly interpolate cloud lighting between Day and Night over ~1.1s
      const target = targetDarkRef.current;
      darkBlend += (target - darkBlend) * Math.min(1, dt * 3.2);

      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.001;

      // Cloud RGB smoothly blends from crisp sunlit cloud white -> moonlit alpine slate-silver
      const r = Math.round(252 - darkBlend * 118); // 252 -> 134
      const g = Math.round(253 - darkBlend * 102); // 253 -> 151
      const b = Math.round(255 - darkBlend * 62); // 255 -> 193

      for (let i = 0; i < CLOUDS.length; i++) {
        const c = CLOUDS[i];

        if (!prefersReducedMotion) {
          positions[i] += c.speed * dt;
          if (positions[i] > 1.25) {
            positions[i] = -0.25;
          }
        }

        const cx = positions[i] * width;
        const cy = (c.y + Math.sin(t * c.bobFreq + c.phase) * c.bobAmp) * height;
        const baseAlpha = c.dayAlpha * (1 - darkBlend) + c.nightAlpha * darkBlend;

        // Keep central architectural glass house crystal sharp by gently attenuating clouds directly over it
        const distFromHouseX = Math.abs(positions[i] - 0.5) / 0.24;
        const inHouseVerticalBand = c.y > 0.38 && c.y < 0.72;
        const houseMask =
          inHouseVerticalBand && distFromHouseX < 1
            ? 0.22 + 0.78 * (distFromHouseX * distFromHouseX)
            : 1;

        const clusterAlpha = baseAlpha * houseMask;
        if (clusterAlpha <= 0.006) continue;

        const wScale = c.scaleX * width;
        const hScale = c.scaleY * height;

        for (let j = 0; j < c.lobes.length; j++) {
          const lobe = c.lobes[j];
          const lx = cx + lobe.ox * wScale * 0.65;
          const ly = cy + lobe.oy * hScale * 0.65;
          const radX = lobe.rx * wScale;
          const radY = lobe.ry * hScale;
          const maxR = Math.max(radX, radY);
          if (maxR <= 1) continue;

          const alpha = clusterAlpha * lobe.weight;

          ctx.save();
          ctx.translate(lx, ly);
          ctx.scale(radX / maxR, radY / maxR);

          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, maxR);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha})`);
          grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, ${alpha * 0.52})`);
          grad.addColorStop(0.76, `rgba(${r}, ${g}, ${b}, ${alpha * 0.14})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, maxR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (prefersReducedMotion) {
      drawFrame(lastTime);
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 z-[3] w-full h-full pointer-events-none"
    />
  );
}
