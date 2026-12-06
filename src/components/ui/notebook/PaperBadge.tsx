import React from "react";
import { cn } from "@/lib/utils";

interface PaperBadgeProps {
  children: React.ReactNode;
  color?: "yellow" | "mint" | "pink" | "blue" | "lavender" | "ink" | "paper";
  className?: string;
  icon?: React.ReactNode;
  rotate?: number;
}

export const PaperBadge: React.FC<PaperBadgeProps> = ({
  children,
  color = "yellow",
  className,
  icon,
  rotate = 0,
}) => {
  const colorMap = {
    yellow: "bg-[#FFD84D] text-[#480B20] border-[#480B20]",
    mint: "bg-[#A9DCC4] text-[#480B20] border-[#480B20]",
    pink: "bg-[#F3B5CB] text-[#480B20] border-[#480B20]",
    blue: "bg-[#8299E8] text-white border-[#480B20]",
    lavender: "bg-[#D6D0F9] text-[#480B20] border-[#480B20]",
    ink: "bg-[#480B20] text-[#FFF3DF] border-[#480B20]",
    paper: "bg-[#FFF3DF] text-[#480B20] border-[#480B20]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider border rounded-full shadow-[2px_2px_0px_#480B20] transition-transform hover:-translate-y-0.5",
        colorMap[color],
        className
      )}
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};

