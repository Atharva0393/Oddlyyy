"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export const animationConfig = {
  followEase: 0.12,
  trailEase: 0.22,
  trailLength: 24,
  rotationSpeed: 0.025,
  armLength: 19,
  armThickness: 12,
  clickExpansion: 10,
  clickThicknessExpansion: 5,
  clickRotationImpulse: 2,
  clickDecay: 0.94,
  trailMinWidth: 1,
  trailMaxWidth: 6,
  trailOpacity: 0.65,
  magneticRadius: 95,
  magneticStrength: 0.18,
  idlePositionX: 0.8,
  idlePositionY: 0.27,
  idleHorizontalAmplitude: 0.09,
  idleVerticalAmplitude: 24,
  accentColor: "#D90832",
  highlightColor: "#FFC19D",
  midtoneColor: "#FF414D",
  shadowColor: "#480B20",
} as const;

export interface InteractiveAsteriskProps {
  containerRef: React.RefObject<HTMLElement | null>;
  className?: string;
}

interface Point {
  x: number;
  y: number;
}

/**
 * Custom 6-armed sculptural cherry-red asterisk rendered on HTML Canvas 2D.
 * Features smooth 60fps-normalized cursor tracking, a 24-point fluid motion trail,
 * elastic click/tap expansion + rotational impulse, and organic idle drifting.
 */
