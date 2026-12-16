"use client";

import { create } from "zustand";
import type { CameraStageId } from "@/motion/config";

/**
 * High-frequency 60fps signal bus read directly inside R3F useFrame without
 * causing React tree re-renders on scroll, pointer move, or GSAP scrub updates.
 */
export const stageBus = {
  // Master normalized scroll progress across the camera choreography [0..1]
  masterProgress: 0,
  // Stage blend factors driven smoothly by GSAP timeline
  cinemaPresence: 0,
  cinemaPeel: 0,
  mirrorlessPresence: 0,
  mirrorlessPeel: 0,
  rangefinderPresence: 0,
  rangefinderPeel: 0,
  lineupBlend: 0,
  footerFade: 0,

  // Global rig placement driven by scroll: Hero starts slightly lower so centered H1 reads clearly above/behind the hood
  rigPosX: 0,
  rigPosY: -0.42,
  rigPosZ: 0,
  rigRotX: 0.1,
  rigRotY: -0.34,
  rigRotZ: 0,
  rigScale: 0.98,

  // Load assembly transition (1 -> 0 over opening timeline)
  loadExplode: 1,
  // User exploded toggle (0 -> 1 smoothly interpolated)
  userExploded: 0,

  // Pointer & interactive lens parameters
  pointerX: 0,
  pointerY: 0,
  dragYaw: 0,
  dragPitch: 0,
  dragVelYaw: 0,
  dragVelPitch: 0,
  isDragging: false,
  isHoveringLens: false,
  irisClosedAmount: 0.18,
  focusPullAngle: 0,

  // On-demand invalidation hook set by R3F Canvas inner controller
  invalidateFn: null as (() => void) | null,
};

export function invalidateLensScene() {
  stageBus.invalidateFn?.();
}

interface CameraStageState {
  activeStage: CameraStageId;
  isExploded: boolean;
  activeHotspotId: string | null;
  webglSupported: boolean;
  assetsReady: boolean;
  loadPercent: number;
  cursorInLens: boolean;
  scrollToStageHandler: ((stage: CameraStageId) => void) | null;

  setActiveStage: (stage: CameraStageId) => void;
  toggleExploded: (next?: boolean) => void;
  setActiveHotspotId: (id: string | null) => void;
  setWebglSupported: (supported: boolean) => void;
  setAssetsReady: (ready: boolean) => void;
  setLoadPercent: (pct: number) => void;
  setCursorInLens: (inside: boolean) => void;
  setScrollToStageHandler: (fn: ((stage: CameraStageId) => void) | null) => void;
}

export const useCameraStageStore = create<CameraStageState>((set) => ({
  activeStage: 0,
  isExploded: false,
  activeHotspotId: null,
  webglSupported: true,
  assetsReady: false,
  loadPercent: 8,
  cursorInLens: false,
  scrollToStageHandler: null,

  setActiveStage: (activeStage) =>
    set((s) => (s.activeStage === activeStage ? s : { activeStage, activeHotspotId: null })),
  toggleExploded: (next) =>
    set((s) => {
      const target = typeof next === "boolean" ? next : !s.isExploded;
      invalidateLensScene();
      return { isExploded: target };
    }),
  setActiveHotspotId: (activeHotspotId) => set({ activeHotspotId }),
  setWebglSupported: (webglSupported) => set({ webglSupported }),
  setAssetsReady: (assetsReady) => set({ assetsReady }),
  setLoadPercent: (loadPercent) => set({ loadPercent }),
  setCursorInLens: (cursorInLens) => set({ cursorInLens }),
  setScrollToStageHandler: (scrollToStageHandler) => set({ scrollToStageHandler }),
}));
