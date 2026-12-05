"use client";

import React from "react";
import FinalCtaBanner, {
  type CtaSurface,
  type CtaVariant,
} from "@/components/ui/final-cta-banner";

export interface InnerClosingCtaProps {
  variant?: CtaVariant;
  surface?: CtaSurface;
  eyebrow?: string;
  headline: React.ReactNode;
  description?: string | null;
  detail?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Legacy prop preserved for compatibility. */
  tone?: "terracotta" | "charcoal";
}

/**
 * Shared editorial closing CTA block for inner routes, powered by the 3-variant FinalCtaBanner system.
 */
export const InnerClosingCta: React.FC<InnerClosingCtaProps> = ({
  variant = "primary",
  surface = "gallery",
  eyebrow,
  headline,
  description,
  detail,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}) => {
  return (
    <div className="bg-transparent px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24">
      <FinalCtaBanner
        variant={variant}
        surface={surface}
        eyebrow={eyebrow}
        heading={headline}
        body={description}
        detail={detail}
        primaryLabel={primaryLabel}
        primaryHref={primaryHref}
        secondaryLabel={secondaryLabel}
        secondaryHref={secondaryHref}
      />
    </div>
  );
};
