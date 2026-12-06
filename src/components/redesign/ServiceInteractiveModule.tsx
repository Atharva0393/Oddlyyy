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
      <div className="rounded-[24px] border border-[#480B20]/16 bg-[#FFC19D] text-[#480B20] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-xl font-bold text-[#480B20]">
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
                    ? "border-[#D90832] bg-[#D90832] font-bold text-[#FFF3DF]"
                    : "border-[#480B20]/18 bg-[#FFF3DF]/85 text-[#480B20] hover:border-[#D90832]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#480B20] p-4 sm:p-6">
          <div
            className={`rounded-xl border border-[#FFC19D]/30 bg-[#D90832] p-5 text-[#FFF3DF] transition-all duration-300 ${frameWidth}`}
          >
            <div className="flex items-center justify-between border-b border-white/20 pb-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#FFC19D]">
                {viewport.toUpperCase()} BREAKPOINT
              </span>
              <span className="font-mono text-[10px] opacity-80">
                Next.js + Motion
              </span>
            </div>
            <p className="mt-4 font-display text-3xl font-normal uppercase tracking-[-0.01em] leading-tight">
              Custom Digital Flagship
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#FFF3DF]/85">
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
      <div className="rounded-[24px] border border-[#480B20]/16 bg-[#FFC19D] text-[#480B20] p-6 sm:p-8">
            <h3 className="font-sans text-xl font-bold text-[#480B20]">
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
                  ? "border-[#D90832] bg-[#D90832] text-[#FFF3DF] shadow-[4px_4px_0px_#FFC19D]"
                  : "border-white/15 bg-[#480B20] text-[#FFF3DF]/80 hover:border-white/30"
              }`}
            >
              <Cpu className="h-4 w-4" />
              <p className="mt-3 font-mono text-xs font-bold uppercase tracking-wider">
                {node.title}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-[#FFC19D]/30 bg-[#480B20] p-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FFC19D]">
            ACTIVE NODE SPECIFICATION
          </span>
          <h4 className="mt-2 font-sans text-lg font-bold text-[#FFF3DF]">
            {current.title}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-[#FFF3DF]/80">
            {current.detail}
          </p>
        </div>
      </div>
    );
  }

  if (slug === "brand-identity") {
    return (
      <div className="rounded-[24px] border border-[#480B20]/16 bg-[#FFC19D] text-[#480B20] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-xl font-bold text-[#480B20]">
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
                    ? "border-[#D90832] bg-[#D90832] font-bold text-[#FFF3DF]"
                    : "border-[#480B20]/18 bg-[#FFF3DF]/85 text-[#480B20]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#FFC19D]/20 bg-[#480B20] p-6">
          {brandTab === "mark" && (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[#FFC19D] bg-[#D90832] font-sans text-4xl font-black text-[#FFF3DF] shadow-[6px_6px_0px_#FFC19D]">
                ✳
              </div>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-[#FFF3DF]/75">
                Primary Mark + Grid Clearspace Ratio (1:4)
              </p>
            </div>
          )}
          {brandTab === "type" && (
            <div className="space-y-3 py-2">
              <p className="font-display text-4xl font-bold tracking-[-0.03em] text-[#FFF3DF]">
                Editorial Display Serif
              </p>
              <p className="font-serif text-2xl italic text-[#FFC19D]">
                Expressive Italic Accent
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FFC19D]">
                MONOSPACE TECHNICAL METADATA / 01
              </p>
            </div>
          )}
          {brandTab === "palette" && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {[
                { name: "Light Beige", hex: "#FFF3DF", light: true },
                { name: "Soft Peach", hex: "#FFC19D", light: true },
                { name: "Muted Coral", hex: "#FF414D", light: false },
                { name: "Signature Red", hex: "#D90832", light: false },
                { name: "Burgundy", hex: "#480B20", light: false },
              ].map((swatch) => (
                <div
                  key={swatch.name}
                  style={{ backgroundColor: swatch.hex }}
                  className={`rounded-xl border border-[#FFC19D]/25 p-3 ${
                    swatch.light ? "text-[#480B20]" : "text-[#FFF3DF]"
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
      <div className="rounded-[24px] border border-[#480B20]/16 bg-[#FFC19D] text-[#480B20] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-xl font-bold text-[#480B20]">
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
                    ? "border-[#D90832] bg-[#D90832] font-bold text-[#FFF3DF]"
                    : "border-[#480B20]/18 bg-[#FFF3DF]/85 text-[#480B20]"
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#FFC19D]/30 bg-[#480B20] p-6">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFC19D]">
            {active.label}
          </span>
          <h4 className="mt-2 font-sans text-2xl font-black text-[#FFF3DF]">
            {active.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#FFF3DF]/80">
            {active.copy}
          </p>
        </div>
      </div>
    );
  }

  if (slug === "the-odd-jobs") {
    return (
      <div className="rounded-[24px] border border-[#480B20]/16 bg-[#FFC19D] text-[#480B20] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-xl font-bold text-[#480B20]">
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
                    ? "border-[#D90832] bg-[#D90832] font-bold text-[#FFF3DF]"
                    : "border-[#480B20]/18 bg-[#FFF3DF]/85 text-[#480B20]"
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
              ? "border-[#D90832] bg-[#D90832] text-[#FFF3DF] -rotate-1 shadow-[8px_8px_0px_#FFC19D]"
              : oddExperiment === "stencil"
              ? "border-[#D90832] bg-[#D90832] text-[#FFF3DF] rotate-1 shadow-[8px_8px_0px_#FFC19D]"
              : "border-[#FFC19D] bg-[#480B20] text-[#FFF3DF]"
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
      <div className="rounded-[24px] border border-[#480B20]/16 bg-[#FFC19D] text-[#480B20] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-sans text-xl font-bold text-[#480B20]">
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
                    ? "border-[#D90832] bg-[#D90832] font-bold text-[#FFF3DF]"
                    : "border-[#480B20]/18 bg-[#FFF3DF]/85 text-[#480B20]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#480B20] p-5 sm:grid-cols-3">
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
              <Workflow className="h-4 w-4 text-[#FFC19D]" />
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[#FFF3DF]/55">
                {stat.k}
              </p>
              <p className="mt-1 font-sans text-base font-bold text-[#FFF3DF]">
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
    <div className="rounded-[24px] border border-[#480B20]/16 bg-[#FFC19D] text-[#480B20] p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
            <h3 className="font-sans text-xl font-bold text-[#480B20]">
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
                  ? "border-[#D90832] bg-[#D90832] font-bold text-[#FFF3DF]"
                  : "border-[#480B20]/18 bg-[#FFF3DF]/85 text-[#480B20]"
              }`}
            >
              {screen}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center rounded-2xl border border-white/10 bg-[#480B20] p-6">
        <div className="w-[260px] rounded-[28px] border-4 border-[#FFF3DF]/25 bg-[#FFC19D] p-4 shadow-2xl">
          <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-white/20" />
          <div className="rounded-2xl bg-[#D90832] p-4 text-[#FFF3DF]">
            <div className="flex items-center justify-between">
              <Palette className="h-4 w-4 text-[#FFC19D]" />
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
          <div className="mt-3 flex items-center justify-between px-2 font-mono text-[10px] text-[#FFF3DF]/60">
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

