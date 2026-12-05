"use client";

import React from "react";
import SilkMeshShaderHero from "@/components/ui/silk-mesh-shader-hero";

const ODDLYYY_SILK_PALETTE = {
  colors: ["#E8F9A2", "#F1FBC5", "#DCF288", "#EAA2E5"] as [
    string,
    string,
    string,
    string,
  ],
  text: "#5F0032",
};

/**
 * Full-viewport fixed WebGL silk mesh shader background rendered behind all
 * pages and sections with zero hero text.
 */
export const SilkMeshSiteBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <SilkMeshShaderHero
        backgroundOnly={true}
        height="100%"
        palette={ODDLYYY_SILK_PALETTE}
        speed={0.75}
        mesh={0.14}
        rings={true}
        className="h-full w-full"
      />
      {/* Soft Tidal veil so the continuous canvas stays bright and foreground Mulberry typography stays crisp */}
      <div className="pointer-events-none absolute inset-0 bg-[#E8F9A2]/55" />
    </div>
  );
};

