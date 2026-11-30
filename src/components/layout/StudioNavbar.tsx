"use client";

import React, { useEffect, useState } from "react";
import { Volume2, VolumeX, Menu, X } from "lucide-react";
import { useSound } from "@/components/providers/SoundProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { PROFILE } from "@/data/portfolio";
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

  // Track active navigation section via IntersectionObserver
  useEffect(() => {
    const ids = ["depth-world", "philosophy", "arsenal", "trajectory", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { threshold: [0.15, 0.4, 0.7], rootMargin: "-64px 0px -35% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
        {/* ArenaNet-inspired Studio Monogram */}
        <button
          type="button"
          onClick={() => handleNavClick("#depth-world")}
          className="group flex cursor-pointer items-center gap-3 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#E02B20] bg-[#E02B20]/15 font-serif text-xs font-bold text-[#E02B20] transition-colors group-hover:bg-[#E02B20] group-hover:text-white">
            FA
          </span>
          <div className="flex flex-col">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-white">
              {PROFILE.monogram}
            </span>
            <span className="hidden text-[10px] tracking-[0.14em] text-white/55 sm:block">
              ENTERPRISE &amp; MARITIME ARCHITECTURE
            </span>
          </div>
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
                  "relative cursor-pointer px-3.5 py-2 font-serif text-[11px] font-semibold tracking-[0.22em] transition-colors",
                  isActive ? "text-white" : "text-white/65 hover:text-white"
                )}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-3 bottom-0 h-[2px] bg-[#E02B20]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Telemetry + Live Soundwave Equalizer HUD */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Live WIB Clock & Availability Status */}
          <div className="hidden items-center gap-3 border-r border-white/12 pr-4 xl:flex">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
              OPEN TO IMPACT
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] text-white/65">
              {wibTime}
            </span>
          </div>

          {/* Live 4-Bar Soundwave Equalizer Toggle + Volume Popover */}
          <div
            className="relative"
            onMouseEnter={() => setShowVolumePopover(true)}
            onMouseLeave={() => setShowVolumePopover(false)}
          >
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute studio soundtrack" : "Mute studio soundtrack"}
              className={cn(
                "flex cursor-pointer items-center gap-2.5 border px-3 py-1.5 transition-all",
                !isMuted && isPlaying
                  ? "border-[#E02B20]/80 bg-[#E02B20]/15 text-white"
                  : "border-white/20 bg-white/5 text-white/75 hover:border-white/45 hover:text-white"
              )}
            >
              {/* Animated 4-bar equalizer */}
              <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
                <span
                  className={cn(
                    "w-[2.5px] origin-bottom rounded-full transition-all",
                    !isMuted && isPlaying
                      ? "eq-bar-1 h-full bg-[#E02B20]"
                      : "h-1 bg-white/40"
                  )}
                />
                <span
                  className={cn(
                    "w-[2.5px] origin-bottom rounded-full transition-all",
                    !isMuted && isPlaying
                      ? "eq-bar-2 h-full bg-[#F59E0B]"
                      : "h-1.5 bg-white/40"
                  )}
                />
                <span
                  className={cn(
                    "w-[2.5px] origin-bottom rounded-full transition-all",
                    !isMuted && isPlaying
                      ? "eq-bar-3 h-full bg-[#E02B20]"
                      : "h-1 bg-white/40"
                  )}
                />
                <span
                  className={cn(
                    "w-[2.5px] origin-bottom rounded-full transition-all",
                    !isMuted && isPlaying
                      ? "eq-bar-4 h-full bg-[#14B8A6]"
                      : "h-1.5 bg-white/40"
                  )}
                />
              </span>
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">
                {!isMuted && isPlaying ? "AUDIO ON" : "MUTED"}
              </span>
            </button>

            {/* Volume Control Popover */}
            {showVolumePopover && (
              <div className="absolute right-0 top-full z-50 pt-2">
                <div className="w-48 border border-white/15 bg-[#0B0C10] p-3.5 shadow-2xl">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-white/70">
                    <span className="inline-flex items-center gap-1.5">
                      {isMuted ? (
                        <VolumeX className="h-3.5 w-3.5 text-white/50" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5 text-[#E02B20]" />
                      )}
                      STUDIO GAIN
                    </span>
                    <span className="text-white">{Math.round(volume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(volume * 100)}
                    onChange={(e) => setVolume(Number(e.target.value) / 100)}
                    aria-label="Master studio audio volume"
                    className="h-1.5 w-full cursor-pointer accent-[#E02B20]"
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
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 text-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0B0C10] px-5 py-4 lg:hidden">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              OPEN TO IMPACT
            </span>
            <span className="text-white/65">{wibTime}</span>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className={cn(
                  "flex items-center justify-between py-2.5 text-left font-serif text-xs font-semibold tracking-[0.22em]",
                  activeHref === item.href ? "text-[#E02B20]" : "text-white/80"
                )}
              >
                <span>{item.label}</span>
                {activeHref === item.href && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E02B20]" />
                )}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
