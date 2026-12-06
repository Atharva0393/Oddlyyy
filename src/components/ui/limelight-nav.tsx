"use client";

import React, { useState, useRef, useEffect, useLayoutEffect, useCallback, cloneElement } from "react";
import Link from "next/link";

// SSR-safe layout effect
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// --- Internal Types and Defaults ---

const DefaultHomeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);

const DefaultCompassIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
  </svg>
);

const DefaultBellIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);

export type NavItem = {
  id: string | number;
  icon?: React.ReactElement<{ className?: string }>;
  label?: string;
  onClick?: () => void;
  href?: string;
};

const defaultNavItems: NavItem[] = [
  { id: "default-home", icon: <DefaultHomeIcon />, label: "Home" },
  { id: "default-explore", icon: <DefaultCompassIcon />, label: "Explore" },
  { id: "default-notifications", icon: <DefaultBellIcon />, label: "Notifications" },
];

export type LimelightNavProps = {
  items?: NavItem[];
  defaultActiveIndex?: number;
  activeIndex?: number;
  onTabChange?: (index: number) => void;
  showLabel?: boolean;
  ariaLabel?: string;
  className?: string;
  limelightClassName?: string;
  iconContainerClassName?: string;
  iconClassName?: string;
};

/**
 * An adaptive-width navigation bar with a "limelight" effect that highlights the active item.
 */
export const LimelightNav = ({
  items = defaultNavItems,
  defaultActiveIndex = 0,
  activeIndex: controlledActiveIndex,
  onTabChange,
  showLabel = false,
  ariaLabel = "Main Navigation",
  className = "",
  limelightClassName = "",
  iconContainerClassName = "",
  iconClassName = "",
}: LimelightNavProps) => {
  const [internalActiveIndex, setInternalActiveIndex] = useState(defaultActiveIndex);
  const activeIndex = controlledActiveIndex !== undefined ? controlledActiveIndex : internalActiveIndex;
  const [isReady, setIsReady] = useState(false);
  const navItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const limelightRef = useRef<HTMLDivElement | null>(null);

  const updateLimelightPosition = useCallback(() => {
    if (items.length === 0) return;

    const limelight = limelightRef.current;
    const safeIndex = activeIndex >= 0 && activeIndex < items.length ? activeIndex : 0;
    const activeItem = navItemRefs.current[safeIndex];

    if (limelight && activeItem) {
      const newLeft = activeItem.offsetLeft + activeItem.offsetWidth / 2 - limelight.offsetWidth / 2;
      limelight.style.left = `${newLeft}px`;

      if (!isReady) {
        setTimeout(() => setIsReady(true), 50);
      }
    }
  }, [activeIndex, isReady, items.length]);

  useIsomorphicLayoutEffect(() => {
    updateLimelightPosition();
  }, [updateLimelightPosition]);

  useEffect(() => {
    window.addEventListener("resize", updateLimelightPosition);
    return () => window.removeEventListener("resize", updateLimelightPosition);
  }, [updateLimelightPosition]);

  if (items.length === 0) {
    return null;
  }

  const handleItemClick = (index: number, itemOnClick?: () => void) => {
    setInternalActiveIndex(index);
    onTabChange?.(index);
    itemOnClick?.();
  };

  return (
    <nav
      aria-label={ariaLabel}
      className={`relative inline-flex items-center overflow-hidden rounded-full border border-[#480B20]/14 bg-[#FFF3DF]/90 text-[#480B20] px-2 ${className}`}
    >
      {items.map(({ id, icon, label, onClick, href }, index) => {
        const isActive = activeIndex === index;
        const inner = (
          <>
            {icon
              ? cloneElement(icon as React.ReactElement<{ className?: string }>, {
                  className: `transition-colors duration-150 ${
                    showLabel ? "w-3.5 h-3.5" : "w-6 h-6"
                  } ${
                    isActive ? "text-[#D90832] opacity-100" : "text-[#480B20]/80 opacity-75 group-hover:opacity-100 group-hover:text-[#480B20]"
                  } ${(icon.props as { className?: string })?.className || ""} ${iconClassName}`,
                })
              : null}
            {showLabel && label ? (
              <span
                className={`text-xs lg:text-[13px] font-primary font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-150 ${
                  isActive ? "text-[#480B20]" : "text-[#480B20]/80 group-hover:text-[#480B20]"
                }`}
              >
                {label}
              </span>
            ) : null}
          </>
        );

        const sharedClassName = `group relative z-20 flex h-full cursor-pointer items-center justify-center gap-1.5 ${
          showLabel ? "px-3 lg:px-4 py-2.5" : "p-5"
        } ${iconContainerClassName}`;

        if (href && href.startsWith("/")) {
          return (
            <Link
              key={id}
              href={href}
              ref={(el) => {
                navItemRefs.current[index] = el;
              }}
              className={sharedClassName}
              onClick={() => handleItemClick(index, onClick)}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
            >
              {inner}
            </Link>
          );
        }

        return (
          <a
            key={id}
            href={href}
            ref={(el) => {
              navItemRefs.current[index] = el;
            }}
            className={sharedClassName}
            onClick={(e) => {
              if (!href) {
                e.preventDefault();
              }
              handleItemClick(index, onClick);
            }}
            aria-label={label}
            aria-current={isActive ? "page" : undefined}
          >
            {inner}
          </a>
        );
      })}

      <div
        ref={limelightRef}
        className={`absolute top-0 z-10 w-12 h-[4px] rounded-full bg-[#D90832] shadow-[0_8px_18px_rgba(217, 8, 50,0.42)] ${
          isReady ? "transition-[left] duration-300 ease-in-out motion-reduce:transition-none" : ""
        } ${limelightClassName}`}
        style={{ left: "-999px" }}
        aria-hidden="true"
      >
        <div className="absolute left-[-35%] top-[4px] w-[170%] h-12 [clip-path:polygon(5%_100%,25%_0,75%_0,95%_100%)] bg-gradient-to-b from-[#D90832]/25 via-[#FF414D]/10 to-transparent pointer-events-none" />
      </div>
    </nav>
  );
};

export default LimelightNav;
