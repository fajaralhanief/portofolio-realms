"use client";

import React, { useEffect, useState } from "react";
import { Volume2, VolumeX, Menu, X } from "lucide-react";
import { useSound } from "@/components/providers/SoundProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "REALMS", href: "#depth-world" },
  { label: "PHILOSOPHY", href: "#philosophy" },
  { label: "ARSENAL", href: "#arsenal" },
  { label: "TRAJECTORY", href: "#trajectory" },
  { label: "CONTACT", href: "#contact" },
];

export function StudioNavbar() {
  const { isPlaying, isMuted, volume, toggleMute, setVolume, playPinPluck } = useSound();
  const { scrollToTarget } = useSmoothScroll();

  const [wibTime, setWibTime] = useState<string>("--:--:-- WIB");
  const [activeHref, setActiveHref] = useState<string>("#depth-world");
  const [showVolumePopover, setShowVolumePopover] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hydration-safe live WIB (UTC+7 Jakarta) clock
  useEffect(() => {
    const formatWib = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setWibTime(`${formatted} WIB`);
      } catch {
        setWibTime("UTC+7 WIB");
      }
    };
    formatWib();
    const id = setInterval(formatWib, 1000);
    return () => clearInterval(id);
  }, []);

  // Track active navigation section via viewport-anchor scroll-spy
  // Keeps REALMS active across 0%–100% of the pinned #depth-world Z-tunnel.
  useEffect(() => {
    const ids = ["depth-world", "philosophy", "arsenal", "trajectory", "contact"] as const;
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const probeY = Math.min(220, Math.round(window.innerHeight * 0.28));
      const depthWorldEl = document.getElementById("depth-world");

      let nextHref = "#depth-world";
      if (depthWorldEl && depthWorldEl.getBoundingClientRect().bottom > probeY) {
        nextHref = "#depth-world";
      } else if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24
      ) {
        nextHref = "#contact";
      } else {
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= probeY) {
            nextHref = `#${id}`;
          }
        }
      }

      setActiveHref((prev) => (prev === nextHref ? prev : nextHref));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const handleNavClick = (href: string) => {
    playPinPluck(1);
    setActiveHref(href);
    setMobileMenuOpen(false);
    scrollToTarget(href, -64);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0B0C10]/96 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* ArenaNet-inspired Studio Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick("#depth-world")}
          className="group flex cursor-pointer items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20]"
        >
          <span
            aria-hidden="true"
            className="h-4 w-[2px] bg-[#E02B20] transition-transform duration-300 group-hover:scale-y-125"
          />
          <span className="font-serif text-[13px] font-semibold tracking-[0.28em] text-white uppercase">
            FAJAR ALHANIEF
          </span>
        </button>

        {/* Primary Desktop Links */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className={cn(
                  "relative cursor-pointer px-3.5 py-2 font-serif text-[11px] font-medium tracking-[0.24em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20]",
                  isActive ? "text-white" : "text-white/55 hover:text-white"
                )}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-3.5 bottom-0 h-[1.5px] bg-[#E02B20]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Minimalist Time + Borderless Equalizer */}
        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[11px] tabular-nums tracking-[0.16em] text-white/55 xl:inline">
            {wibTime}
          </span>

          <span
            aria-hidden="true"
            className="hidden h-3.5 w-px bg-white/15 xl:inline-block"
          />

          {/* Borderless 4-Bar Soundwave Equalizer Toggle + Volume Popover */}
          <div
            className="relative"
            onMouseEnter={() => setShowVolumePopover(true)}
            onMouseLeave={() => setShowVolumePopover(false)}
          >
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute studio soundtrack" : "Mute studio soundtrack"}
              className="group flex cursor-pointer items-center gap-2.5 py-1.5 text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20]"
            >
              {/* Animated 4-bar minimalist equalizer */}
              <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
                <span
                  className={cn(
                    "w-[2px] origin-bottom transition-all",
                    !isMuted && isPlaying
                      ? "eq-bar-1 h-full bg-[#E02B20]"
                      : "h-1 bg-white/35 group-hover:bg-white/65"
                  )}
                />
                <span
                  className={cn(
                    "w-[2px] origin-bottom transition-all",
                    !isMuted && isPlaying
                      ? "eq-bar-2 h-full bg-white"
                      : "h-1.5 bg-white/35 group-hover:bg-white/65"
                  )}
                />
                <span
                  className={cn(
                    "w-[2px] origin-bottom transition-all",
                    !isMuted && isPlaying
                      ? "eq-bar-3 h-full bg-[#E02B20]"
                      : "h-1 bg-white/35 group-hover:bg-white/65"
                  )}
                />
                <span
                  className={cn(
                    "w-[2px] origin-bottom transition-all",
                    !isMuted && isPlaying
                      ? "eq-bar-4 h-full bg-white/80"
                      : "h-1.5 bg-white/35 group-hover:bg-white/65"
                  )}
                />
              </span>
              <span
                className={cn(
                  "font-mono text-[10px] font-medium tracking-[0.2em] uppercase transition-colors",
                  !isMuted && isPlaying ? "text-white" : "text-white/50 group-hover:text-white/85"
                )}
              >
                {!isMuted && isPlaying ? "SOUND" : "MUTED"}
              </span>
            </button>

            {/* Volume Control Popover */}
            {showVolumePopover && (
              <div className="absolute right-0 top-full z-50 pt-2">
                <div className="w-48 border border-white/12 bg-[#0B0C10]/98 p-3.5 shadow-xl">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-white/65">
                    <span className="inline-flex items-center gap-1.5">
                      {isMuted ? (
                        <VolumeX className="h-3.5 w-3.5 text-white/45" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5 text-[#E02B20]" />
                      )}
                      GAIN
                    </span>
                    <span className="tabular-nums text-white">{Math.round(volume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(volume * 100)}
                    onChange={(e) => setVolume(Number(e.target.value) / 100)}
                    aria-label="Master studio audio volume"
                    className="h-1 w-full cursor-pointer accent-[#E02B20]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-white/80 transition-colors hover:text-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0B0C10] px-5 py-4 lg:hidden">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] text-white/55">
            <span className="tracking-[0.2em] uppercase">JAKARTA</span>
            <span className="tabular-nums tracking-[0.14em]">{wibTime}</span>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className={cn(
                  "flex items-center justify-between py-2.5 text-left font-serif text-xs font-medium tracking-[0.24em]",
                  activeHref === item.href ? "text-white" : "text-white/60"
                )}
              >
                <span>{item.label}</span>
                {activeHref === item.href && (
                  <span className="h-[1.5px] w-4 bg-[#E02B20]" />
                )}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
