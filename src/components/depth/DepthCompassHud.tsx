"use client";

import React from "react";
import { Compass } from "lucide-react";
import { DEPTH_REALMS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useSound } from "@/components/providers/SoundProvider";

interface DepthCompassHudProps {
  activeRealm: number;
  progress: number;
  onJumpToRealm: (realmIndex: number) => void;
}

export function DepthCompassHud({
  activeRealm,
  progress,
  onJumpToRealm,
}: DepthCompassHudProps) {
  const { playPinPluck } = useSound();
  const current = DEPTH_REALMS[activeRealm] ?? DEPTH_REALMS[0];

  return (
    <aside
      aria-label="Z-Axis Depth Navigation Compass"
      className="pointer-events-auto fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-2 border border-[#0B0C10]/15 bg-white/92 px-3 py-2 shadow-[0_12px_36px_-10px_rgba(11,12,16,0.22)] backdrop-blur-md lg:flex xl:bottom-auto xl:left-auto xl:right-5 xl:top-1/2 xl:w-[216px] xl:translate-x-0 xl:-translate-y-1/2 xl:flex-col xl:items-stretch xl:gap-3 xl:p-3.5"
    >
      {/* Active Depth Telemetry Header */}
      <div className="flex items-center gap-2 border-r border-[#0B0C10]/10 pr-3 xl:border-b xl:border-r-0 xl:pb-2.5 xl:pr-0">
        <Compass className="h-4 w-4 shrink-0 text-[#E02B20]" />
        <div className="min-w-0">
          <div className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#E02B20]">
            DEPTH {current.depthMeters}
          </div>
          <div className="font-serif text-[11px] font-bold tracking-[0.12em] text-[#0B0C10]">
            {current.compassTitle}
          </div>
        </div>
      </div>

      {/* Realm Jump Waypoints */}
      <div className="flex items-center gap-1.5 xl:flex-col xl:items-stretch xl:gap-1.5">
        {DEPTH_REALMS.map((realm) => {
          const isActive = activeRealm === realm.index;
          return (
            <button
              key={realm.id}
              type="button"
              onClick={() => {
                playPinPluck(realm.index);
                onJumpToRealm(realm.index);
              }}
              className={cn(
                "group flex cursor-pointer items-center gap-2.5 px-2.5 py-1.5 text-left transition-all",
                isActive
                  ? "bg-[#0B0C10] text-white shadow-sm"
                  : "bg-transparent text-[#374151] hover:bg-[#F6F5F0] hover:text-[#0B0C10]"
              )}
            >
              <span
                className={cn(
                  "h-2 w-2 shrink-0 rotate-45 transition-transform",
                  isActive ? "scale-125 bg-[#E02B20]" : "bg-[#9CA3AF] group-hover:bg-[#0B0C10]"
                )}
              />
              <div className="flex flex-col">
                <span
                  className={cn(
                    "font-mono text-[10px] tracking-[0.14em]",
                    isActive ? "text-white/75" : "text-[#6B7280]"
                  )}
                >
                  {realm.depthMeters}
                </span>
                <span className="font-serif text-[10px] font-semibold leading-tight tracking-[0.1em]">
                  {realm.compassTitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Continuous Depth Progress Bar */}
      <div className="hidden xl:block">
        <div className="mb-1 flex items-center justify-between font-mono text-[9px] tracking-[0.16em] text-[#6B7280]">
          <span>Z-CAMERA</span>
          <span>{Math.round(progress * 100)}%</span>
        </div>
        <div className="h-1 w-full overflow-hidden bg-[#E5E2D9]">
          <div
            className="h-full bg-[#E02B20] transition-[width] duration-100"
            style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
          />
        </div>
      </div>
    </aside>
  );
}
