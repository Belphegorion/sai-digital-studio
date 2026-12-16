"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { getSharedStudioEnvTexture } from "./studioEnv";

interface LoaderEmblemSceneProps {
  progress: number;
  reducedMotion: boolean;
  yawTextRef: React.RefObject<HTMLSpanElement | null>;
  fStopTextRef: React.RefObject<HTMLSpanElement | null>;
  onReady?: () => void;
  interactionRef: React.MutableRefObject<{
    pointerX: number;
    pointerY: number;
    dragYaw: number;
    dragPitch: number;
    spinOffset: number;
    isDragging: boolean;
    snapPulse: number;
  }>;
}

function LoaderEmblemRig({
  progress,
  reducedMotion,
  yawTextRef,
  fStopTextRef,
  onReady,
  interactionRef,
}: LoaderEmblemSceneProps) {
  const { scene } = useThree();
  const gltf = useGLTF("/models/loader-emblem.glb");
  const rootRef = useRef<THREE.Group>(null);
  const clockRef = useRef(0);
  const smoothOpenRef = useRef(0);
  const smoothYawRef = useRef(0);
  const smoothPitchRef = useRef(0);
  const lastUiSyncRef = useRef(0);

  const partsRef = useRef<{
    outer: THREE.Object3D | null;
    bezel: THREE.Object3D | null;
    orbit: THREE.Object3D | null;
    core: THREE.Object3D | null;
    coreMat: THREE.MeshPhysicalMaterial | null;
    blades: { obj: THREE.Object3D; baseRotZ: number }[];
  }>({
    outer: null,
    bezel: null,
    orbit: null,
    core: null,
    coreMat: null,
    blades: [],
  });

  const clonedModel = useMemo(() => gltf.scene.clone(true), [gltf.scene]);

  useEffect(() => {
    scene.environment = getSharedStudioEnvTexture();
    onReady?.();
  }, [onReady, scene]);

  useEffect(() => {
    const steelMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e6e9f5"),
      metalness: 0.74,
      roughness: 0.16,
    });
    const darkRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#292835"),
      metalness: 0.7,
      roughness: 0.24,
    });
    const bladeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#73718d"),
      metalness: 0.66,
      roughness: 0.22,
    });
    const orbitMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#c0a6ff"),
      metalness: 0.64,
      roughness: 0.18,
      emissive: new THREE.Color("#6d28d9"),
      emissiveIntensity: 0.52,
    });
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#9333ea"),
      metalness: 0.18,
      roughness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      emissive: new THREE.Color("#7c3aed"),
      emissiveIntensity: 0.9,
    });

    const blades: { obj: THREE.Object3D; baseRotZ: number }[] = [];
    let outer: THREE.Object3D | null = null;
    let bezel: THREE.Object3D | null = null;
    let orbit: THREE.Object3D | null = null;
    let core: THREE.Object3D | null = null;

    clonedModel.traverse((child) => {
      if (child.name === "loader_ring_outer") outer = child;
      else if (child.name === "loader_bezel") bezel = child;
      else if (child.name === "loader_ring_orbit") orbit = child;
      else if (child.name === "loader_core") core = child;
      else if (child.name.startsWith("loader_blade_")) {
        blades.push({ obj: child, baseRotZ: child.rotation.z });
      }

      if (child instanceof THREE.Mesh) {
        if (child.name === "loader_bezel") child.material = steelMat;
        else if (child.name === "loader_ring_outer") child.material = darkRingMat;
        else if (child.name === "loader_ring_orbit") child.material = orbitMat;
        else if (child.name === "loader_core") child.material = coreMat;
        else if (child.name.startsWith("loader_blade_")) child.material = bladeMat;
      }
    });

    partsRef.current = { outer, bezel, orbit, core, coreMat, blades };

    return () => {
      steelMat.dispose();
      darkRingMat.dispose();
      bladeMat.dispose();
      orbitMat.dispose();
      coreMat.dispose();
    };
  }, [clonedModel]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const inter = interactionRef.current;

    if (!reducedMotion) {
      clockRef.current += dt;
    }
    const t = clockRef.current;

    if (inter.snapPulse > 0.001) {
      inter.snapPulse = Math.max(0, inter.snapPulse - dt * 3.1);
    }

    if (!inter.isDragging) {
      inter.dragYaw = THREE.MathUtils.lerp(inter.dragYaw, 0, 1 - Math.exp(-2.8 * dt));
      inter.dragPitch = THREE.MathUtils.lerp(inter.dragPitch, 0, 1 - Math.exp(-2.8 * dt));
    }

    const damp = 1 - Math.exp(-8 * dt);
    const openTarget = THREE.MathUtils.clamp(progress / 100, 0, 1);
    smoothOpenRef.current = THREE.MathUtils.lerp(smoothOpenRef.current, openTarget, damp);

    const targetYaw =
      inter.dragYaw +
      inter.spinOffset +
      inter.pointerX * 0.34 +
      (reducedMotion ? 0 : Math.sin(t * 0.65) * 0.16);
    const targetPitch =
      inter.dragPitch -
      inter.pointerY * 0.26 +
      (reducedMotion ? 0 : Math.cos(t * 0.55) * 0.09);
    smoothYawRef.current = THREE.MathUtils.lerp(smoothYawRef.current, targetYaw, damp);
    smoothPitchRef.current = THREE.MathUtils.lerp(smoothPitchRef.current, targetPitch, damp);

    const root = rootRef.current;
    if (root) {
      root.rotation.set(smoothPitchRef.current, smoothYawRef.current, 0);
      root.position.y = reducedMotion ? 0 : Math.sin(t * 1.45) * 0.04;
    }

    const { orbit, core, coreMat, blades } = partsRef.current;
    if (orbit && !reducedMotion) {
      orbit.rotation.set(
        t * 0.58 + inter.snapPulse * 0.65,
        t * 0.95 + inter.dragYaw * 0.4,
        t * 0.28
      );
    }
    if (core && !reducedMotion) {
      core.rotation.set(t * 0.65, t * 1.25 + inter.snapPulse * 1.4, 0);
      const pulse =
        1 +
        smoothOpenRef.current * 0.16 +
        inter.snapPulse * 0.22 +
        Math.sin(t * 3.2) * 0.04;
      core.scale.setScalar(pulse);
    }
    if (coreMat) {
      coreMat.emissiveIntensity =
        0.75 + smoothOpenRef.current * 0.45 + inter.snapPulse * 1.25;
    }

    // Articulate all 8 iris blades from tight aperture (f/16) smoothly wide open (f/1.4) + shutter pulse
    const closedOffset = -0.14;
    const openSpan = 0.56;
    const bladeSwing =
      closedOffset + smoothOpenRef.current * openSpan - inter.snapPulse * 0.4;
    for (let i = 0; i < blades.length; i++) {
      const b = blades[i];
      b.obj.rotation.z = b.baseRotZ + bladeSwing;
    }

    // Throttled live DOM telemetry readout without React re-renders
    if (t - lastUiSyncRef.current > 0.06 || reducedMotion) {
      lastUiSyncRef.current = t;
      if (yawTextRef.current) {
        const deg = Math.round(((smoothYawRef.current * 180) / Math.PI) % 360);
        const signed = deg >= 0 ? `+${String(deg).padStart(2, "0")}°` : `-${String(Math.abs(deg)).padStart(2, "0")}°`;
        yawTextRef.current.textContent = signed;
      }
      if (fStopTextRef.current) {
        const tVal = Math.max(1.4, 16 - smoothOpenRef.current * 14.6 + inter.snapPulse * 4.2);
        fStopTextRef.current.textContent = `T${tVal.toFixed(1)}`;
      }
    }
  });

  return (
    <group ref={rootRef} scale={0.94}>
      <primitive object={clonedModel} />
    </group>
  );
}

