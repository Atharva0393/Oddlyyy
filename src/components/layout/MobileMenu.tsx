"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { NavItem } from "@/types";
import { cn } from "@/lib/utils";
import { OddlyyyLogo } from "@/components/ui";
import ShinyButton from "@/components/ui/shiny-button";
import { MOTION_EASINGS } from "@/components/motion";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  pathname: string;
  cta: {
    label: string;
    href: string;
  };
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  navItems,
  pathname,
  cta,
}) => {
  const prefersReduced = useReducedMotion();

  // Prevent background scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={
            prefersReduced
              ? { duration: 0.1 }
              : { duration: 0.24, ease: MOTION_EASINGS.editorial }
          }
          className="fixed inset-0 z-50 md:hidden flex flex-col justify-between bg-[#CDF5FD] text-[#020D33]"
        >
          {/* Top Bar with Brand & Close Button */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#020D33]/12 bg-[#FFFFFF]/90 backdrop-blur-sm">
            <Link
              href="/"
              onClick={onClose}
              className="inline-flex items-center"
              aria-label="oddlyyy. Homepage"
            >
              <OddlyyyLogo size="sm" variant="ink" interactive={false} />
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-9 h-9 rounded-full border border-[#020D33]/20 bg-[#FFFFFF] flex items-center justify-center text-[#020D33] active:translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#116AF8] transition-transform"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links with Notebook Tab Style */}
          <nav className="px-6 py-8 flex-1 flex flex-col justify-center space-y-3">
            {navItems.map((item, index) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <motion.div
                  key={item.href}
                  initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={
                    prefersReduced
                      ? { duration: 0.1 }
                      : {
                          duration: 0.28,
                          delay: 0.05 + index * 0.045,
                          ease: MOTION_EASINGS.editorial,
                        }
                  }
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "group flex items-center justify-between p-4 rounded-2xl border transition-all select-none active:scale-[0.99]",
                      isActive
                        ? "bg-[#116AF8] text-[#FFFFFF] border-[#116AF8] shadow-[0_8px_24px_rgba(17,106,248,0.22)]"
                        : "bg-[#FFFFFF]/85 text-[#020D33] border-[#020D33]/12 hover:bg-[#FFFFFF]"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "font-mono text-xs font-bold px-2 py-0.5 rounded-full",
                          isActive
                            ? "bg-[#FFFFFF] text-[#116AF8]"
                            : "bg-[#A0E9FF]/60 text-[#020D33]"
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-2xl sm:text-3xl tracking-wide uppercase">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={cn(
                        "w-5 h-5 transition-transform duration-200",
                        isActive
                          ? "opacity-100 translate-x-0 text-[#FFFFFF]"
                          : "opacity-60 text-[#020D33] group-hover:opacity-100 group-hover:text-[#116AF8] group-hover:translate-x-0.5"
                      )}
                    />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Bottom CTA */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReduced
                ? { duration: 0.1 }
                : { duration: 0.3, delay: 0.22, ease: MOTION_EASINGS.editorial }
            }
            className="p-6 border-t border-[#020D33]/12 bg-[#FFFFFF]/90 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif italic text-lg text-[#020D33]">
                Good things happen here ✦
              </span>
              <span className="text-xs font-mono text-[#116AF8] uppercase">
                Oddlyyy Studio
              </span>
            </div>

            <ShinyButton
              href={cta.href}
              onClick={onClose}
              variant="blue"
              size="md"
              className="w-full"
            >
              {cta.label}
            </ShinyButton>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

