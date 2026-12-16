"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import {
  CINEMA_PART_POSES,
  MIRRORLESS_PART_POSES,
  RANGEFINDER_PART_POSES,
  type NodeOffsetPose,
} from "@/3d/poses";
import { stageBus } from "@/store/cameraStage";
import { createStudioMaterialBank } from "./materials";

export type CameraVariant = "cinema" | "mirrorless" | "rangefinder";

interface RestNode {
  obj: THREE.Object3D;
  pos: THREE.Vector3;
  rot: THREE.Euler;
  scale: THREE.Vector3;
}

const VARIANT_PATHS: Record<CameraVariant, string> = {
  cinema: "/models/body-cinema.glb",
  mirrorless: "/models/body-mirrorless.glb",
  rangefinder: "/models/body-rangefinder.glb",
};

const VARIANT_POSES: Record<
  CameraVariant,
  Record<string, { enterFrom: NodeOffsetPose; peelTo: NodeOffsetPose }>
> = {
  cinema: CINEMA_PART_POSES,
  mirrorless: MIRRORLESS_PART_POSES,
  rangefinder: RANGEFINDER_PART_POSES,
};

interface CameraBodyProps {
  variant: CameraVariant;
  /** When staticPresence is set (e.g. closing lineup), bypasses scroll-stage visibility & uses static mounted pose */
  staticPresence?: number;
}

export function CameraBody({ variant, staticPresence }: CameraBodyProps) {
  const gltf = useGLTF(VARIANT_PATHS[variant]);
  const clonedScene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  const materials = useMemo(() => createStudioMaterialBank(), []);
  const nodesRef = useRef<Map<string, RestNode>>(new Map());
  const groupRef = useRef<THREE.Group>(null);
  const poseMap = VARIANT_POSES[variant];

  useEffect(() => {
    materials.applyToObject(clonedScene);
    const map = new Map<string, RestNode>();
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
    return () => {
      materials.dispose();
    };
  }, [clonedScene, materials]);

  useFrame(() => {
    const grp = groupRef.current;
    const nodes = nodesRef.current;
    if (!grp || nodes.size === 0) return;

    let presence = 0;
    let peel = 0;

    if (typeof staticPresence === "number") {
      presence = staticPresence;
      peel = 0;
    } else if (variant === "cinema") {
      presence = stageBus.cinemaPresence;
      peel = stageBus.cinemaPeel;
    } else if (variant === "mirrorless") {
      presence = stageBus.mirrorlessPresence;
      peel = stageBus.mirrorlessPeel;
    } else {
      presence = stageBus.rangefinderPresence;
      peel = stageBus.rangefinderPeel;
    }

    const visible = presence > 0.015;
    grp.visible = visible;
    if (!visible) return;

    const enterInv = Math.max(0, 1 - presence);
    const expl = typeof staticPresence === "number" ? 0 : stageBus.userExploded * 0.45;

    Object.entries(poseMap).forEach(([name, spec]) => {
      const entry = nodes.get(name);
      if (!entry) return;
      const { obj, pos, rot, scale } = entry;
      const { enterFrom, peelTo } = spec;

      // Blend from enterFrom (as presence 0->1), rest (1), to peelTo (as peel 0->1), plus mild explode offset
      const ox = enterFrom.offset[0] * enterInv + peelTo.offset[0] * peel + (enterFrom.offset[0] * 0.35) * expl;
      const oy = enterFrom.offset[1] * enterInv + peelTo.offset[1] * peel + (enterFrom.offset[1] * 0.35) * expl;
      const oz = enterFrom.offset[2] * enterInv + peelTo.offset[2] * peel + (enterFrom.offset[2] * 0.35) * expl;

      const rx = enterFrom.rotation[0] * enterInv + peelTo.rotation[0] * peel;
      const ry = enterFrom.rotation[1] * enterInv + peelTo.rotation[1] * peel;
      const rz = enterFrom.rotation[2] * enterInv + peelTo.rotation[2] * peel;

      const sx =
        THREE.MathUtils.lerp(1, enterFrom.scale[0], enterInv) *
        THREE.MathUtils.lerp(1, peelTo.scale[0], peel);
      const sy =
        THREE.MathUtils.lerp(1, enterFrom.scale[1], enterInv) *
        THREE.MathUtils.lerp(1, peelTo.scale[1], peel);
      const sz =
        THREE.MathUtils.lerp(1, enterFrom.scale[2], enterInv) *
        THREE.MathUtils.lerp(1, peelTo.scale[2], peel);

      obj.position.set(pos.x + ox, pos.y + oy, pos.z + oz);
      obj.rotation.set(rot.x + rx, rot.y + ry, rot.z + rz);
      obj.scale.set(scale.x * sx, scale.y * sy, scale.z * sz);
    });
  });

  return (
    <group ref={groupRef}>
      <primitive object={clonedScene} />
    </group>
  );
}
