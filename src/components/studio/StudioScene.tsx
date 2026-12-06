"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "@/components/motion";
import { DEPARTMENTS, studioConfig } from "./studioConfig";
import { StudioLighting } from "./StudioLighting";
import { MiniatureStudioModel } from "./MiniatureStudioModel";
import type { StudioRotationState } from "./useStudioRotation";

export interface StudioSceneProps {
  rotation: StudioRotationState;
  prefersReduced: boolean;
  onHotspotHover: (label: string | null) => void;
  hotspotLabel: string | null;
}

const StaticStudioFallback: React.FC = () => (
  <div className="flex h-full w-full items-center justify-center">
    <div className="flex h-56 w-56 flex-col items-center justify-center rounded-full border-2 border-[#D90832]/35 bg-[#FFF3DF] shadow-[0_24px_60px_rgba(72, 11, 32,0.12)]">
      <span className="font-display text-3xl uppercase tracking-tight text-[#480B20]">
        ODDLYYY
      </span>
      <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D90832]">
        Creative Studio Model
      </span>
    </div>
  </div>
);

interface CameraParallaxRigProps {
  pointerNormRef: React.MutableRefObject<{ x: number; y: number }>;
  isDraggingRef: React.MutableRefObject<boolean>;
  prefersReduced: boolean;
}

const CameraParallaxRig: React.FC<CameraParallaxRigProps> = ({
  pointerNormRef,
  isDraggingRef,
  prefersReduced,
}) => {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(...studioConfig.cameraPosition));
  const lookTarget = useRef(new THREE.Vector3(0, 0.38, 0));

  useFrame((_, delta) => {
    const base = studioConfig.cameraPosition;
    if (prefersReduced) {
      camera.position.set(base[0], base[1], base[2]);
      camera.lookAt(lookTarget.current);
      return;
    }

    const strength = isDraggingRef.current ? 0 : studioConfig.parallaxStrength;
    const offsetX = THREE.MathUtils.clamp(
      pointerNormRef.current.x * strength * 7.5,
      -0.65,
      0.65
    );
    const offsetY = THREE.MathUtils.clamp(
      pointerNormRef.current.y * strength * 4.0,
      -0.35,
      0.35
    );

    targetPos.current.set(base[0] + offsetX, base[1] + offsetY, base[2]);
    const lerpFactor = 1 - Math.pow(1 - 0.08, Math.min(delta, 0.05) * 60);
    camera.position.lerp(targetPos.current, lerpFactor);
    camera.lookAt(lookTarget.current);
  });

  return null;
};

export const StudioScene: React.FC<StudioSceneProps> = ({
  rotation,
  prefersReduced,
  onHotspotHover,
  hotspotLabel,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pointerNormRef = useRef({ x: 0, y: 0 });
  const entranceProgressRef = useRef(prefersReduced ? 1 : 0);
  const hasEnteredRef = useRef(false);

  const [isInView, setIsInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Pause rendering outside viewport & trigger entrance on first entry
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting && !hasEnteredRef.current) {
          hasEnteredRef.current = true;
          if (prefersReduced) {
            entranceProgressRef.current = 1;
          } else {
            gsap.to(entranceProgressRef, {
              current: 1,
              duration: 1.15,
              delay: 0.15,
              ease: "power3.out",
            });
          }
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefersReduced]);

  const handleContainerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    rotation.handlers.onPointerMove(e);
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerNormRef.current = { x: nx, y: ny };
  };

  const handleContainerPointerLeave = () => {
    pointerNormRef.current = { x: 0, y: 0 };
    onHotspotHover(null);
  };

  return (
    <div
      ref={wrapperRef}
      {...rotation.handlers}
      onPointerMove={handleContainerPointerMove}
      onPointerLeave={handleContainerPointerLeave}
      aria-label="Interactive 3D miniature Oddlyyy creative studio. Drag horizontally to rotate."
      className={`relative h-[360px] w-full select-none sm:h-[430px] lg:h-[500px] touch-pan-y ${
        rotation.isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {webglFailed ? (
        <StaticStudioFallback />
      ) : (
        <Canvas
          dpr={[1, isMobile ? 1.35 : studioConfig.maxPixelRatio]}
          shadows={!isMobile}
          frameloop={isInView ? "always" : "demand"}
          camera={{
            position: studioConfig.cameraPosition,
            fov: 35,
            near: 0.1,
            far: 45,
          }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", () =>
              setWebglFailed(true)
            );
          }}
          className="h-full w-full"
        >
          <Suspense fallback={null}>
            <CameraParallaxRig
              pointerNormRef={pointerNormRef}
              isDraggingRef={rotation.isDraggingRef}
              prefersReduced={prefersReduced}
            />
            <StudioLighting isMobile={isMobile} />
            <MiniatureStudioModel
              activeDepartment={DEPARTMENTS[rotation.activeDepartment]?.modelIndex ?? 0}
              stepFrame={rotation.stepFrame}
              prefersReduced={prefersReduced}
              isMobile={isMobile}
              entranceProgressRef={entranceProgressRef}
              onHotspotHover={onHotspotHover}
            />
          </Suspense>
        </Canvas>
      )}

      {/* Minimal contextual hotspot label */}
      {hotspotLabel && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 rounded-full border border-[#480B20]/18 bg-[#FFF3DF]/95 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#480B20] shadow-sm backdrop-blur-sm"
        >
          {hotspotLabel}
        </div>
      )}
    </div>
  );
};

