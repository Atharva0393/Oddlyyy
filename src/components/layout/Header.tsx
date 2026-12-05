"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { headerNavItems, primaryNavCta } from "@/content/navigation";
import { OddlyyyLogo } from "@/components/ui";
import ShinyButton from "@/components/ui/shiny-button";
import { MobileMenu } from "./MobileMenu";
import { MOTION_SPRINGS } from "@/components/motion";
import { cn } from "@/lib/utils";

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  // Compute active navigation item
  const isItemActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = !pathname.startsWith("/playground") && !pathname.startsWith("/design-system");
  const isFloatingHome = isHome && isScrolled;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          isHome
            ? isFloatingHome
              ? "py-3 bg-transparent pointer-events-none"
              : "bg-[#E8F9A2]/85 backdrop-blur-md py-3 sm:py-3.5 border-b border-[#5F0032]/15"
            : cn(
                "border-b border-[#5F0032]/15 bg-[#EFEFEF]/95 backdrop-blur-md",
                isScrolled ? "shadow-sm py-2" : "py-2.5 sm:py-3"
              )
        )}
      >
        <div
          className={cn(
            "mx-auto flex items-center justify-between transition-all duration-300",
            isFloatingHome
              ? "max-w-4xl px-4 sm:px-5 py-2 gap-3 lg:gap-5 rounded-full bg-[#EFEFEF]/95 backdrop-blur-md border border-[#5F0032]/20 shadow-[0_12px_36px_rgba(95,0,50,0.16)] pointer-events-auto"
              : "max-w-7xl px-4 sm:px-6 lg:px-8"
          )}
        >
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/"
              title="oddlyyy. | Creative Studio"
              className="group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded"
              aria-label="oddlyyy. | Return to Homepage"
            >
              <OddlyyyLogo
                size="md"
                variant="ink"
                interactive={true}
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-1.5 lg:gap-2 pt-0.5"
          >
            {headerNavItems.map((item) => {
              const active = isItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1.5 text-xs lg:text-sm uppercase tracking-wider font-primary font-semibold transition-colors duration-150 select-none flex items-center gap-1.5 group whitespace-nowrap",
                    isFloatingHome ? "px-2.5 lg:px-3" : "px-3.5",
                    isHome ? "rounded-full" : "rounded-t-md",
                    active
                      ? "text-[#EFEFEF]"
                      : "text-[#5F0032]/80 hover:text-[#5F0032]"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {active ? (
                    <motion.span
                      layoutId={prefersReduced ? undefined : "header-active-tab"}
                      transition={prefersReduced ? { duration: 0 } : MOTION_SPRINGS.tactile}
                      className={cn(
                        "absolute inset-0 bg-[#5F0032] border border-[#5F0032] shadow-[0_4px_14px_rgba(95,0,50,0.28)] -z-10",
                        isHome ? "rounded-full" : "rounded-t-md -translate-y-px"
                      )}
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className={cn(
                        "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150 -z-10",
                        isHome ? "rounded-full" : "rounded-t-md",
                        "bg-[#EAA2E5]/35"
                      )}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={cn(
                      "w-1.5 h-1.5 rounded-full transition-colors duration-150",
                      active
                        ? "bg-[#E8F9A2]"
                        : "bg-[#5F0032]/40 group-hover:bg-[#5F0032]"
                    )}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right: Contact Button */}
          <div className="hidden md:flex items-center shrink-0">
            <ShinyButton
              href={primaryNavCta.href}
              variant="blue"
              size="xs"
            >
              <span>{isHome ? "Let's Talk" : primaryNavCta.label}</span>
              <span className="inline-block transition-transform duration-200 text-[#E8F9A2]">
                ✦
              </span>
            </ShinyButton>
          </div>

          {/* Mobile Right: Small Contact + Hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <ShinyButton href={primaryNavCta.href} variant="blue" size="xs">
              Contact
            </ShinyButton>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Open mobile navigation menu"
              className="w-9 h-9 rounded-full border border-[#5F0032]/25 bg-[#EFEFEF] flex items-center justify-center text-[#5F0032] active:translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5F0032]"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Menu Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navItems={headerNavItems}
        pathname={pathname}
        cta={primaryNavCta}
      />
    </>
  );
};