export const InteractiveAsterisk: React.FC<InteractiveAsteriskProps> = ({
  containerRef,
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = !!useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let isMobile = width < 640;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      isMobile = width < 640;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const idleX = () => width * animationConfig.idlePositionX;
    const idleY = () => height * animationConfig.idlePositionY;

    const activeTrailLen = isMobile
      ? Math.min(14, animationConfig.trailLength)
      : animationConfig.trailLength;

    const pos: Point = { x: idleX(), y: idleY() };
    const pointer: Point = { x: pos.x, y: pos.y };
    const trail: Point[] = Array.from({ length: activeTrailLen }, () => ({
      x: pos.x,
      y: pos.y,
    }));

    let isPointerActive = false;
    let touchReturnTimer: number | null = null;
    let rotation = 0.25;
    let clickExpand = 0; // 0..1 normalized expansion
    let clickRotRemaining = 0;
    let idleTime = 0;
    let isInViewport = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    let lastTime = performance.now();

    const drawSculpturalAsterisk = (
      x: number,
      y: number,
      rot: number,
      expandFactor: number
    ) => {
      const responsiveScale = isMobile ? 0.82 : 1.18;
      const armLen =
        (animationConfig.armLength +
          animationConfig.clickExpansion * expandFactor) *
        responsiveScale;
      const armThick =
        (animationConfig.armThickness +
          animationConfig.clickThicknessExpansion * expandFactor) *
        responsiveScale;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);

      // Subtle ambient sculptural shadow
      ctx.shadowColor = "rgba(48, 35, 31, 0.22)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 8;

      // 6 evenly distributed sculptural arms
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        ctx.save();
        ctx.rotate(angle);

        const grad = ctx.createLinearGradient(0, -armThick * 0.55, 0, armThick * 0.55);
        grad.addColorStop(0, animationConfig.highlightColor);
        grad.addColorStop(0.28, animationConfig.midtoneColor);
        grad.addColorStop(0.7, animationConfig.accentColor);
        grad.addColorStop(1, animationConfig.shadowColor);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(armLen, 0);
        ctx.lineCap = "round";
        ctx.lineWidth = armThick;
        ctx.strokeStyle = grad;
        ctx.stroke();

        // Crisp upper specular highlight along each arm
        ctx.shadowColor = "transparent";
        ctx.beginPath();
        ctx.moveTo(armThick * 0.2, -armThick * 0.22);
        ctx.lineTo(armLen * 0.82, -armThick * 0.22);
        ctx.lineCap = "round";
        ctx.lineWidth = Math.max(1.5, armThick * 0.16);
        ctx.strokeStyle = "rgba(255, 120, 128, 0.55)";
        ctx.stroke();

        ctx.restore();
      }

      // Central inflated sculptural dome to unify the 6 arms
      ctx.shadowColor = "transparent";
      const hubRadius = armThick * 0.72;
      const hubGrad = ctx.createRadialGradient(
        -hubRadius * 0.28,
        -hubRadius * 0.28,
        hubRadius * 0.1,
        0,
        0,
        hubRadius
      );
      hubGrad.addColorStop(0, animationConfig.highlightColor);
      hubGrad.addColorStop(0.35, animationConfig.midtoneColor);
      hubGrad.addColorStop(0.75, animationConfig.accentColor);
      hubGrad.addColorStop(1, animationConfig.shadowColor);

      ctx.beginPath();
      ctx.arc(0, 0, hubRadius, 0, Math.PI * 2);
      ctx.fillStyle = hubGrad;
      ctx.fill();

      ctx.restore();
    };

    const drawTrail = () => {
      if (trail.length < 2) return;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 0; i < trail.length - 1; i++) {
        const p0 = trail[i];
        const p1 = trail[i + 1];
        const progress = 1 - i / (trail.length - 1);
        const segWidth =
          animationConfig.trailMinWidth +
          (animationConfig.trailMaxWidth - animationConfig.trailMinWidth) *
            Math.pow(progress, 1.35);
        const alpha =
          animationConfig.trailOpacity * Math.pow(progress, 1.5);

        if (alpha <= 0.01) continue;

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineWidth = segWidth;
        ctx.strokeStyle = `rgba(181, 30, 48, ${alpha.toFixed(3)})`;
        ctx.stroke();
      }

      ctx.restore();
    };

    // Static fallback when prefers-reduced-motion is enabled
    if (prefersReduced) {
      ctx.clearRect(0, 0, width, height);
      drawSculpturalAsterisk(idleX(), idleY(), 0.25, 0);
      const ro = new ResizeObserver(() => {
        resize();
        ctx.clearRect(0, 0, width, height);
        drawSculpturalAsterisk(idleX(), idleY(), 0.25, 0);
      });
      ro.observe(container);
      return () => ro.disconnect();
    }

    const tick = (now: number) => {
      rafId = 0;
      if (!isInViewport || !isTabVisible) return;

      const deltaMs = now - lastTime;
      lastTime = now;
      const dtScale = Math.min(3, Math.max(0.2, deltaMs / 16.6667));

      const followAlpha = 1 - Math.pow(1 - animationConfig.followEase, dtScale);
      const trailAlpha = 1 - Math.pow(1 - animationConfig.trailEase, dtScale);
      const decayFactor = Math.pow(animationConfig.clickDecay, dtScale);

      idleTime += deltaMs * 0.001;

      const targetX = isPointerActive
        ? pointer.x
        : idleX() +
          Math.sin(idleTime * 0.85) *
            (width * animationConfig.idleHorizontalAmplitude);
      const targetY = isPointerActive
        ? pointer.y
        : idleY() +
          Math.cos(idleTime * 1.15) * animationConfig.idleVerticalAmplitude;

      pos.x += (targetX - pos.x) * followAlpha;
      pos.y += (targetY - pos.y) * followAlpha;

      // Fluid trail follows head
      trail[0].x = pos.x;
      trail[0].y = pos.y;
      for (let i = 1; i < trail.length; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * trailAlpha;
        trail[i].y += (trail[i - 1].y - trail[i].y) * trailAlpha;
      }

      // Continuous subtle rotation + damped click impulse
      const rotImpulseStep = clickRotRemaining * (1 - decayFactor);
      clickRotRemaining *= decayFactor;
      rotation += animationConfig.rotationSpeed * dtScale + rotImpulseStep;

      // Elastic expansion decay
      clickExpand *= decayFactor;
      if (clickExpand < 0.002) clickExpand = 0;

      ctx.clearRect(0, 0, width, height);
      drawTrail();
      drawSculpturalAsterisk(pos.x, pos.y, rotation, clickExpand);

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isInViewport && isTabVisible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      isPointerActive = true;

      if (e.pointerType === "touch") {
        if (touchReturnTimer) window.clearTimeout(touchReturnTimer);
        touchReturnTimer = window.setTimeout(() => {
          isPointerActive = false;
        }, 1400);
      }
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType !== "touch") {
        isPointerActive = false;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          'a, button, input, textarea, select, [role="button"], [data-no-asterisk-click]'
        )
      ) {
        return;
      }

      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      isPointerActive = true;
      clickExpand = 1;
      clickRotRemaining += animationConfig.clickRotationImpulse;

      if (e.pointerType === "touch") {
        if (touchReturnTimer) window.clearTimeout(touchReturnTimer);
        touchReturnTimer = window.setTimeout(() => {
          isPointerActive = false;
        }, 1200);
      }
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
        if (isInViewport) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      if (touchReturnTimer) window.clearTimeout(touchReturnTimer);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [containerRef, prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 h-full w-full ${className}`}
    />
  );
};

export default InteractiveAsterisk;

