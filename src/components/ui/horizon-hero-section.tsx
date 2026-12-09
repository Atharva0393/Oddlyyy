"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface HorizonStage {
  title: string;
  subtitleLine1: string;
  subtitleLine2: string;
}

const DEFAULT_STAGES: HorizonStage[] = [
  {
    title: "ODDLYYY",
    subtitleLine1: "Where bold ideas cross the horizon,",
    subtitleLine2: "and brands refuse to blend in",
  },
  {
    title: "DIGITAL",
    subtitleLine1: "Bespoke platforms, AI automations,",
    subtitleLine2: "and identities built to be remembered",
  },
  {
    title: "DIFFERENT",
    subtitleLine1: "From first spark to shipped software,",
    subtitleLine2: "we make every detail unmistakable",
  },
];

interface ThreeRefs {
  scene: THREE.Scene | null;
  camera: THREE.PerspectiveCamera | null;
  renderer: THREE.WebGLRenderer | null;
  composer: EffectComposer | null;
  stars: THREE.Points[];
  nebula: THREE.Mesh | null;
  mountains: THREE.Mesh[];
  animationId: number | null;
}

interface TargetCameraPos {
  x: number;
  y: number;
  z: number;
}

export interface HorizonHeroSectionProps {
  stages?: HorizonStage[];
  className?: string;
}

