"use client";

import React from "react";
import SilkMeshShaderHero from "@/components/ui/silk-mesh-shader-hero";

const ODDLYYY_SILK_PALETTE = {
  colors: ["#CDF5FD", "#EAFBFF", "#A0E9FF", "#20BCED"] as [
    string,
    string,
    string,
    string,
  ],
  text: "#020D33",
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
      {/* Soft Pale Blue veil so the continuous canvas stays bright and foreground Deep Navy typography stays crisp */}
      <div className="pointer-events-none absolute inset-0 bg-[#CDF5FD]/55" />
    </div>
  );
};

