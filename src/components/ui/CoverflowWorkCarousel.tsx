"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import type { PortfolioEntry } from "@/data/saiStudio";

interface CoverflowWorkCarouselProps {
  entries: PortfolioEntry[];
  onPlayFilm: (entry: PortfolioEntry) => void;
}

/**
 * 3D Perspective Coverflow Gallery with momentum projection, horizontal wheel/trackpad scrolling,
 * pointer drag, interactive scrubber, and portrait-aware framing for wedding & fashion photography.
 */
export function CoverflowWorkCarousel({ entries, onPlayFilm }: CoverflowWorkCarouselProps) {
  const shouldReduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);

  const count = entries.length;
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
  const activeEntry = entries[safeIdx];

  return (
    <div className="space-y-6">
      {/* 3D Perspective Coverflow Stage */}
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
        aria-label="Featured studio portfolio — drag, scroll sideways, or use arrow keys"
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
          {entries.map((entry, idx) => {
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
                key={entry.slug}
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
                className={`absolute w-[84vw] sm:w-[460px] md:w-[580px] rounded-[12px] overflow-hidden border shadow-[0_20px_48px_rgba(20,19,19,0.22)] ${
                  isCenter
                    ? "border-[#C9A24D]/45"
                    : "border-[var(--rule-strong)] cursor-pointer"
                }`}
              >
                <div className="dark relative aspect-[16/10] bg-[#141313] overflow-hidden">
                  <img
                    src={entry.image}
                    alt={`${entry.coupleOrSubject} — ${entry.title}`}
                    width={800}
                    height={500}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover object-top opacity-95 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#141313]/92 via-[#141313]/25 to-transparent"
                  />

                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#141313]/85 border border-[#C9A24D]/35 text-xs font-medium text-[#F5F0E6]">
                    {entry.categoryLabel}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#E2BE6B]">
                        {entry.coupleOrSubject}
                      </p>
                      <h3 className="font-display text-lg sm:text-2xl font-medium text-[#F5F0E6] truncate">
                        {entry.title}
                      </h3>
                    </div>

                    {isCenter && (entry.youtubeEmbed ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlayFilm(entry);
                        }}
                        aria-label={`Watch film — ${entry.coupleOrSubject}`}
                        className="shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-[#C9A24D] hover:bg-[#E2BE6B] text-[#141313] text-xs font-semibold transition-colors"
                      >
                        <Play size={14} fill="currentColor" aria-hidden="true" />
                        <span>Watch film</span>
                      </button>
                    ) : (
                      <Link
                        href={`/work/${entry.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-[#C9A24D]/40 text-[#F5F0E6] text-xs font-semibold transition-colors"
                      >
                        <span>View story</span>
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
                aria-label="Scroll horizontally through selected studio stories"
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
            <p className="text-xs font-medium text-[var(--accent-bright)]">
              {activeEntry.coupleOrSubject} · {activeEntry.locationNote}
            </p>
            <p className="text-sm sm:text-base text-[var(--ink-primary)] leading-relaxed">
              {activeEntry.summary}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/work/${activeEntry.slug}`}
              className="inline-flex items-center gap-1 min-h-[44px] px-3 text-xs font-medium text-[var(--ink-primary)] hover:text-[var(--accent-bright)] whitespace-nowrap transition-colors"
            >
              <span>Gallery & deliverables</span>
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous portfolio slide"
              className="w-11 h-11 rounded-full border border-[var(--rule-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-metallic)] hover:text-[var(--accent-bright)] flex items-center justify-center text-[var(--ink-primary)] transition-colors"
            >
              <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next portfolio slide"
              className="w-11 h-11 rounded-full border border-[var(--rule-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-metallic)] hover:text-[var(--accent-bright)] flex items-center justify-center text-[var(--ink-primary)] transition-colors"
            >
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
