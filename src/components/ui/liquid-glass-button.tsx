"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-primary-foreground hover:bg-destructive/90",
        cool: "bg-linear-to-t border border-b-2 border-[#480B20]/40 from-primary to-primary/85 shadow-md shadow-primary/20 ring-1 ring-inset ring-[#FFF3DF]/25 transition-[filter] duration-200 hover:brightness-110 active:brightness-90 text-primary-foreground",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

const liquidbuttonVariants = cva(
  "inline-flex items-center justify-center cursor-pointer gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-[transform,color,box-shadow] duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
  {
    variants: {
      variant: {
        default:
          "bg-[#D90832] text-[#FFF3DF] border border-[#FFF3DF]/30 shadow-[0_6px_20px_rgba(217,8,50,0.28)] hover:scale-105 hover:bg-[#FF414D]",
        cherry:
          "bg-[#D90832] text-[#FFF3DF] border border-[#FFF3DF]/30 shadow-[0_6px_20px_rgba(217,8,50,0.28)] hover:scale-105 hover:bg-[#FF414D]",
        destructive:
          "bg-[#D90832] text-[#FFF3DF] hover:bg-[#FF414D]",
        outline:
          "border border-[#480B20]/20 bg-[#FFF3DF]/65 text-[#480B20] hover:scale-105 hover:bg-[#FFF3DF]/85",
        secondary:
          "bg-[#FFC19D]/75 text-[#480B20] hover:scale-105 hover:bg-[#FFC19D]/90",
        ghost: "hover:bg-[#FFC19D]/30 hover:text-[#480B20]",
        link: "text-[#D90832] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 text-xs gap-1.5 px-4 has-[>svg]:px-4",
        lg: "h-10 rounded-full px-6 has-[>svg]:px-4",
        xl: "h-12 rounded-full px-8 has-[>svg]:px-6",
        xxl: "h-14 rounded-full px-10 has-[>svg]:px-8",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "xxl",
    },
  }
);

function LiquidButton({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof liquidbuttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";
  const filterId = React.useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <Comp
      data-slot="button"
      className={cn(
        "relative overflow-hidden",
        liquidbuttonVariants({ variant, size, className })
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 h-full w-full rounded-full shadow-[0_0_6px_rgba(72,11,32,0.04),0_2px_8px_rgba(72,11,32,0.10),inset_3px_3px_0.5px_-3px_rgba(255,243,223,0.9),inset_-3px_-3px_0.5px_-3px_rgba(255,243,223,0.85),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.5),inset_0_0_6px_6px_rgba(255,243,223,0.14),0_0_12px_rgba(255,243,223,0.2)] transition-all"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 isolate -z-10 h-full w-full overflow-hidden rounded-full"
        style={{ backdropFilter: `url("#container-glass-${filterId}")` }}
      />
      <div className="pointer-events-none relative z-10 inline-flex items-center gap-2">
        {children}
      </div>
      <GlassFilter id={`container-glass-${filterId}`} />
    </Comp>
  );
}

function GlassFilter({ id = "container-glass" }: { id?: string }) {
  return (
    <svg className="hidden" aria-hidden="true">
      <defs>
        <filter
          id={id}
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05 0.05"
            numOctaves="1"
            seed="1"
            result="turbulence"
          />
          <feGaussianBlur
            in="turbulence"
            stdDeviation="2"
            result="blurredNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="blurredNoise"
            scale="70"
            xChannelSelector="R"
            yChannelSelector="B"
            result="displaced"
          />
          <feGaussianBlur
            in="displaced"
            stdDeviation="4"
            result="finalBlur"
          />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

type ColorVariant =
  | "default"
  | "primary"
  | "success"
  | "error"
  | "gold"
  | "bronze";

interface MetalButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ColorVariant;
}

const colorVariants: Record<
  ColorVariant,
  {
    outer: string;
    inner: string;
    button: string;
    textColor: string;
    textShadow: string;
  }
> = {
  default: {
    outer: "bg-gradient-to-b from-[#480B20] to-[#FFC19D]",
    inner: "bg-gradient-to-b from-[#FFF3DF] via-[#480B20] to-[#FFC19D]",
    button: "bg-gradient-to-b from-[#FFC19D] to-[#D90832]",
    textColor: "text-[#FFF3DF]",
    textShadow: "[text-shadow:_0_-1px_0_rgb(72_11_32_/_100%)]",
  },
  primary: {
    outer: "bg-gradient-to-b from-[#480B20] to-[#FF414D]",
    inner: "bg-gradient-to-b from-primary via-secondary to-muted",
    button: "bg-gradient-to-b from-primary to-primary/70",
    textColor: "text-[#FFF3DF]",
    textShadow: "[text-shadow:_0_-1px_0_rgb(72_11_32_/_100%)]",
  },
  success: {
    outer: "bg-gradient-to-b from-[#005A43] to-[#7CCB9B]",
    inner: "bg-gradient-to-b from-[#E5F8F0] via-[#00352F] to-[#D1F0E6]",
    button: "bg-gradient-to-b from-[#9ADBC8] to-[#3E8F7C]",
    textColor: "text-[#FFF3DF]",
    textShadow: "[text-shadow:_0_-1px_0_rgb(6_78_59_/_100%)]",
  },
  error: {
    outer: "bg-gradient-to-b from-[#480B20] to-[#FF414D]",
    inner: "bg-gradient-to-b from-[#FFC19D] via-[#480B20] to-[#FFF3DF]",
    button: "bg-gradient-to-b from-[#FF414D] to-[#D90832]",
    textColor: "text-[#FFF3DF]",
    textShadow: "[text-shadow:_0_-1px_0_rgb(72_11_32_/_100%)]",
  },
  gold: {
    outer: "bg-gradient-to-b from-[#480B20] to-[#FFC19D]",
    inner: "bg-gradient-to-b from-[#FFF3DF] via-[#480B20] to-[#FFC19D]",
    button: "bg-gradient-to-b from-[#FFC19D] to-[#FF414D]",
    textColor: "text-[#480B20]",
    textShadow: "[text-shadow:_0_1px_0_rgb(255_243_223_/_80%)]",
  },
  bronze: {
    outer: "bg-gradient-to-b from-[#480B20] to-[#FFC19D]",
    inner: "bg-gradient-to-b from-[#FFC19D] via-[#480B20] to-[#FFF3DF]",
    button: "bg-gradient-to-b from-[#FFC19D] to-[#D90832]",
    textColor: "text-[#FFF3DF]",
    textShadow: "[text-shadow:_0_-1px_0_rgb(72_11_32_/_100%)]",
  },
};

const metalButtonVariants = (
  variant: ColorVariant = "default",
  isPressed: boolean,
  isHovered: boolean,
  isTouchDevice: boolean
) => {
  const colors = colorVariants[variant];
  const transitionStyle = "all 250ms cubic-bezier(0.1, 0.4, 0.2, 1)";

  return {
    wrapper: cn(
      "relative inline-flex transform-gpu rounded-md p-[1.25px] will-change-transform",
      colors.outer
    ),
    wrapperStyle: {
      transform: isPressed
        ? "translateY(2.5px) scale(0.99)"
        : "translateY(0) scale(1)",
      boxShadow: isPressed
        ? "0 1px 2px rgba(72, 11, 32, 0.15)"
        : isHovered && !isTouchDevice
          ? "0 4px 12px rgba(72, 11, 32, 0.14)"
          : "0 3px 8px rgba(72, 11, 32, 0.08)",
      transition: transitionStyle,
      transformOrigin: "center center",
    },
    inner: cn(
      "absolute inset-[1px] transform-gpu rounded-lg will-change-transform",
      colors.inner
    ),
    innerStyle: {
      transition: transitionStyle,
      transformOrigin: "center center",
      filter:
        isHovered && !isPressed && !isTouchDevice ? "brightness(1.05)" : "none",
    },
    button: cn(
      "relative z-10 m-[1px] inline-flex h-11 transform-gpu cursor-pointer items-center justify-center overflow-hidden rounded-md px-6 py-2 text-sm leading-none font-semibold will-change-transform outline-none",
      colors.button,
      colors.textColor,
      colors.textShadow
    ),
    buttonStyle: {
      transform: isPressed ? "scale(0.97)" : "scale(1)",
      transition: transitionStyle,
      transformOrigin: "center center",
      filter:
        isHovered && !isPressed && !isTouchDevice ? "brightness(1.02)" : "none",
    },
  };
};

const ShineEffect = ({ isPressed }: { isPressed: boolean }) => {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-20 overflow-hidden transition-opacity duration-300",
        isPressed ? "opacity-20" : "opacity-0"
      )}
    >
      <div className="absolute inset-0 rounded-md bg-gradient-to-r from-transparent via-[#FFF3DF] to-transparent" />
    </div>
  );
};

