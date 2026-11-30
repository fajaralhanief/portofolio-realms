"use client";

import React, { useState, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Copy, Check, Mail, MessageCircle, ArrowUp, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useSound } from "@/components/providers/SoundProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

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
    setMagnetOffset({ x: dx * 0.14, y: dy * 0.18 });
  };

  const resetMagnet = () => setMagnetOffset({ x: 0, y: 0 });

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#FFFFFF] pt-20 text-[#0B0C10] sm:pt-28"
    >
      {/* Main Studio Handshake Canvas */}
      <div className="mx-auto max-w-[1260px] px-5 pb-20 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="font-serif text-xs font-semibold tracking-[0.36em] text-[#E02B20] uppercase">
            STUDIO HANDSHAKE // OPEN FOR ENGINEERING IMPACT
          </p>

          <h2 className="text-painted-living mt-4 max-w-5xl font-display text-5xl font-extrabold leading-[0.9] tracking-tight uppercase sm:text-7xl lg:text-[5.5rem]">
            LET&apos;S ENGINEER RELIABLE WORLDS.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#374151]">
            Looking for a Fullstack Software Engineer who can architect resilient billing
            engines, clean React &amp; TypeScript interfaces, NestJS or .NET services,
            and tuned SQL databases? Let&apos;s connect directly.
          </p>

          {/* Primary Action Row: Magnetic Copy Email + Direct Mail + WhatsApp */}
          <div className="mt-10 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row">
            <button
              ref={copyBtnRef}
              type="button"
              onClick={handleCopyEmail}
              onPointerMove={handleMagnetMove}
              onPointerLeave={resetMagnet}
              style={{
                transform: `translate3d(${magnetOffset.x}px, ${magnetOffset.y}px, 0)`,
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#E02B20] px-7 py-4 font-mono text-xs font-bold tracking-[0.14em] text-white shadow-[0_14px_34px_-10px_rgba(224,43,32,0.55)] transition-transform duration-150 hover:bg-[#B91C1C] sm:w-auto"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>COPIED: {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>COPY {PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${PROFILE.email}?subject=Engineering%20Opportunity%20%E2%80%94%20Muhammad%20Fajar%20Alhanief`}
              onClick={() => playPinPluck(2)}
              className="inline-flex w-full items-center justify-center gap-2 border border-[#0B0C10] bg-[#0B0C10] px-6 py-4 font-serif text-xs font-bold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#1F2937] sm:w-auto"
            >
              <Mail className="h-4 w-4 text-[#F59E0B]" />
              <span>SEND EMAIL</span>
            </a>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playPinPluck(3)}
              className="inline-flex w-full items-center justify-center gap-2 border border-[#0D9488] bg-[#F0FDFA] px-6 py-4 font-serif text-xs font-bold tracking-[0.18em] text-[#0F766E] uppercase transition-colors hover:bg-[#0D9488] hover:text-white sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WHATSAPP {PROFILE.phone}</span>
            </a>
          </div>

          {/* Direct Contact Telemetry Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5 border-t border-[#E5E2D9] pt-7 font-mono text-xs text-[#4B5563]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#E02B20]" />
              {PROFILE.location} (UTC+7 / WIB)
            </span>
            <span>·</span>
            <span>{PROFILE.experience}</span>
            <span>·</span>
            <span>{PROFILE.name}</span>
          </div>
        </div>
      </div>

      {/* Pitch-Black ArenaNet Studio Colophon Bar */}
      <div className="border-t border-white/10 bg-[#0B0C10] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-8">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-white">
              {PROFILE.monogram}
            </span>
            <span className="text-xs text-white/60">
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
            className="inline-flex cursor-pointer items-center gap-2 border border-white/20 px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:border-[#E02B20] hover:bg-[#E02B20]"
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-2.5 border border-[#E02B20] bg-[#0B0C10] px-5 py-3 font-mono text-xs font-semibold tracking-[0.12em] text-white shadow-2xl"
          >
            <Check className="h-4 w-4 text-emerald-400" />
            <span>EMAIL COPIED TO CLIPBOARD — {PROFILE.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
