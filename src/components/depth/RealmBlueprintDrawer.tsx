"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { DepthRealm } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface RealmBlueprintDrawerProps {
  realm: DepthRealm | null;
  onClose: () => void;
}

function formatDepthLabel(label: string): string {
  return label.replace(/\s*\/\/\s*/g, " · ");
}

export function RealmBlueprintDrawer({ realm, onClose }: RealmBlueprintDrawerProps) {
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!realm) return;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    lockScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unlockScroll();
    };
  }, [realm, onClose, lockScroll, unlockScroll]);

  return (
    <AnimatePresence>
      {realm && (
        <div className="fixed inset-0 z-[90]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0C10]/60 backdrop-blur-xs touch-none"
          />

          {/* Slide-over Studio Monograph Sheet */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Architectural Blueprint: ${realm.title}`}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-10 flex h-dvh max-h-dvh w-full max-w-2xl flex-col overflow-hidden bg-[#FFFFFF] text-[#0B0C10] shadow-2xl"
          >
            {/* Pitch-Black Studio Drawer Header */}
            <div className="relative z-20 flex shrink-0 items-center justify-between border-b border-white/10 bg-[#0B0C10] px-6 py-4 text-white sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-white uppercase">
                  {realm.code}
                </span>
                <span aria-hidden="true" className="h-px w-4 bg-[#E02B20]" />
                <span className="font-serif text-[11px] font-medium tracking-[0.24em] text-white/70 uppercase">
                  ARCHITECTURAL BLUEPRINT
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close blueprint drawer"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-white/15 text-white/85 transition-colors hover:border-[#E02B20] hover:bg-[#E02B20] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Complete Non-Truncated Case Study Body */}
            <div
              ref={scrollContainerRef}
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] px-6 pt-8 pb-12 sm:px-10 sm:pt-10"
            >
              <div className="flex flex-col gap-9">
                {/* Header & Exhibition Metadata Ledger */}
                <div>
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-px w-5 bg-[#E02B20]" />
                    <p className="font-serif text-[11px] font-semibold tracking-[0.26em] text-[#E02B20] uppercase">
                      {formatDepthLabel(realm.depthLabel)}
                    </p>
                  </div>

                  <h2 className="mt-3 text-balance font-display text-3xl font-extrabold leading-[0.98] tracking-[-0.015em] text-[#0B0C10] uppercase sm:text-[2.45rem]">
                    {realm.title}
                  </h2>

                  <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#0B0C10]/14 py-4 sm:grid-cols-3">
                    <div>
                      <dt className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#6B7280] uppercase">
                        ORGANIZATION
                      </dt>
                      <dd className="mt-1 text-[13px] font-semibold leading-snug text-[#0B0C10]">
                        {realm.company}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#6B7280] uppercase">
                        ROLE
                      </dt>
                      <dd className="mt-1 text-[13px] font-semibold leading-snug text-[#0B0C10]">
                        {realm.role}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#6B7280] uppercase">
                        TENURE
                      </dt>
                      <dd className="mt-1 font-mono text-[12px] font-medium text-[#1F2937]">
                        {realm.period}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Editorial Overview Lead */}
                <p className="text-pretty max-w-[60ch] text-[15.5px] leading-[1.74] text-[#1F2937]">
                  {realm.overview}
                </p>

                {/* Key Engineering Deliverables (Numbered Hairline Rows) */}
                <div>
                  <h3 className="font-serif text-[11px] font-semibold tracking-[0.26em] text-[#6B7280] uppercase">
                    KEY ENGINEERING DELIVERABLES
                  </h3>
                  <ol className="mt-4 divide-y divide-[#E5E2D9] border-y border-[#E5E2D9]">
                    {realm.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="grid grid-cols-[2rem_1fr] items-baseline gap-3 py-4 text-[14.5px] leading-[1.68] text-[#1F2937]"
                      >
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-[#E02B20]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-pretty">{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Spatial Architecture Subsystems (Clean Architectural Hairline Grid) */}
                {realm.pins.length > 0 && (
                  <div>
                    <h3 className="font-serif text-[11px] font-semibold tracking-[0.26em] text-[#6B7280] uppercase">
                      ARCHITECTURAL SUBSYSTEMS
                    </h3>
                    <div className="mt-4 grid grid-cols-1 border-t border-[#E5E2D9] sm:grid-cols-2 sm:gap-x-8">
                      {realm.pins.map((pin) => (
                        <div
                          key={pin.id}
                          className="border-b border-[#E5E2D9] py-4"
                        >
                          <div className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#E02B20] uppercase">
                            {pin.category}
                          </div>
                          <div className="mt-1 font-serif text-[13px] font-bold tracking-[0.04em] text-[#0B0C10]">
                            {pin.label}
                          </div>
                          <p className="text-pretty mt-1.5 text-[13px] leading-[1.62] text-[#4B5563]">
                            {pin.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Complete Deployed Stack (Typographic Specification Strip) */}
                <div>
                  <h3 className="font-serif text-[11px] font-semibold tracking-[0.26em] text-[#6B7280] uppercase">
                    DEPLOYED TECHNOLOGY STACK
                  </h3>
                  <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-2 border-t border-[#E5E2D9] pt-4 font-mono text-xs font-medium text-[#0B0C10]">
                    {realm.stack.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        <span>{tech}</span>
                        {idx < realm.stack.length - 1 && (
                          <span aria-hidden="true" className="text-[#0B0C10]/25">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
