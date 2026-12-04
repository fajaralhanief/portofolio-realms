"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface BosnetStageLayerRefs {
  zoomLayerRef: React.RefObject<HTMLDivElement | null>;
  svgRef: React.RefObject<SVGSVGElement | null>;
}

interface ArteryPathSpec {
  id: string;
  label: string;
  d: string;
  strokeHex: string;
  coreHex: string;
  haloWidth: number;
  coreWidth: number;
  dashArray: string;
  initialOffset: number;
  travelDistance: number;
}

interface TelemetryNodeSpec {
  id: string;
  cx: number;
  cy: number;
  color: string;
  kind: "hub" | "relay";
}

/**
 * Architectural smart-routing cubic-bezier corridors mapped 1:1 onto the
 * 1600x900 painted highways of /art/bosnet-fmcg-ecosystem.jpg.
 */
const ARTERIES: readonly ArteryPathSpec[] = [
  {
    id: "crimson-intake",
    label: "Procure-to-Pay: Principal Plant to Mega-WMS",
    d: "M 490 260 C 635 338, 865 318, 1060 260",
    strokeHex: "#E02B20",
    coreHex: "#FCA5A5",
    haloWidth: 6.5,
    coreWidth: 2.3,
    dashArray: "72 178",
    initialOffset: 0,
    travelDistance: -750,
  },
  {
    id: "crimson-corridor",
    label: "Procure-to-Pay: Mega-WMS S-Curve to Fleet Depot",
    d: "M 1060 260 C 985 335, 815 375, 725 450 C 640 520, 555 585, 460 560",
    strokeHex: "#E02B20",
    coreHex: "#FCA5A5",
    haloWidth: 7.5,
    coreWidth: 2.5,
    dashArray: "88 162",
    initialOffset: -85,
    travelDistance: -750,
  },
  {
    id: "cobalt-dispatch",
    label: "WMS & Fleet Dispatch: Central Corridor to Retail District",
    d: "M 1060 290 C 930 315, 800 355, 710 435 C 635 505, 575 585, 520 640 C 490 672, 545 732, 650 728 C 775 724, 900 712, 1020 700",
    strokeHex: "#1D4ED8",
    coreHex: "#93C5FD",
    haloWidth: 7.5,
    coreWidth: 2.5,
    dashArray: "92 158",
    initialOffset: -35,
    travelDistance: -750,
  },
  {
    id: "gold-o2c",
    label: "Order-to-Cash: Eastern Arc to Retail/Wholesale Cluster",
    d: "M 1180 320 C 1265 405, 1255 535, 1160 620",
    strokeHex: "#D97706",
    coreHex: "#FDE68A",
    haloWidth: 7.0,
    coreWidth: 2.4,
    dashArray: "68 182",
    initialOffset: -125,
    travelDistance: -750,
  },
] as const;

const TELEMETRY_NODES: readonly TelemetryNodeSpec[] = [
  // Primary overland hubs (ordered upstream -> downstream for scroll illumination)
  { id: "principal-gate", cx: 490, cy: 260, color: "#E02B20", kind: "hub" },
  { id: "valley-bridge", cx: 756, cy: 311, color: "#E02B20", kind: "relay" },
  { id: "wms-intake", cx: 1060, cy: 260, color: "#E02B20", kind: "hub" },
  { id: "wms-dispatch", cx: 1060, cy: 290, color: "#1D4ED8", kind: "hub" },
  { id: "wms-o2c", cx: 1180, cy: 320, color: "#D97706", kind: "hub" },
  { id: "crimson-scurve", cx: 725, cy: 450, color: "#E02B20", kind: "relay" },
  { id: "cobalt-corridor", cx: 710, cy: 435, color: "#1D4ED8", kind: "relay" },
  { id: "eastern-arc", cx: 1237.5, cy: 470, color: "#D97706", kind: "relay" },
  { id: "depot-bay", cx: 460, cy: 560, color: "#E02B20", kind: "hub" },
  { id: "expressway-loop", cx: 520, cy: 640, color: "#1D4ED8", kind: "hub" },
  { id: "expressway-bend", cx: 650, cy: 728, color: "#1D4ED8", kind: "relay" },
  { id: "retail-cobalt", cx: 1020, cy: 700, color: "#1D4ED8", kind: "hub" },
  { id: "retail-gold", cx: 1160, cy: 620, color: "#D97706", kind: "hub" },
] as const;

/**
 * Sets clean GPU-ready initial resting states for the stage zoom wrapper,
 * artery dash offsets, and micro-telemetry rings before scroll scrubbing starts.
 */
export function initBosnetLayerRefs(refs: BosnetStageLayerRefs): void {
  const zoomEl = refs.zoomLayerRef.current;
  const svgEl = refs.svgRef.current;

  if (zoomEl) {
    gsap.set(zoomEl, { scale: 1, transformOrigin: "50% 50%", force3D: true });
  }
  if (!svgEl) return;

  const pulsePaths = svgEl.querySelectorAll<SVGPathElement>("[data-artery-pulse]");
  pulsePaths.forEach((pathEl) => {
    const initialOffset = Number(pathEl.dataset.initialOffset ?? 0);
    gsap.set(pathEl, { strokeDashoffset: initialOffset });
  });

  const rings = svgEl.querySelectorAll<SVGCircleElement>("[data-telemetry-ring]");
  if (rings.length > 0) {
    gsap.set(rings, {
      scale: 0.9,
      strokeOpacity: 0.3,
      transformOrigin: "0px 0px",
      force3D: true,
    });
  }
}

/**
 * Attaches bidirectional scroll-scrubbed convoy light-pulses, micro-telemetry
 * node illumination, and subtle 1.0 -> 1.05 depth zoom onto a GSAP timeline.
 */
