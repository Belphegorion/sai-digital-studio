"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useGLTF } from "@react-three/drei";
import { OurelMark } from "../OurelMark";
import { CONFIRMED_CLIENTS, WORK_PROJECTS } from "@/data/ourel";
import { useCameraStageStore } from "@/store/cameraStage";

const LoaderEmblemCanvas = dynamic(
  () => import("../3d/LoaderEmblemCanvas").then((m) => m.LoaderEmblemCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        role="img"
        aria-label="Interactive 3D optical aperture emblem"
        className="w-52 h-52 sm:w-72 sm:h-72 flex items-center justify-center"
      >
        <div className="w-44 h-44 rounded-full border border-white/15 bg-white/[0.02] flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#7C3AED]/30 border border-[#A78BFA]/50" />
        </div>
      </div>
    ),
  }
);

const GLB_ASSETS = [
  "/models/loader-emblem.glb",
  "/models/lens-core.glb",
  "/models/body-cinema.glb",
  "/models/body-mirrorless.glb",
  "/models/body-rangefinder.glb",
  "/models/ourel-icons.glb",
];

const STATIC_IMAGE_ASSETS = [
  "/images/posters/stage-0-lens.png",
  "/images/posters/stage-1-cinema.png",
  "/images/posters/stage-2-mirrorless.png",
  "/images/posters/stage-3-rangefinder.png",
  "/images/editorial/hero-bg.webp",
  "/images/editorial/who-we-are.jpg",
  "/images/editorial/why-choose.jpg",
];

const OUREL_BEATS = [
  { letter: "O", label: "Outreach" },
  { letter: "U", label: "Understanding" },
  { letter: "R", label: "Reach" },
  { letter: "E", label: "Engagement" },
  { letter: "L", label: "Loyalty" },
];

declare global {
  interface Window {
    __ourelPreloaded?: boolean;
  }
}

/**
 * Fullscreen Obsidian Studio Preloader Curtain:
 * - Preloads all 6 Sculta GLBs, all campaign stills, partner logos, and fonts.
 * - Holds an intentional 2.8s showcase window so visitors can orbit/tap the Sculta 3D iris
 *   and watch the O-U-R-E-L optical telemetry sequence smoothly count 00 -> 100.
 * - Exits via a sharp 580ms upward clip-path curtain wipe directly into Stage 0.
 */
