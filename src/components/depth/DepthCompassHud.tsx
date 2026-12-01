"use client";

import React from "react";
import { DEPTH_REALMS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useSound } from "@/components/providers/SoundProvider";

interface DepthCompassHudProps {
  activeRealm: number;
  progress: number;
  onJumpToRealm: (realmIndex: number) => void;
  dwellWaypoints?: readonly number[];
}

const DEFAULT_DWELL_WAYPOINTS = [0.06, 0.37, 0.68, 0.96] as const;

function formatDepthNumeral(depthMeters: string): string {
  return depthMeters === "0m" ? "00m" : depthMeters;
}

export function DepthCompassHud({
  activeRealm,
  progress,
  onJumpToRealm,
  dwellWaypoints = DEFAULT_DWELL_WAYPOINTS,
}: DepthCompassHudProps) {
  const { playPinPluck } = useSound();
  const clampedProgress = Math.min(1, Math.max(0, progress));

  return (
    <aside
      aria-label="Depth Elevation Scale"
      className="pointer-events-auto fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-3 lg:flex xl:right-8"
    >
      {/* Realm Elevation Stops */}
      <nav aria-label="Realm depth stops" className="flex flex-col items-end gap-5">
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
              aria-current={isActive ? "location" : undefined}
              className="group flex cursor-pointer items-center gap-3 py-0.5 text-right focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E02B20]"
            >
              <div className="flex flex-col items-end">
                <span
                  className={cn(
                    "font-mono text-[10px] tabular-nums tracking-[0.16em] transition-colors",
                    isActive
                      ? "font-semibold text-[#0B0C10]"
                      : "text-neutral-400 group-hover:text-[#0B0C10]"
                  )}
                >
                  {formatDepthNumeral(realm.depthMeters)}
                </span>
                <span
                  className={cn(
                    "hidden font-serif text-[9px] tracking-[0.18em] uppercase transition-colors xl:block",
                    isActive
                      ? "font-semibold text-[#E02B20]"
                      : "text-neutral-400/80 group-hover:text-neutral-700"
                  )}
                >
                  {realm.compassTitle}
                </span>
              </div>

              {/* Architectural Hairline Tick Mark */}
              <span
                aria-hidden="true"
                className={cn(
                  "block transition-all duration-300",
                  isActive
                    ? "h-[1.5px] w-6 bg-[#E02B20]"
                    : "h-px w-2.5 bg-neutral-300 group-hover:w-4 group-hover:bg-neutral-700"
                )}
              />
            </button>
          );
        })}
      </nav>

      {/* Quiet Vertical Hairline Margin Ruler */}
      <div
        aria-hidden="true"
        className="relative h-48 w-px bg-neutral-200"
      >
        <span
          className="absolute inset-x-0 top-0 bg-[#E02B20] transition-[height] duration-150"
          style={{ height: `${clampedProgress * 100}%` }}
        />
        {dwellWaypoints.map((wp, idx) => (
          <span
            key={idx}
            className={cn(
              "absolute -left-[2px] h-px w-[5px] transition-colors",
              activeRealm === idx ? "bg-[#E02B20]" : "bg-neutral-300"
            )}
            style={{ top: `${wp * 100}%` }}
          />
        ))}
      </div>
    </aside>
  );
}
