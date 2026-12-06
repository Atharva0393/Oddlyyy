"use client";

import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DEPARTMENTS } from "./studioConfig";

export interface StudioControlsProps {
  activeDepartment: number;
  onPrev: () => void;
  onNext: () => void;
}

export const StudioControls: React.FC<StudioControlsProps> = ({
  activeDepartment,
  onPrev,
  onNext,
}) => {
  const dept = DEPARTMENTS[activeDepartment] ?? DEPARTMENTS[0];

  return (
    <div className="mt-2 flex flex-wrap items-center justify-between gap-3 px-1">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous department"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#480B20]/20 bg-[#FFF3DF] text-[#480B20] transition-colors hover:border-[#D90832] hover:bg-[#D90832] hover:text-[#FFF3DF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D90832]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next department"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#480B20]/20 bg-[#FFF3DF] text-[#480B20] transition-colors hover:border-[#D90832] hover:bg-[#D90832] hover:text-[#FFF3DF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D90832]"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <span
          aria-live="polite"
          className="ml-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#480B20]"
        >
          <span className="text-[#D90832]">{dept.code}</span>
          <span className="mx-2 text-[#480B20]/80/60">—</span>
          <span>{dept.label}</span>
        </span>
      </div>

      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#480B20]/80">
        Drag to rotate
      </span>
    </div>
  );
};

