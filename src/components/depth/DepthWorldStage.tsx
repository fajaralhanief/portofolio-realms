"use client";

import React, { useRef, useState, useCallback, useEffect, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  DEPTH_REALMS,
  GATE_ARTWORK,
  PROFILE,
  type DepthRealm,
} from "@/data/portfolio";
import { LivingFlockCanvas } from "@/components/ui/LivingFlockCanvas";
import { DepthCompassHud } from "@/components/depth/DepthCompassHud";
import { SpatialPinOverlay } from "@/components/depth/SpatialPinOverlay";
import { RealmBlueprintDrawer } from "@/components/depth/RealmBlueprintDrawer";
import {
  SamuderaHarborDiorama,
  type SamuderaDioramaLayerRefs,
} from "@/components/depth/SamuderaHarborDiorama";
import {
  BosnetDistributionStage,
  addBosnetScrubToTimeline,
  initBosnetLayerRefs,
  type BosnetStageLayerRefs,
} from "@/components/depth/BosnetDistributionStage";
import { DetentionSimulator } from "@/components/depth/simulators/DetentionSimulator";
import { GatewaySwitcher } from "@/components/depth/simulators/GatewaySwitcher";
import { SupplyChainTrigger } from "@/components/depth/simulators/SupplyChainTrigger";
import { useSound } from "@/components/providers/SoundProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Scroll progress midpoints inside each Realm's guaranteed ~30% dwell zone
 * so 1-click Depth Compass jumps and ScrollTrigger snaps land squarely at focal clarity.
 */
const REALM_DWELL_PROGRESS = [0.06, 0.37, 0.68, 0.96] as const;

const REALM_DWELL_WINDOWS: ReadonlyArray<readonly [number, number]> = [
  [0.0, 0.105],
  [0.325, 0.415],
  [0.635, 0.725],
  [0.915, 1.0],
] as const;

const TRANSITION_WINDOWS: ReadonlyArray<readonly [number, number]> = [
  [0.105, 0.325],
  [0.415, 0.635],
  [0.725, 0.915],
] as const;

function computeDiveFactor(p: number): number {
  for (const [start, end] of TRANSITION_WINDOWS) {
    if (p > start && p < end) {
      const u = (p - start) / (end - start);
      return Math.sin(u * Math.PI);
    }
  }
  return 0;
}

function formatRealmDomain(depthLabel: string): string {
  return depthLabel.includes("//")
    ? depthLabel.split("//").pop()!.trim()
    : depthLabel;
}

function renderSimulator(type?: DepthRealm["simulatorType"]) {
  if (type === "detention") return <DetentionSimulator />;
  if (type === "gateway") return <GatewaySwitcher />;
  if (type === "supply-chain") return <SupplyChainTrigger />;
  return null;
}

