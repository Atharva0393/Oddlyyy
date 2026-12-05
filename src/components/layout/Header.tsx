"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Home, Layers, Briefcase, Users, Mail } from "lucide-react";
import { headerNavItems, primaryNavCta } from "@/content/navigation";
import { OddlyyyLogo } from "@/components/ui";
import { LimelightNav, type NavItem as LimelightNavItem } from "@/components/ui/limelight-nav";
import ShinyButton from "@/components/ui/shiny-button";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

const NAV_ICONS: Record<string, React.ReactElement<{ className?: string }>> = {
  "/": <Home />,
  "/services": <Layers />,
  "/work": <Briefcase />,
  "/about": <Users />,
  "/contact": <Mail />,
};

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Compute active navigation index
  const activeNavIndex = Math.max(
    0,
    headerNavItems.findIndex((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    )
  );

  const limelightItems: LimelightNavItem[] = headerNavItems.map((item) => ({
    id: item.href,
    href: item.href,
    label: item.label,
    icon: NAV_ICONS[item.href] ?? <Layers />,
  }));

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
              : "bg-[#FFF4E8]/85 backdrop-blur-md py-3 sm:py-3.5 border-b border-[#771D14]/12"
            : cn(
                "border-b border-[#771D14]/14 bg-[#FFF6EC]/92 backdrop-blur-md",
                isScrolled ? "shadow-sm py-2" : "py-2.5 sm:py-3"
              )
        )}
      >
        <div
          className={cn(
            "mx-auto flex items-center justify-between transition-all duration-300",
            isFloatingHome
              ? "max-w-4xl px-4 sm:px-5 py-2 gap-3 lg:gap-5 rounded-full bg-[#FFF6EC]/92 backdrop-blur-md border border-[#771D14]/14 shadow-[0_12px_36px_rgba(119,29,20,0.10)] pointer-events-auto"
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

          {/* Desktop Navigation (Limelight Spotlight Bar) */}
          <div className="hidden md:flex items-center">
            <LimelightNav
              items={limelightItems}
              activeIndex={activeNavIndex}
              showLabel={true}
              className={cn(
                "h-11 border-[#771D14]/12",
                isFloatingHome
                  ? "bg-[#F4B99D]/35 border-transparent"
                  : "bg-[#FFF6EC]/90 shadow-[0_6px_20px_rgba(119,29,20,0.06)]"
              )}
              iconContainerClassName={isFloatingHome ? "px-2.5 lg:px-3" : "px-3 lg:px-4"}
            />
          </div>

          {/* Desktop Right: Contact Button */}
          <div className="hidden md:flex items-center shrink-0">
            <ShinyButton
              href={primaryNavCta.href}
              variant="blue"
              size="xs"
            >
              <span>{isHome ? "Let's Talk" : primaryNavCta.label}</span>
              <span className="inline-block transition-transform duration-200 text-[#F4B99D]">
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
              className="w-9 h-9 rounded-full border border-[#771D14]/20 bg-[#FFF6EC] flex items-center justify-center text-[#2B1810] active:translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D53F2D]"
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
