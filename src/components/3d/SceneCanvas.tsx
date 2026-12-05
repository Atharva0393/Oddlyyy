"use client";

import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { cn } from "@/lib/utils";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export interface SceneCanvasProps {
  children: React.ReactNode;
  className?: string;
  fallback?: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  children,
  className,
  fallback = null,
  cameraPosition = [0, 0, 5.4],
  fov = 40,
}) => {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (gl && "getExtension" in gl) {
        (gl as WebGLRenderingContext)
          .getExtension("WEBGL_lose_context")
          ?.loseContext();
      }
      setCanRenderWebGL(!!gl);
    } catch {
      setCanRenderWebGL(false);
    }
  }, []);

  // Pause R3F render loop when the 3D hero is scrolled out of view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [canRenderWebGL]);

  if (!canRenderWebGL) {
    return <div className={cn("relative", className)}>{fallback}</div>;
  }

  return (
    <WebGLErrorBoundary
      fallback={<div className={cn("relative", className)}>{fallback}</div>}
    >
      <div ref={containerRef} className={cn("relative", className)}>
        <Canvas
          dpr={[1, 1.75]}
          frameloop={isVisible ? "always" : "never"}
          camera={{ position: cameraPosition, fov, near: 0.1, far: 100 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMappingExposure: 1.08,
          }}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
