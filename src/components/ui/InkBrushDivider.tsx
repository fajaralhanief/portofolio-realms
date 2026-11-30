import React from "react";

interface InkBrushDividerProps {
  flip?: boolean;
  fromBg?: string;
  toBg?: string;
  accentColor?: string;
}

/**
 * Custom inline organic sumi-e ink brush divider separating pure gallery white
 * and warm alabaster editorial bands — 100% local SVG, zero external assets.
 */
export function InkBrushDivider({
  flip = false,
  fromBg = "#FFFFFF",
  toBg = "#F6F5F0",
  accentColor = "#E02B20",
}: InkBrushDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none"
      style={{ backgroundColor: fromBg }}
    >
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className={`block h-12 w-full sm:h-16 md:h-20 ${flip ? "-scale-x-100" : ""}`}
      >
        <path
          d="M0,44 C140,18 280,68 445,42 C610,16 740,62 930,36 C1110,12 1275,54 1440,26 L1440,84 L0,84 Z"
          fill={toBg}
        />
        <path
          d="M0,46 C150,24 295,62 455,39 C620,16 755,58 940,34 C1125,10 1280,48 1440,24"
          fill="none"
          stroke="#0B0C10"
          strokeWidth="2.2"
          strokeOpacity="0.16"
          strokeLinecap="round"
        />
        <path
          d="M120,42 C320,56 540,22 760,41 C980,58 1170,22 1360,31"
          fill="none"
          stroke={accentColor}
          strokeWidth="1.6"
          strokeOpacity="0.38"
          strokeDasharray="140 24 46 18 220 30"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
