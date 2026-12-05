"use client";

import React, { useState } from "react";
import {
  Cpu,
  Layers,
  Monitor,
  Palette,
  Smartphone,
  Sparkles,
  Tablet,
  Workflow,
} from "lucide-react";

export interface ServiceInteractiveModuleProps {
  slug: string;
  serviceName: string;
}

/**
 * Discipline-specific interactive visual module for each of the 7 service pages.
 */
export const ServiceInteractiveModule: React.FC<
  ServiceInteractiveModuleProps
> = ({ slug, serviceName }) => {
  // 1. Web & Digital Platforms: Responsive Viewport Inspector
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">(
    "desktop"
  );
  // 2. AI & Automation: Connected Node Pipeline
  const [aiNode, setAiNode] = useState(0);
  // 3. Brand Identity: Identity System Specimen
  const [brandTab, setBrandTab] = useState<"mark" | "type" | "palette">("mark");
  // 4. Content & Campaigns: Campaign Format Switcher
  const [campaignFormat, setCampaignFormat] = useState<
    "launch" | "editorial" | "social"
  >("launch");
  // 5. The Odd Jobs: Experimental Sandbox Toggle
  const [oddExperiment, setOddExperiment] = useState<
    "gravity" | "stencil" | "sprint"
  >("gravity");
  // 6. Business Systems: Connected CRM / Ops View
  const [sysTab, setSysTab] = useState<"pipeline" | "crm" | "sync">("pipeline");
  // 7. Mobile App Development: Interactive Device Screen Switcher
  const [mobileScreen, setMobileScreen] = useState<
    "onboarding" | "workspace" | "checkout"
  >("onboarding");

  if (slug === "digital-platforms") {
    const frameWidth =
      viewport === "desktop"
        ? "w-full"
        : viewport === "tablet"
        ? "w-[78%] mx-auto"
        : "w-[46%] min-w-[230px] mx-auto";

    return (
      <div className="rounded-[24px] border border-[#771D14]/16 bg-[#F4B99D] text-[#2B1810] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-xl font-bold text-[#2B1810]">
              Responsive Architecture Preview
            </h3>
          </div>
          <div className="flex gap-2">
            {(
              [
                { id: "desktop", label: "Desktop", Icon: Monitor },
                { id: "tablet", label: "Tablet", Icon: Tablet },
                { id: "mobile", label: "Mobile", Icon: Smartphone },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setViewport(id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  viewport === id
                    ? "border-[#D53F2D] bg-[#D53F2D] font-bold text-[#FFF6EC]"
                    : "border-[#771D14]/18 bg-[#FFF6EC]/85 text-[#2B1810] hover:border-[#D53F2D]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#2B1810] p-4 sm:p-6">
          <div
            className={`rounded-xl border border-[#F19A7F]/30 bg-[#D53F2D] p-5 text-[#FFF6EC] transition-all duration-300 ${frameWidth}`}
          >
            <div className="flex items-center justify-between border-b border-white/20 pb-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#F19A7F]">
                {viewport.toUpperCase()} BREAKPOINT
              </span>
              <span className="font-mono text-[10px] opacity-80">
                Next.js + Motion
              </span>
            </div>
            <p className="mt-4 font-display text-3xl font-normal uppercase tracking-[-0.01em] leading-tight">
              Custom Digital Flagship
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#FFF6EC]/85">
              Engineered with fluid layout grids, structured CMS schemas, and
              sub-second page transitions.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "ai-automation") {
    const nodes = [
      {
        title: "01. Inbound Trigger",
        detail:
          "Webhooks, CRM events, or support messages ingested with strict schema validation.",
      },
      {
        title: "02. Intelligent Agent",
        detail:
          "Context-aware LLM routing with company knowledge retrieval and deterministic guardrails.",
      },
      {
        title: "03. System Enrichment",
        detail:
          "Automatic lookup and enrichment across Notion, Slack, HubSpot, or internal Postgres.",
      },
      {
        title: "04. Verified Action",
        detail:
          "Structured replies, ticket routing, and audit-logged updates with dead-letter retry.",
      },
    ];
    const current = nodes[aiNode] ?? nodes[0];

    return (
      <div className="rounded-[24px] border border-[#771D14]/16 bg-[#F4B99D] text-[#2B1810] p-6 sm:p-8">
            <h3 className="font-sans text-xl font-bold text-[#2B1810]">
          Inspect the AI Workflow Sequence
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-4">
          {nodes.map((node, idx) => (
            <button
              key={node.title}
              type="button"
              onClick={() => setAiNode(idx)}
              className={`rounded-xl border p-4 text-left transition-all ${
                aiNode === idx
                  ? "border-[#D53F2D] bg-[#D53F2D] text-[#FFF6EC] shadow-[4px_4px_0px_#F19A7F]"
                  : "border-white/15 bg-[#2B1810] text-[#FFF6EC]/80 hover:border-white/30"
              }`}
            >
              <Cpu className="h-4 w-4" />
              <p className="mt-3 font-mono text-xs font-bold uppercase tracking-wider">
                {node.title}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-[#F19A7F]/30 bg-[#2B1810] p-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F19A7F]">
            ACTIVE NODE SPECIFICATION
          </span>
          <h4 className="mt-2 font-sans text-lg font-bold text-[#FFF6EC]">
            {current.title}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-[#FFF6EC]/80">
            {current.detail}
          </p>
        </div>
      </div>
    );
  }

  if (slug === "brand-identity") {
    return (
      <div className="rounded-[24px] border border-[#771D14]/16 bg-[#F4B99D] text-[#2B1810] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-xl font-bold text-[#2B1810]">
              Visual Language &amp; Token Architecture
            </h3>
          </div>
          <div className="flex gap-2">
            {(["mark", "type", "palette"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setBrandTab(tab)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  brandTab === tab
                    ? "border-[#D53F2D] bg-[#D53F2D] font-bold text-[#FFF6EC]"
                    : "border-[#771D14]/18 bg-[#FFF6EC]/85 text-[#2B1810]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#F19A7F]/20 bg-[#2B1810] p-6">
          {brandTab === "mark" && (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[#F19A7F] bg-[#D53F2D] font-sans text-4xl font-black text-[#FFF6EC] shadow-[6px_6px_0px_#F19A7F]">
                ✳
              </div>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-[#FFF6EC]/75">
                Primary Mark + Grid Clearspace Ratio (1:4)
              </p>
            </div>
          )}
          {brandTab === "type" && (
            <div className="space-y-3 py-2">
              <p className="font-display text-4xl font-bold tracking-[-0.03em] text-[#FFF6EC]">
                Editorial Display Serif
              </p>
              <p className="font-serif text-2xl italic text-[#F19A7F]">
                Expressive Italic Accent
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F19A7F]">
                MONOSPACE TECHNICAL METADATA / 01
              </p>
            </div>
          )}
          {brandTab === "palette" && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {[
                { name: "Light Beige", hex: "#FFF4E8", light: true },
                { name: "Soft Peach", hex: "#F4B99D", light: true },
                { name: "Muted Coral", hex: "#E76A5C", light: false },
                { name: "Signature Red", hex: "#D53F2D", light: false },
                { name: "Burgundy", hex: "#771D14", light: false },
              ].map((swatch) => (
                <div
                  key={swatch.name}
                  style={{ backgroundColor: swatch.hex }}
                  className={`rounded-xl border border-[#F19A7F]/25 p-3 ${
                    swatch.light ? "text-[#2B1810]" : "text-[#FFF6EC]"
                  }`}
                >
                  <p className="font-mono text-[10px] font-bold uppercase">
                    {swatch.name}
                  </p>
                  <p className="mt-3 font-mono text-[11px] opacity-80">
                    {swatch.hex}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (slug === "content-campaigns") {
    const formats = {
      launch: {
        label: "Launch Narrative",
        title: "Hero Film + Key Visual System",
        copy: "High-contrast art direction and sharp positioning built to anchor a product launch across web and social.",
      },
      editorial: {
        label: "Editorial Storytelling",
        title: "Long-Form Brand Essays & Guides",
        copy: "Voice-driven copywriting that explains complex products clearly without corporate buzzwords.",
      },
      social: {
        label: "Social Sequences",
        title: "Modular Motion & Carousel Templates",
        copy: "Reusable campaign kits engineered for rapid publishing while preserving studio-grade visual craft.",
      },
    };
    const active = formats[campaignFormat];

    return (
      <div className="rounded-[24px] border border-[#771D14]/16 bg-[#F4B99D] text-[#2B1810] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-xl font-bold text-[#2B1810]">
              Explore Campaign Formats
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["launch", "editorial", "social"] as const).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setCampaignFormat(fmt)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  campaignFormat === fmt
                    ? "border-[#D53F2D] bg-[#D53F2D] font-bold text-[#FFF6EC]"
                    : "border-[#771D14]/18 bg-[#FFF6EC]/85 text-[#2B1810]"
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#F19A7F]/30 bg-[#2B1810] p-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F19A7F]">
            {active.label}
          </span>
          <h4 className="mt-2 font-sans text-2xl font-black text-[#FFF6EC]">
            {active.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#FFF6EC]/80">
            {active.copy}
          </p>
        </div>
      </div>
    );
  }

  if (slug === "the-odd-jobs") {
    return (
      <div className="rounded-[24px] border border-[#771D14]/16 bg-[#F4B99D] text-[#2B1810] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-xl font-bold text-[#2B1810]">
              Unconventional Creative Engineering
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {(["gravity", "stencil", "sprint"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setOddExperiment(mode)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  oddExperiment === mode
                    ? "border-[#D53F2D] bg-[#D53F2D] font-bold text-[#FFF6EC]"
                    : "border-[#771D14]/18 bg-[#FFF6EC]/85 text-[#2B1810]"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`rounded-2xl border p-6 transition-all duration-300 ${
            oddExperiment === "gravity"
              ? "border-[#D53F2D] bg-[#D53F2D] text-[#FFF6EC] -rotate-1 shadow-[8px_8px_0px_#F19A7F]"
              : oddExperiment === "stencil"
              ? "border-[#D53F2D] bg-[#D53F2D] text-[#FFF6EC] rotate-1 shadow-[8px_8px_0px_#F19A7F]"
              : "border-[#F19A7F] bg-[#2B1810] text-[#FFF6EC]"
          }`}
        >
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest">
            <Sparkles className="h-4 w-4" />
            <span>MODE: {oddExperiment.toUpperCase()}</span>
          </div>
          <p className="mt-3 font-display text-3xl font-normal uppercase tracking-[-0.01em]">
            {oddExperiment === "gravity"
              ? "Interactive Launch Stunts & Microsites"
              : oddExperiment === "stencil"
              ? "Bespoke WebGL & Generative Visuals"
              : "2-Week Rapid R&D Prototypes"}
          </p>
          <p className="mt-2 text-sm opacity-85">
            Built for ambitious ideas that do not fit inside a standard agency
            rate card.
          </p>
        </div>
      </div>
    );
  }

  if (slug === "business-systems") {
    return (
      <div className="rounded-[24px] border border-[#771D14]/16 bg-[#F4B99D] text-[#2B1810] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-xl font-bold text-[#2B1810]">
              Connected Business Systems
            </h3>
          </div>
          <div className="flex gap-2">
            {(["pipeline", "crm", "sync"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSysTab(tab)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  sysTab === tab
                    ? "border-[#D53F2D] bg-[#D53F2D] font-bold text-[#FFF6EC]"
                    : "border-[#771D14]/18 bg-[#FFF6EC]/85 text-[#2B1810]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#2B1810] p-5 sm:grid-cols-3">
          {[
            {
              k: "Workflow",
              v:
                sysTab === "pipeline"
                  ? "Automated Intake"
                  : sysTab === "crm"
                  ? "Unified Client View"
                  : "Two-Way Webhooks",
            },
            {
              k: "Permissions",
              v: "Role-Based Access",
            },
            {
              k: "Reliability",
              v: "Dead-Letter Retries",
            },
          ].map((stat) => (
            <div
              key={stat.k}
              className="rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <Workflow className="h-4 w-4 text-[#F19A7F]" />
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[#FFF6EC]/55">
                {stat.k}
              </p>
              <p className="mt-1 font-sans text-base font-bold text-[#FFF6EC]">
                {stat.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default / mobile-app-development
  return (
    <div className="rounded-[24px] border border-[#771D14]/16 bg-[#F4B99D] text-[#2B1810] p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
            <h3 className="font-sans text-xl font-bold text-[#2B1810]">
            {serviceName} Screen Flow
          </h3>
        </div>
        <div className="flex gap-2">
          {(["onboarding", "workspace", "checkout"] as const).map((screen) => (
            <button
              key={screen}
              type="button"
              onClick={() => setMobileScreen(screen)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                mobileScreen === screen
                  ? "border-[#D53F2D] bg-[#D53F2D] font-bold text-[#FFF6EC]"
                  : "border-[#771D14]/18 bg-[#FFF6EC]/85 text-[#2B1810]"
              }`}
            >
              {screen}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center rounded-2xl border border-white/10 bg-[#2B1810] p-6">
        <div className="w-[260px] rounded-[28px] border-4 border-[#FFF6EC]/25 bg-[#F4B99D] p-4 shadow-2xl">
          <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-white/20" />
          <div className="rounded-2xl bg-[#D53F2D] p-4 text-[#FFF6EC]">
            <div className="flex items-center justify-between">
              <Palette className="h-4 w-4 text-[#F19A7F]" />
              <span className="font-mono text-[10px] uppercase tracking-widest">
                iOS &amp; Android
              </span>
            </div>
            <p className="mt-4 font-sans text-xl font-black uppercase">
              {mobileScreen === "onboarding"
                ? "Zero-Friction Onboarding"
                : mobileScreen === "workspace"
                ? "Offline-Ready Sync"
                : "Native Tap Checkout"}
            </p>
            <p className="mt-2 text-xs leading-relaxed opacity-85">
              Smooth 60fps gestures, biometric auth, and real-time backend sync.
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between px-2 font-mono text-[10px] text-[#FFF6EC]/60">
            <span className="inline-flex items-center gap-1">
              <Layers className="h-3 w-3" /> Tactile UI
            </span>
            <span>60 FPS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

