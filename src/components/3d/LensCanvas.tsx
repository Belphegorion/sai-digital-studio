"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import { CAMERA_STAGES, type CameraStageId } from "@/motion/config";
import { invalidateLensScene, stageBus, useCameraStageStore } from "@/store/cameraStage";
import { LensCore } from "./LensCore";
import { CameraBody } from "./CameraBody";

/**
 * Generates an in-memory soft radial floor contact shadow texture once
 * so no heavy runtime shadow-map camera renders are needed at 60fps.
 */
function SoftShadowDisc() {
  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(size / 2, size / 2, 12, size / 2, size / 2, size / 2);
      grad.addColorStop(0, "rgba(0, 0, 0, 0.28)");
      grad.addColorStop(0.55, "rgba(0, 0, 0, 0.1)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  if (!texture) return null;

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.98, 0.15]}>
      <planeGeometry args={[3.8, 2.8]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} opacity={0.75} />
    </mesh>
  );
}

/**
 * Closing Stage 4 trio lineup: shows all three camera configurations
 * resting calmly beside the CTA when lineupBlend > 0.02.
 */
function ClosingLineupTrio() {
  const { size } = useThree();
  const trioRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const grp = trioRef.current;
    if (!grp) return;
    const blend = stageBus.lineupBlend;
    const fadeOut = 1 - THREE.MathUtils.smoothstep(stageBus.footerFade, 0.02, 0.88);
    grp.visible = blend > 0.02 && fadeOut > 0.02;
    if (!grp.visible) return;
    const dt = Math.min(delta, 0.05);
    const isNarrow = size.width < 410;
    const isMobile = size.width < 768;
    const targetBaseScale = isNarrow ? 0.215 : isMobile ? 0.255 : 0.5;
    const s = targetBaseScale * THREE.MathUtils.smoothstep(blend, 0.02, 0.85) * fadeOut;
    grp.scale.setScalar(s);
    grp.position.y =
      THREE.MathUtils.lerp(-1.1, isMobile ? 0.06 : -0.26, blend) +
      stageBus.footerFade * 0.45;
    grp.rotation.y = THREE.MathUtils.lerp(
      grp.rotation.y,
      stageBus.pointerX * 0.08 - 0.16,
      1 - Math.exp(-5 * dt)
    );
  });

  const isMobile = size.width < 768;
  const sideOffset = isMobile ? 1.48 : 1.95;
  const sideY = isMobile ? 0.24 : 0;
  const centerY = isMobile ? -0.18 : 0;

  return (
    <group ref={trioRef} position={[0, -0.26, -0.25]} visible={false}>
      <group position={[-sideOffset, sideY, -0.05]} rotation={[0.08, 0.22, 0]}>
        <LensCore enableIdleAndInteractive={false} />
        <CameraBody variant="cinema" staticPresence={1} />
      </group>
      <group position={[0, centerY, 0.2]} rotation={[0.06, -0.14, 0]}>
        <LensCore enableIdleAndInteractive={false} />
        <CameraBody variant="mirrorless" staticPresence={1} />
      </group>
      <group position={[sideOffset, sideY, -0.05]} rotation={[0.08, -0.38, 0]}>
        <LensCore enableIdleAndInteractive={false} />
        <CameraBody variant="rangefinder" staticPresence={1} />
      </group>
    </group>
  );
}

