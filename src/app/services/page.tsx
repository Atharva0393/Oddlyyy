import React from "react";
import type { Metadata } from "next";
import { RedesignServicesOverview } from "@/components/redesign/RedesignServicesOverview";
import { getAbsoluteUrl, siteConfig } from "@/lib/siteConfig";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateBreadcrumbSchema } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: "Services & Capabilities | Web, AI, Brand & Systems",
  description:
    "Six core ways to build what is next. Custom Next.js web development, intelligent AI automations, bespoke brand identities, business systems, and mobile applications.",
  alternates: {
    canonical: getAbsoluteUrl("/services"),
  },
  openGraph: {
    title: "Services & Capabilities | Oddlyyy Creative Studio",
    description:
      "Design, engineering, and strategy working together to turn ambitious digital ideas into real business impact.",
    url: getAbsoluteUrl("/services"),
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services & Capabilities | Oddlyyy Creative Studio",
    description:
      "Full-stack custom websites, AI automation workflows, brand identity design, and mobile applications.",
  },
};

export default function ServicesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${getAbsoluteUrl("/services")}/#collection`,
    name: "Oddlyyy Services & Capabilities",
    url: getAbsoluteUrl("/services"),
    description:
      "Complete catalog of creative, engineering, and automation services offered by Oddlyyy.",
    isPartOf: {
      "@type": "WebSite",
      url: getAbsoluteUrl(),
    },
  };

  return (
    <main className="min-h-screen bg-transparent">
      <JsonLd data={[breadcrumbSchema, collectionSchema]} />
      <RedesignServicesOverview />
    </main>
  );
}
