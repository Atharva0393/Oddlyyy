"use client";

import * as React from "react";
import { useEffect, useRef, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Globe,
  Loader2,
  Mail,
  MapPin,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ShinyButton from "@/components/ui/shiny-button";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import * as d3 from "d3";
import { feature } from "topojson-client";
import type {
  Topology,
  GeometryCollection,
  GeometryObject,
} from "topojson-specification";
import type { GeoPermissibleObjects } from "d3";
import { projectsData } from "@/content/projects";
import { siteConfig } from "@/lib/siteConfig";

const smoothEase = [0.25, 0.1, 0.25, 1] as const;

const SERVICE_OPTIONS = [
  "Web & Digital Platforms",
  "AI & Automation",
  "Branding & Identity",
  "Marketing & Content",
  "Business Systems",
  "Mobile Apps",
  "The Odd Jobs",
] as const;

const SERVICE_SLUG_MAP: Record<string, string> = {
  "digital-platforms": "Web & Digital Platforms",
  "ai-automation": "AI & Automation",
  "brand-identity": "Branding & Identity",
  "content-campaigns": "Marketing & Content",
  "the-odd-jobs": "The Odd Jobs",
  "business-systems": "Business Systems",
  "mobile-app-development": "Mobile Apps",
};

const STUDIO_CHANNELS = [
  {
    icon: Mail,
    label: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: MapPin,
    label: "Remote-First Creative Studio · Operating Globally",
    href: undefined,
  },
];

export interface GlobeWireframeProps {
  width?: number;
  height?: number;
  className?: string;
  strokeColor?: string;
  strokeWidth?: number;
  graticuleColor?: string;
  graticuleOpacity?: number;
  sphereOutlineColor?: string;
  sphereOutlineWidth?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  rotateToLocation?: string | [number, number];
  rotateCities?: string[];
  rotationSpeed?: number;
  initialRotation?: [number, number];
  enableInteraction?: boolean;
  showGraticule?: boolean;
  animationDuration?: number;
  startAsGlobe?: boolean;
  countryFillColor?: string;
  countryHoverColor?: string;
  variant?: "wireframe" | "wireframesolid" | "solid";
  scale?: number;
  backgroundColor?: string;
}

interface GeoFeature {
  type: string;
  geometry: GeometryObject;
  properties: Record<string, unknown>;
}

interface WorldAtlasTopology extends Topology {
  objects: {
    countries: GeometryCollection;
  };
}

interface CustomProjection extends d3.GeoProjection {
  alpha(value: number): CustomProjection;
  alpha(): number;
}

const cityCoordinates: Record<string, [number, number]> = {
  "san francisco": [37.7749, -122.4194],
  "new york": [40.7128, -74.006],
  london: [51.5074, -0.1278],
  tokyo: [35.6762, 139.6503],
  paris: [48.8566, 2.3522],
  moscow: [55.7558, 37.6176],
  dubai: [25.2048, 55.2708],
  singapore: [1.3521, 103.8198],
  sydney: [-33.8688, 151.2093],
  mumbai: [19.076, 72.8777],
  "los angeles": [34.0522, -118.2437],
  chicago: [41.8781, -87.6298],
};

function orthographicRaw(x: number, y: number): [number, number] {
  const cosy = Math.cos(y);
  return [cosy * Math.sin(x), Math.sin(y)];
}

function equirectangularRaw(lambda: number, phi: number): [number, number] {
  return [lambda, phi];
}

function interpolateProjection(
  raw0: (lambda: number, phi: number) => [number, number],
  raw1: (lambda: number, phi: number) => [number, number],
): CustomProjection {
  let t = 0;

  const createRawProjection = (
    alpha: number,
  ): ((lambda: number, phi: number) => [number, number]) => {
    return (lambda: number, phi: number): [number, number] => {
      const [x0, y0] = raw0(lambda, phi);
      const [x1, y1] = raw1(lambda, phi);
      return [x0 + alpha * (x1 - x0), y0 + alpha * (y1 - y0)];
    };
  };

  const projection = d3.geoProjection(
    createRawProjection(t),
  ) as unknown as CustomProjection;

  const alphaMethod = ((value?: number): CustomProjection | number => {
    if (value !== undefined) {
      t = +value;
      const newProjection = d3.geoProjection(
        createRawProjection(t),
      ) as unknown as CustomProjection;

      if (projection.scale()) newProjection.scale(projection.scale());
      if (projection.translate())
        newProjection.translate(projection.translate());
      if (projection.rotate()) newProjection.rotate(projection.rotate());
      if (projection.precision())
        newProjection.precision(projection.precision());

      newProjection.alpha = alphaMethod as CustomProjection["alpha"];

      return newProjection;
    }
    return t;
  }) as CustomProjection["alpha"];

  projection.alpha = alphaMethod;

  return projection;
}

export function GlobeWireframe({
  width,
  height,
  className = "aspect-square w-full max-w-[600px]",
  strokeColor = "currentColor",
  strokeWidth = 1.0,
  graticuleColor = "currentColor",
  graticuleOpacity = 0.2,
  sphereOutlineColor = "currentColor",
  sphereOutlineWidth = 1,
  autoRotate = true,
  autoRotateSpeed = 0.5,
  rotateToLocation,
  rotateCities = [],
  rotationSpeed = 3000,
  initialRotation = [0, 0],
  enableInteraction = true,
  showGraticule = true,
  startAsGlobe = true,
  countryFillColor,
  countryHoverColor,
  variant = "wireframe",
  scale = 1,
  backgroundColor,
}: GlobeWireframeProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress] = useState(startAsGlobe ? 0 : 100);
  const [worldData, setWorldData] = useState<GeoFeature[]>([]);
  const [rotation, setRotation] = useState<[number, number]>(initialRotation);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMouse, setLastMouse] = useState([0, 0]);
  const [isVisible, setIsVisible] = useState(false);
  const rotationInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const rotationAnimFrame = useRef<number | null>(null);
  const rotationStartTime = useRef<number | null>(null);
  const rotationFrom = useRef<[number, number]>([0, 0]);
  const rotationTo = useRef<[number, number]>([0, 0]);
  const animationFrame = useRef<number | null>(null);
  const [currentCityIndex, setCurrentCityIndex] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const resizeObserver = useRef<ResizeObserver | null>(null);
  const rotationRef = useRef(rotation);

  useEffect(() => {
    rotationRef.current = rotation;
  }, [rotation]);

  const useResponsive = !width && !height;
  const finalWidth = useResponsive ? dimensions.width : width || 800;
  const finalHeight = useResponsive ? dimensions.height : height || 500;

  const defaultStrokeColor = strokeColor || "currentColor";
  const defaultGraticuleColor = graticuleColor || "currentColor";
  const defaultSphereOutlineColor = sphereOutlineColor || "currentColor";
  const defaultCountryFillColor =
    countryFillColor || (variant === "solid" ? "currentColor" : "none");
  const defaultBackgroundColor = backgroundColor || "transparent";

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    const updateDimensions = () => {
      if (container && useResponsive) {
        const w = container.offsetWidth || 300;
        setDimensions({ width: w, height: w });
      }
    };

    updateDimensions();

    if (useResponsive) {
      resizeObserver.current = new ResizeObserver(updateDimensions);
      resizeObserver.current.observe(container);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    observer.observe(container);

    return () => {
      if (resizeObserver.current) {
        resizeObserver.current.disconnect();
      }
      observer.unobserve(container);
    };
  }, [useResponsive]);

  useEffect(() => {
    const loadWorldData = async () => {
      try {
        const response = await fetch(
          "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json",
        );
        const world = (await response.json()) as WorldAtlasTopology;
        const countries = feature(world, world.objects.countries)
          .features as GeoFeature[];
        setWorldData(countries);
      } catch {
        const fallbackData: GeoFeature[] = [
          {
            type: "Feature",
            geometry: {
              type: "Polygon",
              coordinates: [
                [
                  [-180, -90],
                  [180, -90],
                  [180, 90],
                  [-180, 90],
                  [-180, -90],
                ],
              ],
            } as unknown as GeometryObject,
            properties: {},
          },
        ];
        setWorldData(fallbackData);
      }
    };
    loadWorldData();
  }, []);

  useEffect(() => {
    if (!autoRotate || !isVisible || isDragging || rotateCities.length > 0) {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
        animationFrame.current = null;
      }
      return;
    }

    const rotate = () => {
      setRotation((prev) => [(prev[0] + autoRotateSpeed) % 360, prev[1]]);
      animationFrame.current = requestAnimationFrame(rotate);
    };

    animationFrame.current = requestAnimationFrame(rotate);

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [autoRotate, autoRotateSpeed, isVisible, isDragging, rotateCities.length]);

  const animateRotationTo = useCallback(
    (target: [number, number], duration = 1200) => {
      if (rotationAnimFrame.current) {
        cancelAnimationFrame(rotationAnimFrame.current);
      }

      rotationFrom.current = rotationRef.current;
      rotationTo.current = target;
      rotationStartTime.current = performance.now();

      const animate = (time: number) => {
        const elapsed = time - (rotationStartTime.current || 0);
        const t = Math.min(elapsed / duration, 1);

        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

        const lon =
          rotationFrom.current[0] +
          (rotationTo.current[0] - rotationFrom.current[0]) * eased;

        const lat =
          rotationFrom.current[1] +
          (rotationTo.current[1] - rotationFrom.current[1]) * eased;

        setRotation([lon, lat]);

        if (t < 1) {
          rotationAnimFrame.current = requestAnimationFrame(animate);
        }
      };

      rotationAnimFrame.current = requestAnimationFrame(animate);
    },
    [],
  );

  useEffect(() => {
    if (rotateCities.length === 0 || !isVisible) return;

    const rotateToNextCity = () => {
      const nextIndex = (currentCityIndex + 1) % rotateCities.length;
      const city = rotateCities[nextIndex].toLowerCase();
      const coordinates = cityCoordinates[city];

      if (coordinates) {
        animateRotationTo(
          [-coordinates[1], -coordinates[0]],
          rotationSpeed * 0.6,
        );
        setCurrentCityIndex(nextIndex);
      }
    };

    const city = rotateCities[currentCityIndex].toLowerCase();
    const coordinates = cityCoordinates[city];

    if (coordinates) {
      animateRotationTo(
        [-coordinates[1], -coordinates[0]],
        rotationSpeed * 0.6,
      );
    }

    rotationInterval.current = setInterval(rotateToNextCity, rotationSpeed);

    return () => {
      if (rotationInterval.current) clearInterval(rotationInterval.current);
    };
  }, [
    rotateCities,
    currentCityIndex,
    rotationSpeed,
    isVisible,
    animateRotationTo,
  ]);

  useEffect(() => {
    if (!rotateToLocation) return;

    let coordinates: [number, number];
    if (typeof rotateToLocation === "string") {
      const city = rotateToLocation.toLowerCase();
      coordinates = cityCoordinates[city] || [0, 0];
    } else {
      coordinates = rotateToLocation;
    }

    setRotation([-coordinates[1], -coordinates[0]]);
  }, [rotateToLocation]);

  const handleMouseDown = (event: React.MouseEvent) => {
    if (!enableInteraction) return;
    setIsDragging(true);
    const rect = svgRef.current?.getBoundingClientRect();
    if (rect) {
      setLastMouse([event.clientX - rect.left, event.clientY - rect.top]);
    }
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!isDragging || !enableInteraction) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    const currentMouse = [event.clientX - rect.left, event.clientY - rect.top];
    const dx = currentMouse[0] - lastMouse[0];
    const dy = currentMouse[1] - lastMouse[1];

    const t = progress / 100;
    const sensitivity = variant === "wireframe" ? (t < 0.5 ? 0.5 : 0.25) : 0.5;

    setRotation((prev) => [
      prev[0] + dx * sensitivity,
      Math.max(-90, Math.min(90, prev[1] - dy * sensitivity)),
    ]);

    setLastMouse(currentMouse);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (!svgRef.current || worldData.length === 0 || !isVisible) return;
    if (useResponsive && dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    let finalCountryFill = "none";
    let finalStrokeWidth = strokeWidth;
    let finalOpacity = 1.0;
    let renderGraticule = showGraticule;
    let finalGraticuleOpacity = graticuleOpacity;
    let finalSphereOutlineWidth = sphereOutlineWidth;

    if (variant === "wireframesolid") {
      finalCountryFill = "none";
      finalStrokeWidth = strokeWidth;
      finalOpacity = 1.0;
      renderGraticule = false;
      finalGraticuleOpacity = 0;
      finalSphereOutlineWidth = 1.5;
    } else if (variant === "solid") {
      finalCountryFill = defaultCountryFillColor;
      finalStrokeWidth = strokeWidth * 0.5;
      finalOpacity = 0.3;
      renderGraticule = false;
      finalGraticuleOpacity = 0;
      finalSphereOutlineWidth = 1.5;
    }

    if (defaultBackgroundColor !== "transparent") {
      const radius = (Math.min(finalWidth, finalHeight) / 2) * scale * 0.9;
      svg
        .append("circle")
        .attr("cx", finalWidth / 2)
        .attr("cy", finalHeight / 2)
        .attr("r", radius)
        .attr("fill", defaultBackgroundColor);
    }

    let projection: d3.GeoProjection | CustomProjection;
    const path = d3.geoPath();

    if (variant === "wireframe") {
      const t = progress / 100;
      const alpha = Math.pow(t, 0.5);

      const baseScale = Math.min(finalWidth, finalHeight) / 2;
      const scaleRange = d3
        .scaleLinear()
        .domain([0, 1])
        .range([baseScale * 0.9 * scale, baseScale * 0.54 * scale]);
      const baseRotate = d3.scaleLinear().domain([0, 1]).range([0, 0]);

      projection = interpolateProjection(orthographicRaw, equirectangularRaw)
        .scale(scaleRange(alpha))
        .translate([finalWidth / 2, finalHeight / 2])
        .rotate([baseRotate(alpha) + rotation[0], rotation[1]])
        .precision(0.1);

      (projection as CustomProjection).alpha(alpha);
      path.projection(projection);
    } else {
      projection = d3
        .geoOrthographic()
        .scale((Math.min(finalWidth, finalHeight) / 2) * scale * 0.9)
        .translate([finalWidth / 2, finalHeight / 2])
        .rotate([rotation[0], rotation[1]])
        .precision(0.1);

      path.projection(projection);
    }

    if (renderGraticule && finalGraticuleOpacity > 0) {
      try {
        const graticule = d3.geoGraticule();
        const graticulePath = path(graticule());
        if (graticulePath) {
          svg
            .append("path")
            .datum(graticule())
            .attr("d", graticulePath)
            .attr("fill", "none")
            .attr("stroke", defaultGraticuleColor)
            .attr("stroke-width", 1)
            .attr("opacity", finalGraticuleOpacity);
        }
      } catch {
        // ignore graticule errors
      }
    }

    svg
      .selectAll(".country")
      .data(worldData)
      .enter()
      .append("path")
      .attr("class", "country")
      .attr("d", (d: GeoFeature) => {
        try {
          const pathString = path(d as unknown as GeoPermissibleObjects);
          if (!pathString) return "";
          if (
            typeof pathString === "string" &&
            (pathString.includes("NaN") || pathString.includes("Infinity"))
          ) {
            return "";
          }
          return pathString;
        } catch {
          return "";
        }
      })
      .attr("fill", finalCountryFill)
      .attr("stroke", defaultStrokeColor)
      .attr("stroke-width", finalStrokeWidth)
      .attr("opacity", finalOpacity)
      .style("visibility", function (this: SVGPathElement) {
        const pathData = d3.select(this).attr("d");
        return pathData && pathData.length > 0 && !pathData.includes("NaN")
          ? "visible"
          : "hidden";
      })
      .on("mouseenter", function (this: SVGPathElement) {
        if (countryHoverColor && variant === "solid") {
          d3.select(this).attr("fill", countryHoverColor);
        }
      })
      .on("mouseleave", function (this: SVGPathElement) {
        if (variant === "solid") {
          d3.select(this).attr("fill", finalCountryFill);
        }
      });

    try {
      const sphereOutline = path({ type: "Sphere" });
      if (sphereOutline) {
        svg
          .append("path")
          .datum({ type: "Sphere" })
          .attr("d", sphereOutline)
          .attr("fill", "none")
          .attr("stroke", defaultSphereOutlineColor)
          .attr("stroke-width", finalSphereOutlineWidth)
          .attr("opacity", variant === "wireframe" ? 1.0 : 0.75);
      }
    } catch {
      // ignore sphere outline errors
    }
  }, [
    worldData,
    progress,
    rotation,
    isVisible,
    finalWidth,
    finalHeight,
    defaultStrokeColor,
    strokeWidth,
    defaultGraticuleColor,
    graticuleOpacity,
    defaultSphereOutlineColor,
    sphereOutlineWidth,
    showGraticule,
    defaultCountryFillColor,
    countryHoverColor,
    variant,
    scale,
    defaultBackgroundColor,
    useResponsive,
    dimensions.width,
  ]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <svg
        ref={svgRef}
        width={finalWidth}
        height={finalHeight}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        aria-label="Interactive 3D globe showing Oddlyyy global studio reach"
        className={
          useResponsive
            ? "h-full w-full opacity-0 transition-opacity duration-1000"
            : ""
        }
        style={{
          cursor: enableInteraction
            ? isDragging
              ? "grabbing"
              : "grab"
            : "default",
          opacity: useResponsive ? (dimensions.width > 0 ? 1 : 0) : 1,
        }}
      />
    </div>
  );
}

