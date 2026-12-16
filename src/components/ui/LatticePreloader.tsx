"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { OurelMark } from "../OurelMark";

interface LatticePreloaderProps {
  progress: number;
  ready: boolean;
  onExited?: () => void;
}

const LATTICE_DELAYS = [0, 90, 180, 90, 0, 120, 180, 120, 210];

/**
 * Fullscreen obsidian Lattice Preloader + Clip-Path Curtain Reveal:
 * displays clean optical asset loading state (tabular 00-100) while 3D WebGL
 * lens geometry and studio shaders initialize, then lifts via curtain wipe.
 */
export function LatticePreloader({ progress, ready, onExited }: LatticePreloaderProps) {
  const shouldReduce = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    if (!ready) return;
    setExiting(true);
    const doneDelay = shouldReduce ? 220 : 620;
    const t = window.setTimeout(() => {
      setUnmounted(true);
      onExited?.();
    }, doneDelay);
    return () => window.clearTimeout(t);
  }, [ready, shouldReduce, onExited]);

  if (unmounted) return null;

  const displayNum = String(Math.max(0, Math.min(100, Math.round(progress)))).padStart(2, "0");

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Loading Ourel Ads experience, ${displayNum} percent`}
      initial={false}
      animate={
        exiting
          ? shouldReduce
            ? { opacity: 0 }
            : { clipPath: "inset(0 0 100% 0)" }
          : shouldReduce
            ? { opacity: 1 }
            : { clipPath: "inset(0 0 0% 0)" }
      }
      transition={{
        duration: shouldReduce ? 0.2 : 0.58,
        ease: [0.77, 0, 0.175, 1],
      }}
      className={`dark fixed inset-0 z-[80] bg-[#111113] text-white flex flex-col justify-between px-6 py-7 sm:px-10 sm:py-9 select-none ${
        exiting ? "pointer-events-none" : ""
      }`}
    >
      {/* Top Studio Header Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-3">
          <OurelMark size={32} />
          <span className="font-body text-xs font-medium text-white/90">
            Ourel Ads
          </span>
        </div>
        <span className="text-xs font-normal text-white/60">
          New Delhi &amp; Bhopal
        </span>
      </div>

      {/* Center 3x3 Staggered Square Pixel Lattice */}
      <div className="flex flex-col items-center justify-center gap-6 my-auto">
        <div
          aria-hidden="true"
          className="grid grid-cols-3 gap-2.5 sm:gap-3 p-4"
        >
          {LATTICE_DELAYS.map((delayMs, i) => {
            const isCenter = i === 4;
            return (
              <span
                key={i}
                style={{ animationDelay: `${delayMs}ms` }}
                className={`w-4 h-4 sm:w-5 sm:h-5 rounded-[2px] border transition-opacity ${
                  isCenter
                    ? "bg-[#6D28D9] border-white/30 animate-lattice-pulse"
                    : "bg-white/10 border-white/20 animate-lattice-cell"
                }`}
              />
            );
          })}
        </div>
        <p className="text-xs font-normal text-white/70">
          {ready ? "Optics calibrated" : "Calibrating real-time 3D lens assembly"}
        </p>
      </div>

      {/* Bottom 1px Hairline Track & Oversized Tabular Counter */}
      <div className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <span className="text-xs uppercase tracking-[0.16em] text-white/55">
            Real-Time Optical Stage
          </span>
          <div className="flex items-baseline gap-1 font-display">
            <span className="tabular-nums text-5xl sm:text-6xl font-bold tracking-tight leading-none text-white">
              {displayNum}
            </span>
            <span className="text-sm font-medium text-[#A78BFA]">%</span>
          </div>
        </div>

        <div className="relative h-px w-full bg-white/15 overflow-hidden">
          <div
            className="h-full w-full bg-[#7C3AED] origin-left transition-transform duration-150 ease-out will-change-transform"
            style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, progress / 100))})` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
