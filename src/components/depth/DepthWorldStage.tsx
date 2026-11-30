"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, Maximize2, Layers, Sparkles } from "lucide-react";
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
 * Scroll progress midpoints inside each Realm's guaranteed dwell zone
 * so 1-click Depth Compass jumps land squarely at scale: 1.0 focal clarity.
 */
const REALM_DWELL_PROGRESS = [0.02, 0.36, 0.68, 0.94] as const;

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
  const realm0Ref = useRef<HTMLDivElement | null>(null);
  const realm1Ref = useRef<HTMLDivElement | null>(null);
  const realm2Ref = useRef<HTMLDivElement | null>(null);
  const realm3Ref = useRef<HTMLDivElement | null>(null);
  const vistaTiltRef = useRef<HTMLDivElement | null>(null);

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

          const r0 = realm0Ref.current;
          const r1 = realm1Ref.current;
          const r2 = realm2Ref.current;
          const r3 = realm3Ref.current;
          const gL = gateLeftRef.current;
          const gR = gateRightRef.current;
          const stage = pinStageRef.current;
          if (!r0 || !r1 || !r2 || !r3 || !gL || !gR || !stage) return;

          // Initial GPU-composited plane states (ZERO filter: blur!)
          gsap.set([gL, gR], { scale: 1, xPercent: 0, opacity: 1, force3D: true });
          gsap.set(r0, { scale: 1, opacity: 1, force3D: true });
          gsap.set([r1, r2, r3], { scale: 0.52, opacity: 0, force3D: true });

          // Master Z-axis timeline normalized to 100 units with >= 25% dwell zones per Realm
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: "+=520%",
              pin: true,
              scrub: 0.75,
              anticipatePin: 1,
              onUpdate: (self) => {
                const p = self.progress;
                setScrollProgress(p);

                let nextRealm = 0;
                if (p < 0.21) nextRealm = 0;
                else if (p < 0.53) nextRealm = 1;
                else if (p < 0.82) nextRealm = 2;
                else nextRealm = 3;

                if (activeRealmRef.current !== nextRealm) {
                  activeRealmRef.current = nextRealm;
                  setActiveRealm(nextRealm);
                  setRealm(nextRealm);
                }
              },
              onLeave: () => {
                setRealm(4); // Soften soundtrack for Editorial Sanctum
              },
              onEnterBack: () => {
                setRealm(3);
              },
            },
          });

          triggerRef.current = tl.scrollTrigger ?? null;

          // 0 -> 10: Realm 00 Hero Sanctuary Dwell Zone
          tl.to({}, { duration: 10 });

          // 10 -> 24: Portal Dive 00 -> 01 (Foreground Gate parts outward & scales past camera!)
          tl.to(
            gL,
            { scale: 2.8, xPercent: -36, opacity: 0, duration: 14, ease: "power1.inOut" },
            10
          )
            .to(
              gR,
              { scale: 2.8, xPercent: 36, opacity: 0, duration: 14, ease: "power1.inOut" },
              10
            )
            .to(
              r0,
              { scale: 1.88, opacity: 0, duration: 14, ease: "power1.inOut" },
              10
            )
            .fromTo(
              r1,
              { scale: 0.52, opacity: 0 },
              { scale: 1, opacity: 1, duration: 14, ease: "power1.out" },
              11
            );

          // 24 -> 47: Realm 01 (Samudera Maritime) Dwell Zone (23% of total = comfortable interaction!)
          tl.to({}, { duration: 23 }, 24);

          // 47 -> 59: Portal Dive 01 -> 02
          tl.to(
            r1,
            { scale: 1.88, opacity: 0, duration: 12, ease: "power1.inOut" },
            47
          ).fromTo(
            r2,
            { scale: 0.52, opacity: 0 },
            { scale: 1, opacity: 1, duration: 12, ease: "power1.out" },
            48
          );

          // 59 -> 79: Realm 02 (Shape Up Citadel) Dwell Zone
          tl.to({}, { duration: 20 }, 59);

          // 79 -> 89: Portal Dive 02 -> 03
          tl.to(
            r2,
            { scale: 1.88, opacity: 0, duration: 10, ease: "power1.inOut" },
            79
          ).fromTo(
            r3,
            { scale: 0.52, opacity: 0 },
            { scale: 1, opacity: 1, duration: 10, ease: "power1.out" },
            80
          );

          // 89 -> 100: Realm 03 (BOSNET Archipelago) Dwell Zone
          tl.to({}, { duration: 11 }, 89);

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
          {/* Floating 60fps Living Flock Canvas (Butterflies, Birds & Ink Embers) */}
          <LivingFlockCanvas className="z-30" />

          {/* Floating Depth Compass Telemetry HUD */}
          {isDesktopPinned && (
            <DepthCompassHud
              activeRealm={activeRealm}
              progress={scrollProgress}
              onJumpToRealm={handleJumpToRealm}
            />
          )}

          {/* -----------------------------------------------------------------
              REALM 03 (Deepest Z-Layer — BOSNET Archipelago World)
              ----------------------------------------------------------------- */}
          <div
            ref={realm3Ref}
            className={cn(
              "absolute inset-0 flex items-center justify-center px-8 pt-16 pb-6 will-change-transform",
              activeRealm === 3
                ? "pointer-events-auto z-20"
                : "pointer-events-none z-[4]"
            )}
          >
            <DesktopRealmLayout
              realm={realm3}
              onInspectBlueprint={() => openDrawer(realm3)}
            />
          </div>

          {/* -----------------------------------------------------------------
              REALM 02 (Shape Up Modular Citadel World)
              ----------------------------------------------------------------- */}
          <div
            ref={realm2Ref}
            className={cn(
              "absolute inset-0 flex items-center justify-center px-8 pt-16 pb-6 will-change-transform",
              activeRealm === 2
                ? "pointer-events-auto z-20"
                : "pointer-events-none z-[6]"
            )}
          >
            <DesktopRealmLayout
              realm={realm2}
              onInspectBlueprint={() => openDrawer(realm2)}
            />
          </div>

          {/* -----------------------------------------------------------------
              REALM 01 (Samudera Maritime Harbor World)
              ----------------------------------------------------------------- */}
          <div
            ref={realm1Ref}
            className={cn(
              "absolute inset-0 flex items-center justify-center px-8 pt-16 pb-6 will-change-transform",
              activeRealm === 1
                ? "pointer-events-auto z-20"
                : "pointer-events-none z-[8]"
            )}
          >
            <DesktopRealmLayout
              realm={realm1}
              onInspectBlueprint={() => openDrawer(realm1)}
            />
          </div>

          {/* -----------------------------------------------------------------
              REALM 00 (Hero Architect Sanctuary Vista + 2.5D Mouse Tilt)
              ----------------------------------------------------------------- */}
          <div
            ref={realm0Ref}
            className={cn(
              "absolute inset-0 flex flex-col items-center justify-center px-8 pt-16 pb-6 will-change-transform",
              activeRealm === 0
                ? "pointer-events-auto z-20"
                : "pointer-events-none z-[10]"
            )}
          >
            <div className="relative mx-auto flex h-full w-full max-w-[1260px] flex-col items-center justify-between py-4 xl:pr-44">
              {/* Top Sanctuary Concept Art Backdrop with 2.5D Pointer Parallax */}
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

              {/* Hero Foreground Typography */}
              <div className="relative z-10 mt-2 flex max-w-4xl flex-col items-center text-center">
                <p className="font-serif text-xs font-semibold tracking-[0.42em] text-[#E02B20] uppercase">
                  F U L L S T A C K &nbsp; S O F T W A R E &nbsp; E N G I N E E R
                </p>

                <h1 className="text-painted-living mt-3 font-display text-6xl font-extrabold leading-[0.88] tracking-tight uppercase xl:text-[5.25rem]">
                  {PROFILE.displayHeadline}
                </h1>

                <div className="mt-4 max-w-2xl border border-[#0B0C10]/10 bg-white/84 px-5 py-3 shadow-xs backdrop-blur-xs">
                  <p className="text-sm font-semibold text-[#0B0C10]">
                    {PROFILE.name} ·{" "}
                    <span className="font-normal text-[#4B5563]">
                      {PROFILE.roleSubtitle}
                    </span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#374151]">
                    {PROFILE.summary}
                  </p>
                </div>
              </div>

              {/* Bottom Hero Metrics + Scroll Dive Cue */}
              <div className="relative z-10 flex w-full flex-col items-center gap-3">
                <div className="grid w-full max-w-4xl grid-cols-4 gap-2.5">
                  {PROFILE.heroMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="border border-[#0B0C10]/12 bg-white/90 px-3 py-2 text-center shadow-xs backdrop-blur-xs"
                    >
                      <div className="font-mono text-[9px] font-semibold tracking-[0.18em] text-[#E02B20]">
                        {metric.label}
                      </div>
                      <div className="mt-0.5 font-serif text-[11px] font-bold leading-snug text-[#0B0C10]">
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
                  className="group inline-flex cursor-pointer items-center gap-2 border border-[#0B0C10]/20 bg-[#0B0C10] px-4 py-1.5 font-mono text-[10px] font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:border-[#E02B20] hover:bg-[#E02B20]"
                >
                  <span>SCROLL TO DIVE INTO REALM 01</span>
                  <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                </button>
              </div>
            </div>
          </div>

          {/* -----------------------------------------------------------------
              FOREGROUND GATE PLANE (Left & Right halves that part outward!)
              ----------------------------------------------------------------- */}
          <div
            ref={gateLeftRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-25 will-change-transform"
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
            className="pointer-events-none absolute inset-0 z-25 will-change-transform"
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
      </div>

      {/* =====================================================================
          MOBILE & TABLET VERTICAL CONCEPT-ART CHAPTERS (< 1024px)
          Natural touch scrolling with zero pinning trap + full simulators!
          ===================================================================== */}
      <div className="relative bg-[#FFFFFF] pt-16 lg:hidden">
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

            {/* Hero Metrics Grid */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PROFILE.heroMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="border border-[#E5E2D9] bg-[#F6F5F0]/80 px-3.5 py-2.5 text-left"
                >
                  <div className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#E02B20]">
                    {metric.label}
                  </div>
                  <div className="mt-0.5 font-serif text-xs font-bold text-[#0B0C10]">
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
            className="border-b border-[#E5E2D9] px-5 py-12 sm:px-8"
          >
            <div className="mx-auto max-w-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#E02B20]">
                  {realm.depthLabel}
                </span>
                <span className="border border-[#E5E2D9] bg-[#F6F5F0] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0B0C10]">
                  {realm.period}
                </span>
              </div>

              <h2 className="mt-2 font-display text-3xl font-extrabold leading-[0.98] tracking-tight text-[#0B0C10] uppercase sm:text-4xl">
                {realm.title}
              </h2>
              <p className="mt-1.5 text-xs font-semibold text-[#4B5563]">
                {realm.role} · {realm.company}
              </p>

              {/* Artwork + Interactive Spatial Pins */}
              <div className="relative my-5 min-h-[260px] w-full bg-white py-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={realm.artwork}
                  alt={realm.artworkAlt}
                  className="art-seamless-multiply mx-auto w-full object-contain"
                />
                <SpatialPinOverlay pins={realm.pins} />
              </div>

              <p className="text-sm leading-relaxed text-[#1F2937]">{realm.overview}</p>

              {/* Interactive Domain Simulator */}
              <div className="mt-5">{renderSimulator(realm.simulatorType)}</div>

              {/* Complete Tech Stack (zero truncation) */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {realm.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#0B0C10]/15 bg-[#F6F5F0] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0B0C10]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => openDrawer(realm)}
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#0B0C10] px-5 py-3 font-serif text-xs font-bold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#E02B20]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Inspect Full Blueprint</span>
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
   Desktop Realm Stage Inner Layout (Artwork + Spatial Pins + Simulator Panel)
   ============================================================================ */
function DesktopRealmLayout({
  realm,
  onInspectBlueprint,
}: {
  realm: DepthRealm;
  onInspectBlueprint: () => void;
}) {
  return (
    <div className="mx-auto grid h-full max-h-[840px] w-full max-w-[1260px] grid-cols-12 items-center gap-6 xl:pr-52">
      {/* Left 7 Columns: Living Concept-Art Canvas + Interactive Spatial Pins */}
      <div className="relative col-span-7 flex h-full max-h-[76vh] flex-col justify-center">
        <div className="relative flex h-full w-full items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={realm.artwork}
            alt={realm.artworkAlt}
            className="art-seamless-multiply max-h-[72vh] w-full object-contain"
          />
          <SpatialPinOverlay pins={realm.pins} />
        </div>
      </div>

      {/* Right 5 Columns: Realm Header + Interactive Domain Simulator + Blueprint Drawer CTA */}
      <div className="col-span-5 flex flex-col gap-3.5">
        <div className="border-l-2 border-[#E02B20] pl-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#E02B20]">
              {realm.depthLabel}
            </span>
            <span className="font-mono text-[10px] text-[#6B7280]">
              · {realm.period}
            </span>
          </div>

          <h2 className="mt-1 font-display text-3xl font-extrabold leading-[0.96] tracking-tight text-[#0B0C10] uppercase xl:text-[2.35rem]">
            {realm.title}
          </h2>

          <p className="mt-1.5 text-xs font-semibold text-[#1F2937]">
            {realm.role} —{" "}
            <span className="font-normal text-[#4B5563]">{realm.company}</span>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#374151]">
            {realm.overview}
          </p>
        </div>

        {/* Interactive Enterprise Simulator */}
        {renderSimulator(realm.simulatorType)}

        {/* Complete Stack Tags + Inspect Blueprint Action */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {realm.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[#0B0C10]/15 bg-[#F6F5F0] px-2 py-0.5 font-mono text-[10px] font-medium text-[#0B0C10]"
              >
                {tech}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={onInspectBlueprint}
            className="group inline-flex cursor-pointer items-center gap-2 bg-[#0B0C10] px-4 py-2.5 font-serif text-[11px] font-bold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#E02B20]"
          >
            <Layers className="h-3.5 w-3.5 text-[#E02B20] transition-colors group-hover:text-white" />
            <span>Inspect Full Blueprint</span>
            <Sparkles className="h-3 w-3 opacity-75" />
          </button>
        </div>
      </div>
    </div>
  );
}
