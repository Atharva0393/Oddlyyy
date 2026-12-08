"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DEPARTMENTS, studioConfig } from "./studioConfig";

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
  const count = DEPARTMENTS.length;
  return ((step % count) + count) % count;
}

function shortestAngleTarget(current: number, baseAngle: number): number {
  const twoPi = Math.PI * 2;
  let diff = (baseAngle - current) % twoPi;
  if (diff > Math.PI) diff -= twoPi;
  if (diff < -Math.PI) diff += twoPi;
  return current + diff;
}

function findNearestDepartment(angle: number): number {
  const twoPi = Math.PI * 2;
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < DEPARTMENTS.length; i++) {
    let diff = (DEPARTMENTS[i].angle - angle) % twoPi;
    if (diff > Math.PI) diff -= twoPi;
    if (diff < -Math.PI) diff += twoPi;
    const dist = Math.abs(diff);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }
  return bestIdx;
}

export function useStudioRotation(
  prefersReduced: boolean,
  isPaused = false
): StudioRotationState {
  // Default viewing angle faces Department 01 (Web Development)
  const initialAngle = DEPARTMENTS[0].angle;
  const currentRotationRef = useRef<number>(initialAngle);
  const targetRotationRef = useRef<number>(initialAngle);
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

      const nearest = findNearestDepartment(targetRotationRef.current);
      syncDepartment(nearest);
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
        const nearest = findNearestDepartment(projected);
        targetRotationRef.current = shortestAngleTarget(
          targetRotationRef.current,
          DEPARTMENTS[nearest].angle
        );
        syncDepartment(nearest);
      }
    },
    [markInteracted, syncDepartment]
  );

  const rotateNext = useCallback(() => {
    markInteracted();
    velocityRef.current = 0;
    const nextIdx = normalizeDepartment(activeDeptRef.current + 1);
    targetRotationRef.current = shortestAngleTarget(
      targetRotationRef.current,
      DEPARTMENTS[nextIdx].angle
    );
    syncDepartment(nextIdx);
  }, [markInteracted, syncDepartment]);

  const rotatePrev = useCallback(() => {
    markInteracted();
    velocityRef.current = 0;
    const prevIdx = normalizeDepartment(activeDeptRef.current - 1);
    targetRotationRef.current = shortestAngleTarget(
      targetRotationRef.current,
      DEPARTMENTS[prevIdx].angle
    );
    syncDepartment(prevIdx);
  }, [markInteracted, syncDepartment]);

  const goToDepartment = useCallback(
    (index: number) => {
      markInteracted();
      velocityRef.current = 0;
      const targetIdx = normalizeDepartment(index);
      targetRotationRef.current = shortestAngleTarget(
        targetRotationRef.current,
        DEPARTMENTS[targetIdx].angle
      );
      syncDepartment(targetIdx);
    },
    [markInteracted, syncDepartment]
  );

  // Automatic quadrant rotation every ~3.4 seconds (pauses while dragging, hidden, or off-screen)
  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const interval = setInterval(() => {
      if (isDraggingRef.current || (typeof document !== "undefined" && document.hidden)) return;
      if (Date.now() - lastInteractionTimeRef.current >= studioConfig.idleDelay) {
        rotateNext();
      }
    }, 250);
    return () => clearInterval(interval);
  }, [prefersReduced, isPaused, rotateNext]);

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

