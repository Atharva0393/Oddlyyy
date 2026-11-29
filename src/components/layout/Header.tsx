"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { headerNavItems, primaryNavCta } from "@/content/navigation";
import { OddlyyyLogo } from "@/components/ui";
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

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-200 border-b border-[#222126]/12 bg-[#F7F6F0]/95 backdrop-blur-md",
          isScrolled ? "shadow-sm py-2" : "py-2.5 sm:py-3"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              title="oddlyyy. | Creative Studio"
              className="group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded"
              aria-label="oddlyyy. | Return to Homepage"
            >
              <OddlyyyLogo size="md" variant="ink" interactive={true} />
            </Link>
          </div>

          {/* Desktop Notebook Divider Tabs */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-1.5 lg:gap-2 pt-1"
          >
            {headerNavItems.map((item) => {
              const active = isItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3.5 py-1.5 text-xs lg:text-sm uppercase tracking-wider font-primary font-semibold transition-colors duration-150 select-none flex items-center gap-1.5 rounded-t-md group",
                    active
                      ? "text-[#222126]"
                      : "text-[#222126]/70 hover:text-[#222126]"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {active ? (
                    <motion.span
                      layoutId={prefersReduced ? undefined : "header-active-tab"}
                      transition={prefersReduced ? { duration: 0 } : MOTION_SPRINGS.tactile}
                      className="absolute inset-0 bg-[#FFD84D] border border-[#222126] rounded-t-md shadow-[1px_1px_0px_#222126] -translate-y-px -z-10"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className="absolute inset-0 bg-[#F2EDE3] opacity-0 group-hover:opacity-100 rounded-t-md transition-opacity duration-150 -z-10"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={cn(
                      "w-1.5 h-1.5 rounded-full transition-colors duration-150",
                      active ? "bg-[#222126]" : "bg-[#222126]/30 group-hover:bg-terracotta"
                    )}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right: Contact Button */}
          <div className="hidden md:flex items-center">
            <Link
              href={primaryNavCta.href}
              className="group inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-primary font-bold uppercase tracking-wider text-[#F7F6F0] bg-[#222126] hover:bg-[#A94F35] border border-[#222126] rounded-full shadow-[2px_2px_0px_#FFD84D] hover:shadow-[3px_3px_0px_#FFD84D] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>{primaryNavCta.label}</span>
              <span className="text-[#FFD84D] inline-block transition-transform duration-200 group-hover:rotate-45">✦</span>
            </Link>
          </div>

          {/* Mobile Right: Small Contact + Hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href={primaryNavCta.href}
              className="text-xs font-primary font-bold uppercase tracking-wider text-[#222126] bg-[#FFD84D] border border-[#222126] px-3.5 py-1.5 min-h-[36px] flex items-center rounded-full shadow-[1.5px_1.5px_0px_#222126] active:translate-y-0.5"
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Open mobile navigation menu"
              className="w-9 h-9 rounded-md border border-[#222126] bg-[#F7F6F0] flex items-center justify-center text-[#222126] shadow-[1.5px_1.5px_0px_#222126] active:translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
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
