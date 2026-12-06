"use client";

import React from "react";
import { DEPARTMENTS } from "./studioConfig";

export interface StudioControlsProps {
  activeDepartment: number;
}

export const StudioControls: React.FC<StudioControlsProps> = ({
  activeDepartment,
}) => {
  const dept = DEPARTMENTS[activeDepartment] ?? DEPARTMENTS[0];

  return (
    <div className="mt-2 flex flex-wrap items-center justify-between gap-3 px-1">
      <span
        aria-live="polite"
        data-studio-department-label
        className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#480B20]"
      >
        <span className="text-[#D90832]">{dept.code}</span>
        <span className="mx-2 text-[#480B20]/60">—</span>
        <span>{dept.label}</span>
      </span>

      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#480B20]/80">
        Drag to rotate
      </span>
    </div>
  );
};

