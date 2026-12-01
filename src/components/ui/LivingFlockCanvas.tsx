"use client";

import React, { useEffect, useRef } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface Butterfly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  wingPhase: number;
  wingSpeed: number;
  colorA: string;
  colorB: string;
  angle: number;
}

interface SoaringBird {
  x: number;
  y: number;
  vx: number;
  vy: number;
  span: number;
  flapPhase: number;
  flapSpeed: number;
  alpha: number;
}

interface PaintEmber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  wobble: number;
}

interface WindRibbon {
  angle: number;
  dist: number;
  speed: number;
  length: number;
  curve: number;
  lineWidth: number;
  colorRgb: string;
  alpha: number;
}

interface SpeedMote {
  angle: number;
  dist: number;
  speed: number;
  size: number;
  colorRgb: string;
  alpha: number;
}

const BUTTERFLY_PALETTES: Array<[string, string]> = [
  ["#E02B20", "#F59E0B"],
  ["#0D9488", "#38BDF8"],
  ["#D97706", "#B91C1C"],
  ["#059669", "#FBBF24"],
];

const EMBER_COLORS = ["#E02B20", "#D97706", "#0D9488", "#1E3A8A", "#1F2937"];
const WIND_COLORS_RGB = ["11, 12, 16", "224, 43, 32", "13, 148, 136", "217, 119, 6"];

