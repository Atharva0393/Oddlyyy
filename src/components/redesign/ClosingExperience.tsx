"use client";

import React from "react";
import FinalCtaBanner from "@/components/ui/final-cta-banner";

/**
 * Closing kinetic CTA section powered by FinalCtaBanner.
 */
export function ClosingExperience() {
  return (
    <div className="bg-transparent px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24">
      <FinalCtaBanner
        variant="primary"
        surface="gallery"
        headingId="closing-experience-heading"
        heading={
          <>
            <span className="block">HAVE SOMETHING</span>
            <span className="mt-1 block font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#D53F2D] underline decoration-[#E76A5C] decoration-[2.5px] underline-offset-[10px]">
              interesting in mind?
            </span>
          </>
        }
        body="Tell us what you're building, what needs fixing, or where you want to go next. We'll take it from there."
        primaryLabel="START A PROJECT"
        primaryHref="/contact"
      />
    </div>
  );
}
