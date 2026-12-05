import React from "react";
import type { Metadata } from "next";
import {
  RedesignHero,
  RedesignCapabilityTicker,
  StudioProof,
  WorkDeck,
  ServicesPreview,
  ClosingExperience,
} from "@/components/redesign";
import { getAbsoluteUrl } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: {
    absolute: "Oddlyyy | Independent Creative Digital Agency | Be the Exception",
  },
  description:
    "Oddlyyy is an independent creative digital agency crafting quirky, bold, and high-impact digital experiences, bespoke websites, AI automations, and brand identities for brands that dare to be different.",
  alternates: {
    canonical: getAbsoluteUrl("/"),
  },
  openGraph: {
    title: "Oddlyyy | Independent Creative Digital Agency",
    description:
      "Oddlyyy is an independent creative digital agency crafting quirky, bold, and high-impact digital experiences, bespoke websites, AI automations, and brand identities.",
    url: getAbsoluteUrl("/"),
  },
};

export default function HomePage() {
  return (
    <div className="bg-transparent">
      {/* SECTION 01: 3D TERRACOTTA HERO */}
      <RedesignHero />

      {/* SECTION 02: CAPABILITY TICKER */}
      <RedesignCapabilityTicker />

      {/* SECTION 03: VERIFIABLE STUDIO PROOF */}
      <StudioProof />

      {/* SECTION 04: 3D FANNED WORK DECK */}
      <WorkDeck />

      {/* SECTION 06: 7-SERVICE INTERACTIVE PREVIEW */}
      <ServicesPreview />

      {/* SECTION 07: KINETIC CLOSING INVITATION */}
      <ClosingExperience />
    </div>
  );
}