export function LivingFlockCanvas({
  className = "",
  diveFactorRef,
}: {
  className?: string;
  diveFactorRef?: React.MutableRefObject<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollVelocityRef } = useSmoothScroll();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(320, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const butterflyCount = isMobile ? 6 : 12;
    const birdCount = isMobile ? 4 : 8;
    const emberCount = isMobile ? 16 : 32;
    const windRibbonCount = isMobile ? 8 : 18;
    const speedMoteCount = isMobile ? 10 : 26;

    let smoothedSpeed = 0;
    let smoothedDir = 1;

    const butterflies: Butterfly[] = Array.from({ length: butterflyCount }, (_, i) => {
      const [colorA, colorB] = BUTTERFLY_PALETTES[i % BUTTERFLY_PALETTES.length];
      return {
        x: Math.random() * width,
        y: height * (0.14 + Math.random() * 0.72),
        vx: (Math.random() - 0.5) * 0.75 + (i % 2 === 0 ? 0.35 : -0.35),
        vy: (Math.random() - 0.5) * 0.45,
        size: 7 + Math.random() * 6.5,
        wingPhase: Math.random() * Math.PI * 2,
        wingSpeed: 0.14 + Math.random() * 0.08,
        colorA,
        colorB,
        angle: (Math.random() - 0.5) * 0.6,
      };
    });

    const birds: SoaringBird[] = Array.from({ length: birdCount }, (_, i) => ({
      x: Math.random() * width,
      y: height * (0.08 + Math.random() * 0.34),
      vx: (0.45 + Math.random() * 0.65) * (i % 3 === 0 ? -1 : 1),
      vy: (Math.random() - 0.5) * 0.12,
      span: 13 + Math.random() * 12,
      flapPhase: Math.random() * Math.PI * 2,
      flapSpeed: 0.055 + Math.random() * 0.035,
      alpha: 0.28 + Math.random() * 0.32,
    }));

    const embers: PaintEmber[] = Array.from({ length: emberCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.18 - Math.random() * 0.32,
      radius: 1.4 + Math.random() * 2.8,
      color: EMBER_COLORS[i % EMBER_COLORS.length],
      alpha: 0.22 + Math.random() * 0.45,
      wobble: Math.random() * Math.PI * 2,
    }));

    const windRibbons: WindRibbon[] = Array.from({ length: windRibbonCount }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      dist: 0.08 + Math.random() * 1.04,
      speed: 0.008 + Math.random() * 0.012,
      length: 55 + Math.random() * 90,
      curve: (Math.random() - 0.5) * 56,
      lineWidth: 1.2 + Math.random() * 2.0,
      colorRgb: WIND_COLORS_RGB[i % WIND_COLORS_RGB.length],
      alpha: 0.12 + Math.random() * 0.22,
    }));

    const speedMotes: SpeedMote[] = Array.from({ length: speedMoteCount }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      dist: 0.1 + Math.random() * 1.05,
      speed: 0.01 + Math.random() * 0.016,
      size: 1.4 + Math.random() * 1.8,
      colorRgb: WIND_COLORS_RGB[i % WIND_COLORS_RGB.length],
      alpha: 0.16 + Math.random() * 0.26,
    }));

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointer.vx = (nx - pointer.x) * 0.12;
      pointer.vy = (ny - pointer.y) * 0.12;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const drawButterfly = (b: Butterfly) => {
      const flap = Math.sin(b.wingPhase);
      const wingScaleX = 0.28 + Math.abs(flap) * 0.85;

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.angle);
      ctx.globalAlpha = 0.82;

      // Left painted wings
      ctx.save();
      ctx.scale(wingScaleX, 1);
      const gradL = ctx.createLinearGradient(-b.size, -b.size, 0, b.size);
      gradL.addColorStop(0, b.colorA);
      gradL.addColorStop(1, b.colorB);
      ctx.fillStyle = gradL;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-b.size * 1.15, -b.size * 1.1, -b.size * 1.35, -b.size * 0.1, -b.size * 0.2, b.size * 0.25);
      ctx.bezierCurveTo(-b.size * 0.95, b.size * 0.35, -b.size * 0.75, b.size * 1.0, 0, b.size * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Right painted wings
      ctx.save();
      ctx.scale(-wingScaleX, 1);
      const gradR = ctx.createLinearGradient(-b.size, -b.size, 0, b.size);
      gradR.addColorStop(0, b.colorA);
      gradR.addColorStop(1, b.colorB);
      ctx.fillStyle = gradR;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-b.size * 1.15, -b.size * 1.1, -b.size * 1.35, -b.size * 0.1, -b.size * 0.2, b.size * 0.25);
      ctx.bezierCurveTo(-b.size * 0.95, b.size * 0.35, -b.size * 0.75, b.size * 1.0, 0, b.size * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Sumi-e charcoal body stroke
      ctx.strokeStyle = "#0B0C10";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(0, -b.size * 0.45);
      ctx.lineTo(0, b.size * 0.55);
      ctx.stroke();

      ctx.restore();
    };

    const drawBird = (bird: SoaringBird) => {
      const lift = Math.sin(bird.flapPhase) * bird.span * 0.36;
      const dir = bird.vx >= 0 ? 1 : -1;

      ctx.save();
      ctx.translate(bird.x, bird.y);
      ctx.scale(dir, 1);
      ctx.strokeStyle = `rgba(11, 12, 16, ${bird.alpha})`;
      ctx.lineWidth = 1.8;
      ctx.lineCap = "round";

      ctx.beginPath();
      ctx.moveTo(-bird.span, lift);
      ctx.quadraticCurveTo(-bird.span * 0.42, -bird.span * 0.35 - lift * 0.3, 0, 0);
      ctx.quadraticCurveTo(bird.span * 0.42, -bird.span * 0.35 - lift * 0.3, bird.span, lift);
      ctx.stroke();
      ctx.restore();
    };

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const dt = Math.min(2.2, (now - lastTime) / 16.67);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Scroll surge outward from viewport center when diving along Z-axis
      const rawVel = scrollVelocityRef.current || 0;
      const absVel = Math.abs(rawVel);
      const rate = absVel > smoothedSpeed ? Math.min(1, 0.16 * dt) : Math.min(1, 0.06 * dt);
      smoothedSpeed += (absVel - smoothedSpeed) * rate;
      if (absVel > 0.25) {
        const targetDir = rawVel >= 0 ? 1 : -1;
        smoothedDir += (targetDir - smoothedDir) * Math.min(1, 0.18 * dt);
      }

      const velIntensity = Math.min(1, Math.max(0, (smoothedSpeed - 1.0) / 14));
      const diveMod = diveFactorRef
        ? 0.2 + 0.8 * Math.min(1, Math.max(0, diveFactorRef.current))
        : 1;
      const windIntensity = velIntensity * diveMod;

      const scrollSurge = Math.max(
        -13,
        Math.min(13, rawVel * (0.14 + 0.1 * windIntensity))
      );
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxR = Math.hypot(cx, cy);

      // 0. True-alpha radial watercolor wind ribbons & ink-wash speed motes during Z-dives
      if (windIntensity > 0.02) {
        const stepDir = smoothedDir >= 0 ? 1 : -1;

        for (const r of windRibbons) {
          r.dist += r.speed * (0.6 + windIntensity * 2.4) * stepDir * dt;
          if (r.dist > 1.15) r.dist = 0.08;
          if (r.dist < 0.06) r.dist = 1.12;

          const norm = Math.min(1, Math.max(0, (r.dist - 0.06) / 1.08));
          const edgeFade = Math.sin(norm * Math.PI);
          const ribbonAlpha = r.alpha * windIntensity * edgeFade;
          if (ribbonAlpha <= 0.005) continue;

          const cosA = Math.cos(r.angle);
          const sinA = Math.sin(r.angle);
          const rHead = r.dist * maxR;
          const streakLen = r.length * (0.45 + windIntensity * 0.95);
          const rTail = Math.max(12, rHead - streakLen);

          const x0 = cx + cosA * rTail;
          const y0 = cy + sinA * rTail;
          const x1 = cx + cosA * rHead;
          const y1 = cy + sinA * rHead;

          const mx = (x0 + x1) * 0.5 - sinA * r.curve * (0.5 + windIntensity * 0.5);
          const my = (y0 + y1) * 0.5 + cosA * r.curve * (0.5 + windIntensity * 0.5);

          const grad = ctx.createLinearGradient(x0, y0, x1, y1);
          grad.addColorStop(0, `rgba(${r.colorRgb}, 0)`);
          grad.addColorStop(0.5, `rgba(${r.colorRgb}, ${ribbonAlpha.toFixed(3)})`);
          grad.addColorStop(1, `rgba(${r.colorRgb}, 0)`);

          ctx.save();
          ctx.strokeStyle = grad;
          ctx.lineWidth = r.lineWidth * (0.8 + windIntensity * 0.6);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.quadraticCurveTo(mx, my, x1, y1);
          ctx.stroke();
          ctx.restore();
        }

        for (const m of speedMotes) {
          m.dist += m.speed * (0.6 + windIntensity * 2.6) * stepDir * dt;
          if (m.dist > 1.15) m.dist = 0.08;
          if (m.dist < 0.06) m.dist = 1.12;

          const norm = Math.min(1, Math.max(0, (m.dist - 0.06) / 1.08));
          const edgeFade = Math.sin(norm * Math.PI);
          const moteAlpha = m.alpha * windIntensity * edgeFade;
          if (moteAlpha <= 0.005) continue;

          const rPos = m.dist * maxR;
          const mx = cx + Math.cos(m.angle) * rPos;
          const my = cy + Math.sin(m.angle) * rPos;

          ctx.save();
          ctx.fillStyle = `rgba(${m.colorRgb}, ${moteAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(
            mx,
            my,
            m.size * (1.2 + windIntensity * 5.5),
            m.size * 0.75,
            m.angle,
            0,
            Math.PI * 2
          );
          ctx.fill();
          ctx.restore();
        }
      }

      // 1. Drifting ink & gold paint embers
      for (const e of embers) {
        e.wobble += 0.025 * dt;
        const dxCenter = e.x - cx;
        const dyCenter = e.y - cy;
        const distCenter = Math.hypot(dxCenter, dyCenter) || 1;

        e.x += (e.vx + Math.sin(e.wobble) * 0.28 + (dxCenter / distCenter) * scrollSurge * 0.45) * dt;
        e.y += (e.vy + (dyCenter / distCenter) * scrollSurge * 0.45) * dt;

        if (e.x < -30) e.x = width + 25;
        if (e.x > width + 30) e.x = -25;
        if (e.y < -30) e.y = height + 25;
        if (e.y > height + 30) e.y = -25;

        ctx.save();
        ctx.globalAlpha = e.alpha;
        ctx.fillStyle = e.color;
        ctx.beginPath();
        ctx.ellipse(e.x, e.y, e.radius * 1.3, e.radius * 0.85, e.wobble, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Soaring ink silhouette birds
      for (const bird of birds) {
        bird.flapPhase += bird.flapSpeed * dt;
        const dxCenter = bird.x - cx;
        bird.x += (bird.vx + (dxCenter / (width * 0.5)) * scrollSurge * 0.35) * dt;
        bird.y += (bird.vy + Math.sin(bird.flapPhase * 0.5) * 0.16) * dt;

        if (bird.x < -60) bird.x = width + 55;
        if (bird.x > width + 60) bird.x = -55;
        if (bird.y < 30) bird.y = height * 0.38;
        if (bird.y > height * 0.55) bird.y = height * 0.1;

        drawBird(bird);
      }

      // 3. Fluttering painterly butterflies
      for (const b of butterflies) {
        b.wingPhase += (b.wingSpeed + Math.abs(scrollSurge) * 0.015) * dt;

        // Gentle cursor wind interaction
        if (pointer.active) {
          const dx = b.x - pointer.x;
          const dy = b.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            const push = ((140 - dist) / 140) * 0.45;
            b.vx += ((dx / dist) * push + pointer.vx * 0.04) * dt;
            b.vy += ((dy / dist) * push + pointer.vy * 0.04) * dt;
          }
        }

        // Z-axis scroll radial surge past camera
        const dxC = b.x - cx;
        const dyC = b.y - cy;
        const distC = Math.hypot(dxC, dyC) || 1;
        b.x += (b.vx + (dxC / distC) * scrollSurge * 0.65) * dt;
        b.y += (b.vy + Math.sin(b.wingPhase * 0.35) * 0.42 + (dyC / distC) * scrollSurge * 0.5) * dt;

        // Gentle damping back toward natural cruise
        b.vx *= 0.992;
        b.vy *= 0.985;
        if (Math.abs(b.vx) < 0.25) b.vx += (Math.random() - 0.5) * 0.16;

        b.angle = Math.atan2(b.vy, b.vx) * 0.35;

        if (b.x < -40) b.x = width + 35;
        if (b.x > width + 40) b.x = -35;
        if (b.y < 30) b.y = height - 40;
        if (b.y > height - 20) b.y = 50;

        drawButterfly(b);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [scrollVelocityRef, diveFactorRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
