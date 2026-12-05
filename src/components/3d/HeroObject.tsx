"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export interface HeroObjectProps {
  scrollProgressRef: React.MutableRefObject<number>;
  prefersReduced: boolean;
  isMobile: boolean;
}

/**
 * Art-directed Oddlyyy 3D studio sculpture:
 * - Brushed warm-gold chamfered monolith with inner charcoal wireframe & warm ember core
 * - Frosted glass-ceramic orbital ring catching studio highlights
 * - Three lacquered studio satellites (mint, lavender, blush)
 * - Smooth damped spin impulse on click + pointer hover scale
 */
export const HeroObject: React.FC<HeroObjectProps> = ({
  scrollProgressRef,
  prefersReduced,
  isMobile,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const entranceRef = useRef(0);
  const spinAngleRef = useRef(0);
  const spinVelocityRef = useRef(0);

  useFrame((state, delta) => {
    if (!rootRef.current) return;

    const clampedDelta = Math.min(delta, 0.05);

    // Smooth initial scale-in from 0.58 -> 1
    entranceRef.current = THREE.MathUtils.lerp(
      entranceRef.current,
      1,
      Math.min(1, clampedDelta * 4.2)
    );
    const targetScale =
      (isMobile ? 0.84 : 1) *
      (hovered ? 1.065 : 1) *
      (0.58 + 0.42 * entranceRef.current);
    const nextScale = THREE.MathUtils.lerp(
      rootRef.current.scale.x,
      targetScale,
      Math.min(1, clampedDelta * 8)
    );
    rootRef.current.scale.setScalar(nextScale);

    if (prefersReduced) return;

    // Damped click-spin impulse
    spinAngleRef.current += spinVelocityRef.current * clampedDelta;
    spinVelocityRef.current = THREE.MathUtils.lerp(
      spinVelocityRef.current,
      0,
      Math.min(1, clampedDelta * 4.5)
    );

    const t = state.clock.getElapsedTime();
    const scroll = scrollProgressRef.current;

    rootRef.current.rotation.y =
      t * 0.28 + scroll * Math.PI * 0.9 + spinAngleRef.current;
    rootRef.current.rotation.x = Math.sin(t * 0.48) * 0.14 + scroll * 0.38;

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.34;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.52) * 0.16;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -t * 0.55;
      innerCoreRef.current.rotation.z = t * 0.22;
    }
  });

  return (
    <group
      ref={rootRef}
      onPointerOver={() => {
        setHovered(true);
        if (typeof document !== "undefined") {
          document.body.style.cursor = "pointer";
        }
      }}
      onPointerOut={() => {
        setHovered(false);
        if (typeof document !== "undefined") {
          document.body.style.cursor = "";
        }
      }}
      onClick={() => {
        spinVelocityRef.current += 9.5;
      }}
    >
      {/* 1. Central Pale-Blue Studio Monolith */}
      <Float
        speed={prefersReduced ? 0 : 1.8}
        rotationIntensity={prefersReduced ? 0 : 0.3}
        floatIntensity={prefersReduced ? 0 : 0.4}
      >
        <RoundedBox
          args={[1.42, 1.42, 1.42]}
          radius={0.24}
          smoothness={isMobile ? 3 : 6}
        >
          <meshPhysicalMaterial
            color="#FFF6EC"
            roughness={0.14}
            metalness={0.35}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={0.95}
          />
        </RoundedBox>

        {/* Inner Dark Burgundy Precision Frame */}
        <mesh ref={innerCoreRef} rotation={[0.4, 0.4, 0]}>
          <octahedronGeometry args={[1.24, 0]} />
          <meshPhysicalMaterial
            color="#771D14"
            roughness={0.22}
            metalness={0.75}
            wireframe
          />
        </mesh>

        {/* Signature Red Core Accent */}
        <mesh>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial
            color="#D53F2D"
            emissive="#D53F2D"
            emissiveIntensity={0.45}
            roughness={0.28}
          />
        </mesh>
      </Float>

      {/* 2. Frosted Light Beige Orbital Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry
          args={[1.72, 0.095, isMobile ? 16 : 28, isMobile ? 48 : 96]}
        />
        <meshPhysicalMaterial
          color="#F7D7B0"
          roughness={0.12}
          metalness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.06}
          iridescence={0.25}
        />
      </mesh>

      {/* 3. Dimensional Soft Peach Satellite */}
      <Float
        speed={prefersReduced ? 0 : 2.3}
        floatIntensity={prefersReduced ? 0 : 0.55}
      >
        <mesh position={[-1.9, 0.95, 0.45]}>
          <icosahedronGeometry args={[0.31, 0]} />
          <meshPhysicalMaterial
            color="#F4B99D"
            roughness={0.14}
            metalness={0.22}
            clearcoat={1}
            iridescence={0.3}
          />
        </mesh>
      </Float>

      {/* 4. Dimensional Muted Coral Pearl */}
      <Float
        speed={prefersReduced ? 0 : 2.0}
        floatIntensity={prefersReduced ? 0 : 0.5}
      >
        <mesh position={[1.95, -0.82, -0.25]}>
          <sphereGeometry
            args={[0.25, isMobile ? 16 : 32, isMobile ? 16 : 32]}
          />
          <meshPhysicalMaterial
            color="#E76A5C"
            roughness={0.14}
            metalness={0.25}
            clearcoat={1}
            iridescence={0.35}
          />
        </mesh>
      </Float>

      {/* 5. Signature Red Accent Capsule */}
      <Float
        speed={prefersReduced ? 0 : 2.5}
        floatIntensity={prefersReduced ? 0 : 0.42}
      >
        <mesh position={[1.38, 1.18, -0.58]} rotation={[0.6, 0.4, 0.8]}>
          <capsuleGeometry args={[0.14, 0.34, 8, 16]} />
          <meshPhysicalMaterial
            color="#D53F2D"
            roughness={0.16}
            metalness={0.22}
            clearcoat={1}
          />
        </mesh>
      </Float>
    </group>
  );
};