export function addBosnetScrubToTimeline(
  tl: gsap.core.Timeline,
  refs: BosnetStageLayerRefs,
  startTime: number,
  duration: number
): void {
  const zoomEl = refs.zoomLayerRef.current;
  const svgEl = refs.svgRef.current;
  if (!zoomEl || !svgEl) return;

  tl.fromTo(
    zoomEl,
    { scale: 1 },
    {
      scale: 1.05,
      duration,
      ease: "none",
      force3D: true,
      immediateRender: false,
    },
    startTime
  );

  const pulsePaths = svgEl.querySelectorAll<SVGPathElement>("[data-artery-pulse]");
  pulsePaths.forEach((pathEl) => {
    const initialOffset = Number(pathEl.dataset.initialOffset ?? 0);
    const travel = Number(pathEl.dataset.travel ?? -750);
    tl.fromTo(
      pathEl,
      { strokeDashoffset: initialOffset },
      {
        strokeDashoffset: initialOffset + travel,
        duration,
        ease: "none",
        immediateRender: false,
      },
      startTime
    );
  });

  const rings = svgEl.querySelectorAll<SVGCircleElement>("[data-telemetry-ring]");
  if (rings.length > 0) {
    tl.fromTo(
      rings,
      { scale: 0.9, strokeOpacity: 0.3 },
      {
        scale: 1.2,
        strokeOpacity: 0.85,
        duration: duration * 0.7,
        ease: "none",
        stagger: { amount: duration * 0.3, from: "start" },
        force3D: true,
        immediateRender: false,
      },
      startTime
    );
  }
}

interface BosnetDistributionStageProps {
  src?: string;
  alt: string;
  className?: string;
  layerRefs?: BosnetStageLayerRefs;
  scrollMode?: "controlled" | "mobile";
}

export function BosnetDistributionStage({
  src = "/art/bosnet-fmcg-ecosystem.jpg",
  alt,
  className,
  layerRefs,
  scrollMode = "mobile",
}: BosnetDistributionStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const internalZoomRef = useRef<HTMLDivElement | null>(null);
  const internalSvgRef = useRef<SVGSVGElement | null>(null);

  const zoomLayerRef = layerRefs?.zoomLayerRef ?? internalZoomRef;
  const svgRef = layerRefs?.svgRef ?? internalSvgRef;

  // Self-managed bidirectional scroll scrub on mobile/tablet (< 1024px)
  useGSAP(
    () => {
      if (scrollMode !== "mobile") return;

      const mm = gsap.matchMedia();
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const el = containerRef.current;
          if (!el) return;

          const targetRefs: BosnetStageLayerRefs = {
            zoomLayerRef,
            svgRef,
          };

          initBosnetLayerRefs(targetRefs);

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "bottom 15%",
              scrub: 1.0,
            },
          });

          addBosnetScrubToTimeline(tl, targetRefs, 0, 1);
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [scrollMode, zoomLayerRef, svgRef] }
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "isolate z-0 relative aspect-video w-full overflow-hidden mix-blend-multiply",
        className
      )}
    >
      {/* Unified artwork + architectural SVG wrapper so 1.0 -> 1.05 zoom stays pixel-locked */}
      <div
        ref={zoomLayerRef}
        className="relative h-full w-full will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="art-seamless-multiply h-full w-full object-contain"
        />

        <svg
          ref={svgRef}
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          {/* Subtle architectural highway guide rails */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {ARTERIES.map((artery) => (
              <path
                key={`${artery.id}-guide`}
                d={artery.d}
                stroke={artery.strokeHex}
                strokeWidth={1.5}
                strokeOpacity={0.26}
                strokeDasharray="5 7"
              />
            ))}
          </g>

          {/* Luminous scroll-scrubbed convoy light-pulses (halo + crisp core) */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {ARTERIES.map((artery) => (
              <React.Fragment key={artery.id}>
                <path
                  d={artery.d}
                  pathLength={1000}
                  stroke={artery.strokeHex}
                  strokeWidth={artery.haloWidth}
                  strokeOpacity={0.36}
                  strokeDasharray={artery.dashArray}
                  strokeDashoffset={artery.initialOffset}
                  data-artery-pulse={`${artery.id}-halo`}
                  data-initial-offset={artery.initialOffset}
                  data-travel={artery.travelDistance}
                />
                <path
                  d={artery.d}
                  pathLength={1000}
                  stroke={artery.coreHex}
                  strokeWidth={artery.coreWidth}
                  strokeOpacity={0.94}
                  strokeDasharray={artery.dashArray}
                  strokeDashoffset={artery.initialOffset}
                  data-artery-pulse={`${artery.id}-core`}
                  data-initial-offset={artery.initialOffset}
                  data-travel={artery.travelDistance}
                />
              </React.Fragment>
            ))}
          </g>

          {/* Architectural micro-telemetry junction & relay nodes */}
          <g>
            {TELEMETRY_NODES.map((node) => {
              const isHub = node.kind === "hub";
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.cx} ${node.cy})`}
                >
                  <circle
                    cx={0}
                    cy={0}
                    r={isHub ? 11 : 7.5}
                    fill="none"
                    stroke={node.color}
                    strokeWidth={1.15}
                    strokeOpacity={0.3}
                    data-telemetry-ring={node.id}
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={isHub ? 5.6 : 3.8}
                    fill="#FFFFFF"
                    fillOpacity={0.86}
                    stroke={node.color}
                    strokeWidth={1.35}
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={isHub ? 2.4 : 1.7}
                    fill={node.color}
                  />
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
}
