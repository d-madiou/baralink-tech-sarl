"use client";

import { useEffect, useRef } from "react";

/**
 * Animated 3D particle wave (brand sky/cyan dots, rare gold glints) drawn on a canvas.
 * - Pauses when off-screen or when the tab is hidden.
 * - Renders a single still frame when the user prefers reduced motion.
 */
export function HeroWave({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const COLS = 110;
    const ROWS = 46;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let start = performance.now();

    // Pre-computed gold glints (stable positions)
    const glints = new Set<number>();
    for (let i = 0; i < 14; i++)
      glints.add(Math.floor(Math.random() * COLS * ROWS));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const t = (time - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      const fov = width * 0.95;
      const horizon = height * 0.3;
      const camHeight = height * 0.46;

      for (let r = 0; r < ROWS; r++) {
        // depth: far (r=0) → near (r=ROWS-1)
        const z = 1 + (ROWS - 1 - r) * 0.18;
        for (let c = 0; c < COLS; c++) {
          const x = (c / (COLS - 1) - 0.5) * 9;
          const y =
            Math.sin(x * 0.55 + t * 0.45) * 0.55 +
            Math.cos(z * 0.6 - t * 0.35 + x * 0.15) * 0.45 +
            Math.sin((x + z) * 0.3 + t * 0.25) * 0.3;

          const scale = fov / (z * 6);
          const sx = width * 0.62 + x * scale;
          const sy = horizon + (camHeight - y * height * 0.17) / z;
          if (sx < -10 || sx > width + 10 || sy < -10 || sy > height + 10)
            continue;

          const depth = 1 - (z - 1) / ((ROWS - 1) * 0.18); // 1 near → 0 far
          const edge = Math.sin((c / (COLS - 1)) * Math.PI); // fade at the sides
          const crest = Math.max(0, y) * 0.6;
          const alpha = Math.min(
            1,
            (0.14 + depth * 0.85 + crest * 0.4) * (0.4 + edge * 0.6),
          );
          const size = 0.8 + depth * 2;

          const idx = r * COLS + c;
          if (glints.has(idx)) {
            ctx.fillStyle = `rgba(242, 179, 61, ${Math.min(1, alpha + 0.2)})`;
          } else if ((r + c) % 7 === 0) {
            ctx.fillStyle = `rgba(127, 211, 255, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(61, 165, 244, ${alpha})`;
          }
          ctx.fillRect(sx, sy, size, size);
        }
      }
    };

    const loop = (time: number) => {
      draw(time);
      if (visible && !reduce) frame = requestAnimationFrame(loop);
    };

    resize();
    if (reduce) {
      start = performance.now() - 4000;
      draw(performance.now());
    } else {
      frame = requestAnimationFrame(loop);
    }

    const onResize = () => {
      resize();
      if (reduce) draw(performance.now());
    };
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting && !document.hidden;
      if (visible && !was && !reduce) frame = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    const onVisibility = () => {
      const was = visible;
      visible = !document.hidden;
      if (visible && !was && !reduce) frame = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
