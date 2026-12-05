import React from "react";
import type { Metadata } from "next";
import { RedesignWorkOverview } from "@/components/redesign/RedesignWorkOverview";
import { getAbsoluteUrl, siteConfig } from "@/lib/siteConfig";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Work & Selected Projects | Digital Platforms & Brand Systems",
  description:
    "Explore selected digital platforms, web applications, and brand identities crafted by Oddlyyy. Real client case studies built to perform and refuse to blend in.",
  alternates: {
    canonical: getAbsoluteUrl("/work"),
  },
  openGraph: {
    title: "Work & Selected Projects | Oddlyyy Creative Studio",
    description:
      "Explore selected digital platforms, web applications, and brand identities crafted by Oddlyyy. Real client case studies built to perform.",
    url: getAbsoluteUrl("/work"),
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Work & Selected Projects | Oddlyyy Creative Studio",
    description:
      "Explore selected digital platforms, web applications, and brand identities crafted by Oddlyyy.",
  },
};

export default function WorkPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
  ]);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${getAbsoluteUrl("/work")}/#collection`,
    name: "Oddlyyy Selected Client Work",
    url: getAbsoluteUrl("/work"),
    description:
      "Selected client case studies across EdTech platforms, architecture showcases, yacht charter bookings, and solar digital systems.",
    isPartOf: {
      "@type": "WebSite",
      url: getAbsoluteUrl(),
    },
  };

  return (
    <main className="min-h-screen bg-transparent">
      <JsonLd data={[breadcrumbSchema, collectionSchema]} />
      <RedesignWorkOverview />
    </main>
  );
}