useGLTF.preload("/models/loader-emblem.glb");

export function LoaderEmblemCanvas({
  progress,
  reducedMotion,
  yawTextRef,
  fStopTextRef,
  onSnap,
  onReady,
}: {
  progress: number;
  reducedMotion: boolean;
  yawTextRef: React.RefObject<HTMLSpanElement | null>;
  fStopTextRef: React.RefObject<HTMLSpanElement | null>;
  onSnap?: () => void;
  onReady?: () => void;
}) {
  const [dragging, setDragging] = useState(false);
  const interactionRef = useRef({
    pointerX: 0,
    pointerY: 0,
    dragYaw: 0,
    dragPitch: 0,
    spinOffset: 0,
    isDragging: false,
    snapPulse: 0,
  });
  const dragStartRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  const movedRef = useRef(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      interactionRef.current.pointerX = nx;
      interactionRef.current.pointerY = ny;

      if (interactionRef.current.isDragging && dragStartRef.current) {
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) movedRef.current = true;
        interactionRef.current.dragYaw = THREE.MathUtils.clamp(
          dragStartRef.current.yaw + dx * 0.013,
          -1.8,
          1.8
        );
        interactionRef.current.dragPitch = THREE.MathUtils.clamp(
          dragStartRef.current.pitch + dy * 0.013,
          -1.2,
          1.2
        );
      }
    };

    const onUp = () => {
      interactionRef.current.isDragging = false;
      setDragging(false);
      dragStartRef.current = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div
      role="img"
      aria-label="Interactive 3D optical aperture emblem"
      onPointerDown={(e) => {
        movedRef.current = false;
        interactionRef.current.isDragging = true;
        setDragging(true);
        dragStartRef.current = {
          x: e.clientX,
          y: e.clientY,
          yaw: interactionRef.current.dragYaw,
          pitch: interactionRef.current.dragPitch,
        };
      }}
      onClick={() => {
        if (!movedRef.current) {
          interactionRef.current.snapPulse = 1;
          interactionRef.current.spinOffset += Math.PI * 0.35;
          onSnap?.();
        }
      }}
      className={`relative w-52 h-52 sm:w-72 sm:h-72 select-none touch-none transition-transform duration-150 ${
        dragging ? "cursor-grabbing scale-[0.98]" : "cursor-grab"
      }`}
    >
      {/* Rotating calibrated viewfinder degree halo synced to load progress */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55 transition-transform duration-300 ease-out"
        style={{
          transform: reducedMotion
            ? undefined
            : `rotate(${Math.round(progress * 1.4)}deg)`,
        }}
      >
        <circle
          cx="120"
          cy="120"
          r="112"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="0.75"
          strokeDasharray="2 6"
        />
        <circle
          cx="120"
          cy="120"
          r="112"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="1.25"
          strokeDasharray="704"
          strokeDashoffset={704 - (704 * progress) / 100}
          strokeLinecap="round"
        />
      </svg>

      <Canvas
        frameloop="always"
        dpr={[1, 2]}
        camera={{ position: [0, 0, 3.7], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.62} />
        <directionalLight position={[3, 4, 5]} intensity={2.6} color="#ffffff" />
        <directionalLight position={[-3.8, -2, 3]} intensity={1.85} color="#c4b5fd" />
        <pointLight position={[0, 0, 2.4]} intensity={1.6} color="#a78bfa" />
        <Suspense fallback={null}>
          <LoaderEmblemRig
            progress={progress}
            reducedMotion={reducedMotion}
            yawTextRef={yawTextRef}
            fStopTextRef={fStopTextRef}
            onReady={onReady}
            interactionRef={interactionRef}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
