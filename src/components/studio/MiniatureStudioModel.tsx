"use client";

import React, { useRef, useState } from "react";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { studioConfig } from "./studioConfig";

export interface MiniatureStudioModelProps {
  activeDepartment: number;
  stepFrame: (delta: number) => number;
  prefersReduced: boolean;
  isMobile: boolean;
  entranceProgressRef: React.MutableRefObject<number>;
  onHotspotHover: (label: string | null) => void;
}

interface HotspotProps {
  label: string;
  onHover: (label: string | null) => void;
  children: React.ReactNode;
  position?: [number, number, number];
  rotation?: [number, number, number];
  onActivate?: () => void;
}

const HotspotGroup: React.FC<HotspotProps> = ({
  label,
  onHover,
  children,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  onActivate,
}) => {
  const [hovered, setHovered] = useState(false);

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    onHover(label);
    document.body.style.cursor = "pointer";
  };

  const handleOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(false);
    onHover(null);
    document.body.style.cursor = "";
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onActivate?.();
  };

  return (
    <group
      position={position}
      rotation={rotation}
      scale={hovered ? 1.04 : 1}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      {children}
    </group>
  );
};

interface MiniatureFigureProps {
  position: [number, number, number];
  rotationY?: number;
  seated?: boolean;
  accentShirt?: boolean;
  label: string;
  onHover: (label: string | null) => void;
  prefersReduced: boolean;
}

/**
 * Proportioned architectural model figure (neutral matte tones + subtle cherry-red accent).
 */
const MiniatureFigure: React.FC<MiniatureFigureProps> = ({
  position,
  rotationY = 0,
  seated = false,
  accentShirt = false,
  label,
  onHover,
  prefersReduced,
}) => {
  const headRef = useRef<THREE.Mesh>(null);
  const armRef = useRef<THREE.Mesh>(null);
  const nodTimerRef = useRef(0);

  useFrame(({ clock }, delta) => {
    if (prefersReduced) return;
    const t = clock.getElapsedTime();
    if (nodTimerRef.current > 0) {
      nodTimerRef.current = Math.max(0, nodTimerRef.current - delta * 2.2);
    }
    if (headRef.current) {
      const nod = Math.sin(nodTimerRef.current * Math.PI * 2) * 0.16;
      headRef.current.rotation.x = Math.sin(t * 1.4 + position[0]) * 0.05 + nod;
      headRef.current.rotation.y = Math.sin(t * 0.8 + position[2]) * 0.08;
    }
    if (armRef.current) {
      armRef.current.rotation.x =
        (seated ? -0.65 : -0.25) + Math.sin(t * 2.6 + position[0]) * 0.08;
    }
  });

  const baseY = seated ? 0.22 : 0;

  return (
    <HotspotGroup
      label={label}
      onHover={onHover}
      position={position}
      rotation={[0, rotationY, 0]}
      onActivate={() => {
        nodTimerRef.current = 1;
      }}
    >
      {/* Legs / Base */}
      {!seated ? (
        <>
          <mesh position={[-0.06, 0.2, 0]} castShadow>
            <cylinderGeometry args={[0.042, 0.036, 0.4, 12]} />
            <meshStandardMaterial color="#480B20" roughness={0.75} />
          </mesh>
          <mesh position={[0.06, 0.2, 0]} castShadow>
            <cylinderGeometry args={[0.042, 0.036, 0.4, 12]} />
            <meshStandardMaterial color="#480B20" roughness={0.75} />
          </mesh>
        </>
      ) : (
        <mesh position={[0, 0.26, 0.08]} castShadow>
          <boxGeometry args={[0.18, 0.08, 0.22]} />
          <meshStandardMaterial color="#480B20" roughness={0.75} />
        </mesh>
      )}

      {/* Torso */}
      <mesh position={[0, baseY + 0.44, 0]} castShadow>
        <capsuleGeometry args={[0.095, 0.2, 6, 14]} />
        <meshStandardMaterial
          color={accentShirt ? studioConfig.accentColor : "#D8C8B5"}
          roughness={0.65}
        />
      </mesh>

      {/* Collar / Scarf accent */}
      <mesh position={[0, baseY + 0.59, 0]}>
        <torusGeometry args={[0.075, 0.018, 8, 16]} />
        <meshStandardMaterial
          color={accentShirt ? "#FFF3DF" : studioConfig.accentColor}
          roughness={0.5}
        />
      </mesh>

      {/* Working Arm */}
      <mesh ref={armRef} position={[0.12, baseY + 0.48, 0.05]} rotation={[-0.5, 0, -0.15]} castShadow>
        <capsuleGeometry args={[0.028, 0.16, 4, 10]} />
        <meshStandardMaterial
          color={accentShirt ? studioConfig.accentColor : "#D8C8B5"}
          roughness={0.65}
        />
      </mesh>

      {/* Architectural Head */}
      <mesh ref={headRef} position={[0, baseY + 0.7, 0]} castShadow>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshStandardMaterial color="#FFF3DF" roughness={0.55} />
      </mesh>
    </HotspotGroup>
  );
};

