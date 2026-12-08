"use client";

import React from "react";
import ContactWithGlobe from "@/components/ui/contact-with-globe";
import { SplitText } from "@/components/motion";

/**
 * Contact Experience (/contact).
 * Preserves the Oddlyyy editorial hero and renders the interactive ContactWithGlobe experience
 * with full Resend /api/contact integration, validation, honeypot, and query params.
 */
export const RedesignContactView: React.FC = () => {
  return (
    <div className="bg-transparent text-[#480B20]">
      {/* 1. FULL-BLEED CONTACT HERO */}
      <section className="relative overflow-hidden border-b border-[#480B20]/15 bg-[radial-gradient(circle_at_72%_18%,rgba(255,193,157,0.34)_0%,rgba(255,243,223,0.86)_48%,#FFF4E8_100%)] px-4 pb-12 pt-10 sm:px-8 sm:pt-14 lg:px-14 lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(72,11,32,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(72,11,32,0.12) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <h1 className="max-w-4xl font-display text-5xl uppercase tracking-[-0.02em] leading-[0.94] text-[#480B20] sm:text-6xl lg:text-[4.75rem]">
            <span className="block">
              <SplitText text="LET'S BUILD" immediate stagger={0.05} />
            </span>
            <span className="mt-1 block font-serif italic font-semibold tracking-[-0.02em] lowercase leading-[1.02] text-[#D90832] text-[0.92em]">
              something unmistakable.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-[1.6] text-[#480B20]/90 sm:text-[19px]">
            Share your brief, timeline, or rough idea below. Every message goes
            straight to the studio team building your work.
          </p>
        </div>
      </section>

      {/* 2. CONTACT WITH GLOBE FORM & DIRECT STUDIO DESK */}
      <ContactWithGlobe showHeader={false} className="bg-transparent" />
    </div>
  );
};