export function AssetPreloader() {
  const setAssetsReady = useCameraStageStore((s) => s.setAssetsReady);
  const setLoadPercent = useCameraStageStore((s) => s.setLoadPercent);

  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  const yawTextRef = useRef<HTMLSpanElement>(null);
  const fStopTextRef = useRef<HTMLSpanElement>(null);
  const finishedRef = useRef(false);
  const realRatioRef = useRef(0);
  const emblemReadyTsRef = useRef<number | null>(null);

  const allAssets = useMemo(() => {
    const imgs = new Set<string>([
      ...STATIC_IMAGE_ASSETS,
      ...CONFIRMED_CLIENTS.map((c) => c.logo),
      ...WORK_PROJECTS.map((p) => p.poster),
    ]);
    return {
      glbs: GLB_ASSETS,
      images: Array.from(imgs),
    };
  }, []);

  const totalAssets = allAssets.glbs.length + allAssets.images.length + 1;

  const finishPreload = useMemo(
    () => (instant = false) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      window.__ourelPreloaded = true;
      setProgress(100);
      setLoadPercent(100);
      setAssetsReady(true);

      if (instant) {
        document.documentElement.dataset.preloaded = "true";
        setVisible(false);
        return;
      }

      setExiting(true);
      window.setTimeout(() => {
        document.documentElement.dataset.preloaded = "true";
        setVisible(false);
      }, 620);
    },
    [setAssetsReady, setLoadPercent]
  );

  useEffect(() => {
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mqReduce.matches);

    if (window.__ourelPreloaded) {
      finishPreload(true);
      return;
    }

    let cancelled = false;
    let completed = 0;
    let assetsDone = false;
    const minTotalMs = mqReduce.matches ? 220 : 3200;
    const minInteractiveEmblemMs = mqReduce.matches ? 0 : 2200;
    const startTs = performance.now();

    const bumpAsset = () => {
      if (cancelled) return;
      completed = Math.min(totalAssets, completed + 1);
      setLoadedCount(completed);
      realRatioRef.current = completed / totalAssets;
    };

    GLB_ASSETS.forEach((url) => {
      try {
        useGLTF.preload(url);
      } catch {
        // fallback fetch warms HTTP cache cleanly
      }
    });

    const glbPromises = allAssets.glbs.map((url) =>
      fetch(url, { cache: "force-cache" })
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .catch(() => null)
        .finally(bumpAsset)
    );

    const imgPromises = allAssets.images.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          const doneImg = () => {
            bumpAsset();
            resolve();
          };
          img.onload = doneImg;
          img.onerror = doneImg;
          img.src = src;
          if (img.complete) doneImg();
        })
    );

    const fontPromise = (document.fonts?.ready ?? Promise.resolve()).finally(bumpAsset);

    Promise.all([...glbPromises, ...imgPromises, fontPromise]).then(() => {
      assetsDone = true;
    });

    // Smoothly pace displayed percentage across both real asset loading and the 2.8s studio hold
    let rafId = 0;
    const tick = () => {
      if (cancelled || finishedRef.current) return;
      const elapsed = performance.now() - startTs;
      const emblemElapsed =
        emblemReadyTsRef.current !== null ? performance.now() - emblemReadyTsRef.current : 0;

      const totalMet = elapsed >= minTotalMs;
      const emblemMet =
        minInteractiveEmblemMs === 0 ||
        (emblemReadyTsRef.current !== null && emblemElapsed >= minInteractiveEmblemMs);

      // Blend clock smoothly up to ~90% while waiting for emblem + interactive window, then resolve cleanly to 100
      const timeRatio = Math.min(1, elapsed / minTotalMs);
      const emblemRatio =
        minInteractiveEmblemMs === 0
          ? 1
          : Math.min(1, emblemElapsed / minInteractiveEmblemMs);
      const holdRatio = emblemReadyTsRef.current !== null ? Math.min(timeRatio, emblemRatio) : timeRatio * 0.72;
      const easedHold = 1 - Math.pow(1 - holdRatio, 2.0);
      const effectiveRatio = assetsDone
        ? easedHold
        : Math.min(0.92, Math.min(easedHold, realRatioRef.current * 0.96 + 0.08));
      const nextPct = Math.min(100, Math.round(effectiveRatio * 100));

      setProgress(nextPct);
      setLoadPercent(nextPct);

      if (assetsDone && totalMet && emblemMet) {
        finishPreload(mqReduce.matches);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    // Safety fallback cap so slow/headless connections still enter cleanly
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) finishPreload(mqReduce.matches);
    }, 6800);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
    };
  }, [allAssets, finishPreload, setLoadPercent, totalAssets]);

  if (!visible) return null;

  const activeBeatIndex = Math.min(4, Math.floor((progress / 100) * 4.99));
  const phaseText =
    progress < 32
      ? "Calibrating Sculta 3D optics"
      : progress < 68
        ? "Loading campaign photography & reels"
        : progress < 96
          ? "Locking cinema stage timeline"
          : "Stage ready · One Take";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading Ourel Ads studio experience, ${progress} percent`}
      style={{
        clipPath: exiting ? "inset(0 0 100% 0)" : "inset(0 0 0% 0)",
        opacity: reducedMotion && exiting ? 0 : 1,
        transition: reducedMotion
          ? "opacity 220ms ease-out"
          : "clip-path 580ms cubic-bezier(0.77, 0, 0.175, 1)",
      }}
      className="fixed inset-0 z-[80] bg-[#070709] text-[#F4F3F8] flex flex-col justify-between px-5 sm:px-10 py-6 sm:py-8 overflow-hidden select-none"
    >
      {/* Atmospheric studio key/rim radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(124, 58, 237, 0.20) 0%, rgba(124, 58, 237, 0.05) 30%, transparent 62%)",
        }}
      />

      {/* Top Studio Header Bar */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <OurelMark size={32} />
          <div className="flex flex-col">
            <span className="font-body font-semibold text-xs sm:text-sm tracking-[0.14em] uppercase text-white/95">
              Ourel Ads
            </span>
            <span className="text-[11px] text-white/50">
              New Delhi · Bhopal
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => finishPreload(true)}
          className="inline-flex items-center min-h-[44px] px-4 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#A78BFA] hover:text-white text-xs font-medium text-white/80 transition-colors"
        >
          Skip intro →
        </button>
      </div>

      {/* Center Stage: Interactive Sculta 3D Kinetic Iris + Flanking Live Telemetry */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-5 my-auto">
        <div className="relative flex items-center justify-center gap-1.5 sm:gap-10">
          {/* Left telemetry readout (visible across desktop & compact mobile) */}
          <div className="flex flex-col items-end text-right min-w-[52px] sm:min-w-[116px] space-y-1">
            <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-white/45">
              Aperture
            </span>
            <span
              ref={fStopTextRef}
              className="font-display text-sm sm:text-xl font-medium tabular-nums text-[#C4B5FD]"
            >
              T16.0
            </span>
          </div>

          <div className="relative flex items-center justify-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 w-px h-2 bg-white/30"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2.5 w-px h-2 bg-white/30"
            />
            {snapCount > 0 && (
              <span
                key={snapCount}
                aria-hidden="true"
                className="pointer-events-none absolute w-40 h-40 sm:w-52 sm:h-52 rounded-full border border-[#A78BFA]/60 animate-ping"
                style={{ animationDuration: "520ms", animationIterationCount: 1 }}
              />
            )}
            <LoaderEmblemCanvas
              progress={progress}
              reducedMotion={reducedMotion}
              yawTextRef={yawTextRef}
              fStopTextRef={fStopTextRef}
              onSnap={() => setSnapCount((c) => c + 1)}
              onReady={() => {
                if (emblemReadyTsRef.current === null) {
                  emblemReadyTsRef.current = performance.now();
                }
              }}
            />
          </div>

          {/* Right gimbal telemetry readout (visible across desktop & compact mobile) */}
          <div className="flex flex-col items-start text-left min-w-[52px] sm:min-w-[116px] space-y-1">
            <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-white/45">
              Yaw
            </span>
            <span
              ref={yawTextRef}
              className="font-display text-sm sm:text-xl font-medium tabular-nums text-white/90"
            >
              +00°
            </span>
          </div>
        </div>

        {/* O-U-R-E-L Beat Sequencer & Staggered Lattice Cue */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-1.5 sm:gap-2.5" aria-hidden="true">
            {OUREL_BEATS.map((beat, idx) => {
              const reached = idx <= activeBeatIndex;
              return (
                <div
                  key={beat.letter}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium transition-colors duration-200 ${
                    reached
                      ? "border-[#8B5CF6]/60 bg-[#7C3AED]/15 text-white"
                      : "border-white/10 bg-white/[0.02] text-white/35"
                  }`}
                >
                  <span className="font-display font-semibold">{beat.letter}</span>
                  <span className="hidden sm:inline">{beat.label}</span>
                </div>
              );
            })}
          </div>

          <p className="text-xs font-medium text-white/60">
            {snapCount > 0
              ? `Shutter snap ×${snapCount} · Drag to orbit 3D aperture`
              : `Drag or tap 3D iris · ${phaseText}`}
          </p>
        </div>
      </div>

      {/* Bottom Telemetry Strip + 1px Razor Hairline Progress */}
      <div className="relative z-10 space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-white/60 tabular-nums">
              {String(loadedCount).padStart(2, "0")} / {String(totalAssets).padStart(2, "0")} studio assets
            </p>
            <p className="text-xs text-[#C4B5FD]">
              {phaseText}
            </p>
          </div>

          <p className="font-display text-5xl sm:text-7xl font-semibold tracking-[-0.04em] leading-none tabular-nums text-white">
            {String(progress).padStart(2, "0")}
          </p>
        </div>

        <div className="relative w-full h-px bg-white/15 overflow-hidden">
          <div
            className="h-full w-full bg-[#8B5CF6] origin-left transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${Math.max(0.02, progress / 100)})` }}
          />
        </div>
      </div>
    </div>
  );
}