export const FormDots = React.forwardRef<
  React.ComponentRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(
  (
    { className, orientation = "horizontal", decorative = true, ...props },
    ref,
  ) => {
    const isHorizontal = orientation === "horizontal";
    return (
      <SeparatorPrimitive.Root
        ref={ref}
        decorative={decorative}
        orientation={orientation}
        className={cn(
          "shrink-0 flex items-center justify-center overflow-hidden",
          isHorizontal ? "w-full" : "h-full",
          className,
        )}
        {...props}
      >
        <div
          className={cn("relative", isHorizontal ? "w-full h-4" : "h-full w-4")}
        >
          <div
            className="absolute inset-0 bg-repeat text-[#480B20]/30"
            style={{
              backgroundImage:
                "radial-gradient(circle, currentColor 0.85px, transparent 0.85px)",
              backgroundSize: isHorizontal ? "6px 100%" : "100% 6px",
              maskImage: isHorizontal
                ? "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)"
                : "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          />
        </div>
      </SeparatorPrimitive.Root>
    );
  },
);
FormDots.displayName = "FormDots";

function OddlyyyContactFormCard() {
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
  const [isServiceMenuOpen, setIsServiceMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = !!useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<{
    slug: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    if (!isServiceMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsServiceMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsServiceMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isServiceMenuOpen]);

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [honeypot, setHoneypot] = useState("");
  const mountTimestamp = useRef<number>(Date.now());

  useEffect(() => {
    if (preselectedService) {
      const normalized = preselectedService.toLowerCase().trim();
      const mappedTitle = SERVICE_SLUG_MAP[normalized];
      if (mappedTitle) {
        setSelectedServices((prev) =>
          prev.includes(mappedTitle) ? prev : [...prev, mappedTitle],
        );
      } else {
        const match = SERVICE_OPTIONS.find((s) =>
          s.toLowerCase().includes(normalized.replace(/-/g, " ")),
        );
        if (match) {
          setSelectedServices((prev) =>
            prev.includes(match) ? prev : [...prev, match],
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
          p.title.toLowerCase() === normalized,
      );
      if (matched) {
        setSelectedProject({ slug: matched.slug, title: matched.title });
      }
    }
  }, [preselectedProject]);

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv],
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
        "Please provide a short description of your project (at least 10 characters).",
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
        setErrorMessage(
          result?.error ||
            "Unable to send your inquiry at this moment. Please email us directly at hello@oddlyyy.studio.",
        );
      }
    } catch {
      setIsSubmitting(false);
      setErrorMessage(
        "Network connection error. Please check your internet connection or email us directly at hello@oddlyyy.studio.",
      );
    }
  };

  if (submitted) {
    return (
      <div
        data-contact-success
        className="rounded-[26px] border border-[#480B20]/15 bg-[#480B20] p-8 text-center sm:p-14 shadow-[0_24px_70px_rgba(72,11,32,0.22)]"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF3DF] text-[#480B20]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[#FFF3DF] sm:text-5xl">
          Thanks, {formData.name.trim()}.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#FFF3DF]/85">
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
      className="rounded-[26px] border border-[#480B20]/15 bg-[#FFF3DF] p-6 sm:p-8 text-[#480B20] flex flex-col gap-5 shadow-[0_24px_70px_rgba(72,11,32,0.14)]"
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

      <div>
        <h3 className="font-display text-2xl uppercase tracking-[-0.015em] text-[#480B20] mb-0.5">
          Send a message
        </h3>
        <p className="text-sm text-[#480B20]/75">
          Fill out the brief below and our makers will reply within one business
          day.
        </p>
      </div>

      <FormDots />

      {selectedProject && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#480B20]/25 bg-[#FFC19D]/30 px-4 py-3">
          <p className="font-mono text-xs uppercase tracking-wider text-[#480B20] font-bold">
            Reference project: {selectedProject.title}
          </p>
          <button
            type="button"
            onClick={() => setSelectedProject(null)}
            aria-label="Remove project reference"
            className="text-[#480B20]/70 hover:text-[#480B20]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Service Selection Dropdown */}
      <div ref={dropdownRef} className="relative z-30 flex flex-col gap-2">
        <label
          id="contact-services-label"
          htmlFor="contact-services-trigger"
          className="text-sm font-semibold tracking-normal text-[#480B20]"
        >
          What are we building?
        </label>

        <div className="relative">
          <button
            ref={triggerRef}
            id="contact-services-trigger"
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isServiceMenuOpen}
            aria-labelledby="contact-services-label contact-services-trigger"
            onClick={() => setIsServiceMenuOpen((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" && !isServiceMenuOpen) {
                e.preventDefault();
                setIsServiceMenuOpen(true);
              }
            }}
            className={cn(
              "flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border bg-[#FFFDF9] px-4 py-2.5 text-left text-sm transition-all duration-200 outline-none",
              isServiceMenuOpen
                ? "border-[#D90832] ring-2 ring-[#FFC19D]/45"
                : "border-[#480B20]/20 hover:border-[#480B20]/35",
              "focus-visible:border-[#D90832] focus-visible:ring-2 focus-visible:ring-[#FFC19D]/45",
            )}
          >
            <span
              className={cn(
                "truncate",
                selectedServices.length === 0
                  ? "text-[#480B20]/45"
                  : "font-medium text-[#480B20]",
              )}
            >
              {selectedServices.length === 0
                ? "Select a service"
                : selectedServices.join(", ")}
            </span>

            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 text-[#480B20]/65 transition-transform duration-200 motion-reduce:transition-none",
                isServiceMenuOpen && "rotate-180 text-[#D90832]",
              )}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence>
            {isServiceMenuOpen && (
              <motion.div
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: -6, scale: 0.99 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: -4, scale: 0.99 }
                }
                transition={{
                  duration: prefersReduced ? 0 : 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-[#480B20]/18 bg-[#FFFDF9] shadow-[0_20px_48px_rgba(72,11,32,0.16)]"
              >
                <div
                  role="listbox"
                  aria-multiselectable="true"
                  aria-labelledby="contact-services-label"
                  className="max-h-72 overflow-y-auto p-1.5"
                >
                  {SERVICE_OPTIONS.map((srv, idx) => {
                    const isSelected = selectedServices.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        data-contact-service={srv}
                        onClick={() => toggleService(srv)}
                        onKeyDown={(e) => {
                          const options = Array.from(
                            e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
                              '[role="option"]',
                            ) || [],
                          );
                          if (e.key === "ArrowDown") {
                            e.preventDefault();
                            options[(idx + 1) % options.length]?.focus();
                          } else if (e.key === "ArrowUp") {
                            e.preventDefault();
                            options[
                              (idx - 1 + options.length) % options.length
                            ]?.focus();
                          }
                        }}
                        className={cn(
                          "flex min-h-[42px] w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors duration-150 outline-none",
                          isSelected
                            ? "bg-[#FFC19D]/25 font-medium text-[#480B20]"
                            : "text-[#480B20]/85 hover:bg-[#FFC19D]/15",
                          "focus-visible:bg-[#FFC19D]/25 focus-visible:ring-1 focus-visible:ring-[#D90832]/40",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                            isSelected
                              ? "border-[#D90832] bg-[#D90832] text-[#FFF3DF]"
                              : "border-[#480B20]/30 bg-white",
                          )}
                        >
                          {isSelected && <Check className="h-3 w-3 stroke-[2.5]" />}
                        </span>
                        <span className="truncate">{srv}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between border-t border-[#480B20]/10 bg-[#FFF3DF]/70 px-3 py-2">
                  <span className="text-xs text-[#480B20]/65">
                    {selectedServices.length === 0
                      ? "Select one or more services"
                      : `${selectedServices.length} selected`}
                  </span>
                  <div className="flex items-center gap-3">
                    {selectedServices.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedServices([])}
                        className="text-xs font-medium text-[#480B20]/70 hover:text-[#D90832] transition-colors"
                      >
                        Clear
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setIsServiceMenuOpen(false);
                        triggerRef.current?.focus();
                      }}
                      className="rounded-lg bg-[#480B20] px-3 py-1.5 text-xs font-semibold text-[#FFF3DF] hover:bg-[#D90832] transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-name"
            className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-[#480B20]/80"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="Alex Rivera"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-[#FFFDF9] border border-[#480B20]/20 rounded-xl px-4 py-2.5 text-sm text-[#480B20] placeholder:text-[#480B20]/40 outline-none focus:border-[#D90832] focus:ring-2 focus:ring-[#FFC19D]/45 transition-all duration-200"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="contact-company"
            className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-[#480B20]/80"
          >
            Company
          </label>
          <input
            id="contact-company"
            type="text"
            placeholder="Acme Labs"
            value={formData.company}
            onChange={(e) =>
              setFormData({ ...formData, company: e.target.value })
            }
            className="w-full bg-[#FFFDF9] border border-[#480B20]/20 rounded-xl px-4 py-2.5 text-sm text-[#480B20] placeholder:text-[#480B20]/40 outline-none focus:border-[#D90832] focus:ring-2 focus:ring-[#FFC19D]/45 transition-all duration-200"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-email"
          className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-[#480B20]/80"
        >
          Email Address *
        </label>
        <input
          id="contact-email"
          type="email"
          required
          placeholder="alex@company.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full bg-[#FFFDF9] border border-[#480B20]/20 rounded-xl px-4 py-2.5 text-sm text-[#480B20] placeholder:text-[#480B20]/40 outline-none focus:border-[#D90832] focus:ring-2 focus:ring-[#FFC19D]/45 transition-all duration-200"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-[#480B20]/80"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          placeholder="What are you building, what feels stuck, and what timeline are you aiming for?"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full bg-[#FFFDF9] border border-[#480B20]/20 rounded-xl px-4 py-3 text-sm text-[#480B20] placeholder:text-[#480B20]/40 outline-none focus:border-[#D90832] focus:ring-2 focus:ring-[#FFC19D]/45 resize-none transition-all duration-200"
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[#D90832]/35 bg-[#FFC19D]/30 px-4 py-3 text-sm text-[#480B20]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D90832]" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-4 pt-1">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-fit h-11 px-7 rounded-full font-mono uppercase tracking-[0.14em] font-bold text-xs bg-[#D90832] hover:bg-[#480B20] text-[#FFF3DF] shadow-[0_10px_28px_rgba(217,8,50,0.28)] transition-all duration-200 group"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Inquiry
              <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

export interface ContactWithGlobeProps {
  title?: string;
  subtitle?: string;
  description?: string;
  showHeader?: boolean;
  className?: string;
}

export default function ContactWithGlobe({
  title = "Start a conversation",
  subtitle = "Studio Desk",
  description = "Share your brief, timeline, or rough idea. Every message goes straight to the design and engineering leads building your work.",
  showHeader = true,
  className,
}: ContactWithGlobeProps) {
  return (
    <section
      className={cn(
        "relative w-full bg-[#FFF4E8] text-[#480B20] overflow-x-clip py-14 sm:py-20",
        className,
      )}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="flex flex-col items-center text-center gap-4 mb-14">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: smoothEase }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D90832]/10 border border-[#D90832]/30"
            >
              <Globe className="w-3.5 h-3.5 text-[#D90832]" />
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D90832] font-bold">
                {subtitle}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.12, ease: smoothEase }}
              className="font-display uppercase text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.02em] text-[#480B20]"
            >
              {title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.24, ease: smoothEase }}
              className="text-base text-[#480B20]/75 max-w-lg leading-relaxed"
            >
              {description}
            </motion.p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 max-w-6xl mx-auto items-start">
          {/* Left Column: Direct Studio Channels + Interactive Globe */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: smoothEase }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-3xl uppercase tracking-[-0.015em] text-[#480B20]">
                Direct to the{" "}
                <span className="font-serif italic lowercase font-semibold text-[#D90832]">
                  makers.
                </span>
              </h3>
              <p className="text-sm text-[#480B20]/75 leading-relaxed max-w-sm">
                Reach out via any channel below. We review every inquiry
                personally and respond with clear next steps.
              </p>
            </div>

            <div className="flex flex-col gap-3.5">
              {STUDIO_CHANNELS.map(({ icon: Icon, label, href }, i) => {
                const content = (
                  <>
                    <div className="w-9 h-9 rounded-xl bg-[#FFF3DF] border border-[#480B20]/15 group-hover:border-[#D90832]/45 group-hover:bg-[#FFC19D]/30 flex items-center justify-center shrink-0 transition-all duration-200">
                      <Icon className="w-4 h-4 text-[#480B20]/75 group-hover:text-[#D90832] transition-colors duration-200" />
                    </div>
                    <span className="leading-snug">{label}</span>
                  </>
                );

                return href ? (
                  <motion.a
                    key={label}
                    href={href}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25 + i * 0.08,
                      ease: smoothEase,
                    }}
                    className="group flex items-center gap-3 w-fit text-sm font-medium text-[#480B20]/85 hover:text-[#D90832] transition-colors duration-200"
                  >
                    {content}
                  </motion.a>
                ) : (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25 + i * 0.08,
                      ease: smoothEase,
                    }}
                    className="group flex items-center gap-3 w-fit text-sm text-[#480B20]/80"
                  >
                    {content}
                  </motion.div>
                );
              })}
            </div>

            <div className="relative overflow-hidden h-60 sm:h-64">
              <GlobeWireframe
                className="w-full aspect-square max-w-full absolute top-2 left-0"
                variant="wireframesolid"
                strokeColor="#480B20"
                sphereOutlineColor="#480B20"
                graticuleColor="#D90832"
                autoRotate
                autoRotateSpeed={0.45}
                strokeWidth={0.65}
                graticuleOpacity={0.14}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#FFF4E8] via-[#FFF4E8]/70 to-transparent" />
            </div>
          </motion.div>

          {/* Right Column: Oddlyyy Inquiry Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.25, ease: smoothEase }}
            className="lg:col-span-7"
          >
            <Suspense
              fallback={
                <div className="h-[520px] rounded-[26px] border border-[#480B20]/15 bg-[#FFF3DF] animate-pulse" />
              }
            >
              <OddlyyyContactFormCard />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