export const MiniatureStudioModel: React.FC<MiniatureStudioModelProps> = ({
  activeDepartment,
  stepFrame,
  prefersReduced,
  isMobile,
  entranceProgressRef,
  onHotspotHover,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const swatchesRef = useRef<THREE.Group>(null);
  const devScreenBar1Ref = useRef<THREE.Mesh>(null);
  const devScreenBar2Ref = useRef<THREE.Mesh>(null);
  const robotArmRef = useRef<THREE.Group>(null);
  const dataPulseRef = useRef<THREE.Mesh>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const phoneProtoRef = useRef<THREE.Group>(null);
  const tabletUiRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, delta) => {
    const rotY = stepFrame(delta);
    const entrance = entranceProgressRef.current;
    const t = clock.getElapsedTime();

    if (rootRef.current) {
      // Smooth entrance rise & scale (0.85 -> 1.0) + 38 deg initial sweep
      const scale =
        studioConfig.initialScale + (1 - studioConfig.initialScale) * entrance;
      const riseY = (1 - entrance) * -0.45;
      const sweep = (1 - entrance) * -0.66;
      rootRef.current.scale.setScalar(scale);
      rootRef.current.position.y = riseY;
      rootRef.current.rotation.y = rotY + sweep;
    }

    if (prefersReduced) return;

    // Dept 01 (Branding): colour swatches subtly rearrange
    if (swatchesRef.current) {
      const intensity = activeDepartment === 0 ? 1 : 0.35;
      swatchesRef.current.children.forEach((child, idx) => {
        child.position.y =
          0.58 + Math.sin(t * 1.4 + idx * 1.3) * 0.028 * intensity;
      });
    }

    // Dept 02 (Web Dev): assembling UI bars on dual monitors
    if (devScreenBar1Ref.current && devScreenBar2Ref.current) {
      const intensity = activeDepartment === 1 ? 1 : 0.4;
      const s1 = 0.65 + (Math.sin(t * 1.8) * 0.5 + 0.5) * 0.35 * intensity;
      const s2 = 0.55 + (Math.cos(t * 1.5) * 0.5 + 0.5) * 0.45 * intensity;
      devScreenBar1Ref.current.scale.x = s1;
      devScreenBar2Ref.current.scale.x = s2;
    }

    // Dept 03 (AI & Automation): robotic arm & sequential node pulse
    if (robotArmRef.current) {
      const speed = activeDepartment === 2 ? 1.15 : 0.45;
      robotArmRef.current.rotation.y = Math.sin(t * speed) * 0.45;
      robotArmRef.current.rotation.z = Math.cos(t * speed * 0.8) * 0.14;
    }
    if (dataPulseRef.current) {
      const loop = (t * (activeDepartment === 2 ? 0.65 : 0.3)) % 1;
      dataPulseRef.current.position.x = -0.45 + loop * 0.9;
      dataPulseRef.current.position.y = 0.66 + Math.sin(loop * Math.PI) * 0.18;
    }
    nodeRefs.current.forEach((node, idx) => {
      if (!node) return;
      const mat = node.material as THREE.MeshStandardMaterial;
      const pulse = Math.sin(t * 2.5 - idx * 1.1) * 0.5 + 0.5;
      mat.emissiveIntensity =
        (activeDepartment === 2 ? 0.9 : 0.35) * pulse + 0.15;
    });

    // Dept 04 (Digital Products): rotating smartphone prototype & UI card
    if (phoneProtoRef.current) {
      const rate = activeDepartment === 3 ? 0.85 : 0.3;
      phoneProtoRef.current.rotation.y = Math.sin(t * rate) * 0.55;
      phoneProtoRef.current.position.y =
        0.74 + Math.sin(t * 1.6) * 0.025;
    }
    if (tabletUiRef.current) {
      tabletUiRef.current.position.y =
        0.65 + Math.sin(t * 1.7 + 0.8) * 0.018;
    }
  });

  const segments = isMobile ? 36 : 64;

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      {/* =========================================================
          1. CIRCULAR ARCHITECTURAL PEDESTAL
         ========================================================= */}
      {/* Base Warm Ivory Disc */}
      <mesh position={[0, -0.22, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.15, 3.24, 0.24, segments]} />
        <meshPhysicalMaterial
          color={studioConfig.ivoryColor}
          roughness={0.35}
          metalness={0.05}
          clearcoat={0.25}
        />
      </mesh>

      {/* Thin Signature Cherry-Red Lower Perimeter Accent */}
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[3.26, 3.28, 0.055, segments]} />
        <meshStandardMaterial
          color={studioConfig.accentColor}
          roughness={0.38}
          metalness={0.1}
        />
      </mesh>

      {/* Architectural Sand Inner Studio Floor */}
      <mesh position={[0, -0.09, 0]} receiveShadow>
        <cylinderGeometry args={[2.98, 2.98, 0.04, segments]} />
        <meshStandardMaterial
          color={studioConfig.sandColor}
          roughness={0.78}
          metalness={0.02}
        />
      </mesh>

      {/* =========================================================
          2. OPEN-TOP CUTAWAY WALLS & FROSTED GLASS PARTITIONS
         ========================================================= */}
      {/* Central Architectural Hub Column */}
      <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.32, 1.48, 24]} />
        <meshStandardMaterial color={studioConfig.ivoryColor} roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.04, 24]} />
        <meshStandardMaterial color={studioConfig.accentColor} roughness={0.4} />
      </mesh>

      {/* 4 Diagonal Frosted Glass & Matte Ivory Cutaway Partitions */}
      {[Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4].map(
        (angle, idx) => (
          <group key={idx} rotation={[0, angle, 0]}>
            {/* Low Matte Ivory Wall */}
            <mesh position={[0, 0.32, 1.42]} castShadow receiveShadow>
              <boxGeometry args={[0.07, 0.78, 2.2]} />
              <meshStandardMaterial
                color={studioConfig.ivoryColor}
                roughness={0.55}
              />
            </mesh>
            {/* Frosted Glass Upper Partition */}
            <mesh position={[0, 0.9, 1.25]}>
              <boxGeometry args={[0.035, 0.42, 1.65]} />
              <meshPhysicalMaterial
                color="#FFF3DF"
                roughness={0.22}
                metalness={0.05}
                transparent
                opacity={0.48}
                clearcoat={0.6}
              />
            </mesh>
            {/* Brushed Metal Top Cap */}
            <mesh position={[0, 1.12, 1.25]}>
              <boxGeometry args={[0.05, 0.025, 1.68]} />
              <meshStandardMaterial
                color={studioConfig.metalColor}
                roughness={0.3}
                metalness={0.75}
              />
            </mesh>
          </group>
        )
      )}

      {/* =========================================================
          DEPARTMENT 01 — BRANDING & CREATIVE (0 deg, +Z)
         ========================================================= */}
      <group rotation={[0, 0, 0]}>
        {/* Natural Oak Designer Desk */}
        <mesh position={[0, 0.48, 1.58]} castShadow receiveShadow>
          <boxGeometry args={[1.42, 0.06, 0.72]} />
          <meshStandardMaterial color={studioConfig.woodColor} roughness={0.62} />
        </mesh>
        {/* Desk Legs */}
        {[
          [-0.64, 0.22, 1.28],
          [0.64, 0.22, 1.28],
          [-0.64, 0.22, 1.88],
          [0.64, 0.22, 1.88],
        ].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]} castShadow>
            <cylinderGeometry args={[0.024, 0.024, 0.48, 8]} />
            <meshStandardMaterial color={studioConfig.metalColor} metalness={0.7} roughness={0.3} />
          </mesh>
        ))}

        {/* Cherry-Red Designer Chair */}
        <group position={[0.18, 0, 2.22]}>
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.03, 0.16, 0.36, 12]} />
            <meshStandardMaterial color={studioConfig.metalColor} metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.43, 0]} castShadow>
            <boxGeometry args={[0.34, 0.06, 0.34]} />
            <meshStandardMaterial color={studioConfig.accentColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.62, 0.14]} castShadow>
            <boxGeometry args={[0.32, 0.34, 0.05]} />
            <meshStandardMaterial color={studioConfig.accentColor} roughness={0.5} />
          </mesh>
        </group>

        {/* Large Visual Identity Display (Hotspot) */}
        <HotspotGroup
          label="Brand Identity Display"
          onHover={onHotspotHover}
          position={[-0.18, 0.82, 1.44]}
        >
          <mesh castShadow>
            <boxGeometry args={[0.72, 0.46, 0.04]} />
            <meshStandardMaterial color="#480B20" roughness={0.35} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.024]}>
            <planeGeometry args={[0.64, 0.38]} />
            <meshStandardMaterial
              color="#FFF3DF"
              emissive="#FFF3DF"
              emissiveIntensity={activeDepartment === 0 ? 0.35 : 0.15}
            />
          </mesh>
          {/* Cherry-red brand mark on screen */}
          <mesh position={[-0.14, 0.04, 0.028]}>
            <circleGeometry args={[0.09, 20]} />
            <meshStandardMaterial
              color={studioConfig.accentColor}
              emissive={studioConfig.accentColor}
              emissiveIntensity={0.35}
            />
          </mesh>
          <mesh position={[0.12, -0.02, 0.028]}>
            <planeGeometry args={[0.24, 0.16]} />
            <meshStandardMaterial color={studioConfig.sandColor} />
          </mesh>
        </HotspotGroup>

        {/* Animated Rearranging Colour Swatches */}
        <group ref={swatchesRef} position={[0.42, 0, 1.62]}>
          {[studioConfig.accentColor, "#FFC19D", "#480B20"].map((col, idx) => (
            <mesh key={idx} position={[(idx - 1) * 0.12, 0.58, 0]} castShadow>
              <boxGeometry args={[0.09, 0.12, 0.02]} />
              <meshStandardMaterial color={col} roughness={0.45} />
            </mesh>
          ))}
        </group>

        {/* Warm Desk Lamp */}
        <group position={[-0.58, 0.52, 1.56]}>
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.015, 0.02, 0.32, 8]} />
            <meshStandardMaterial color={studioConfig.metalColor} metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0.06, 0.32, 0]} rotation={[0, 0, -0.4]}>
            <coneGeometry args={[0.09, 0.12, 14]} />
            <meshStandardMaterial
              color={studioConfig.accentColor}
              emissive="#FFF3DF"
              emissiveIntensity={0.25}
            />
          </mesh>
        </group>

        {/* Miniature Creative Designer */}
        <MiniatureFigure
          position={[0.18, 0, 2.15]}
          rotationY={Math.PI}
          seated
          label="Creative Director"
          onHover={onHotspotHover}
          prefersReduced={prefersReduced}
        />
      </group>

      {/* =========================================================
          DEPARTMENT 02 — WEB DEVELOPMENT (90 deg, +X)
         ========================================================= */}
      <group rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 0.48, 1.58]} castShadow receiveShadow>
          <boxGeometry args={[1.46, 0.06, 0.72]} />
          <meshStandardMaterial color={studioConfig.woodColor} roughness={0.62} />
        </mesh>

        {/* Cherry-Red Ergonomic Chair */}
        <group position={[0, 0, 2.2]}>
          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.03, 0.16, 0.36, 12]} />
            <meshStandardMaterial color={studioConfig.metalColor} metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.43, 0]} castShadow>
            <boxGeometry args={[0.34, 0.06, 0.34]} />
            <meshStandardMaterial color={studioConfig.accentColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.64, 0.14]} castShadow>
            <boxGeometry args={[0.32, 0.38, 0.05]} />
            <meshStandardMaterial color={studioConfig.accentColor} roughness={0.5} />
          </mesh>
        </group>

        {/* Dual-Monitor Setup (Hotspot) */}
        <HotspotGroup
          label="Web Engineering Dual-Display"
          onHover={onHotspotHover}
          position={[0, 0.8, 1.42]}
        >
          {/* Left Monitor (Website Interface Preview) */}
          <group position={[-0.36, 0, 0.04]} rotation={[0, 0.18, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.6, 0.4, 0.035]} />
              <meshStandardMaterial color="#480B20" roughness={0.35} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <planeGeometry args={[0.54, 0.34]} />
              <meshStandardMaterial
                color="#FFF3DF"
                emissive="#FFF3DF"
                emissiveIntensity={activeDepartment === 1 ? 0.35 : 0.12}
              />
            </mesh>
            <mesh ref={devScreenBar1Ref} position={[-0.08, 0.06, 0.025]}>
              <planeGeometry args={[0.3, 0.08]} />
              <meshStandardMaterial color={studioConfig.accentColor} />
            </mesh>
            <mesh ref={devScreenBar2Ref} position={[-0.04, -0.06, 0.025]}>
              <planeGeometry args={[0.36, 0.07]} />
              <meshStandardMaterial color={studioConfig.sandColor} />
            </mesh>
          </group>

          {/* Right Monitor (Code Editor) */}
          <group position={[0.36, 0, 0.04]} rotation={[0, -0.18, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.6, 0.4, 0.035]} />
              <meshStandardMaterial color="#480B20" roughness={0.35} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <planeGeometry args={[0.54, 0.34]} />
              <meshStandardMaterial
                color="#480B20"
                emissive="#480B20"
                emissiveIntensity={activeDepartment === 1 ? 0.25 : 0.1}
              />
            </mesh>
            {[-0.08, 0, 0.08].map((y, idx) => (
              <mesh key={idx} position={[-0.06, y, 0.024]}>
                <planeGeometry args={[0.32 - idx * 0.05, 0.025]} />
                <meshStandardMaterial
                  color={idx === 1 ? studioConfig.accentColor : "#FFC19D"}
                />
              </mesh>
            ))}
          </group>
        </HotspotGroup>

        {/* Keyboard */}
        <mesh position={[0, 0.52, 1.72]}>
          <boxGeometry args={[0.42, 0.02, 0.14]} />
          <meshStandardMaterial color={studioConfig.metalColor} metalness={0.6} roughness={0.35} />
        </mesh>

        {/* Miniature Web Developer */}
        <MiniatureFigure
          position={[0, 0, 2.14]}
          rotationY={Math.PI}
          seated
          accentShirt
          label="Lead Web Engineer"
          onHover={onHotspotHover}
          prefersReduced={prefersReduced}
        />
      </group>

      {/* =========================================================
          DEPARTMENT 03 — AI & AUTOMATION (180 deg, -Z)
         ========================================================= */}
      <group rotation={[0, Math.PI, 0]}>
        {/* Laboratory Console Table */}
        <mesh position={[0, 0.46, 1.56]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 0.08, 0.78]} />
          <meshStandardMaterial color={studioConfig.ivoryColor} roughness={0.4} />
        </mesh>

        {/* Brushed-Metal Server Equipment */}
        <mesh position={[-0.52, 0.72, 1.42]} castShadow>
          <boxGeometry args={[0.26, 0.46, 0.32]} />
          <meshStandardMaterial color={studioConfig.metalColor} metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh position={[-0.52, 0.82, 1.59]}>
          <planeGeometry args={[0.16, 0.03]} />
          <meshStandardMaterial
            color={studioConfig.accentColor}
            emissive={studioConfig.accentColor}
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Articulated Robotic Assistant Arm (Hotspot) */}
        <HotspotGroup
          label="AI Automation Core"
          onHover={onHotspotHover}
          position={[0, 0.52, 1.56]}
        >
          <mesh position={[0, 0.04, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.16, 0.08, 16]} />
            <meshStandardMaterial color="#480B20" roughness={0.4} metalness={0.5} />
          </mesh>
          <group ref={robotArmRef} position={[0, 0.1, 0]}>
            <mesh position={[0, 0.14, 0]} castShadow>
              <cylinderGeometry args={[0.045, 0.055, 0.28, 12]} />
              <meshStandardMaterial color={studioConfig.metalColor} metalness={0.8} roughness={0.25} />
            </mesh>
            <mesh position={[0.1, 0.28, 0]} rotation={[0, 0, -0.5]} castShadow>
              <boxGeometry args={[0.24, 0.06, 0.06]} />
              <meshStandardMaterial color={studioConfig.ivoryColor} roughness={0.35} />
            </mesh>
            <mesh position={[0.2, 0.34, 0]}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshStandardMaterial
                color={studioConfig.accentColor}
                emissive={studioConfig.accentColor}
                emissiveIntensity={0.6}
              />
            </mesh>
          </group>
        </HotspotGroup>

        {/* Sequential Glowing Workflow Nodes + Travelling Data Pulse */}
        <group position={[0, 0, 1.62]}>
          {[-0.42, 0, 0.42].map((x, idx) => (
            <mesh
              key={idx}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              position={[x, 0.56, 0.12]}
            >
              <sphereGeometry args={[0.055, 14, 14]} />
              <meshStandardMaterial
                color={studioConfig.accentColor}
                emissive={studioConfig.accentColor}
                emissiveIntensity={0.5}
              />
            </mesh>
          ))}
          <mesh ref={dataPulseRef} position={[0, 0.66, 0.12]}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshStandardMaterial
              color="#FFF3DF"
              emissive={studioConfig.accentColor}
              emissiveIntensity={1.1}
            />
          </mesh>
        </group>

        {/* Miniature AI Systems Architect */}
        <MiniatureFigure
          position={[0.56, 0, 2.04]}
          rotationY={-2.4}
          label="AI Systems Architect"
          onHover={onHotspotHover}
          prefersReduced={prefersReduced}
        />
      </group>

      {/* =========================================================
          DEPARTMENT 04 — DIGITAL PRODUCTS (270 deg, -X)
         ========================================================= */}
      <group rotation={[0, (3 * Math.PI) / 2, 0]}>
        <mesh position={[0, 0.48, 1.58]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 0.06, 0.72]} />
          <meshStandardMaterial color={studioConfig.woodColor} roughness={0.62} />
        </mesh>

        {/* Cherry-Red Chair */}
        <group position={[-0.22, 0, 2.2]}>
          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.03, 0.16, 0.36, 12]} />
            <meshStandardMaterial color={studioConfig.metalColor} metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.43, 0]} castShadow>
            <boxGeometry args={[0.34, 0.06, 0.34]} />
            <meshStandardMaterial color={studioConfig.accentColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.62, 0.14]} castShadow>
            <boxGeometry args={[0.32, 0.34, 0.05]} />
            <meshStandardMaterial color={studioConfig.accentColor} roughness={0.5} />
          </mesh>
        </group>

        {/* Rotating Smartphone Prototype (Hotspot) */}
        <HotspotGroup
          label="Mobile App Prototype"
          onHover={onHotspotHover}
          position={[0.28, 0, 1.56]}
        >
          <group ref={phoneProtoRef} position={[0, 0.74, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.2, 0.38, 0.03]} />
              <meshStandardMaterial color="#480B20" roughness={0.3} metalness={0.5} />
            </mesh>
            <mesh position={[0, 0, 0.018]}>
              <planeGeometry args={[0.16, 0.32]} />
              <meshStandardMaterial
                color="#FFF3DF"
                emissive={studioConfig.accentColor}
                emissiveIntensity={activeDepartment === 3 ? 0.3 : 0.12}
              />
            </mesh>
            <mesh position={[0, 0.06, 0.022]}>
              <planeGeometry args={[0.12, 0.08]} />
              <meshStandardMaterial color={studioConfig.accentColor} />
            </mesh>
          </group>
        </HotspotGroup>

        {/* Angled Tablet Wireframe Display */}
        <group position={[-0.24, 0.65, 1.54]} rotation={[-0.45, 0.15, 0]}>
          <mesh ref={tabletUiRef} castShadow>
            <boxGeometry args={[0.42, 0.3, 0.025]} />
            <meshStandardMaterial color={studioConfig.metalColor} metalness={0.65} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.36, 0.24]} />
            <meshStandardMaterial color="#FFF3DF" />
          </mesh>
        </group>

        {/* Miniature Product Designer */}
        <MiniatureFigure
          position={[-0.22, 0, 2.14]}
          rotationY={Math.PI}
          seated
          accentShirt
          label="Product Designer"
          onHover={onHotspotHover}
          prefersReduced={prefersReduced}
        />
      </group>
    </group>
  );
};