export const MetalButton = React.forwardRef<
  HTMLButtonElement,
  MetalButtonProps
>(({ children, className, variant = "default", ...props }, ref) => {
  const [isPressed, setIsPressed] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const [isTouchDevice, setIsTouchDevice] = React.useState(false);

  React.useEffect(() => {
    setIsTouchDevice("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  const buttonText = children || "Button";
  const variants = metalButtonVariants(
    variant,
    isPressed,
    isHovered,
    isTouchDevice
  );

  return (
    <div className={variants.wrapper} style={variants.wrapperStyle}>
      <div className={variants.inner} style={variants.innerStyle} />
      <button
        ref={ref}
        className={cn(variants.button, className)}
        style={variants.buttonStyle}
        {...props}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => {
          setIsPressed(false);
          setIsHovered(false);
        }}
        onMouseEnter={() => {
          if (!isTouchDevice) setIsHovered(true);
        }}
        onTouchStart={() => setIsPressed(true)}
        onTouchEnd={() => setIsPressed(false)}
        onTouchCancel={() => setIsPressed(false)}
      >
        <ShineEffect isPressed={isPressed} />
        {buttonText}
        {isHovered && !isPressed && !isTouchDevice && (
          <div className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-t from-transparent to-white/5" />
        )}
      </button>
    </div>
  );
});

MetalButton.displayName = "MetalButton";

export {
  Button,
  buttonVariants,
  liquidbuttonVariants,
  LiquidButton,
  GlassFilter,
};

