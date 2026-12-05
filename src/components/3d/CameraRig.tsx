"use client";

import React, { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export interface CameraRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  prefersReduced: boolean;
  isMobile: boolean;
}

/**
 * Smooth pointer-responsive and scroll-linked camera rig.
 * Updates camera position directly in useFrame with zero React re-renders.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  scrollProgressRef,
  prefersReduced,
  isMobile,
}) => {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 5.4));

  useFrame((_, delta) => {
    if (prefersReduced) return;

    const scroll = scrollProgressRef.current;
    const pointerX = isMobile ? 0 : pointer.x * 0.42;
    const pointerY = isMobile ? 0 : pointer.y * 0.28;

    target.current.set(
      pointerX,
      pointerY - scroll * 0.35,
      5.4 - scroll * 1.1
    );

    camera.position.lerp(target.current, Math.min(1, delta * 4.5));
    camera.lookAt(0, -scroll * 0.15, 0);
  });

  return null;
};

