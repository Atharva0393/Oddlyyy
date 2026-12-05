"use client";

import React, { useEffect, useState } from "react";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { SceneCanvas } from "./SceneCanvas";
import { CameraRig } from "./CameraRig";
import { HeroObject } from "./HeroObject";

export interface HeroWorldProps {
  scrollProgressRef: React.MutableRefObject<number>;
  className?: string;
}

const StaticHeroFallback: React.FC = () => (
  <div
    data-hero-fallback
    className="w-full h-full flex items-center justify-center"
  >
    <div className="w-28 h-28 md:w-44 md:h-44 rounded-full bg-[#FAF8F3] border-2 border-[#116AF8] shadow-[0_24px_60px_rgba(2,13,51,0.14)] flex items-center justify-center">
      <div className="w-14 h-14 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-[#F3EFE6] to-[#EAE4D8] border-2 border-[#020D33] -rotate-12 shadow-[6px_6px_0px_#020D33] flex items-center justify-center text-2xl md:text-3xl font-bold text-[#020D33]">
        ✳
      </div>
    </div>
  </div>
);

export const HeroWorld: React.FC<HeroWorldProps> = ({
  scrollProgressRef,
  className,
}) => {
  const prefersReduced = !!useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <SceneCanvas
      className={className}
      fallback={<StaticHeroFallback />}
      cameraPosition={[0, 0, 5.4]}
      fov={40}
    >
      {/* Self-contained procedural studio environment for crisp metallic/clearcoat reflections */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FAF8F3"
          position={[4, 4, 4]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#F3EFE6"
          position={[-5, 2, 2]}
          scale={[5, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.0}
          color="#116AF8"
          position={[0, -4, 3]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      {/* 3-point studio lighting */}
      <ambientLight intensity={0.65} color="#FAF8F3" />
      <directionalLight position={[4, 5, 6]} intensity={1.7} color="#FAF8F3" />
      <directionalLight
        position={[-5, -2, 3]}
        intensity={0.9}
        color="#EAE4D8"
      />
      <pointLight position={[0, -3.5, 2.5]} intensity={0.9} color="#20BCED" />

      <CameraRig
        scrollProgressRef={scrollProgressRef}
        prefersReduced={prefersReduced}
        isMobile={isMobile}
      />
      <HeroObject
        scrollProgressRef={scrollProgressRef}
        prefersReduced={prefersReduced}
        isMobile={isMobile}
      />

      {!isMobile && (
        <ContactShadows
          position={[0, -2.15, 0]}
          opacity={0.25}
          scale={7.5}
          blur={2.4}
          far={4.2}
          color="#020D33"
        />
      )}
    </SceneCanvas>
  );
};
