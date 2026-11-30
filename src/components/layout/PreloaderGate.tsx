"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Volume2, VolumeX, Sparkles } from "lucide-react";
import { useSound } from "@/components/providers/SoundProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { PROFILE } from "@/data/portfolio";

export function PreloaderGate() {
  const { hasEntered, enterWithSound, enterSilently } = useSound();
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  // Lock page scroll while preloader gate is open
  useEffect(() => {
    if (!hasEntered) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => unlockScroll();
  }, [hasEntered, lockScroll, unlockScroll]);

  // Smooth 1.2s ink-stroke boot animation
  useEffect(() => {
    if (hasEntered) return;
    const durationMs = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);
      setProgress(pct);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setReady(true);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasEntered]);

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.div
          key="arena-preloader-gate"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -28,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF] px-6 text-[#0B0C10]"
          role="dialog"
          aria-modal="true"
          aria-label="Enter Fajar Studio Portfolio"
        >
          {/* Subtle top & bottom ArenaNet pitch-black frame strips */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-[#0B0C10]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-[#0B0C10]" />

          {/* Subtle corner registration marks */}
          <div className="pointer-events-none absolute left-6 top-6 hidden font-mono text-[11px] tracking-[0.22em] text-[#6B7280] sm:block">
            STUDIO.ENG // BUILD 04
          </div>
          <div className="pointer-events-none absolute right-6 top-6 hidden font-mono text-[11px] tracking-[0.22em] text-[#6B7280] sm:block">
            DEPTH PORTAL READY
          </div>

          <div className="relative flex w-full max-w-xl flex-col items-center text-center">
            {/* ArenaNet Serif Eyebrow */}
            <p className="font-serif text-[11px] font-semibold tracking-[0.36em] text-[#E02B20] uppercase sm:text-xs">
              {PROFILE.monogram}
            </p>

            {/* Studio Monogram Heading */}
            <h1 className="mt-4 font-display text-5xl font-extrabold leading-[0.94] tracking-tight text-[#0B0C10] uppercase sm:text-6xl">
              MUHAMMAD FAJAR ALHANIEF
            </h1>
            <p className="mt-2.5 text-sm font-medium text-[#4B5563] sm:text-base">
              Living Concept-Art Portfolio · Z-Axis Depth World
            </p>

            {/* Sumi-e Ink Stroke Progress Gauge */}
            <div className="mt-9 w-full max-w-md">
              <div className="mb-2 flex items-center justify-between font-mono text-xs tracking-[0.2em] text-[#4B5563]">
                <span>{ready ? "CANVAS INITIALIZED" : "RENDERING DEPTH REALMS"}</span>
                <span className="font-semibold text-[#0B0C10]">{progress}%</span>
              </div>

              {/* Expressive tapered brush stroke SVG bar */}
              <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#F1EFEA] p-[2px]">
                <div
                  className="h-full rounded-full transition-none"
                  style={{
                    width: `${progress}%`,
                    background:
                      "linear-gradient(90deg, #0B0C10 0%, #991B1B 48%, #E02B20 82%, #D97706 100%)",
                  }}
                />
              </div>
            </div>

            {/* Sound Gate Choice — Browser Autoplay Compliant */}
            <div className="mt-9 min-h-[122px] w-full">
              {ready ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center gap-3.5"
                >
                  <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={enterWithSound}
                      className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#E02B20] px-7 py-3.5 font-serif text-xs font-bold tracking-[0.2em] text-white uppercase shadow-[0_10px_28px_-8px_rgba(224,43,32,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E02B20] sm:w-auto"
                    >
                      <Volume2 className="h-4 w-4 transition-transform group-hover:scale-110" />
                      <span>ENTER WORLD WITH SOUND ♪</span>
                    </button>

                    <button
                      type="button"
                      onClick={enterSilently}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#0B0C10]/25 bg-white px-6 py-3.5 font-serif text-xs font-semibold tracking-[0.2em] text-[#0B0C10] uppercase transition-all duration-200 hover:border-[#0B0C10] hover:bg-[#F6F5F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0C10] sm:w-auto"
                    >
                      <VolumeX className="h-4 w-4 text-[#4B5563]" />
                      <span>ENTER SILENTLY</span>
                    </button>
                  </div>

                  <p className="inline-flex items-center gap-1.5 text-xs text-[#6B7280]">
                    <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
                    <span>
                      Adaptive studio ambient score &amp; tactile portal SFX — toggleable anytime in the top bar.
                    </span>
                  </p>
                </motion.div>
              ) : (
                <div className="flex items-center justify-center pt-4 font-mono text-[11px] tracking-[0.22em] text-[#9CA3AF] uppercase">
                  PREPARING AUDIO &amp; MULTI-PLANE CONCEPT ART...
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
