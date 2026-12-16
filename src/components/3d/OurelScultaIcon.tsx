"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { getSharedStudioEnvTexture } from "./studioEnv";

export type OurelGlyphKey = "O" | "U" | "R" | "E" | "L";

const PREFIX_BY_LETTER: Record<OurelGlyphKey, string> = {
  O: "icon_o_",
  U: "icon_u_",
  R: "icon_r_",
  E: "icon_e_",
  L: "icon_l_",
};

function IconRig({
  letter,
  hovered,
  reducedMotion,
  pointerRef,
}: {
  letter: OurelGlyphKey;
  hovered: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const { scene } = useThree();
  const gltf = useGLTF("/models/ourel-icons.glb");
  const groupRef = useRef<THREE.Group>(null);
  const partsRef = useRef<
    Map<string, { obj: THREE.Object3D; pos: THREE.Vector3; rot: THREE.Euler }>
  >(new Map());
  const clockRef = useRef(0);
  const tiltRef = useRef({ x: 0.16, y: -0.2 });

  useEffect(() => {
    scene.environment = getSharedStudioEnvTexture();
  }, [scene]);

  const { subsetGroup, ownMaterials } = useMemo(() => {
    const grp = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e1e5f2"),
      metalness: 0.62,
      roughness: 0.2,
    });
    const slateMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#9ca3af"),
      metalness: 0.56,
      roughness: 0.26,
    });
    const champagneMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#b69cff"),
      metalness: 0.58,
      roughness: 0.2,
      emissive: new THREE.Color("#4c1d95"),
      emissiveIntensity: 0.38,
    });
    const violetMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#9333ea"),
      metalness: 0.24,
      roughness: 0.16,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      emissive: new THREE.Color("#7c3aed"),
      emissiveIntensity: 0.92,
    });

    const prefix = PREFIX_BY_LETTER[letter];
    gltf.scene.traverse((child) => {
      if (
        child instanceof THREE.Mesh &&
        (child.name.startsWith(prefix) || child.parent?.name?.startsWith(prefix))
      ) {
        const clone = child.clone(true);
        const origName =
          child.material instanceof THREE.Material ? child.material.name : "";
        if (origName.includes("violet_index")) {
          clone.material = violetMat;
        } else if (origName.includes("champagne")) {
          clone.material = champagneMat;
        } else if (origName.includes("anodized")) {
          clone.material = slateMat;
        } else {
          clone.material = steelMat;
        }
        grp.add(clone);
      }
    });

    return {
      subsetGroup: grp,
      ownMaterials: [steelMat, slateMat, champagneMat, violetMat],
    };
  }, [gltf.scene, letter]);

  useEffect(() => {
    const map = new Map<
      string,
      { obj: THREE.Object3D; pos: THREE.Vector3; rot: THREE.Euler }
    >();
    subsetGroup.traverse((c) => {
      if (c.name) {
        map.set(c.name, { obj: c, pos: c.position.clone(), rot: c.rotation.clone() });
      }
    });
    partsRef.current = map;

    return () => {
      ownMaterials.forEach((m) => m.dispose());
    };
  }, [ownMaterials, subsetGroup]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!reducedMotion) {
      clockRef.current += dt * (hovered ? 1.85 : 1.0);
    }
    const t = clockRef.current;
    const parts = partsRef.current;

    if (groupRef.current) {
      const targetRotX = 0.16 - pointerRef.current.y * (hovered ? 0.28 : 0.08);
      const targetRotY = -0.2 + pointerRef.current.x * (hovered ? 0.34 : 0.1);
      const damp = 1 - Math.exp(-8 * dt);
      tiltRef.current.x = THREE.MathUtils.lerp(tiltRef.current.x, targetRotX, damp);
      tiltRef.current.y = THREE.MathUtils.lerp(tiltRef.current.y, targetRotY, damp);

      groupRef.current.position.y = reducedMotion ? 0 : Math.sin(t * 1.45) * 0.035;
      if (letter === "E" && !reducedMotion) {
        groupRef.current.rotation.set(
          tiltRef.current.x,
          tiltRef.current.y + Math.sin(t * 0.85) * 0.22,
          0
        );
      } else {
        groupRef.current.rotation.set(tiltRef.current.x, tiltRef.current.y, 0);
      }
    }

    if (reducedMotion) return;

    if (letter === "O") {
      const core = parts.get("icon_o_core");
      const rA = parts.get("icon_o_ring_a");
      const rB = parts.get("icon_o_ring_b");
      if (core) core.obj.rotation.set(t * 0.75, t * 1.15, 0);
      if (rA) rA.obj.rotation.set(rA.rot.x + t * 0.85, rA.rot.y + Math.sin(t * 0.7) * 0.45, t * 0.35);
      if (rB) rB.obj.rotation.set(rB.rot.x - t * 0.65, rB.rot.y + t * 0.9, 0);
    } else if (letter === "U") {
      // Interlocking involute 12:16 gears spinning cleanly around Three.js Z axis
      const gA = parts.get("icon_u_gear_a");
      const gB = parts.get("icon_u_gear_b");
      if (gA) gA.obj.rotation.set(gA.rot.x, gA.rot.y, gA.rot.z + t * 1.15);
      if (gB) gB.obj.rotation.set(gB.rot.x, gB.rot.y, gB.rot.z - t * (1.15 * (12 / 16)) + 0.196);
    } else if (letter === "R") {
      // Parabolic dish sweeps azimuth while twin signal toruses pulse strictly inside viewport bounds
      const dish = parts.get("icon_r_dish");
      const w1 = parts.get("icon_r_wave_1");
      const w2 = parts.get("icon_r_wave_2");
      if (dish) {
        dish.obj.rotation.set(
          dish.rot.x + Math.sin(t * 1.15) * 0.12,
          dish.rot.y + Math.cos(t * 0.85) * 0.18,
          dish.rot.z
        );
      }
      const p1 = (t * 0.62) % 1;
      const p2 = (t * 0.62 + 0.5) % 1;
      if (w1) {
        w1.obj.scale.setScalar(0.76 + p1 * 0.44);
        w1.obj.position.set(w1.pos.x, w1.pos.y + p1 * 0.14, w1.pos.z + p1 * 0.14);
      }
      if (w2) {
        w2.obj.scale.setScalar(0.74 + p2 * 0.42);
        w2.obj.position.set(w2.pos.x, w2.pos.y + p2 * 0.16, w2.pos.z + p2 * 0.16);
      }
    } else if (letter === "E") {
      // Cinema clapper bar hinges UPWARD around Three.js Z pivot and snaps sharply shut
      const clapper = parts.get("icon_e_clapper");
      const cycle = (t * 0.82) % 1;
      const openAngle =
        cycle < 0.55
          ? Math.sin((cycle / 0.55) * (Math.PI / 2)) * 0.44
          : cycle < 0.68
            ? (1 - (cycle - 0.55) / 0.13) * 0.44
            : 0;
      if (clapper) {
        clapper.obj.rotation.set(clapper.rot.x, clapper.rot.y, clapper.rot.z + openAngle);
      }
    } else if (letter === "L") {
      const rA = parts.get("icon_l_ring_a");
      const rB = parts.get("icon_l_ring_b");
      const core = parts.get("icon_l_core");
      if (rA) rA.obj.rotation.set(rA.rot.x + t * 0.55, rA.rot.y + t * 0.88, 0);
      if (rB) rB.obj.rotation.set(rB.rot.x - t * 0.68, rB.rot.y + t * 0.48, 0);
      if (core) {
        core.obj.rotation.set(0, t * 1.45, 0);
        core.obj.position.y = core.pos.y + Math.sin(t * 2.1) * 0.055;
      }
    }
  });

  return (
    <group ref={groupRef} scale={0.86} rotation={[0.16, -0.2, 0]}>
      <primitive object={subsetGroup} />
    </group>
  );
}