export function DepthWorldStage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pinStageRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const gateLeftRef = useRef<HTMLDivElement | null>(null);
  const gateRightRef = useRef<HTMLDivElement | null>(null);
  const realm0ArtRef = useRef<HTMLDivElement | null>(null);
  const realm1ArtRef = useRef<HTMLDivElement | null>(null);
  const realm2ArtRef = useRef<HTMLDivElement | null>(null);
  const realm3ArtRef = useRef<HTMLDivElement | null>(null);
  const realm0UiRef = useRef<HTMLDivElement | null>(null);
  const realm1UiRef = useRef<HTMLDivElement | null>(null);
  const realm2UiRef = useRef<HTMLDivElement | null>(null);
  const realm3UiRef = useRef<HTMLDivElement | null>(null);
  const samuderaHarborRef = useRef<HTMLDivElement | null>(null);
  const samuderaVesselRef = useRef<HTMLDivElement | null>(null);
  const samuderaWavesRef = useRef<HTMLDivElement | null>(null);
  const samuderaLayerRefs = useMemo<SamuderaDioramaLayerRefs>(
    () => ({
      harborRef: samuderaHarborRef,
      vesselRef: samuderaVesselRef,
      wavesRef: samuderaWavesRef,
    }),
    []
  );
  const bosnetZoomRef = useRef<HTMLDivElement | null>(null);
  const bosnetSvgRef = useRef<SVGSVGElement | null>(null);
  const bosnetLayerRefs = useMemo<BosnetStageLayerRefs>(
    () => ({
      zoomLayerRef: bosnetZoomRef,
      svgRef: bosnetSvgRef,
    }),
    []
  );
  const vistaTiltRef = useRef<HTMLDivElement | null>(null);
  const diveFactorRef = useRef<number>(0);
  const lastReportedProgressRef = useRef<number>(0);

  const [activeRealm, setActiveRealm] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [drawerRealm, setDrawerRealm] = useState<DepthRealm | null>(null);
  const [isDesktopPinned, setIsDesktopPinned] = useState<boolean>(false);

  const activeRealmRef = useRef<number>(0);
  const { setRealm, playPinPluck } = useSound();
  const { scrollToTarget } = useSmoothScroll();

  // Subtle 2.5D mouse parallax tilt on Realm 00 Sanctuary Vista (GPU transform only)
  useEffect(() => {
    if (!isDesktopPinned) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const onMove = (e: PointerEvent) => {
      if (activeRealmRef.current !== 0 || !vistaTiltRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(vistaTiltRef.current, {
        x: nx * -14,
        y: ny * -9,
        rotateY: nx * 2.2,
        rotateX: ny * -1.6,
        duration: 0.75,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isDesktopPinned]);

  // GSAP MatchMedia: Pinned Z-Axis 3D Depth Portal on Desktop (>=1024px & motion allowed)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          setIsDesktopPinned(true);

          const a0 = realm0ArtRef.current;
          const a1 = realm1ArtRef.current;
          const a2 = realm2ArtRef.current;
          const a3 = realm3ArtRef.current;
          const u0 = realm0UiRef.current;
          const u1 = realm1UiRef.current;
          const u2 = realm2UiRef.current;
          const u3 = realm3UiRef.current;
          const gL = gateLeftRef.current;
          const gR = gateRightRef.current;
          const stage = pinStageRef.current;
          const harborEl = samuderaHarborRef.current;
          const vesselEl = samuderaVesselRef.current;
          const wavesEl = samuderaWavesRef.current;
          if (!a0 || !a1 || !a2 || !a3 || !u0 || !u1 || !u2 || !u3 || !gL || !gR || !stage) return;

          // Initial GPU-composited plane states (ZERO filter: blur!)
          gsap.set([gL, gR], { scale: 1, xPercent: 0, opacity: 1, force3D: true });
          gsap.set(a0, { scale: 0.97, opacity: 1, force3D: true });
          gsap.set([a1, a2, a3], { scale: 0.36, opacity: 0, force3D: true });
          gsap.set(u0, { autoAlpha: 1, y: 0, pointerEvents: "auto" });
          gsap.set([u1, u2, u3], { autoAlpha: 0, y: 20, pointerEvents: "none" });
          if (harborEl && vesselEl && wavesEl) {
            gsap.set(harborEl, {
              scale: 1.24,
              xPercent: 14,
              yPercent: -3,
              force3D: true,
            });
            gsap.set(vesselEl, {
              xPercent: -18,
              rotation: -0.6,
              force3D: true,
            });
            gsap.set(wavesEl, { xPercent: 20, force3D: true });
          }
          initBosnetLayerRefs(bosnetLayerRefs);

          // Master Z-axis timeline normalized to 100 units (~30% dwell / ~70% deep dive per Realm cycle)
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: "+=960%",
              pin: true,
              scrub: 1.0,
              anticipatePin: 1,
              snap: {
                snapTo: (value: number) => {
                  for (const [start, end] of REALM_DWELL_WINDOWS) {
                    if (value >= start && value <= end) return value;
                  }
                  let nearest: number = REALM_DWELL_PROGRESS[0];
                  let minDist = Math.abs(value - nearest);
                  for (let i = 1; i < REALM_DWELL_PROGRESS.length; i++) {
                    const candidate = REALM_DWELL_PROGRESS[i];
                    const dist = Math.abs(value - candidate);
                    if (dist < minDist) {
                      minDist = dist;
                      nearest = candidate;
                    }
                  }
                  return nearest;
                },
                delay: 0.28,
                duration: { min: 0.5, max: 0.95 },
                ease: "power2.inOut",
                inertia: false,
              },
              onUpdate: (self) => {
                const p = self.progress;
                diveFactorRef.current = computeDiveFactor(p);

                if (
                  Math.abs(p - lastReportedProgressRef.current) >= 0.004 ||
                  p === 0 ||
                  p === 1
                ) {
                  lastReportedProgressRef.current = p;
                  setScrollProgress(p);
                }

                let nextRealm = 0;
                if (p < 0.215) nextRealm = 0;
                else if (p < 0.525) nextRealm = 1;
                else if (p < 0.82) nextRealm = 2;
                else nextRealm = 3;

                if (activeRealmRef.current !== nextRealm) {
                  activeRealmRef.current = nextRealm;
                  setActiveRealm(nextRealm);
                  setRealm(nextRealm);
                }
              },
              onLeave: () => {
                diveFactorRef.current = 0;
                setRealm(4); // Soften soundtrack for Editorial Sanctum
              },
              onEnterBack: () => {
                setRealm(3);
              },
            },
          });

          triggerRef.current = tl.scrollTrigger ?? null;

          // -----------------------------------------------------------------
          // REALM 00 DWELL (0 -> 10.5): Gentle 0.97 -> 1.03 breathing drift
          // -----------------------------------------------------------------
          tl.to(a0, { scale: 1.03, duration: 10.5, ease: "none", immediateRender: false }, 0);

          // -----------------------------------------------------------------
          // PORTAL DIVE 00 -> 01 (10.5 -> 32.5): Strict 3-Beat Choreography
          // Beat A (10.5 -> 16.0): R00 UI exits & Foreground Gate parts outward
          // -----------------------------------------------------------------
          tl.to(
            u0,
            { autoAlpha: 0, y: -20, pointerEvents: "none", duration: 5.5, ease: "power2.in", immediateRender: false },
            10.5
          )
            .to(
              gL,
              { scale: 2.6, xPercent: -38, opacity: 0, duration: 5.5, ease: "power2.in", immediateRender: false },
              10.5
            )
            .to(
              gR,
              { scale: 2.6, xPercent: 38, opacity: 0, duration: 5.5, ease: "power2.in", immediateRender: false },
              10.5
            )
            // Beat B (16.0 -> 27.0): Pure spatial depth dive (ZERO UI text on screen)
            .to(
              a0,
              { scale: 2.35, opacity: 0, duration: 11.0, ease: "power1.inOut", immediateRender: false },
              16.0
            )
            .fromTo(
              a1,
              { scale: 0.36, opacity: 0 },
              { scale: 0.88, opacity: 0.92, duration: 11.0, ease: "power1.out", immediateRender: false },
              16.0
            )
            // Beat C (27.0 -> 32.5): Focal landing & R01 UI reveal
            .to(
              a1,
              { scale: 0.97, opacity: 1, duration: 5.5, ease: "power2.out", immediateRender: false },
              27.0
            )
            .fromTo(
              u1,
              { autoAlpha: 0, y: 20, pointerEvents: "none" },
              { autoAlpha: 1, y: 0, pointerEvents: "auto", duration: 5.5, ease: "power2.out", immediateRender: false },
              27.0
            );

          // -----------------------------------------------------------------
          // REALM 01 DWELL (32.5 -> 41.5): Gentle 0.97 -> 1.03 breathing drift
          // -----------------------------------------------------------------
          tl.to(a1, { scale: 1.03, duration: 9.0, ease: "none", immediateRender: false }, 32.5);

          // -----------------------------------------------------------------
          // REALM 01 SAMUDERA HARBOR DIORAMA SCRUB (27.0 -> 47.0 = 0.270 -> 0.470)
          // Bidirectional GPU-only 3-plane parallax: zoomed gantry cranes & golden
          // sunset pull counter-right-to-left while vessel sails forward & waves surge.
          // -----------------------------------------------------------------
          if (harborEl && vesselEl && wavesEl) {
            tl.fromTo(
              harborEl,
              { scale: 1.24, xPercent: 14, yPercent: -3 },
              {
                scale: 1.44,
                xPercent: -16,
                yPercent: 4,
                duration: 20.0,
                ease: "none",
                force3D: true,
                immediateRender: false,
              },
              27.0
            )
              .fromTo(
                vesselEl,
                { xPercent: -18, rotation: -0.6 },
                {
                  xPercent: 18,
                  rotation: 0.5,
                  duration: 20.0,
                  ease: "none",
                  force3D: true,
                  immediateRender: false,
                },
                27.0
              )
              .fromTo(
                wavesEl,
                { xPercent: 20 },
                {
                  xPercent: -22,
                  duration: 20.0,
                  ease: "none",
                  force3D: true,
                  immediateRender: false,
                },
                27.0
              );
          }

          // -----------------------------------------------------------------
          // PORTAL DIVE 01 -> 02 (41.5 -> 63.5): Strict 3-Beat Choreography
          // Beat A (41.5 -> 47.0): R01 UI exits completely
          // -----------------------------------------------------------------
          tl.to(
            u1,
            { autoAlpha: 0, y: -20, pointerEvents: "none", duration: 5.5, ease: "power2.in", immediateRender: false },
            41.5
          )
            // Beat B (47.0 -> 58.0): Pure spatial depth dive (ZERO UI text on screen)
            .to(
              a1,
              { scale: 2.35, opacity: 0, duration: 11.0, ease: "power1.inOut", immediateRender: false },
              47.0
            )
            .fromTo(
              a2,
              { scale: 0.36, opacity: 0 },
              { scale: 0.88, opacity: 0.92, duration: 11.0, ease: "power1.out", immediateRender: false },
              47.0
            )
            // Beat C (58.0 -> 63.5): Focal landing & R02 UI reveal
            .to(
              a2,
              { scale: 0.97, opacity: 1, duration: 5.5, ease: "power2.out", immediateRender: false },
              58.0
            )
            .fromTo(
              u2,
              { autoAlpha: 0, y: 20, pointerEvents: "none" },
              { autoAlpha: 1, y: 0, pointerEvents: "auto", duration: 5.5, ease: "power2.out", immediateRender: false },
              58.0
            );

          // -----------------------------------------------------------------
          // REALM 02 DWELL (63.5 -> 72.5): Gentle 0.97 -> 1.03 breathing drift
          // -----------------------------------------------------------------
          tl.to(a2, { scale: 1.03, duration: 9.0, ease: "none", immediateRender: false }, 63.5);

          // -----------------------------------------------------------------
          // PORTAL DIVE 02 -> 03 (72.5 -> 91.5): Strict 3-Beat Choreography
          // Beat A (72.5 -> 77.25): R02 UI exits completely
          // -----------------------------------------------------------------
          tl.to(
            u2,
            { autoAlpha: 0, y: -20, pointerEvents: "none", duration: 4.75, ease: "power2.in", immediateRender: false },
            72.5
          )
            // Beat B (77.25 -> 86.75): Pure spatial depth dive (ZERO UI text on screen)
            .to(
              a2,
              { scale: 2.35, opacity: 0, duration: 9.5, ease: "power1.inOut", immediateRender: false },
              77.25
            )
            .fromTo(
              a3,
              { scale: 0.36, opacity: 0 },
              { scale: 0.88, opacity: 0.92, duration: 9.5, ease: "power1.out", immediateRender: false },
              77.25
            )
            // Beat C (86.75 -> 91.5): Focal landing & R03 UI reveal
            .to(
              a3,
              { scale: 0.97, opacity: 1, duration: 4.75, ease: "power2.out", immediateRender: false },
              86.75
            )
            .fromTo(
              u3,
              { autoAlpha: 0, y: 20, pointerEvents: "none" },
              { autoAlpha: 1, y: 0, pointerEvents: "auto", duration: 4.75, ease: "power2.out", immediateRender: false },
              86.75
            );

          // -----------------------------------------------------------------
          // REALM 03 DWELL (91.5 -> 100.0): Gentle 0.97 -> 1.03 breathing drift
          // -----------------------------------------------------------------
          tl.to(a3, { scale: 1.03, duration: 8.5, ease: "none", immediateRender: false }, 91.5);

          // -----------------------------------------------------------------
          // REALM 03 BOSNET SMART-ROUTING SCRUB (86.75 -> 100.0 = 0.8675 -> 1.0)
          // Bidirectional convoy light-pulses, telemetry nodes & 1.0 -> 1.05 zoom.
          // -----------------------------------------------------------------
          addBosnetScrubToTimeline(tl, bosnetLayerRefs, 86.75, 13.25);

          return () => {
            triggerRef.current = null;
          };
        }
      );

      mm.add(
        "(max-width: 1023px), (prefers-reduced-motion: reduce)",
        () => {
          setIsDesktopPinned(false);
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const handleJumpToRealm = useCallback(
    (realmIndex: number) => {
      const st = triggerRef.current;
      if (st) {
        const targetProgress = REALM_DWELL_PROGRESS[realmIndex] ?? 0;
        const targetY = st.start + (st.end - st.start) * targetProgress;
        scrollToTarget(targetY);
      } else {
        scrollToTarget(`#mobile-realm-0${realmIndex}`, -64);
      }
    },
    [scrollToTarget]
  );

  const openDrawer = (realm: DepthRealm) => {
    playPinPluck(realm.index);
    setDrawerRealm(realm);
  };

  const realm0 = DEPTH_REALMS[0];
  const realm1 = DEPTH_REALMS[1];
  const realm2 = DEPTH_REALMS[2];
  const realm3 = DEPTH_REALMS[3];

  return (
    <section
      id="depth-world"
      ref={containerRef}
      className="relative w-full bg-[#FFFFFF]"
    >
      {/* =====================================================================
          DESKTOP PINNED Z-AXIS 3D DEPTH PORTAL (>= 1024px)
          ===================================================================== */}
      <div className="hidden lg:block">
        <div
          ref={pinStageRef}
          className="relative h-screen w-full overflow-hidden bg-[#FFFFFF] pt-16"
          style={{ perspective: "1200px" }}
        >
          {/* -----------------------------------------------------------------
              LAYER Z-10: #FFFFFF ARTWORK & FOREGROUND GATE PLANES
              mix-blend-multiply sits directly on each GSAP-transformed plane
              so #FFFFFF stays 100% transparent without isolation white boxes.
              ----------------------------------------------------------------- */}
          <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-[#FFFFFF]">
            {/* Realm 03 Artwork */}
            <div
              ref={realm3ArtRef}
              className="absolute inset-0 flex items-center justify-center px-8 pt-16 pb-6 mix-blend-multiply will-change-transform"
            >
              <DesktopRealmArtPlane
                realm={realm3}
                customArtwork={
                  <BosnetDistributionStage
                    src={realm3.artwork}
                    alt={realm3.artworkAlt}
                    layerRefs={bosnetLayerRefs}
                    scrollMode="controlled"
                  />
                }
              />
            </div>

            {/* Realm 02 Artwork */}
            <div
              ref={realm2ArtRef}
              className="absolute inset-0 flex items-center justify-center px-8 pt-16 pb-6 mix-blend-multiply will-change-transform"
            >
              <DesktopRealmArtPlane realm={realm2} />
            </div>

            {/* Realm 01 Artwork (True-alpha 3-plane WebP diorama — NO mix-blend-multiply) */}
            <div
              ref={realm1ArtRef}
              className="absolute inset-0 flex items-center justify-center px-8 pt-16 pb-6 will-change-transform"
            >
              <DesktopRealmArtPlane
                realm={realm1}
                customArtwork={
                  <SamuderaHarborDiorama
                    alt={realm1.artworkAlt}
                    layerRefs={samuderaLayerRefs}
                    scrollMode="controlled"
                  />
                }
              />
            </div>

            {/* Realm 00 Sanctuary Artwork + 2.5D Pointer Parallax */}
            <div
              ref={realm0ArtRef}
              className="absolute inset-0 flex flex-col items-center justify-center px-8 pt-16 pb-6 mix-blend-multiply will-change-transform"
            >
              <div className="relative mx-auto flex h-full w-full max-w-[1260px] flex-col items-center justify-between py-4 xl:pr-44">
                <div
                  ref={vistaTiltRef}
                  className="pointer-events-none absolute inset-x-0 top-2 bottom-20 flex items-center justify-center will-change-transform"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={realm0.artwork}
                    alt={realm0.artworkAlt}
                    className="art-seamless-multiply max-h-[68vh] w-auto max-w-[92%] object-contain opacity-90"
                  />
                </div>
              </div>
            </div>

            {/* Foreground Gate Plane (Left & Right halves that part outward!) */}
            <div
              ref={gateLeftRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-multiply will-change-transform"
              style={{ clipPath: "inset(0 50% 0 0)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={GATE_ARTWORK.src}
                alt=""
                className="art-gate-multiply h-full w-full object-cover"
              />
            </div>
            <div
              ref={gateRightRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-multiply will-change-transform"
              style={{ clipPath: "inset(0 0 0 50%)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={GATE_ARTWORK.src}
                alt=""
                className="art-gate-multiply h-full w-full object-cover"
              />
            </div>
          </div>

          {/* -----------------------------------------------------------------
              LAYER Z-20: TRUE-ALPHA LIVING FLOCK & PROCEDURAL DEPTH WIND
              Above artwork (#FFFFFF), strictly below interactive UI & HUD.
              ----------------------------------------------------------------- */}
          <LivingFlockCanvas className="z-20" diveFactorRef={diveFactorRef} />

          {/* -----------------------------------------------------------------
              LAYER Z-30: INTERACTIVE UI, SPATIAL PINS & DOMAIN SIMULATORS
              ----------------------------------------------------------------- */}
          <div className="pointer-events-none absolute inset-0 z-30">
            {/* Realm 03 UI */}
            <div
              ref={realm3UiRef}
              className={cn(
                "absolute inset-0 flex items-center justify-center px-8 pt-16 pb-6 will-change-transform",
                activeRealm === 3 ? "z-[32]" : "z-[30]"
              )}
            >
              <DesktopRealmUiPlane
                realm={realm3}
                onInspectBlueprint={() => openDrawer(realm3)}
              />
            </div>

            {/* Realm 02 UI */}
            <div
              ref={realm2UiRef}
              className={cn(
                "absolute inset-0 flex items-center justify-center px-8 pt-16 pb-6 will-change-transform",
                activeRealm === 2 ? "z-[32]" : "z-[30]"
              )}
            >
              <DesktopRealmUiPlane
                realm={realm2}
                onInspectBlueprint={() => openDrawer(realm2)}
              />
            </div>

            {/* Realm 01 UI */}
            <div
              ref={realm1UiRef}
              className={cn(
                "absolute inset-0 flex items-center justify-center px-8 pt-16 pb-6 will-change-transform",
                activeRealm === 1 ? "z-[32]" : "z-[30]"
              )}
            >
              <DesktopRealmUiPlane
                realm={realm1}
                onInspectBlueprint={() => openDrawer(realm1)}
              />
            </div>

            {/* Realm 00 Hero Foreground Typography & Metrics */}
            <div
              ref={realm0UiRef}
              className={cn(
                "absolute inset-0 flex flex-col items-center justify-center px-8 pt-16 pb-6 will-change-transform",
                activeRealm === 0 ? "z-[32]" : "z-[30]"
              )}
            >
              <div className="relative mx-auto flex h-full w-full max-w-[1260px] flex-col items-center justify-between py-4 xl:pr-44">
                <div className="relative z-10 mt-2 flex max-w-4xl flex-col items-center text-center">
                  <p className="font-serif text-[11px] font-semibold tracking-[0.38em] text-[#E02B20] uppercase">
                    FULLSTACK SOFTWARE ENGINEER
                  </p>

                  <h1 className="text-painted-living mt-3 font-display text-6xl font-extrabold leading-[0.88] tracking-[-0.02em] uppercase text-balance xl:text-[5.25rem]">
                    {PROFILE.displayHeadline}
                  </h1>

                  <div className="mt-4 max-w-2xl bg-white/72 px-4 py-2 backdrop-blur-[2px]">
                    <p className="text-sm font-semibold text-[#0B0C10]">
                      {PROFILE.name}{" "}
                      <span className="font-normal text-neutral-400">·</span>{" "}
                      <span className="font-normal text-neutral-600">
                        {PROFILE.roleSubtitle}
                      </span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-600 text-pretty">
                      {PROFILE.summary}
                    </p>
                  </div>
                </div>

                {/* Bottom Hero Metrics Strip + Scroll Dive Cue */}
                <div className="relative z-10 flex w-full flex-col items-center gap-4">
                  <div className="grid w-full max-w-4xl grid-cols-4 divide-x divide-neutral-200 border-y border-neutral-200/80 bg-white/78 py-2.5 backdrop-blur-[2px]">
                    {PROFILE.heroMetrics.map((metric) => (
                      <div key={metric.label} className="px-4 text-center">
                        <div className="font-mono text-[9px] font-medium tracking-[0.2em] text-neutral-500 uppercase">
                          {metric.label}
                        </div>
                        <div className="mt-1 font-serif text-[11px] font-bold leading-snug tracking-[0.04em] text-[#0B0C10]">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      playPinPluck(1);
                      handleJumpToRealm(1);
                    }}
                    className="group inline-flex cursor-pointer items-center gap-2.5 border-b border-[#0B0C10]/30 pb-1 font-serif text-[11px] font-semibold tracking-[0.24em] text-[#0B0C10] uppercase transition-colors hover:border-[#E02B20] hover:text-[#E02B20]"
                  >
                    <span>SCROLL TO DIVE INTO REALM 01</span>
                    <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* -----------------------------------------------------------------
              LAYER Z-40: FLOATING DEPTH COMPASS TELEMETRY HUD
              ----------------------------------------------------------------- */}
          {isDesktopPinned && (
            <DepthCompassHud
              activeRealm={activeRealm}
              progress={scrollProgress}
              dwellWaypoints={REALM_DWELL_PROGRESS}
              onJumpToRealm={handleJumpToRealm}
            />
          )}
        </div>
      </div>

      {/* =====================================================================
          MOBILE & TABLET VERTICAL CONCEPT-ART CHAPTERS (< 1024px)
          Natural touch scrolling with zero pinning trap + full simulators!
          ===================================================================== */}
      <div className="relative overflow-x-clip bg-[#FFFFFF] pt-16 lg:hidden">
        {/* Realm 00 Hero Chapter */}
        <div
          id="mobile-realm-00"
          className="relative overflow-hidden border-b border-[#E5E2D9] px-5 py-10 sm:px-8"
        >
          <LivingFlockCanvas className="z-10 opacity-75" />
          <div className="relative z-20 mx-auto max-w-2xl text-center">
            <p className="font-serif text-[11px] font-semibold tracking-[0.32em] text-[#E02B20] uppercase">
              FULLSTACK SOFTWARE ENGINEER
            </p>
            <h1 className="text-painted-living mt-3 font-display text-5xl font-extrabold leading-[0.9] tracking-tight uppercase sm:text-6xl">
              {PROFILE.displayHeadline}
            </h1>
            <p className="mt-4 text-sm font-semibold text-[#0B0C10]">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs font-medium text-[#4B5563]">
              {PROFILE.roleSubtitle}
            </p>

            {/* Sanctuary Living Concept Art */}
            <div className="relative my-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={realm0.artwork}
                alt={realm0.artworkAlt}
                className="art-seamless-multiply mx-auto w-full max-w-xl object-contain"
              />
            </div>

            <p className="text-left text-sm leading-relaxed text-[#374151]">
              {PROFILE.summary}
            </p>

            {/* Hero Metrics Hairline Strip */}
            <div className="mt-6 grid grid-cols-1 divide-y divide-neutral-200 border-y border-neutral-200 sm:grid-cols-2 sm:divide-y-0">
              {PROFILE.heroMetrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={cn(
                    "py-3 text-left sm:px-4",
                    idx % 2 === 1 && "sm:border-l sm:border-neutral-200",
                    idx >= 2 && "sm:border-t sm:border-neutral-200"
                  )}
                >
                  <div className="font-mono text-[10px] font-medium tracking-[0.18em] text-neutral-500 uppercase">
                    {metric.label}
                  </div>
                  <div className="mt-1 font-serif text-xs font-bold tracking-[0.04em] text-[#0B0C10]">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Chapters for Realms 01 -> 03 */}
        {[realm1, realm2, realm3].map((realm) => (
          <article
            key={realm.id}
            id={`mobile-realm-0${realm.index}`}
            className="border-b border-neutral-200 px-5 py-12 sm:px-8"
          >
            <div className="mx-auto max-w-2xl">
              <p className="font-serif text-[11px] font-semibold tracking-[0.22em] text-[#E02B20] uppercase">
                {formatRealmDomain(realm.depthLabel)}{" "}
                <span className="text-neutral-400">· {realm.period}</span>
              </p>

              <h2 className="mt-2 font-display text-3xl font-extrabold leading-[0.96] tracking-[-0.015em] text-[#0B0C10] uppercase text-balance sm:text-4xl">
                {realm.title}
              </h2>
              <p className="mt-1.5 text-xs font-semibold text-[#0B0C10]">
                {realm.role}{" "}
                <span className="font-normal text-neutral-500">— {realm.company}</span>
              </p>

              {/* Artwork + Interactive Spatial Pins */}
              <div className="relative my-5 w-full bg-white py-2">
                {realm.index === 1 ? (
                  <SpatialPinOverlay
                    pins={realm.pins}
                    calloutPlacement="below"
                    artworkContainerClassName="relative aspect-[16/9] w-full"
                  >
                    <SamuderaHarborDiorama
                      alt={realm.artworkAlt}
                      scrollMode="mobile"
                    />
                  </SpatialPinOverlay>
                ) : realm.index === 3 ? (
                  <SpatialPinOverlay
                    pins={realm.pins}
                    calloutPlacement="below"
                    artworkContainerClassName="relative aspect-video w-full"
                  >
                    <BosnetDistributionStage
                      src={realm.artwork}
                      alt={realm.artworkAlt}
                      scrollMode="mobile"
                    />
                  </SpatialPinOverlay>
                ) : (
                  <SpatialPinOverlay
                    pins={realm.pins}
                    calloutPlacement="below"
                    artworkContainerClassName="relative w-full"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={realm.artwork}
                      alt={realm.artworkAlt}
                      className="art-seamless-multiply mx-auto w-full object-contain"
                    />
                  </SpatialPinOverlay>
                )}
              </div>

              <p className="text-sm leading-relaxed text-neutral-700 text-pretty">
                {realm.overview}
              </p>

              {/* Interactive Domain Simulator */}
              <div className="mt-5">{renderSimulator(realm.simulatorType)}</div>

              {/* Complete Tech Stack (zero truncation) */}
              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-neutral-600">
                {realm.stack.map((tech, idx) => (
                  <React.Fragment key={tech}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-neutral-300">
                        ·
                      </span>
                    )}
                    <span>{tech}</span>
                  </React.Fragment>
                ))}
              </div>

              <button
                type="button"
                onClick={() => openDrawer(realm)}
                className="group mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#0B0C10] px-5 py-3 font-serif text-[11px] font-semibold tracking-[0.22em] text-white uppercase transition-colors hover:bg-[#E02B20]"
              >
                <span>Inspect Full Blueprint</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Slide-Over Architectural Case Study Drawer */}
      <RealmBlueprintDrawer
        realm={drawerRealm}
        onClose={() => setDrawerRealm(null)}
      />
    </section>
  );
}

/* ============================================================================
   Desktop Realm Planes (Decoupled Artwork z-10 + UI/Pins/Simulator z-30)
   ============================================================================ */
function DesktopRealmArtPlane({
  realm,
  customArtwork,
}: {
  realm: DepthRealm;
  customArtwork?: React.ReactNode;
}) {
  return (
    <div className="mx-auto grid h-full max-h-[840px] w-full max-w-[1260px] grid-cols-12 items-center gap-6 xl:pr-52">
      {/* Left 7 Columns: Living Concept-Art Canvas */}
      <div className="relative col-span-7 flex h-full max-h-[76vh] flex-col justify-center">
        <div className="relative flex h-full w-full items-center justify-center">
          {customArtwork ?? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={realm.artwork}
                alt={realm.artworkAlt}
                className="art-seamless-multiply max-h-[72vh] w-full object-contain"
              />
            </>
          )}
        </div>
      </div>
      <div className="col-span-5" aria-hidden="true" />
    </div>
  );
}

function DesktopRealmUiPlane({
  realm,
  onInspectBlueprint,
}: {
  realm: DepthRealm;
  onInspectBlueprint: () => void;
}) {
  const isRealm1 = realm.index === 1;
  const isRealm3 = realm.index === 3;

  return (
    <div className="mx-auto grid h-full max-h-[840px] w-full max-w-[1260px] grid-cols-12 items-center gap-6 xl:pr-52">
      {/* Left 7 Columns: Interactive Spatial Pins aligned over the Artwork Canvas */}
      <div className="relative col-span-7 flex h-full max-h-[76vh] flex-col justify-center">
        <div className="relative flex h-full w-full items-center justify-center">
          {isRealm1 ? (
            <SpatialPinOverlay
              pins={realm.pins}
              className="flex items-center justify-center"
              pinsContainerClassName="relative aspect-[16/9] w-full"
              calloutClassName="lg:bottom-3"
            />
          ) : isRealm3 ? (
            <SpatialPinOverlay
              pins={realm.pins}
              className="flex items-center justify-center"
              pinsContainerClassName="relative aspect-video w-full"
            />
          ) : (
            <SpatialPinOverlay pins={realm.pins} />
          )}
        </div>
      </div>

      {/* Right 5 Columns: Realm Header + Interactive Domain Simulator + Blueprint Drawer CTA */}
      <div className={cn("col-span-5 flex flex-col gap-4", isRealm1 && "lg:gap-2.5")}>
        <div>
          <p className="font-serif text-[11px] font-semibold tracking-[0.22em] text-[#E02B20] uppercase">
            {formatRealmDomain(realm.depthLabel)}{" "}
            <span className="text-neutral-400">· {realm.period}</span>
          </p>

          <h2
            className={cn(
              "mt-1.5 font-display text-3xl font-extrabold leading-[0.95] tracking-[-0.015em] text-[#0B0C10] uppercase text-balance xl:text-[2.4rem]",
              isRealm1 && "lg:mt-1"
            )}
          >
            {realm.title}
          </h2>

          <p
            className={cn(
              "mt-1.5 text-xs font-semibold text-[#0B0C10]",
              isRealm1 && "lg:mt-1"
            )}
          >
            {realm.role}{" "}
            <span className="font-normal text-neutral-500">— {realm.company}</span>
          </p>
          <p
            className={cn(
              "mt-2 text-xs leading-relaxed text-neutral-600 text-pretty",
              isRealm1 && "lg:mt-1.5"
            )}
          >
            {realm.overview}
          </p>
        </div>

        {/* Interactive Enterprise Simulator */}
        {renderSimulator(realm.simulatorType)}

        {/* Complete Stack Specification + Inspect Blueprint Action */}
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-3 pt-0.5",
            isRealm1 && "lg:gap-2 lg:pt-0"
          )}
        >
          <div
            className={cn(
              "flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] tracking-[0.05em] text-neutral-500",
              isRealm1 && "lg:gap-y-0.5"
            )}
          >
            {realm.stack.map((tech, idx) => (
              <React.Fragment key={tech}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-neutral-300">
                    ·
                  </span>
                )}
                <span>{tech}</span>
              </React.Fragment>
            ))}
          </div>

          <button
            type="button"
            onClick={onInspectBlueprint}
            className="group inline-flex cursor-pointer items-center gap-2 bg-[#0B0C10] px-4 py-2 font-serif text-[10px] font-semibold tracking-[0.22em] text-white uppercase transition-colors hover:bg-[#E02B20]"
          >
            <span>Inspect Full Blueprint</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
