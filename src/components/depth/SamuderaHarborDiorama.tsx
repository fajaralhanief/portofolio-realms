"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface SamuderaDioramaLayerRefs {
  harborRef: React.RefObject<HTMLDivElement | null>;
  vesselRef: React.RefObject<HTMLDivElement | null>;
  wavesRef: React.RefObject<HTMLDivElement | null>;
}

interface SamuderaHarborDioramaProps {
  alt: string;
  layerRefs?: SamuderaDioramaLayerRefs;
  scrollMode?: "controlled" | "mobile";
  className?: string;
}

export const SAMUDERA_DIORAMA_LAYERS = {
  harbor: "/art/samudera/r1-harbor.webp",
  vessel: "/art/samudera/r1-vessel.webp",
  waves: "/art/samudera/r1-waves.webp",
} as const;

/**
 * Realm 01 — Samudera Indonesia Harbor 3-Plane True-Alpha Diorama
 * Renders 3 unclipped, feathered transparent WebP planes with normal alpha compositing
 * (NO mix-blend-multiply, NO overflow-hidden) so the zoomed gantry cranes & golden sunset
 * tower behind the container vessel while full 16:9 foreground waves surge across the lower
 * crimson waterline.
 */
export function SamuderaHarborDiorama({
  alt,
  layerRefs,
  scrollMode = "controlled",
  className,
}: SamuderaHarborDioramaProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const localHarborRef = useRef<HTMLDivElement | null>(null);
  const localVesselRef = useRef<HTMLDivElement | null>(null);
  const localWavesRef = useRef<HTMLDivElement | null>(null);

  const harborRef = layerRefs?.harborRef ?? localHarborRef;
  const vesselRef = layerRefs?.vesselRef ?? localVesselRef;
  const wavesRef = layerRefs?.wavesRef ?? localWavesRef;

  // Standalone bidirectional scroll scrubbing for mobile vertical chapter (< 1024px)
  useGSAP(
    () => {
      if (scrollMode !== "mobile") return;
      const stage = stageRef.current;
      const harborEl = harborRef.current;
      const vesselEl = vesselRef.current;
      const wavesEl = wavesRef.current;
      if (!stage || !harborEl || !vesselEl || !wavesEl) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            defaults: { ease: "none", force3D: true },
            scrollTrigger: {
              trigger: stage,
              start: "top 88%",
              end: "bottom 12%",
              scrub: 0.85,
            },
          });

          tl.fromTo(
            harborEl,
            { scale: 1.22, xPercent: 8, yPercent: -2 },
            { scale: 1.34, xPercent: -10, yPercent: 2, duration: 1 },
            0
          )
            .fromTo(
              vesselEl,
              { xPercent: -10, rotation: -0.5 },
              { xPercent: 10, rotation: 0.4, duration: 1 },
              0
            )
            .fromTo(
              wavesEl,
              { xPercent: 6 },
              { xPercent: -6, duration: 1 },
              0
            );
        }
      );

      return () => mm.revert();
    },
    { scope: stageRef, dependencies: [scrollMode] }
  );

  return (
    <div
      ref={stageRef}
      className={cn(
        "relative isolate z-0 aspect-[16/9] w-full overflow-hidden select-none lg:overflow-visible",
        className
      )}
    >
      {/* z-10: Zoomed harbor gantry cranes & golden sunset sky */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-visible">
        <div
          ref={harborRef}
          className="aspect-[16/9] w-full origin-center overflow-visible will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SAMUDERA_DIORAMA_LAYERS.harbor}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            draggable={false}
            className="h-full w-full object-contain object-center"
          />
        </div>
      </div>

      {/* z-20: Container vessel centered on the harbor channel in front of the cranes */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-visible">
        <div
          ref={vesselRef}
          className="aspect-[16/9] w-[74%] origin-[50%_80%] overflow-visible will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SAMUDERA_DIORAMA_LAYERS.vessel}
            alt={alt}
            loading="eager"
            decoding="async"
            draggable={false}
            className="h-full w-full -translate-y-[2%] object-contain object-center lg:translate-y-[8%]"
          />
        </div>
      </div>

      {/* z-30: Full 16:9 foreground ocean waves hugging the ship's lower crimson waterline */}
      <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-visible">
        <div
          ref={wavesRef}
          className="aspect-[16/9] w-full overflow-visible will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SAMUDERA_DIORAMA_LAYERS.waves}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            draggable={false}
            className="h-full w-full translate-y-[12%] object-contain object-center max-lg:scale-[1.12] lg:translate-y-[25%]"
          />
        </div>
      </div>
    </div>
  );
}
