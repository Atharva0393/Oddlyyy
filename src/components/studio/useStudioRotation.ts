"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { studioConfig } from "./studioConfig";

export interface StudioRotationState {
  currentRotationRef: React.MutableRefObject<number>;
  targetRotationRef: React.MutableRefObject<number>;
  velocityRef: React.MutableRefObject<number>;
  isDraggingRef: React.MutableRefObject<boolean>;
  isDragging: boolean;
  activeDepartment: number;
  rotateNext: () => void;
  rotatePrev: () => void;
  goToDepartment: (index: number) => void;
  stepFrame: (deltaSeconds: number) => number;
  handlers: {
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => void;
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => void;
    onPointerUp: (e: React.PointerEvent<HTMLElement>) => void;
    onPointerCancel: (e: React.PointerEvent<HTMLElement>) => void;
  };
}

function normalizeDepartment(step: number): number {
  const count = studioConfig.departmentCount;
  return ((step % count) + count) % count;
}

export function useStudioRotation(prefersReduced: boolean): StudioRotationState {
  // Default viewing angle slightly rotated (0) so Department 01 faces camera cleanly
  const currentRotationRef = useRef<number>(0);
  const targetRotationRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const lastPointerXRef = useRef<number>(0);
  const lastInteractionTimeRef = useRef<number>(Date.now());

  const [isDragging, setIsDragging] = useState(false);
  const [activeDepartment, setActiveDepartment] = useState(0);
  const activeDeptRef = useRef(0);

  const syncDepartment = useCallback((dept: number) => {
    if (dept !== activeDeptRef.current) {
      activeDeptRef.current = dept;
      setActiveDepartment(dept);
    }
  }, []);

  const markInteracted = useCallback(() => {
    lastInteractionTimeRef.current = Date.now();
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDraggingRef.current = true;
      setIsDragging(true);
      lastPointerXRef.current = e.clientX;
      velocityRef.current = 0;
      markInteracted();
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
    },
    [markInteracted]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - lastPointerXRef.current;
      lastPointerXRef.current = e.clientX;
      const deltaAngle = deltaX * studioConfig.dragSensitivity;
      targetRotationRef.current += deltaAngle;
      velocityRef.current = deltaAngle;
      markInteracted();

      const nearest = Math.round(
        -targetRotationRef.current / studioConfig.departmentAngle
      );
      syncDepartment(normalizeDepartment(nearest));
    },
    [markInteracted, syncDepartment]
  );

  const finishDrag = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      setIsDragging(false);
      markInteracted();

      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }

      if (studioConfig.snapToDepartment) {
        // Apply brief inertia projection before settling to nearest department
        const projected =
          targetRotationRef.current + velocityRef.current * 4.5;
        const nearest = Math.round(
          -projected / studioConfig.departmentAngle
        );
        targetRotationRef.current = -nearest * studioConfig.departmentAngle;
        syncDepartment(normalizeDepartment(nearest));
      }
    },
    [markInteracted, syncDepartment]
  );

  const rotateNext = useCallback(() => {
    markInteracted();
    velocityRef.current = 0;
    const currentStep = Math.round(
      -targetRotationRef.current / studioConfig.departmentAngle
    );
    const nextStep = currentStep + 1;
    targetRotationRef.current = -nextStep * studioConfig.departmentAngle;
    syncDepartment(normalizeDepartment(nextStep));
  }, [markInteracted, syncDepartment]);

  const rotatePrev = useCallback(() => {
    markInteracted();
    velocityRef.current = 0;
    const currentStep = Math.round(
      -targetRotationRef.current / studioConfig.departmentAngle
    );
    const prevStep = currentStep - 1;
    targetRotationRef.current = -prevStep * studioConfig.departmentAngle;
    syncDepartment(normalizeDepartment(prevStep));
  }, [markInteracted, syncDepartment]);

  const goToDepartment = useCallback(
    (index: number) => {
      markInteracted();
      velocityRef.current = 0;
      const currentStep = Math.round(
        -targetRotationRef.current / studioConfig.departmentAngle
      );
      const currentMod = normalizeDepartment(currentStep);
      let diff = index - currentMod;
      // Shortest path across 4 departments
      if (diff > 2) diff -= 4;
      if (diff < -2) diff += 4;
      const nextStep = currentStep + diff;
      targetRotationRef.current = -nextStep * studioConfig.departmentAngle;
      syncDepartment(normalizeDepartment(nextStep));
    },
    [markInteracted, syncDepartment]
  );

  // Automatic quadrant rotation every 2 seconds (pauses while dragging)
  useEffect(() => {
    if (prefersReduced) return;
    const interval = setInterval(() => {
      if (isDraggingRef.current) return;
      if (Date.now() - lastInteractionTimeRef.current >= studioConfig.idleDelay) {
        rotateNext();
      }
    }, 250);
    return () => clearInterval(interval);
  }, [prefersReduced, rotateNext]);

  // Delta-time-normalized interpolation called inside useFrame
  const stepFrame = useCallback(
    (deltaSeconds: number) => {
      const clampedDelta = Math.min(deltaSeconds, 0.05);
      const frameFactor = 1 - Math.pow(1 - studioConfig.rotationEase, clampedDelta * 60);

      if (prefersReduced) {
        currentRotationRef.current = targetRotationRef.current;
      } else {
        currentRotationRef.current +=
          (targetRotationRef.current - currentRotationRef.current) * frameFactor;
      }
      return currentRotationRef.current;
    },
    [prefersReduced]
  );

  return {
    currentRotationRef,
    targetRotationRef,
    velocityRef,
    isDraggingRef,
    isDragging,
    activeDepartment,
    rotateNext,
    rotatePrev,
    goToDepartment,
    stepFrame,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
    },
  };
}

