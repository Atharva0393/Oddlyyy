"use client";

import React, { useEffect, useRef, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import ShinyButton from "@/components/ui/shiny-button";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  X,
} from "lucide-react";
import { projectsData } from "@/content/projects";
import { siteConfig } from "@/lib/siteConfig";
import { SplitText, Magnetic } from "@/components/motion";

const serviceOptions = [
  "Web & Digital Platforms",
  "AI & Automation",
  "Branding & Identity",
  "Marketing & Content",
  "Business Systems",
  "Mobile Apps",
  "The Odd Jobs",
];

const SERVICE_SLUG_MAP: Record<string, string> = {
  "digital-platforms": "Web & Digital Platforms",
  "ai-automation": "AI & Automation",
  "brand-identity": "Branding & Identity",
  "content-campaigns": "Marketing & Content",
  "the-odd-jobs": "The Odd Jobs",
  "business-systems": "Business Systems",
  "mobile-app-development": "Mobile Apps",
};

function ContactFormInner() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");
  const preselectedProject = searchParams.get("project");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedProject, setSelectedProject] = useState<{
    slug: string;
    title: string;
  } | null>(null);

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Honeypot spam trap & mount timestamp preserved for /api/contact security
  const [honeypot, setHoneypot] = useState("");
  const mountTimestamp = useRef<number>(Date.now());

  useEffect(() => {
    if (preselectedService) {
      const normalized = preselectedService.toLowerCase().trim();
      const mappedTitle = SERVICE_SLUG_MAP[normalized];
      if (mappedTitle) {
        setSelectedServices((prev) =>
          prev.includes(mappedTitle) ? prev : [...prev, mappedTitle]
        );
      } else {
        const match = serviceOptions.find((s) =>
          s.toLowerCase().includes(normalized.replace(/-/g, " "))
        );
        if (match) {
          setSelectedServices((prev) =>
            prev.includes(match) ? prev : [...prev, match]
          );
        }
      }
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedProject) {
      const normalized = preselectedProject.toLowerCase().trim();
      const matched = projectsData.find(
        (p) =>
          p.slug.toLowerCase() === normalized ||
          p.title.toLowerCase() === normalized
      );
      if (matched) {
        setSelectedProject({ slug: matched.slug, title: matched.title });
      }
    }
  }, [preselectedProject]);

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage(null);

    if (formData.name.trim().length < 2) {
      setErrorMessage("Please enter your name (at least 2 characters).");
      return;
    }

    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (formData.message.trim().length < 10) {
      setErrorMessage(
        "Please provide a short description of your project (at least 10 characters)."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          message: formData.message.trim(),
          selectedServices,
          project: selectedProject?.title || undefined,
          website_hp: honeypot,
          mountTimestamp: mountTimestamp.current,
        }),
      });

      const result = await response.json().catch(() => null);

      if (response.ok && result?.success) {
        setSubmitted(true);
        setIsSubmitting(false);
      } else {
        setIsSubmitting(false);
        const serverError =
          result?.error ||
          "Unable to send your inquiry at this moment. Please email us directly at hello@oddlyyy.studio.";
        setErrorMessage(serverError);
      }
    } catch {
      setIsSubmitting(false);
      setErrorMessage(
        "Network connection error. Please check your internet connection or email us directly at hello@oddlyyy.studio."
      );
    }
  };

  if (submitted) {
    return (
      <div
        data-contact-success
        className="rounded-[26px] border border-[#2B1810]/15 bg-[#2B1810] p-8 text-center sm:p-14"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF6EC] text-[#2B1810]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[#FFF6EC] sm:text-5xl">
          Thanks, {formData.name.trim()}.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#FFF6EC]/85">
          Your note has been delivered directly to the Oddlyyy studio team. We
          read every brief personally and will reply soon.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ShinyButton
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSubmitted(false);
              setFormData({ name: "", email: "", company: "", message: "" });
              setSelectedServices([]);
            }}
          >
            Send another note
          </ShinyButton>
          <ShinyButton href="/work" variant="cream" size="sm">
            Explore our work
          </ShinyButton>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[26px] border border-[#2B1810]/15 bg-[#FFF6EC] p-6 sm:p-10 text-[#2B1810] shadow-[0_24px_70px_rgba(119,29,20,0.35)]"
    >
      {/* Hidden Honeypot Trap */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website_hp">Leave this field blank</label>
        <input
          id="website_hp"
          name="website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {selectedProject && (
        <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-[#2B1810]/25 bg-[#F4B99D]/30 px-4 py-3">
          <p className="font-mono text-xs uppercase tracking-wider text-[#2B1810] font-bold">
            Reference project: {selectedProject.title}
          </p>
          <button
            type="button"
            onClick={() => setSelectedProject(null)}
            aria-label="Remove project reference"
            className="text-[#2B1810]/70 hover:text-[#2B1810]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Tactile Service Selection */}
      <div className="mb-8">
        <label className="block font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#2B1810]">
          01 / WHAT ARE WE BUILDING?
        </label>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {serviceOptions.map((srv) => {
            const isSelected = selectedServices.includes(srv);
            return (
              <button
                key={srv}
                type="button"
                data-contact-service={srv}
                aria-pressed={isSelected}
                onClick={() => toggleService(srv)}
                className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-all ${
                  isSelected
                    ? "border-[#2B1810] bg-[#D53F2D] font-bold text-[#FFF4E8] shadow-[0_6px_18px_rgba(119,29,20,0.28)]"
                    : "border-[#2B1810]/20 bg-white text-[#2B1810]/80 hover:border-[#2B1810] hover:bg-[#F4B99D]/20"
                }`}
              >
                {srv}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contact Fields */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#2B1810]/80"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="Alex Rivera"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="mt-2 w-full rounded-xl border border-[#2B1810]/20 bg-white px-4 py-3.5 text-sm text-[#2B1810] placeholder:text-[#2B1810]/40 focus:border-[#2B1810] focus:outline-none focus:ring-2 focus:ring-[#F4B99D]/45"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#2B1810]/80"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            placeholder="alex@company.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="mt-2 w-full rounded-xl border border-[#2B1810]/20 bg-white px-4 py-3.5 text-sm text-[#2B1810] placeholder:text-[#2B1810]/40 focus:border-[#2B1810] focus:outline-none focus:ring-2 focus:ring-[#F4B99D]/45"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-company"
          className="block font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#2B1810]/80"
        >
          Company / Organization (Optional)
        </label>
        <input
          id="contact-company"
          type="text"
          placeholder="Acme Labs"
          value={formData.company}
          onChange={(e) =>
            setFormData({ ...formData, company: e.target.value })
          }
          className="mt-2 w-full rounded-xl border border-[#2B1810]/20 bg-white px-4 py-3.5 text-sm text-[#2B1810] placeholder:text-[#2B1810]/40 focus:border-[#2B1810] focus:outline-none focus:ring-2 focus:ring-[#F4B99D]/45"
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#2B1810]/80"
        >
          Tell us about the project *
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          placeholder="What are you building, what feels stuck, and what timeline are you aiming for?"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="mt-2 w-full rounded-xl border border-[#2B1810]/20 bg-white px-4 py-3.5 text-sm text-[#2B1810] placeholder:text-[#2B1810]/40 focus:border-[#2B1810] focus:outline-none focus:ring-2 focus:ring-[#F4B99D]/45"
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#2B1810]/40 bg-[#F4B99D]/30 px-4 py-3 text-sm text-[#2B1810]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#2B1810]" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2B1810]/75">
          Direct to studio makers · Zero account layers
        </p>

        <Magnetic strength={0.18}>
          <ShinyButton
            type="submit"
            disabled={isSubmitting}
            variant="blue"
            size="lg"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Inquiry</span>
                <ArrowUpRight className="h-4 w-4 text-[#FFF4E8]" />
              </>
            )}
          </ShinyButton>
        </Magnetic>
      </div>
    </form>
  );
}

/**
 * Contact Experience (/contact).
 * Preserves full Resend /api/contact integration, validation, honeypot, and query params.
 */
export const RedesignContactView: React.FC = () => {
  return (
    <div className="bg-transparent text-[#2B1810]">
      {/* 1. FULL-BLEED CONTACT HERO */}
      <section className="relative overflow-hidden border-b border-[#2B1810]/15 bg-[radial-gradient(circle_at_72%_18%,rgba(244,185,157,0.34)_0%,rgba(255,246,236,0.86)_48%,#FFF4E8_100%)] px-4 pb-12 pt-10 sm:px-8 sm:pt-14 lg:px-14 lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(119,29,20,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(119,29,20,0.12) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <h1 className="max-w-5xl font-display text-6xl uppercase tracking-[-0.02em] leading-[0.92] text-[#2B1810] sm:text-7xl lg:text-[5.75rem]">
            <SplitText text="LET'S BUILD" immediate stagger={0.05} />{" "}
            <span className="inline-block rounded-full bg-[#D53F2D] px-5 py-0.5 font-serif italic font-semibold tracking-[-0.02em] lowercase text-[#FFF4E8]">
              something unmistakable.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-[1.6] text-[#2B1810]/90 sm:text-[19px]">
            Share your brief, timeline, or rough idea below. Every message goes
            straight to the studio team building your work.
          </p>
        </div>
      </section>

      {/* 2. FORM + STUDIO INFORMATION */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="h-[480px] rounded-[26px] border border-[#2B1810]/15 bg-[#FFF6EC] animate-pulse" />
              }
            >
              <ContactFormInner />
            </Suspense>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-[24px] border border-[#2B1810]/15 bg-[#2B1810] p-6 sm:p-7 text-[#FFF6EC]">
              <h2 className="font-display text-2xl uppercase tracking-[-0.015em] text-[#FFF4E8]">
                STUDIO DESK
              </h2>
              <div className="mt-5 space-y-4">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 text-[15px] text-[#FFF6EC]/95 transition-colors hover:text-[#FFF4E8] sm:text-[16px]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFF4E8]" />
                  <span>{siteConfig.email}</span>
                </a>
                <div className="flex items-start gap-3 text-[15px] text-[#FFF6EC]/90 sm:text-[16px]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F4B99D]" />
                  <span>Remote-First Creative Studio (Operating Globally)</span>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-[#2B1810]/12 bg-[#F4B99D] p-6 text-[#2B1810] sm:p-7">
              <h2 className="font-sans text-2xl font-black tracking-tight">
                Direct to the makers.
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] opacity-90 sm:text-[16px]">
                We review every inquiry directly with our design and
                engineering leads and respond with clear next steps.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

