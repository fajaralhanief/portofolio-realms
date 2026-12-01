"use client";

import React, { useState, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Copy, Check, ArrowUpRight, ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useSound } from "@/components/providers/SoundProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

function formatMonogram(monogram: string): string {
  return monogram.replace(/\s*\/\/\s*/g, " · ");
}

export function StudioFooter() {
  const [copied, setCopied] = useState(false);
  const [magnetOffset, setMagnetOffset] = useState({ x: 0, y: 0 });
  const copyBtnRef = useRef<HTMLButtonElement | null>(null);
  const { playCopyChime, playPinPluck } = useSound();
  const { scrollToTarget } = useSmoothScroll();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Fallback for non-secure contexts
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    playCopyChime();
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  const handleMagnetMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setMagnetOffset({ x: dx * 0.1, y: dy * 0.12 });
  };

  const resetMagnet = () => setMagnetOffset({ x: 0, y: 0 });

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#E5E2D9] bg-[#FFFFFF] pt-24 text-[#0B0C10] sm:pt-32 lg:pt-36"
    >
      {/* Main Studio Handshake Canvas */}
      <div className="mx-auto max-w-[1260px] px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-6 bg-[#E02B20]" />
          <p className="font-serif text-[11px] font-semibold tracking-[0.34em] text-[#E02B20] uppercase">
            OPEN FOR ENGINEERING IMPACT
          </p>
        </div>

        <h2 className="text-painted-living mt-5 max-w-5xl text-balance font-display text-5xl font-extrabold leading-[0.88] tracking-[-0.015em] uppercase sm:text-7xl lg:text-[5.5rem]">
          LET&apos;S ENGINEER RELIABLE WORLDS.
        </h2>

        {/* Asymmetric Editorial Inquiry Split */}
        <div className="mt-12 grid grid-cols-1 gap-12 border-t border-[#0B0C10]/14 pt-10 lg:mt-16 lg:grid-cols-12 lg:gap-12 lg:pt-12">
          {/* Left: Invitation Copy + Unified Tactile Studio CTAs */}
          <div className="lg:col-span-6">
            <p className="text-pretty max-w-[48ch] text-[15.5px] leading-[1.74] text-[#374151]">
              Looking for a Fullstack Software Engineer who can architect resilient
              billing engines, clean React &amp; TypeScript interfaces, NestJS or .NET
              services, and tuned SQL databases? Let&apos;s connect directly.
            </p>

            {/* Primary Magnetic Action + Quiet Monochrome Secondary Actions */}
            <div className="mt-9 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  ref={copyBtnRef}
                  type="button"
                  onClick={handleCopyEmail}
                  onPointerMove={handleMagnetMove}
                  onPointerLeave={resetMagnet}
                  style={{
                    transform: `translate3d(${magnetOffset.x}px, ${magnetOffset.y}px, 0)`,
                  }}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#E02B20] px-7 py-4 font-mono text-xs font-semibold tracking-[0.14em] text-white shadow-[0_10px_24px_-12px_rgba(11,12,16,0.35)] transition-[background-color,transform] duration-150 hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0C10] focus-visible:ring-offset-2 sm:w-auto"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 shrink-0" />
                      <span>COPIED: {PROFILE.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" />
                      <span>COPY {PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}?subject=Engineering%20Opportunity%20%E2%80%94%20Muhammad%20Fajar%20Alhanief`}
                  onClick={() => playPinPluck(2)}
                  className="group inline-flex w-full items-center justify-center gap-2 border border-[#0B0C10]/20 bg-transparent px-5 py-3.5 font-serif text-[11px] font-semibold tracking-[0.2em] text-[#0B0C10] uppercase transition-colors duration-200 hover:border-[#0B0C10] hover:bg-[#0B0C10] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20] sm:w-auto"
                >
                  <span>SEND EMAIL</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playPinPluck(3)}
                  className="group inline-flex w-full items-center justify-center gap-2 border border-[#0B0C10]/20 bg-transparent px-5 py-3.5 font-serif text-[11px] font-semibold tracking-[0.2em] text-[#0B0C10] uppercase transition-colors duration-200 hover:border-[#0B0C10] hover:bg-[#0B0C10] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20] sm:w-auto"
                >
                  <span>WHATSAPP {PROFILE.phone}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Structured Studio Telemetry Ledger */}
          <dl className="divide-y divide-[#E5E2D9] border-y border-[#E5E2D9] lg:col-span-6 lg:ml-6">
            <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:items-baseline">
              <dt className="font-mono text-[10px] font-medium tracking-[0.2em] text-[#6B7280] uppercase">
                ENGINEER
              </dt>
              <dd className="text-sm font-semibold text-[#0B0C10]">
                {PROFILE.name}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:items-baseline">
              <dt className="font-mono text-[10px] font-medium tracking-[0.2em] text-[#6B7280] uppercase">
                EXPERIENCE
              </dt>
              <dd className="text-sm font-medium text-[#1F2937]">
                {PROFILE.experience}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:items-baseline">
              <dt className="font-mono text-[10px] font-medium tracking-[0.2em] text-[#6B7280] uppercase">
                BASE &amp; TIMEZONE
              </dt>
              <dd className="font-mono text-xs font-medium text-[#1F2937]">
                {PROFILE.location} (UTC+7 / WIB)
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:items-baseline">
              <dt className="font-mono text-[10px] font-medium tracking-[0.2em] text-[#6B7280] uppercase">
                DIRECT CHANNELS
              </dt>
              <dd className="flex flex-col gap-0.5 font-mono text-xs text-[#374151]">
                <span>{PROFILE.email}</span>
                <span className="tabular-nums text-[#6B7280]">{PROFILE.phone}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Pitch-Black Studio Colophon Bar */}
      <div className="border-t border-white/10 bg-[#0B0C10] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-7 sm:flex-row sm:px-8">
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-3.5 w-[2px] bg-[#E02B20]" />
              <span className="font-serif text-xs font-semibold tracking-[0.26em] text-white uppercase">
                {formatMonogram(PROFILE.monogram)}
              </span>
            </div>
            <span className="text-xs text-white/55">
              Built with Next.js, GSAP ScrollTrigger, Lenis &amp; Web Audio API — 100%
              local concept art.
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              playPinPluck(0);
              scrollToTarget(0);
            }}
            className="inline-flex cursor-pointer items-center gap-2.5 border border-white/15 px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.2em] text-white/85 uppercase transition-colors duration-200 hover:border-[#E02B20] hover:bg-[#E02B20] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>ASCEND TO SANCTUARY</span>
          </button>
        </div>
      </div>

      {/* Confirmation Toast on Copy */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-2.5 border border-[#E02B20] bg-[#0B0C10] px-5 py-3 font-mono text-xs font-medium tracking-[0.12em] text-white shadow-2xl"
          >
            <Check className="h-4 w-4 text-emerald-400" />
            <span>EMAIL COPIED TO CLIPBOARD · {PROFILE.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
