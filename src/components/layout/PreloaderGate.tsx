"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSound } from "@/components/providers/SoundProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const SOUNDWAVE_BARS = [
  { delay: 0, duration: 0.9, frames: [0.35, 1, 0.4] },
  { delay: 0.15, duration: 0.75, frames: [0.85, 0.3, 1] },
  { delay: 0.3, duration: 0.95, frames: [0.45, 0.95, 0.35] },
] as const;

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

  const formattedProgress = String(progress).padStart(2, "0");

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
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF] px-6 text-[#121418]"
          role="dialog"
          aria-modal="true"
          aria-label="Enter Muhammad Fajar Alhanief Portfolio"
        >
          {/* Subtle top & bottom ArenaNet pitch-black frame strips */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[#0B0C10]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[#0B0C10]" />

          <div className="relative flex w-full max-w-2xl flex-col items-center text-center">
            {/* ArenaNet Wide-Tracked Serif Eyebrow */}
            <p className="font-serif text-[11px] font-semibold tracking-[0.38em] text-[#E02B20] uppercase sm:text-xs">
              FULLSTACK SOFTWARE ENGINEER
            </p>

            {/* Museum-Grade Studio Title Card */}
            <h1 className="mt-5 font-display text-5xl font-extrabold leading-[0.92] tracking-tight text-[#121418] uppercase sm:text-6xl md:text-7xl">
              MUHAMMAD FAJAR ALHANIEF, S.KOM
            </h1>
            <p className="mt-3.5 text-sm font-normal tracking-[0.02em] text-[#4B5563] sm:text-base">
              Enterprise Systems, Maritime Billing &amp; API Architecture
            </p>

            {/* Morphing 1px Architectural Hairline -> Entry Actions */}
            <div className="mt-10 flex min-h-[72px] w-full max-w-md items-center justify-center">
              <AnimatePresence mode="wait">
                {!ready ? (
                  <motion.div
                    key="preloader-hairline"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{
                      opacity: 0,
                      y: -6,
                      transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                    }}
                    className="flex w-full flex-col items-end gap-2.5"
                  >
                    <span className="font-mono text-xs tabular-nums tracking-[0.22em] text-[#4B5563]">
                      {formattedProgress}
                    </span>
                    <div className="relative h-px w-full bg-neutral-200">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#E02B20] transition-none"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="preloader-actions"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row"
                  >
                    <button
                      type="button"
                      onClick={enterWithSound}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-none bg-[#E02B20] px-7 py-3.5 font-serif text-xs font-bold tracking-[0.22em] text-white uppercase transition-colors duration-200 hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E02B20] sm:w-auto"
                    >
                      <span
                        className="flex h-3 items-end gap-[2px]"
                        aria-hidden="true"
                      >
                        {SOUNDWAVE_BARS.map((bar, idx) => (
                          <motion.span
                            key={idx}
                            className="h-full w-[1.5px] origin-bottom bg-white"
                            animate={{ scaleY: [...bar.frames] }}
                            transition={{
                              duration: bar.duration,
                              repeat: Infinity,
                              repeatType: "mirror",
                              ease: "easeInOut",
                              delay: bar.delay,
                            }}
                          />
                        ))}
                      </span>
                      <span>ENTER WITH AUDIO</span>
                    </button>

                    <button
                      type="button"
                      onClick={enterSilently}
                      className="inline-flex w-full cursor-pointer items-center justify-center rounded-none border border-[#121418]/25 bg-white px-6 py-3.5 font-serif text-xs font-semibold tracking-[0.22em] text-[#121418] uppercase transition-colors duration-200 hover:border-[#121418] hover:bg-[#F6F5F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121418] sm:w-auto"
                    >
                      <span>ENTER MUTED</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