useGLTF.preload("/models/ourel-icons.glb");

/**
 * Compact WebGL Viewport rendering an animated 3D Sculta glyph inside ScrollStack.
 * Initializes once near the viewport to avoid WebGL context churn during sticky stacking,
 * runs frameloop only while in view, and supports pointer tilt & hover speed boost.
 */
export function OurelScultaIcon({
  letter,
  hovered = false,
}: {
  letter: OurelGlyphKey;
  hovered?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [hasEntered, setHasEntered] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [localHover, setLocalHover] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      setInView(true);
      return;
    }

    const warmObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
        }
      },
      { rootMargin: "320px 0px", threshold: 0.01 }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.02 }
    );

    warmObserver.observe(el);
    activeObserver.observe(el);

    return () => {
      warmObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      onPointerEnter={() => setLocalHover(true)}
      onPointerLeave={() => {
        setLocalHover(false);
        pointerRef.current = { x: 0, y: 0 };
      }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
          y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1,
        };
      }}
      className="w-20 h-20 sm:w-24 sm:h-24 rounded-[12px] bg-[#14131B] border border-white/15 flex items-center justify-center shrink-0 overflow-hidden"
    >
      {hasEntered && (
        <Canvas
          frameloop={inView && !reduced ? "always" : "demand"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.1, 2.75], fov: 36 }}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.62} />
          <hemisphereLight args={["#f3e8ff", "#1f1d2b", 1.1]} />
          <directionalLight position={[2.4, 3.2, 4]} intensity={2.4} color="#ffffff" />
          <directionalLight position={[-3, 1.5, -2]} intensity={1.5} color="#c4b5fd" />
          <Suspense fallback={null}>
            <IconRig
              letter={letter}
              hovered={hovered || localHover}
              reducedMotion={reduced}
              pointerRef={pointerRef}
            />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
