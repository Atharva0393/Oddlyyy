"use client";

import React from "react";
import ContactWithGlobe from "@/components/ui/contact-with-globe";
import { SplitText } from "@/components/motion";

/**
 * Contact Experience (/contact).
 * Renders the centered Oddlyyy editorial title and interactive ContactWithGlobe
 * experience in a single unified section with zero visual divider.
 */
export const RedesignContactView: React.FC = () => {
  return (
    <div className="bg-transparent text-[#480B20]">
      <section className="relative w-full bg-transparent pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-10 sm:mb-12">
          <h1 className="mx-auto max-w-4xl font-display text-5xl uppercase tracking-[-0.02em] leading-[0.94] text-[#480B20] sm:text-6xl lg:text-[4.75rem]">
            <span className="block">
              <SplitText text="LET'S BUILD" immediate stagger={0.05} />
            </span>
            <span className="mt-1 block font-serif italic font-semibold tracking-[-0.02em] lowercase leading-[1.02] text-[#D90832] text-[0.92em]">
              something unmistakable.
            </span>
          </h1>
        </div>

        <ContactWithGlobe showHeader={false} className="bg-transparent py-0 sm:py-0" />
      </section>
    </div>
  );
};
