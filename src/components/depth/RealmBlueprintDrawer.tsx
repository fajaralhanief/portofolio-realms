"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Layers, CheckCircle2, Building2, Calendar } from "lucide-react";
import type { DepthRealm } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface RealmBlueprintDrawerProps {
  realm: DepthRealm | null;
  onClose: () => void;
}

export function RealmBlueprintDrawer({ realm, onClose }: RealmBlueprintDrawerProps) {
  const { lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    if (!realm) return;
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
        <div
          className="fixed inset-0 z-[90] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Architectural Blueprint: ${realm.title}`}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B0C10]/60 backdrop-blur-xs"
          />

          {/* Slide-over Studio Blueprint Sheet */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-[#FFFFFF] text-[#0B0C10] shadow-2xl"
          >
            {/* Pitch-black ArenaNet Drawer Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0B0C10] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-[#E02B20]" />
                <span className="font-mono text-xs font-semibold tracking-[0.2em]">
                  {realm.code} {"//"} ARCHITECTURAL BLUEPRINT
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close blueprint drawer"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-white/20 text-white transition-colors hover:border-[#E02B20] hover:bg-[#E02B20]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Artwork Preview Banner */}
            <div className="relative border-b border-[#E5E2D9] bg-[#FFFFFF] px-6 py-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={realm.artwork}
                alt={realm.artworkAlt}
                className="art-seamless-multiply mx-auto max-h-56 w-full object-contain"
              />
            </div>

            {/* Complete Non-Truncated Case Study Body */}
            <div className="flex flex-col gap-6 px-6 py-7 sm:px-8">
              <div>
                <p className="font-serif text-xs font-semibold tracking-[0.22em] text-[#E02B20]">
                  {realm.depthLabel}
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-tight text-[#0B0C10] uppercase sm:text-4xl">
                  {realm.title}
                </h2>
                <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-[#374151]">
                  <span className="inline-flex items-center gap-1.5 border border-[#E5E2D9] bg-[#F6F5F0] px-3 py-1.5">
                    <Building2 className="h-3.5 w-3.5 text-[#0B0C10]" />
                    {realm.company}
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-[#E5E2D9] bg-[#F6F5F0] px-3 py-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#E02B20]" />
                    {realm.period}
                  </span>
                </div>
                <p className="mt-3 font-mono text-xs font-semibold tracking-[0.1em] text-[#0B0C10] uppercase">
                  Role: {realm.role}
                </p>
              </div>

              <div className="border-l-2 border-[#E02B20] bg-[#F6F5F0] p-4">
                <p className="text-sm leading-relaxed text-[#1F2937]">{realm.overview}</p>
              </div>

              {/* Engineering Highlights */}
              <div>
                <h3 className="font-serif text-xs font-bold tracking-[0.22em] text-[#0B0C10] uppercase">
                  KEY ENGINEERING DELIVERABLES
                </h3>
                <ul className="mt-3.5 flex flex-col gap-3">
                  {realm.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 border border-[#E5E2D9] bg-white p-3.5 text-sm leading-relaxed text-[#1F2937]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Spatial Architecture Nodes Summary */}
              {realm.pins.length > 0 && (
                <div>
                  <h3 className="font-serif text-xs font-bold tracking-[0.22em] text-[#0B0C10] uppercase">
                    ARCHITECTURAL SUBSYSTEMS
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {realm.pins.map((pin) => (
                      <div
                        key={pin.id}
                        className="border border-[#E5E2D9] bg-[#F6F5F0]/70 p-3.5"
                      >
                        <div className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#E02B20]">
                          {pin.category}
                        </div>
                        <div className="mt-1 font-serif text-xs font-bold text-[#0B0C10]">
                          {pin.label}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                          {pin.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Complete Tech Stack */}
              <div>
                <h3 className="font-serif text-xs font-bold tracking-[0.22em] text-[#0B0C10] uppercase">
                  DEPLOYED TECHNOLOGY STACK
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {realm.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#0B0C10]/15 bg-[#0B0C10] px-3 py-1 font-mono text-xs font-medium text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
