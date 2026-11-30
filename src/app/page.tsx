import React from "react";
import { PreloaderGate } from "@/components/layout/PreloaderGate";
import { StudioNavbar } from "@/components/layout/StudioNavbar";
import { DepthWorldStage } from "@/components/depth/DepthWorldStage";
import { InkBrushDivider } from "@/components/ui/InkBrushDivider";
import { EngineeringPhilosophy } from "@/components/sections/EngineeringPhilosophy";
import { TechnicalArsenal } from "@/components/sections/TechnicalArsenal";
import { CareerTrajectory } from "@/components/sections/CareerTrajectory";
import { StudioFooter } from "@/components/sections/StudioFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#0B0C10]">
      <PreloaderGate />
      <StudioNavbar />

      <main>
        {/* Pinned Z-Axis 3D Depth Scroll Portal (Desktop) / Parallax Chapters (Mobile) */}
        <DepthWorldStage />

        {/* Editorial Sanctum Below the Portal */}
        <InkBrushDivider fromBg="#FFFFFF" toBg="#F6F5F0" accentColor="#E02B20" />
        <EngineeringPhilosophy />

        <InkBrushDivider flip fromBg="#F6F5F0" toBg="#FFFFFF" accentColor="#0D9488" />
        <TechnicalArsenal />

        <InkBrushDivider fromBg="#FFFFFF" toBg="#F6F5F0" accentColor="#D97706" />
        <CareerTrajectory />

        <InkBrushDivider flip fromBg="#F6F5F0" toBg="#FFFFFF" accentColor="#E02B20" />
      </main>

      <StudioFooter />
    </div>
  );
}
