"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { PORTFOLIO_ITEMS, SHOWCASE_HIGHLIGHTS, SITE_INFO } from "@/data/saiStudio";
import { SaiLogo } from "../SaiLogo";
import { useCameraStageStore } from "@/store/cameraStage";

const CORE_CAMERA_GLBS = [
  "/models/lens-core.glb",
  "/models/body-cinema.glb",
  "/models/body-mirrorless.glb",
  "/models/body-rangefinder.glb",
];

const DISCIPLINE_CHAPTERS = [
  "Wedding",
  "Pre-Wedding",
  "Candid",
  "Fashion",
  "Films",
];

declare global {
  interface Window {
    __sdsPreloaded?: boolean;
  }
}

/**
 * Custom Silk Ivory & Champagne Gold Couture Preloader Curtain (zero clunky 3D gears):
 * frames Sai Digital Studio's authentic circular folk-iris mark inside a rotating
 * hairline compass gauge synced to real asset loading and lining serif numerals (00 -> 100),
 * exiting smoothly via a 580ms upward silk clip-path wipe.
 */
export function AssetPreloader() {
  const setAssetsReady = useCameraStageStore((s) => s.setAssetsReady);
  const setLoadPercent = useCameraStageStore((s) => s.setLoadPercent);

  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const finishedRef = useRef(false);
  const realRatioRef = useRef(0);

  const allAssets = useMemo(() => {
    const imgs = new Set<string>([
      "/images/brand/logo.png",
      "/images/sai/og-cover.jpg",
      "/images/sai/biswal.jpg",
      ...SHOWCASE_HIGHLIGHTS.map((h) => h.image),
      ...PORTFOLIO_ITEMS.map((p) => p.image),
    ]);
    return {
      glbs: CORE_CAMERA_GLBS,
      images: Array.from(imgs),
    };
  }, []);

  const totalAssets = allAssets.glbs.length + allAssets.images.length + 1;

  const finishPreload = useMemo(
    () => (instant = false) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      window.__sdsPreloaded = true;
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
      }, 600);
    },
    [setAssetsReady, setLoadPercent]
  );

  useEffect(() => {
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mqReduce.matches);

    if (window.__sdsPreloaded) {
      finishPreload(true);
      return;
    }

    let cancelled = false;
    let completed = 0;
    let assetsDone = false;
    const minShowcaseMs = mqReduce.matches ? 200 : 2500;
    const startTs = performance.now();

    const bumpAsset = () => {
      if (cancelled) return;
      completed = Math.min(totalAssets, completed + 1);
      setLoadedCount(completed);
      realRatioRef.current = completed / totalAssets;
    };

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

    let rafId = 0;
    const tick = () => {
      if (cancelled || finishedRef.current) return;
      const elapsed = performance.now() - startTs;
      const timeRatio = Math.min(1, elapsed / minShowcaseMs);
      const easedTime = 1 - Math.pow(1 - timeRatio, 2.15);
      const effectiveRatio = assetsDone
        ? easedTime
        : Math.min(0.94, Math.min(easedTime, realRatioRef.current * 0.96 + 0.06));
      const nextPct = Math.min(100, Math.round(effectiveRatio * 100));

      setProgress(nextPct);
      setLoadPercent(nextPct);

      if (assetsDone && elapsed >= minShowcaseMs) {
        finishPreload(mqReduce.matches);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) finishPreload(mqReduce.matches);
    }, 5200);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
    };
  }, [allAssets, finishPreload, setLoadPercent, totalAssets]);

  useEffect(() => {
    const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mqFine.matches || reducedMotion) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      setTilt({ x: nx * 6, y: ny * 6 });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  if (!visible) return null;

  const activeChapter = Math.min(4, Math.floor((progress / 100) * 4.99));
  const circumference = 2 * Math.PI * 104;
  const phaseLabel =
    progress < 34
      ? "Preparing cinema optics & silk frames"
      : progress < 72
        ? "Curating Odisha wedding stories"
        : progress < 96
          ? "Calibrating portrait & colour profiles"
          : "Welcome to Sai Digital Studio";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading Sai Digital Studio experience, ${progress} percent`}
      style={{
        clipPath: exiting ? "inset(0 0 100% 0)" : "inset(0 0 0% 0)",
        opacity: reducedMotion && exiting ? 0 : 1,
        transition: reducedMotion
          ? "opacity 220ms ease-out"
          : "clip-path 580ms cubic-bezier(0.77, 0, 0.175, 1)",
      }}
      className="fixed inset-0 z-[80] bg-[var(--bg-canvas)] text-[var(--ink-primary)] flex flex-col justify-between px-5 sm:px-10 py-6 sm:py-8 overflow-hidden select-none"
    >
      {/* Subtle sunlit golden champagne radial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(201, 162, 77, 0.16) 0%, rgba(201, 162, 77, 0.04) 32%, transparent 66%)",
        }}
      />

      {/* Top Atelier Header */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <SaiLogo size={36} />
          <div className="flex flex-col">
            <span className="font-display text-base font-semibold tracking-tight text-[var(--ink-primary)]">
              {SITE_INFO.brand}
            </span>
            <span className="text-[11px] text-[var(--ink-muted)]">
              Est. {SITE_INFO.founded} · Jagatsinghpur, Odisha
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => finishPreload(true)}
          className="inline-flex items-center min-h-[44px] px-4 rounded-full border border-[var(--rule-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--ink-primary)] transition-colors"
        >
          Skip intro →
        </button>
      </div>

      {/* Center Couture Viewfinder & Official Folk-Iris Compass Gauge (Zero Mechanical Gears) */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 my-auto">
        <div
          aria-label="Sai Digital Studio bespoke aperture frame"
          className="relative w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center"
          style={
            reducedMotion
              ? undefined
              : {
                  transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
                  transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                }
          }
        >
          {/* Thin architectural viewfinder corner brackets */}
          <span aria-hidden="true" className="absolute top-2 left-2 w-4 h-4 border-t border-l border-[var(--accent-metallic)]" />
          <span aria-hidden="true" className="absolute top-2 right-2 w-4 h-4 border-t border-r border-[var(--accent-metallic)]" />
          <span aria-hidden="true" className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-[var(--accent-metallic)]" />
          <span aria-hidden="true" className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-[var(--accent-metallic)]" />

          {/* Dual Champagne-Gold Focus & Compass SVG Gauge */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 240"
            className="w-full h-full"
          >
            <circle
              cx="120"
              cy="120"
              r="104"
              fill="none"
              stroke="rgba(133, 97, 24, 0.14)"
              strokeWidth="1"
            />
            <circle
              cx="120"
              cy="120"
              r="94"
              fill="none"
              stroke="rgba(201, 162, 77, 0.32)"
              strokeWidth="0.8"
              strokeDasharray="2 7"
              className="origin-center animate-compass-slow"
            />
            <circle
              cx="120"
              cy="120"
              r="104"
              fill="none"
              stroke="var(--accent-metallic)"
              strokeWidth="1.6"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - (circumference * progress) / 100}
              strokeLinecap="round"
              transform="rotate(-90 120 120)"
            />
          </svg>

          {/* Centered Brand Heritage Medallion */}
          <div
            className="absolute flex items-center justify-center rounded-full bg-[#FAF7F0] border border-[#C9A24D]/55 p-3 shadow-[0_12px_36px_rgba(133,97,24,0.14)]"
            style={{
              width: "126px",
              height: "126px",
              transform: reducedMotion
                ? undefined
                : `rotate(${Math.round(progress * 0.45)}deg) scale(${0.96 + (progress / 100) * 0.05})`,
              transition: "transform 180ms ease-out",
            }}
          >
            <img
              src="/images/brand/logo.png"
              alt="Sai Digital Studio ceremonial aperture mark"
              width={110}
              height={110}
              className="w-full h-full object-contain rounded-full"
            />
          </div>
        </div>

        {/* Poetic Discipline Pills */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2" aria-hidden="true">
            {DISCIPLINE_CHAPTERS.map((label, idx) => {
              const reached = idx <= activeChapter;
              return (
                <span
                  key={label}
                  className={`px-3 py-1 rounded-full border text-[11px] font-medium transition-colors duration-200 ${
                    reached
                      ? "border-[var(--accent-metallic)] bg-[var(--accent-subtle)] text-[var(--ink-primary)]"
                      : "border-[var(--rule-hairline)] bg-transparent text-[var(--ink-muted)]"
                  }`}
                >
                  {label}
                </span>
              );
            })}
          </div>
          <p className="font-accent text-base sm:text-lg text-[var(--ink-secondary)]">
            {phaseLabel}
          </p>
        </div>
      </div>

      {/* Bottom Editorial Telemetry Strip + 1px Champagne Gold Progress Rule */}
      <div className="relative z-10 space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-[var(--ink-muted)] tabular-slate">
              {String(loadedCount).padStart(2, "0")} / {String(totalAssets).padStart(2, "0")} curated assets
            </p>
            <p className="text-xs font-medium text-[var(--accent)]">
              Jagatsinghpur · Cuttack · Bhubaneswar · Puri · Paradeep
            </p>
          </div>

          <p className="font-display text-5xl sm:text-7xl font-semibold tracking-[-0.03em] leading-none text-[var(--ink-primary)]">
            {String(progress).padStart(2, "0")}
          </p>
        </div>

        <div className="relative w-full h-px bg-[var(--rule-hairline)] overflow-hidden">
          <div
            className="h-full w-full bg-[var(--accent-metallic)] origin-left transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${Math.max(0.02, progress / 100)})` }}
          />
        </div>
      </div>
    </div>
  );
}
