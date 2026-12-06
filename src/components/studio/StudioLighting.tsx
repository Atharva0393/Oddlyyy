"use client";

import React from "react";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";

export interface StudioLightingProps {
  isMobile: boolean;
}

export const StudioLighting: React.FC<StudioLightingProps> = ({ isMobile }) => {
  return (
    <>
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.1}
          color="#FFF3DF"
          position={[5, 6, 5]}
          scale={[8, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.3}
          color="#FFC19D"
          position={[-6, 3, 2]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.75}
          color="#D8C8B5"
          position={[0, -4, 4]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      {/* Soft warm architectural illumination */}
      <ambientLight intensity={0.72} color="#FFF3DF" />

      {/* Warm directional key light */}
      <directionalLight
        position={[5.5, 8.5, 6.5]}
        intensity={1.45}
        color="#FFF3DF"
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0004}
      />

      {/* Subtle cool-neutral fill light */}
      <directionalLight
        position={[-5, 3.5, -4]}
        intensity={0.55}
        color="#FFC19D"
      />

      {/* Active foreground department warm accent spotlight */}
      <spotLight
        position={[0.6, 5.2, 4.4]}
        angle={0.48}
        penumbra={0.85}
        intensity={1.35}
        color="#FFF3DF"
        distance={14}
      />

      {/* Realistic ambient contact shadow beneath the rotating pedestal */}
      <ContactShadows
        position={[0, -0.44, 0]}
        opacity={isMobile ? 0.22 : 0.3}
        scale={9.2}
        blur={2.2}
        far={3.5}
        resolution={isMobile ? 256 : 512}
        color="#480B20"
      />
    </>
  );
};