export function HorizonHeroSection({
  stages = DEFAULT_STAGES,
  className,
}: HorizonHeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);

  const smoothCameraPos = useRef<TargetCameraPos>({ x: 0, y: 30, z: 100 });
  const targetCameraPos = useRef<TargetCameraPos>({ x: 0, y: 30, z: 100 });
  const scrollProgressValue = useRef(0);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState(1);
  const [isReady, setIsReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const totalSections = stages.length;

  const threeRefs = useRef<ThreeRefs>({
    scene: null,
    camera: null,
    renderer: null,
    composer: null,
    stars: [],
    nebula: null,
    mountains: [],
    animationId: null,
  });

  // Initialize Three.js scene
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const refs = threeRefs.current;
    const mountainLocations: number[] = [];
    const createdGeometries: THREE.BufferGeometry[] = [];
    const createdMaterials: THREE.Material[] = [];

    const createStarField = (scene: THREE.Scene) => {
      const starCount = prefersReducedMotion ? 1600 : 4200;

      for (let i = 0; i < 3; i++) {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(starCount * 3);
        const colors = new Float32Array(starCount * 3);
        const sizes = new Float32Array(starCount);

        for (let j = 0; j < starCount; j++) {
          const radius = 200 + Math.random() * 800;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(Math.random() * 2 - 1);

          positions[j * 3] = radius * Math.sin(phi) * Math.cos(theta);
          positions[j * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
          positions[j * 3 + 2] = radius * Math.cos(phi);

          const color = new THREE.Color();
          const colorChoice = Math.random();
          if (colorChoice < 0.68) {
            // Warm cream starlight (#FFF3DF)
            color.setHex(0xfff3df);
            color.multiplyScalar(0.82 + Math.random() * 0.18);
          } else if (colorChoice < 0.88) {
            // Warm peach accent (#FFC19D)
            color.setHex(0xffc19d);
          } else {
            // Signature Oddlyyy cherry red (#FF414D)
            color.setHex(0xff414d);
          }

          colors[j * 3] = color.r;
          colors[j * 3 + 1] = color.g;
          colors[j * 3 + 2] = color.b;

          sizes[j] = Math.random() * 2 + 0.5;
        }

        geometry.setAttribute(
          "position",
          new THREE.BufferAttribute(positions, 3),
        );
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.ShaderMaterial({
          uniforms: {
            time: { value: 0 },
            depth: { value: i },
          },
          vertexShader: `
            attribute float size;
            attribute vec3 color;
            varying vec3 vColor;
            uniform float time;
            uniform float depth;

            void main() {
              vColor = color;
              vec3 pos = position;

              float angle = time * 0.05 * (1.0 - depth * 0.3);
              mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
              pos.xy = rot * pos.xy;

              vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
              gl_PointSize = size * (300.0 / max(-mvPosition.z, 1.0));
              gl_Position = projectionMatrix * mvPosition;
            }
          `,
          fragmentShader: `
            varying vec3 vColor;

            void main() {
              float dist = length(gl_PointCoord - vec2(0.5));
              if (dist > 0.5) discard;

              float opacity = 1.0 - smoothstep(0.0, 0.5, dist);
              gl_FragColor = vec4(vColor, opacity);
            }
          `,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        const stars = new THREE.Points(geometry, material);
        scene.add(stars);
        refs.stars.push(stars);
        createdGeometries.push(geometry);
        createdMaterials.push(material);
      }
    };

    const createNebula = (scene: THREE.Scene) => {
      const geometry = new THREE.PlaneGeometry(8000, 4000, 100, 100);
      const material = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          color1: { value: new THREE.Color(0x480b20) },
          color2: { value: new THREE.Color(0xd90832) },
          opacity: { value: 0.38 },
        },
        vertexShader: `
          varying vec2 vUv;
          varying float vElevation;
          uniform float time;

          void main() {
            vUv = uv;
            vec3 pos = position;

            float elevation = sin(pos.x * 0.01 + time) * cos(pos.y * 0.01 + time) * 20.0;
            pos.z += elevation;
            vElevation = elevation;

            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 color1;
          uniform vec3 color2;
          uniform float opacity;
          uniform float time;
          varying vec2 vUv;
          varying float vElevation;

          void main() {
            float mixFactor = sin(vUv.x * 10.0 + time) * cos(vUv.y * 10.0 + time);
            vec3 color = mix(color1, color2, mixFactor * 0.5 + 0.5);

            float alpha = opacity * (1.0 - length(vUv - 0.5) * 2.0);
            alpha *= 1.0 + vElevation * 0.01;

            gl_FragColor = vec4(color, max(alpha, 0.0));
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      const nebula = new THREE.Mesh(geometry, material);
      nebula.position.z = -1050;
      scene.add(nebula);
      refs.nebula = nebula;
      createdGeometries.push(geometry);
      createdMaterials.push(material);
    };

    const createMountains = (scene: THREE.Scene) => {
      const layers = [
        { distance: -50, height: 60, color: 0x22040d, opacity: 1 },
        { distance: -100, height: 80, color: 0x340716, opacity: 0.88 },
        { distance: -150, height: 100, color: 0x480b20, opacity: 0.7 },
        { distance: -200, height: 120, color: 0x780720, opacity: 0.5 },
      ];

      layers.forEach((layer, index) => {
        const points: THREE.Vector2[] = [];
        const segments = 50;

        for (let i = 0; i <= segments; i++) {
          const x = (i / segments - 0.5) * 4000;
          const y =
            Math.sin(i * 0.1) * layer.height +
            Math.sin(i * 0.05) * layer.height * 0.5 +
            Math.random() * layer.height * 0.2 -
            100;
          points.push(new THREE.Vector2(x, y));
        }

        points.push(new THREE.Vector2(5000, -300));
        points.push(new THREE.Vector2(-5000, -300));

        const shape = new THREE.Shape(points);
        const geometry = new THREE.ShapeGeometry(shape);
        const material = new THREE.MeshBasicMaterial({
          color: layer.color,
          transparent: true,
          opacity: layer.opacity,
          side: THREE.DoubleSide,
        });

        const mountain = new THREE.Mesh(geometry, material);
        mountain.position.z = layer.distance;
        mountain.position.y = layer.distance;
        mountain.userData = { baseZ: layer.distance, index };
        scene.add(mountain);
        refs.mountains.push(mountain);
        mountainLocations[index] = layer.distance;
        createdGeometries.push(geometry);
        createdMaterials.push(material);
      });
    };

    const createAtmosphere = (scene: THREE.Scene) => {
      const geometry = new THREE.SphereGeometry(600, 32, 32);
      const material = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vPosition;

          void main() {
            vNormal = normalize(normalMatrix * normal);
            vPosition = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          varying vec3 vPosition;
          uniform float time;

          void main() {
            float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
            vec3 atmosphere = vec3(0.851, 0.031, 0.196) * intensity;

            float pulse = sin(time * 2.0) * 0.1 + 0.9;
            atmosphere *= pulse;

            gl_FragColor = vec4(atmosphere, intensity * 0.3);
          }
        `,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
      });

      const atmosphere = new THREE.Mesh(geometry, material);
      scene.add(atmosphere);
      createdGeometries.push(geometry);
      createdMaterials.push(material);
    };

    try {
      const width = window.innerWidth;
      const height = window.innerHeight;

      refs.scene = new THREE.Scene();
      refs.scene.fog = new THREE.FogExp2(0x140207, 0.00025);

      refs.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 2000);
      refs.camera.position.set(0, 20, 100);

      refs.renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
      });
      refs.renderer.setSize(width, height);
      refs.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      refs.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      refs.renderer.toneMappingExposure = 0.55;

      refs.composer = new EffectComposer(refs.renderer);
      const renderPass = new RenderPass(refs.scene, refs.camera);
      refs.composer.addPass(renderPass);

      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        0.75,
        0.4,
        0.85,
      );
      refs.composer.addPass(bloomPass);

      createStarField(refs.scene);
      createNebula(refs.scene);
      createMountains(refs.scene);
      createAtmosphere(refs.scene);

      let frame = 0;
      const animate = () => {
        refs.animationId = requestAnimationFrame(animate);
        const time = prefersReducedMotion ? 0 : Date.now() * 0.001;
        frame += 1;

        refs.stars.forEach((starField) => {
          const mat = starField.material as THREE.ShaderMaterial;
          if (mat.uniforms?.time) {
            mat.uniforms.time.value = time;
          }
        });

        if (refs.nebula) {
          const mat = refs.nebula.material as THREE.ShaderMaterial;
          if (mat.uniforms?.time) {
            mat.uniforms.time.value = time * 0.5;
          }
        }

        if (refs.camera) {
          const smoothingFactor = 0.06;
          smoothCameraPos.current.x +=
            (targetCameraPos.current.x - smoothCameraPos.current.x) *
            smoothingFactor;
          smoothCameraPos.current.y +=
            (targetCameraPos.current.y - smoothCameraPos.current.y) *
            smoothingFactor;
          smoothCameraPos.current.z +=
            (targetCameraPos.current.z - smoothCameraPos.current.z) *
            smoothingFactor;

          const floatX = prefersReducedMotion ? 0 : Math.sin(time * 0.1) * 2;
          const floatY = prefersReducedMotion ? 0 : Math.cos(time * 0.15) * 1;

          refs.camera.position.x = smoothCameraPos.current.x + floatX;
          refs.camera.position.y = smoothCameraPos.current.y + floatY;
          refs.camera.position.z = smoothCameraPos.current.z;
          refs.camera.lookAt(0, 10, -600);
        }

        refs.mountains.forEach((mountain, i) => {
          const parallaxFactor = 1 + i * 0.5;
          const baseZ = mountainLocations[i] ?? mountain.userData.baseZ ?? -50;
          mountain.position.x = prefersReducedMotion
            ? 0
            : Math.sin(time * 0.1) * 2 * parallaxFactor;
          mountain.position.y =
            -50 +
            (prefersReducedMotion
              ? 0
              : Math.cos(time * 0.15) * 1 * parallaxFactor);
          if (scrollProgressValue.current > 0.7 && i === 3) {
            mountain.position.z =
              baseZ + (scrollProgressValue.current - 0.7) * 60;
          }
        });

        if (refs.composer) {
          refs.composer.render();
        } else if (refs.renderer && refs.scene && refs.camera) {
          refs.renderer.render(refs.scene, refs.camera);
        }

        if (prefersReducedMotion && frame >= 2 && refs.animationId !== null) {
          cancelAnimationFrame(refs.animationId);
          refs.animationId = null;
        }
      };

      animate();
      setIsReady(true);
    } catch {
      setWebglFailed(true);
      setIsReady(true);
    }

    const handleResize = () => {
      if (!refs.camera || !refs.renderer || !refs.composer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      refs.camera.aspect = w / h;
      refs.camera.updateProjectionMatrix();
      refs.renderer.setSize(w, h);
      refs.composer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (refs.animationId !== null) {
        cancelAnimationFrame(refs.animationId);
      }
      createdGeometries.forEach((geom) => geom.dispose());
      createdMaterials.forEach((mat) => mat.dispose());
      refs.composer?.dispose();
      refs.renderer?.dispose();
      refs.stars = [];
      refs.mountains = [];
      refs.nebula = null;
      refs.scene = null;
      refs.camera = null;
      refs.renderer = null;
      refs.composer = null;
    };
  }, []);

  // Entrance GSAP animations
  useEffect(() => {
    if (!isReady) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      if (titleRef.current) {
        const chars = titleRef.current.querySelectorAll(".title-char");
        if (chars.length > 0) {
          tl.from(chars, {
            y: 90,
            opacity: 0,
            duration: 1.0,
            stagger: 0.04,
            ease: "power4.out",
          });
        }
      }

      if (subtitleRef.current) {
        const lines = subtitleRef.current.querySelectorAll(".subtitle-line");
        if (lines.length > 0) {
          tl.from(
            lines,
            {
              y: 36,
              opacity: 0,
              duration: 0.85,
              stagger: 0.14,
              ease: "power3.out",
            },
            "-=0.6",
          );
        }
      }

      if (scrollProgressRef.current) {
        tl.from(
          scrollProgressRef.current,
          {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.4",
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isReady]);

  // Scoped ScrollTrigger over this hero's sticky track
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cameraPositions: TargetCameraPos[] = [
      { x: 0, y: 30, z: 300 },
      { x: 0, y: 40, z: -50 },
      { x: 0, y: 50, z: -700 },
    ];

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        scrollProgressValue.current = progress;
        setScrollProgress(progress);

        const maxIndex = totalSections - 1;
        const rawSection = Math.floor(progress * totalSections);
        const clampedSection = Math.min(rawSection, maxIndex) + 1;
        setCurrentSection(clampedSection);

        const totalProgress = progress * maxIndex;
        const currentIdx = Math.min(Math.floor(totalProgress), maxIndex);
        const sectionProgress = totalProgress - currentIdx;

        const currentPos = cameraPositions[currentIdx] ?? cameraPositions[0];
        const nextPos =
          cameraPositions[Math.min(currentIdx + 1, maxIndex)] ?? currentPos;

        targetCameraPos.current = {
          x: currentPos.x + (nextPos.x - currentPos.x) * sectionProgress,
          y: currentPos.y + (nextPos.y - currentPos.y) * sectionProgress,
          z: currentPos.z + (nextPos.z - currentPos.z) * sectionProgress,
        };

        const refs = threeRefs.current;
        refs.mountains.forEach((mountain, i) => {
          const speed = 1 + i * 0.9;
          const baseZ = mountain.userData.baseZ ?? -50 * (i + 1);
          if (progress > 0.72) {
            mountain.position.z = 600000;
          } else {
            mountain.position.z = baseZ + progress * speed * 900;
          }
        });

        if (refs.nebula && refs.mountains[3]) {
          refs.nebula.position.z =
            refs.mountains[3].position.z < 500000
              ? refs.mountains[3].position.z - 100
              : -950;
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [totalSections]);

  const activeStage = stages[currentSection - 1] ?? stages[0];

  const splitTitle = (text: string) =>
    text.split("").map((char, index) => (
      <span key={`${char}-${index}`} className="title-char inline-block">
        {char === " " ? "\u00A0" : char}
      </span>
    ));

  return (
    <section
      ref={containerRef}
      aria-label="Oddlyyy Horizon Hero"
      className={cn(
        "horizon-hero-root relative w-full bg-[#140207] text-[#FFF3DF]",
        className,
      )}
      style={{ height: `${totalSections * 90}vh` }}
    >
      <div className="hero-stage sticky top-0 h-svh w-full overflow-hidden">
        {/* Background gradient fallback for non-WebGL */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_65%,rgba(217,8,50,0.42)_0%,rgba(72,11,32,0.55)_42%,#140207_88%)]"
        />

        {!webglFailed && (
          <canvas
            ref={canvasRef}
            className="hero-canvas absolute inset-0 h-full w-full block"
          />
        )}

        {/* Main Center Content */}
        <div className="hero-content relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center pointer-events-none select-none">
          <h1
            ref={titleRef}
            className="hero-title font-display uppercase leading-[0.88] tracking-[-0.02em] text-[#FFF3DF] drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
            style={{ fontSize: "clamp(3.6rem, 13vw, 11.5rem)" }}
          >
            {splitTitle(activeStage.title)}
          </h1>

          <div
            ref={subtitleRef}
            className="hero-subtitle mt-6 max-w-xl text-base md:text-xl leading-relaxed text-[#FFF3DF]/85 font-light"
          >
            <p className="subtitle-line">{activeStage.subtitleLine1}</p>
            <p className="subtitle-line font-serif italic text-[#FFC19D]">
              {activeStage.subtitleLine2}
            </p>
          </div>
        </div>

        {/* Bottom Scroll Progress Indicator */}
        <div
          ref={scrollProgressRef}
          className="scroll-progress pointer-events-none absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#FFF3DF]/65">
            SCROLL
          </span>
          <div className="progress-track h-[2px] w-28 sm:w-40 overflow-hidden rounded-full bg-[#FFF3DF]/20">
            <div
              className="progress-fill h-full bg-gradient-to-r from-[#D90832] to-[#FF414D] transition-[width] duration-75"
              style={{ width: `${Math.round(scrollProgress * 100)}%` }}
            />
          </div>
          <span className="section-counter font-mono text-[11px] tabular-nums tracking-[0.18em] text-[#FFF3DF]/80">
            {currentSection} / {totalSections}
          </span>
        </div>
      </div>
    </section>
  );
}

export const Component = HorizonHeroSection;
export default HorizonHeroSection;

