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
  const isProgrammaticScrollRef = useRef<boolean>(false);
  const programmaticUntilRef = useRef<number>(0);
  const isScrollLockedRef = useRef<boolean>(false);

  useEffect(() => {
    const MAX_PX_PER_SEC = 620;
    const MAX_BUDGET_PX = 95;
    const MAX_LEAD_PX = 140;
    const REALM_CHECKPOINTS = [0.06, 0.37, 0.68, 0.96] as const;
    const CHECKPOINT_RADIUS = 0.025;
    const LATCH_DURATION_MS = 380;

    let budgetPx = MAX_BUDGET_PX;
    let lastWheelTime = 0;
    let lastManualWheelTime = 0;
    let prevProgress: number | null = null;
    let latchUntil = 0;
    let latchDirection = 0;

    const getDepthWorldMetrics = () => {
      if (window.innerWidth < 1024) return null;
      const depthWorld = document.getElementById("depth-world");
      if (!depthWorld) return null;
      const rect = depthWorld.getBoundingClientRect();
      const inDepthWorld = rect.top <= 2 && rect.bottom >= window.innerHeight - 2;
      if (!inDepthWorld) return null;
      const scrollSpan = rect.height - window.innerHeight;
      if (scrollSpan <= 0) return null;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollSpan));
      return { rect, scrollSpan, progress };
    };

    const resetDepthScrollState = () => {
      budgetPx = MAX_BUDGET_PX;
      lastWheelTime = 0;
      prevProgress = null;
      latchUntil = 0;
      latchDirection = 0;
    };

    const update = (time: number) => {
      const lenis = lenisRef.current?.lenis;
      if (!lenis) return;

      if (isScrollLockedRef.current || lenis.isStopped) {
        resetDepthScrollState();
        lenis.raf(time * 1000);
        return;
      }

      const now = performance.now();
      const isProgrammatic =
        isProgrammaticScrollRef.current && now < programmaticUntilRef.current;
      if (isProgrammaticScrollRef.current && !isProgrammatic) {
        isProgrammaticScrollRef.current = false;
      }

      const metrics = getDepthWorldMetrics();
      if (!metrics) {
        resetDepthScrollState();
      } else {
        const { rect, scrollSpan, progress } = metrics;
        const isManualWheelActive = !isProgrammatic && now - lastManualWheelTime < 2000;

        if (isManualWheelActive) {
          // Clamp Lenis lead distance so wheel momentum cannot pile up inside #depth-world
          const lead = lenis.targetScroll - lenis.animatedScroll;
          if (Math.abs(lead) > MAX_LEAD_PX) {
            lenis.targetScroll =
              lenis.animatedScroll + Math.sign(lead) * MAX_LEAD_PX;
          }

          // Realm Checkpoint Brake: engage 380ms latch when entering a dwell zone from outside
          if (prevProgress !== null && Math.abs(progress - prevProgress) > 1e-6) {
            const motionDir = Math.sign(progress - prevProgress);
            for (const checkpoint of REALM_CHECKPOINTS) {
              const wasInZone =
                Math.abs(prevProgress - checkpoint) <= CHECKPOINT_RADIUS;
              const isInZone =
                Math.abs(progress - checkpoint) <= CHECKPOINT_RADIUS;
              const crossedOver =
                (prevProgress < checkpoint - CHECKPOINT_RADIUS &&
                  progress > checkpoint + CHECKPOINT_RADIUS) ||
                (prevProgress > checkpoint + CHECKPOINT_RADIUS &&
                  progress < checkpoint - CHECKPOINT_RADIUS);

              if (!wasInZone && (isInZone || crossedOver)) {
                latchUntil = now + LATCH_DURATION_MS;
                latchDirection = motionDir;
                const checkpointScroll =
                  window.scrollY + rect.top + checkpoint * scrollSpan;
                if (
                  (motionDir > 0 && lenis.targetScroll > checkpointScroll) ||
                  (motionDir < 0 && lenis.targetScroll < checkpointScroll)
                ) {
                  lenis.targetScroll = checkpointScroll;
                }
                break;
              }
            }
          }
        }

        prevProgress = progress;
      }

      lenis.raf(time * 1000);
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

    const dropWheelEvent = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    };

    // Time-based speed governor (620px/s, 95px window) + Realm checkpoint momentum latch
    // active inside #depth-world on desktop so rapid wheel/trackpad spam cannot skip Realms.
    const onWheel = (e: WheelEvent) => {
      if (!e.isTrusted || e.ctrlKey) return;
      const targetEl =
        e.target instanceof Element
          ? e.target
          : e.target instanceof Node
            ? e.target.parentElement
            : null;
      if (
        targetEl?.closest(
          '[role="dialog"], [data-lenis-prevent], [data-lenis-prevent-wheel]'
        )
      ) {
        return;
      }
      if (isScrollLockedRef.current || window.innerWidth < 1024) return;

      const metrics = getDepthWorldMetrics();
      if (!metrics) return;

      let pixelDeltaY = e.deltaY;
      if (e.deltaMode === 1) pixelDeltaY *= 16;
      else if (e.deltaMode === 2) pixelDeltaY *= window.innerHeight;

      if (Math.abs(pixelDeltaY) < 0.01) return;

      const now = performance.now();
      isProgrammaticScrollRef.current = false;
      lastManualWheelTime = now;

      const dir = Math.sign(pixelDeltaY);

      if (now < latchUntil) {
        if (dir === latchDirection) {
          dropWheelEvent(e);
          return;
        }
        latchUntil = 0;
        latchDirection = 0;
      }

      if (lastWheelTime > 0) {
        const elapsedSec = Math.max(0, (now - lastWheelTime) / 1000);
        budgetPx = Math.min(MAX_BUDGET_PX, budgetPx + elapsedSec * MAX_PX_PER_SEC);
      } else {
        budgetPx = MAX_BUDGET_PX;
      }
      lastWheelTime = now;

      const absDelta = Math.abs(pixelDeltaY);
      if (budgetPx < 1) {
        dropWheelEvent(e);
        return;
      }

      if (absDelta > budgetPx) {
        const allowedDelta = dir * budgetPx;
        budgetPx = 0;

        dropWheelEvent(e);

        const clampedEvent = new WheelEvent("wheel", {
          deltaX: e.deltaX,
          deltaY: allowedDelta,
          deltaZ: e.deltaZ,
          deltaMode: 0,
          clientX: e.clientX,
          clientY: e.clientY,
          ctrlKey: e.ctrlKey,
          shiftKey: e.shiftKey,
          altKey: e.altKey,
          metaKey: e.metaKey,
          bubbles: true,
          cancelable: true,
        });
        const dispatchTarget = e.target instanceof EventTarget ? e.target : window;
        dispatchTarget.dispatchEvent(clampedEvent);
        return;
      }

      budgetPx -= absDelta;
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });

    return () => {
      cancelAnimationFrame(rafId);
      unsubscribe?.();
      window.removeEventListener("wheel", onWheel, { capture: true });
      gsap.ticker.remove(update);
    };
  }, []);

  const scrollToTarget = useCallback(
    (target: string | number | HTMLElement, offset: number = -64) => {
      const lenis = lenisRef.current?.lenis;
      if (lenis) {
        isProgrammaticScrollRef.current = true;
        programmaticUntilRef.current = performance.now() + 1500;
        lenis.scrollTo(target, {
          offset: typeof target === "number" ? 0 : offset,
          duration: 1.15,
          easing: (t: number) => 1 - Math.pow(1 - t, 3),
          onComplete: () => {
            isProgrammaticScrollRef.current = false;
          },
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
    isScrollLockedRef.current = true;
    lenisRef.current?.lenis?.stop();
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "hidden";
    }
  }, []);

  const unlockScroll = useCallback(() => {
    isScrollLockedRef.current = false;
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
          lerp: 0.075,
          smoothWheel: true,
          wheelMultiplier: 0.88,
          touchMultiplier: 1.4,
          prevent: (node: HTMLElement) =>
            node.getAttribute("role") === "dialog" ||
            node.hasAttribute("data-lenis-prevent"),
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
