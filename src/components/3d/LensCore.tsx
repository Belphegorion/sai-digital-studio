"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { LENS_EXPLODED_OFFSETS } from "@/3d/poses";
import { stageBus } from "@/store/cameraStage";
import { createStudioMaterialBank } from "./materials";

interface RestNodeTransform {
  obj: THREE.Object3D;
  pos: THREE.Vector3;
  rot: THREE.Euler;
  scale: THREE.Vector3;
}

const APERTURE_NAMES = Array.from({ length: 9 }, (_, i) => `aperture_blade_0${i + 1}`);

export function LensCore({
  enableIdleAndInteractive = true,
  onLoaded,
}: {
  enableIdleAndInteractive?: boolean;
  onLoaded?: () => void;
}) {
  const gltf = useGLTF("/models/lens-core.glb");
  const clonedScene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  const materials = useMemo(() => createStudioMaterialBank(), []);
  const nodesRef = useRef<Map<string, RestNodeTransform>>(new Map());
  const smoothIrisRef = useRef(0.18);
  const smoothExplodeRef = useRef(0);

  useEffect(() => {
    materials.applyToObject(clonedScene);
    const map = new Map<string, RestNodeTransform>();
    clonedScene.traverse((child) => {
      if (child.name) {
        map.set(child.name, {
          obj: child,
          pos: child.position.clone(),
          rot: child.rotation.clone(),
          scale: child.scale.clone(),
        });
      }
    });
    nodesRef.current = map;
    onLoaded?.();
    return () => {
      materials.dispose();
    };
  }, [clonedScene, materials, onLoaded]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const nodes = nodesRef.current;
    if (nodes.size === 0) return;

    // Combine opening hero assembly + user exploded detail state
    const targetExplode = enableIdleAndInteractive
      ? Math.max(stageBus.loadExplode, stageBus.userExploded)
      : 0;
    smoothExplodeRef.current = THREE.MathUtils.lerp(
      smoothExplodeRef.current,
      targetExplode,
      1 - Math.exp(-8 * dt)
    );
    const ex = smoothExplodeRef.current;

    // 1. Apply axial exploded offsets & focus rotation on core barrel/glass parts
    LENS_EXPLODED_OFFSETS &&
      Object.entries(LENS_EXPLODED_OFFSETS).forEach(([name, pose]) => {
        const entry = nodes.get(name);
        if (!entry) return;
        const { obj, pos, rot, scale } = entry;
        obj.position.set(
          pos.x + pose.offset[0] * ex,
          pos.y + pose.offset[1] * ex,
          pos.z + pose.offset[2] * ex
        );

        let extraRotZ = pose.rotation[2] * ex;
        if (enableIdleAndInteractive && name === "ring_focus") {
          extraRotZ += stageBus.focusPullAngle;
        }
        if (enableIdleAndInteractive && name === "ring_aperture") {
          extraRotZ += (smoothIrisRef.current - 0.18) * 0.8;
        }

        obj.rotation.set(
          rot.x + pose.rotation[0] * ex,
          rot.y + pose.rotation[1] * ex,
          rot.z + extraRotZ
        );
        obj.scale.set(
          scale.x * THREE.MathUtils.lerp(1, pose.scale[0], ex),
          scale.y * THREE.MathUtils.lerp(1, pose.scale[1], ex),
          scale.z * THREE.MathUtils.lerp(1, pose.scale[2], ex)
        );
      });

    // 2. Smooth iris diaphragm actuation on lens hover
    const targetIris = enableIdleAndInteractive
      ? stageBus.isHoveringLens
        ? 0.76
        : 0.16
      : 0.16;
    smoothIrisRef.current = THREE.MathUtils.lerp(
      smoothIrisRef.current,
      targetIris,
      1 - Math.exp(-10 * dt)
    );

    const bladeSwing = (smoothIrisRef.current - 0.16) * 0.48;
    const radialExpand = ex * 0.18;
    APERTURE_NAMES.forEach((name, idx) => {
      const entry = nodes.get(name);
      if (!entry) return;
      const angle = (idx * Math.PI * 2) / 9;
      entry.obj.position.set(
        entry.pos.x + Math.cos(angle) * radialExpand,
        entry.pos.y + Math.sin(angle) * radialExpand,
        entry.pos.z + ex * (0.04 - idx * 0.008)
      );
      entry.obj.rotation.set(
        entry.rot.x,
        entry.rot.y,
        entry.rot.z - bladeSwing
      );
    });
  });

  return <primitive object={clonedScene} />;
}

useGLTF.preload("/models/lens-core.glb");
