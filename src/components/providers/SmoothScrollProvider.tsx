"use client";

import React, { createContext, useContext, useEffect, useRef, useCallback } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollContextValue {
  scrollVelocityRef: React.MutableRefObject<number>;
  scrollToTarget: (target: string | number | HTMLElement, offset?: number) => void;
  lockScroll: () => void;
  unlockScroll: () => void;
}

const ScrollContext = createContext<ScrollContextValue | null>(null);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef | null>(null);
  const scrollVelocityRef = useRef<number>(0);

  useEffect(() => {
    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    let unsubscribe: (() => void) | undefined;
    const attachScrollTrigger = () => {
      const lenis = lenisRef.current?.lenis;
      if (!lenis) return;
      const onScroll = (e: { velocity?: number }) => {
        scrollVelocityRef.current = e.velocity ?? 0;
        ScrollTrigger.update();
      };
      lenis.on("scroll", onScroll);
      unsubscribe = () => lenis.off("scroll", onScroll);
    };

    // Lenis attaches synchronously or on next frame
    const rafId = requestAnimationFrame(attachScrollTrigger);

    return () => {
      cancelAnimationFrame(rafId);
      unsubscribe?.();
      gsap.ticker.remove(update);
    };
  }, []);

  const scrollToTarget = useCallback(
    (target: string | number | HTMLElement, offset: number = -64) => {
      const lenis = lenisRef.current?.lenis;
      if (lenis) {
        lenis.scrollTo(target, {
          offset: typeof target === "number" ? 0 : offset,
          duration: 1.15,
          easing: (t: number) => 1 - Math.pow(1 - t, 3),
        });
      } else if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else if (typeof target === "string") {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  const lockScroll = useCallback(() => {
    lenisRef.current?.lenis?.stop();
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "hidden";
    }
  }, []);

  const unlockScroll = useCallback(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "";
    }
    lenisRef.current?.lenis?.start();
    // Refresh ScrollTrigger measurements cleanly after preloader clears
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  return (
    <ScrollContext.Provider
      value={{ scrollVelocityRef, scrollToTarget, lockScroll, unlockScroll }}
    >
      <ReactLenis
        root
        ref={lenisRef}
        options={{
          autoRaf: false,
          lerp: 0.085,
          smoothWheel: true,
          wheelMultiplier: 0.92,
          touchMultiplier: 1.4,
        }}
      >
        {children}
      </ReactLenis>
    </ScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) {
    throw new Error("useSmoothScroll must be used inside SmoothScrollProvider");
  }
  return ctx;
}
