"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import type { WorkProject } from "@/data/ourel";

interface CoverflowWorkCarouselProps {
  projects: WorkProject[];
  onPlayReel: (project: WorkProject) => void;
}

/**
 * 3D Perspective Coverflow Gallery with Apple-physics momentum projection,
 * horizontal wheel / two-finger trackpad scrolling, direct pointer drag,
 * interactive scrub track, and keyboard controls.
 */
export function CoverflowWorkCarousel({ projects, onPlayReel }: CoverflowWorkCarouselProps) {
  const shouldReduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);

  const count = projects.length;
  const safeIdx = active >= count ? 0 : active;

  const goTo = (nextIdx: number) => {
    if (count === 0) return;
    setActive(((nextIdx % count) + count) % count);
  };

  const goPrev = () => goTo(safeIdx - 1);
  const goNext = () => goTo(safeIdx + 1);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || count <= 1) return;

    const onWheel = (e: WheelEvent) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const horizontalIntent = absX > absY || e.shiftKey;
      if (!horizontalIntent) return;

      e.preventDefault();
      const delta = absX > absY ? e.deltaX : e.deltaY;
      wheelAccumRef.current += delta;

      const now = performance.now();
      if (now - wheelLockRef.current < 260) return;

      if (wheelAccumRef.current > 36) {
        wheelAccumRef.current = 0;
        wheelLockRef.current = now;
        setActive((prev) => (prev + 1) % count);
      } else if (wheelAccumRef.current < -36) {
        wheelAccumRef.current = 0;
        wheelLockRef.current = now;
        setActive((prev) => (prev - 1 + count) % count);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [count]);

  // Apple Designing Fluid Interfaces momentum projection for drag flicks
  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const deceleration = 0.996;
    const projectedOffset = info.offset.x + (info.velocity.x / 1000) * (deceleration / (1 - deceleration));
    if (projectedOffset < -180 || info.velocity.x < -550) {
      const steps = projectedOffset < -460 ? 2 : 1;
      goTo(safeIdx + steps);
    } else if (projectedOffset > 180 || info.velocity.x > 550) {
      const steps = projectedOffset > 460 ? 2 : 1;
      goTo(safeIdx - steps);
    } else if (info.offset.x < -40) {
      goNext();
    } else if (info.offset.x > 40) {
      goPrev();
    }
  };

  if (count === 0) return null;
  const activeProject = projects[safeIdx];

  return (
    <div className="space-y-6">
      {/* 3D Perspective Coverflow Stage — Drag, Horizontal Wheel, or Click Neighbors */}
      <div
        ref={stageRef}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goNext();
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goPrev();
          }
        }}
        aria-roledescription="carousel"
        aria-label="Featured work showcase — drag, scroll sideways, or use arrow keys"
        className="relative h-[340px] sm:h-[430px] md:h-[480px] w-full overflow-hidden flex items-center justify-center select-none rounded-[12px] focus-visible:outline-2"
        style={{ perspective: "1500px" }}
      >
        <motion.div
          drag={shouldReduce ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.22}
          onDragEnd={handleDragEnd}
          className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y"
          style={{ transformStyle: "preserve-3d" }}
        >
          {projects.map((project, idx) => {
            let delta = idx - safeIdx;
            if (delta > count / 2) delta -= count;
            if (delta < -count / 2) delta += count;

            const absD = Math.abs(delta);
            if (absD > 2) return null;

            const isCenter = delta === 0;
            const translateXPercent = delta * 56;
            const translateZ = isCenter ? 60 : -140 * absD;
            const rotateY = shouldReduce ? 0 : delta * -22;
            const scale = isCenter ? 1 : 0.84 - absD * 0.06;
            const opacity = isCenter ? 1 : 0.72 - absD * 0.16;

            return (
              <motion.div
                key={project.slug}
                onClick={() => {
                  if (!isCenter) goTo(idx);
                }}
                animate={{
                  transform: `translate3d(${translateXPercent}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 30,
                  duration: shouldReduce ? 0.01 : undefined,
                }}
                style={{
                  zIndex: isCenter ? 30 : 20 - absD,
                  transformStyle: "preserve-3d",
                }}
                className={`absolute w-[84vw] sm:w-[460px] md:w-[580px] rounded-[12px] overflow-hidden border shadow-[0_20px_48px_rgba(12,11,16,0.22)] ${
                  isCenter
                    ? "border-white/25"
                    : "border-[rgba(17,17,19,0.14)] cursor-pointer"
                }`}
              >
                <div className="dark relative aspect-[16/10] bg-[#111018] overflow-hidden">
                  <img
                    src={project.poster}
                    alt={`${project.brand} — ${project.title}`}
                    width={800}
                    height={500}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover opacity-90 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0A10]/90 via-[#0B0A10]/20 to-transparent"
                  />

                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0B0A10]/80 border border-white/15 text-xs font-medium text-white">
                    {project.categoryLabel}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#C4B5FD]">
                        {project.brand}
                      </p>
                      <h3 className="font-display text-lg sm:text-2xl font-semibold text-white truncate">
                        {project.title}
                      </h3>
                    </div>

                    {isCenter && (project.reelUrl ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlayReel(project);
                        }}
                        aria-label={`Watch reel — ${project.brand} ${project.title}`}
                        className="shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold transition-colors"
                      >
                        <Play size={14} fill="currentColor" aria-hidden="true" />
                        <span>Watch reel</span>
                      </button>
                    ) : (
                      <Link
                        href={`/work/${project.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold transition-colors"
                      >
                        <span>Inspect film</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Synchronized Caption + Interactive Horizontal Scrubber + Arrow Controls */}
      <div className="flex flex-col gap-5 pt-4 border-t border-[var(--rule-hairline)]">
        {count > 1 && (
          <div className="flex items-center gap-3">
            <span className="tabular-nums text-xs font-medium text-[var(--ink-secondary)] shrink-0">
              {String(safeIdx + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <div className="flex-1 min-h-[44px] flex items-center">
              <input
                type="range"
                min={0}
                max={count - 1}
                step={1}
                value={safeIdx}
                onChange={(e) => goTo(Number(e.target.value))}
                aria-label="Scroll horizontally through selected projects"
                className="w-full h-3 rounded-full appearance-none bg-[var(--rule-hairline)] accent-[var(--accent)] cursor-pointer touch-pan-x"
              />
            </div>
            <span className="hidden sm:inline text-xs text-[var(--ink-muted)] shrink-0">
              Drag or scrub
            </span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 max-w-xl">
            <p className="text-xs font-medium text-[var(--accent-bright)]">{activeProject.brand}</p>
            <p className="text-sm sm:text-base text-[var(--ink-primary)] leading-relaxed">
              {activeProject.summary}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/work/${activeProject.slug}`}
              className="inline-flex items-center gap-1 min-h-[44px] px-3 text-xs font-medium text-[var(--ink-primary)] hover:text-[var(--accent-bright)] whitespace-nowrap transition-colors"
            >
              <span>Case study</span>
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project slide"
              className="w-11 h-11 rounded-full border border-[var(--rule-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] flex items-center justify-center text-[var(--ink-primary)] transition-colors"
            >
              <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next project slide"
              className="w-11 h-11 rounded-full border border-[var(--rule-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] flex items-center justify-center text-[var(--ink-primary)] transition-colors"
            >
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