function SceneController({
  reducedMotion,
  onHeroLensReady,
}: {
  reducedMotion: boolean;
  onHeroLensReady: () => void;
}) {
  const { invalidate, size } = useThree();
  const activeStage = useCameraStageStore((s) => s.activeStage);
  const rigRef = useRef<THREE.Group>(null);
  const idleClockRef = useRef(0);
  const smoothXRef = useRef(stageBus.rigPosX);
  const smoothYRef = useRef(stageBus.rigPosY);
  const smoothRotYRef = useRef(stageBus.rigRotY);
  const smoothRotXRef = useRef(stageBus.rigRotX);
  const smoothScaleRef = useRef(stageBus.rigScale);

  useEffect(() => {
    stageBus.invalidateFn = invalidate;
    invalidate();
    return () => {
      stageBus.invalidateFn = null;
    };
  }, [invalidate]);

  useEffect(() => {
    if (reducedMotion) return;
    let lastTs = performance.now();
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const now = performance.now();
      idleClockRef.current += (now - lastTs) * 0.001;
      lastTs = now;
      invalidate();
    }, 34);
    return () => window.clearInterval(timer);
  }, [invalidate, reducedMotion]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const rig = rigRef.current;
    if (!rig) return;

    const isMobile = size.width < 768;

    if (!stageBus.isDragging) {
      stageBus.dragYaw = THREE.MathUtils.lerp(stageBus.dragYaw, 0, 1 - Math.exp(-3.6 * dt));
      stageBus.dragPitch = THREE.MathUtils.lerp(stageBus.dragPitch, 0, 1 - Math.exp(-3.6 * dt));
    }

    const lineupFadeOut = 1 - THREE.MathUtils.smoothstep(stageBus.lineupBlend, 0.12, 0.72);
    const targetScale =
      stageBus.rigScale * (isMobile ? (activeStage === 0 ? 0.49 : 0.5) : 1.0) * Math.max(0.001, lineupFadeOut);
    rig.visible = lineupFadeOut > 0.02;

    const targetX = isMobile ? 0 : stageBus.rigPosX;
    // Lower Stage 0 hero slightly on desktop & balance mobile vertically between 2-line H1 and CTAs
    const targetY = isMobile
      ? activeStage === 0
        ? -0.08
        : 0.68
      : stageBus.rigPosY;

    const idleFloat = reducedMotion ? 0 : Math.sin(idleClockRef.current * 1.3) * 0.04;
    const idleTilt = reducedMotion ? 0 : Math.cos(idleClockRef.current * 0.9) * 0.022;

    const damping = 1 - Math.exp(-10 * dt);
    smoothXRef.current = THREE.MathUtils.lerp(smoothXRef.current, targetX, damping);
    smoothYRef.current = THREE.MathUtils.lerp(smoothYRef.current, targetY, damping);
    smoothRotXRef.current = THREE.MathUtils.lerp(
      smoothRotXRef.current,
      stageBus.rigRotX + stageBus.pointerY * 0.09 + stageBus.dragPitch + idleTilt,
      damping
    );
    smoothRotYRef.current = THREE.MathUtils.lerp(
      smoothRotYRef.current,
      stageBus.rigRotY + stageBus.pointerX * 0.15 + stageBus.dragYaw,
      damping
    );
    smoothScaleRef.current = THREE.MathUtils.lerp(smoothScaleRef.current, targetScale, damping);

    rig.position.set(smoothXRef.current, smoothYRef.current + idleFloat, stageBus.rigPosZ);
    rig.rotation.set(smoothRotXRef.current, smoothRotYRef.current, stageBus.rigRotZ);
    rig.scale.setScalar(smoothScaleRef.current);
  });

  const handleHeroLoaded = () => {
    onHeroLensReady();
    useGLTF.preload("/models/body-cinema.glb");
    useGLTF.preload("/models/body-mirrorless.glb");
    useGLTF.preload("/models/body-rangefinder.glb");
  };

  return (
    <>
      {/* Studio three-point reflections with crisp edge kickers separating dark anodized metal on dark canvas */}
      <Environment frames={1} resolution={256} environmentIntensity={1.25}>
        <Lightformer
          form="rect"
          intensity={3.2}
          position={[0, 5, 2]}
          scale={[10, 4, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[-5, 2, 3]}
          scale={[5, 6, 1]}
          rotation={[0, Math.PI / 2, 0]}
          color="#f6f2ea"
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          position={[5, 1.8, -1.5]}
          scale={[4, 6, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          color="#ddd6fe"
        />
        <Lightformer
          form="rect"
          intensity={3.1}
          position={[0, 1.5, -5.5]}
          scale={[11, 2.5, 1]}
          rotation={[0, 0, 0]}
          color="#ffffff"
        />
        <Lightformer
          form="ring"
          intensity={1.6}
          position={[0, -4, 1]}
          scale={[8, 8, 1]}
          rotation={[-Math.PI / 2, 0, 0]}
          color="#d4d4df"
        />
      </Environment>

      <directionalLight position={[3.5, 4.5, 4]} intensity={1.35} color="#ffffff" />
      <directionalLight position={[-4.5, 2, -2]} intensity={0.95} color="#c4b5fd" />
      <directionalLight position={[0, -1.5, -4]} intensity={0.6} color="#e4e4ee" />
      <ambientLight intensity={0.42} />

      <group ref={rigRef}>
        <LensCore enableIdleAndInteractive={true} onLoaded={handleHeroLoaded} />
        <Suspense fallback={null}>
          <CameraBody variant="cinema" />
          <CameraBody variant="mirrorless" />
          <CameraBody variant="rangefinder" />
        </Suspense>
        <SoftShadowDisc />
      </group>

      <Suspense fallback={null}>
        <ClosingLineupTrio />
      </Suspense>
    </>
  );
}

/**
 * Fixed full-viewport R3F Canvas layered IN FRONT OF the centered Stage 0 Hero Headline
 * (z-[4] vs H1 z-[1]) and behind interactive UI foreground controls.
 */
export default function LensCanvas() {
  const activeStage = useCameraStageStore((s) => s.activeStage);
  const webglSupported = useCameraStageStore((s) => s.webglSupported);
  const setWebglSupported = useCameraStageStore((s) => s.setWebglSupported);
  const assetsReady = useCameraStageStore((s) => s.assetsReady);
  const setAssetsReady = useCameraStageStore((s) => s.setAssetsReady);
  const setLoadPercent = useCameraStageStore((s) => s.setLoadPercent);
  const setCursorInLens = useCameraStageStore((s) => s.setCursorInLens);
  const isExploded = useCameraStageStore((s) => s.isExploded);
  const toggleExploded = useCameraStageStore((s) => s.toggleExploded);
  const scrollToStage = useCameraStageStore((s) => s.scrollToStageHandler);

  const reducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const dragStartRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  const didDragMoveRef = useRef(false);
  const [hideBottomDock, setHideBottomDock] = useState(false);

  useEffect(() => {
    const showcase = document.getElementById("agency-showcase");
    if (!showcase) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setHideBottomDock(entry.isIntersecting);
      },
      { rootMargin: "-18% 0px -22% 0px", threshold: 0.01 }
    );
    io.observe(showcase);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
        testCanvas.getContext("webgl");
      if (!gl) {
        setWebglSupported(false);
        setLoadPercent(100);
        setAssetsReady(true);
      } else {
        setLoadPercent(48);
      }
    } catch {
      setWebglSupported(false);
      setLoadPercent(100);
      setAssetsReady(true);
    }
  }, [setAssetsReady, setLoadPercent, setWebglSupported]);

  useEffect(() => {
    const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mqFine.matches || reducedMotion) return;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      stageBus.pointerX = nx;
      stageBus.pointerY = ny;
      stageBus.focusPullAngle = nx * 1.15;

      if (stageBus.isDragging && dragStartRef.current) {
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
          didDragMoveRef.current = true;
        }
        stageBus.dragYaw = THREE.MathUtils.clamp(
          dragStartRef.current.yaw + dx * 0.0085,
          -1.2,
          1.2
        );
        stageBus.dragPitch = THREE.MathUtils.clamp(
          dragStartRef.current.pitch + dy * 0.006,
          -0.65,
          0.65
        );
      }

      invalidateLensScene();
    };

    const onPointerUp = () => {
      if (stageBus.isDragging) {
        stageBus.isDragging = false;
        dragStartRef.current = null;
        invalidateLensScene();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [reducedMotion]);

  const stageMeta = CAMERA_STAGES[activeStage] ?? CAMERA_STAGES[0];

  const hitBoxClass =
    stageMeta.align === "right"
      ? "left-[4%] right-[52%] top-[16%] bottom-[16%]"
      : stageMeta.align === "left"
        ? "left-[52%] right-[4%] top-[16%] bottom-[16%]"
        : "left-[32%] right-[32%] top-[34%] bottom-[16%]";

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[4] pointer-events-none flex items-center justify-center px-6"
      >
        <div
          className={`w-[320px] sm:w-[440px] lg:w-[540px] aspect-square flex items-center justify-center transition-transform duration-500 ${
            stageMeta.align === "left"
              ? "lg:translate-x-[24vw]"
              : stageMeta.align === "right"
                ? "lg:-translate-x-[24vw]"
                : ""
          }`}
        >
          <img
            src={stageMeta.posterSrc}
            alt=""
            width={800}
            height={800}
            className="w-full h-full object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    );
  }

  return (
    <>
      {!assetsReady && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[4] pointer-events-none flex items-center justify-center"
        >
          <img
            src="/images/posters/stage-0-lens.png"
            alt=""
            width={800}
            height={800}
            className="w-[280px] sm:w-[400px] lg:w-[480px] h-auto object-contain opacity-65"
          />
        </div>
      )}

      {/* Fixed Full-Viewport R3F Canvas sitting cleanly ABOVE Hero H1 (z-[4] vs z-[1]) */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[4] pointer-events-none transition-opacity duration-500 ${
          assetsReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <Canvas
          frameloop="demand"
          dpr={[1, 1.85]}
          camera={{ position: [0, 0.08, 5.1], fov: 35, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
          onCreated={({ gl }) => {
            gl.domElement.style.pointerEvents = "none";
          }}
        >
          <SceneController
            reducedMotion={reducedMotion}
            onHeroLensReady={() => {
              setLoadPercent(100);
              setAssetsReady(true);
            }}
          />
        </Canvas>
      </div>

      {/* Desktop interactive lens hit proxy */}
      {activeStage < 4 && (
        <div
          aria-hidden="true"
          onPointerEnter={() => {
            stageBus.isHoveringLens = true;
            setCursorInLens(true);
            invalidateLensScene();
          }}
          onPointerLeave={() => {
            stageBus.isHoveringLens = false;
            setCursorInLens(false);
            invalidateLensScene();
          }}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            didDragMoveRef.current = false;
            stageBus.isDragging = true;
            dragStartRef.current = {
              x: e.clientX,
              y: e.clientY,
              yaw: stageBus.dragYaw,
              pitch: stageBus.dragPitch,
            };
          }}
          onClick={() => {
            if (didDragMoveRef.current) return;
            toggleExploded(!isExploded);
          }}
          className={`hidden lg:block fixed ${hitBoxClass} z-[6] pointer-events-auto cursor-none select-none`}
        />
      )}

      {/* Floating Hardware Inspection Bar visible during camera stages 1–4, hidden in middle showcase */}
      {activeStage > 0 && !hideBottomDock && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleExploded()}
            aria-pressed={isExploded}
            className="liquid-glass-light inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-bright)] transition-colors"
          >
            <span
              aria-hidden="true"
              className={`w-2 h-2 rounded-full transition-colors ${
                isExploded ? "bg-[var(--accent-bright)]" : "bg-[var(--ink-muted)]"
              }`}
            />
            <span>{isExploded ? "Assemble lens" : "Exploded view"}</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToStage?.(0 as CameraStageId)}
            className="liquid-glass-light inline-flex items-center min-h-[44px] px-3.5 rounded-full text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
          >
            Top optics ↑
          </button>
        </div>
      )}
    </>
  );
}
