"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ONE_TAKE_ACTS, type ActDefinition } from "@/data/ourel";
import { BlurText } from "./BlurText";
import type { OurelGlyphKey } from "../3d/OurelScultaIcon";

const OurelScultaIcon = dynamic(
  () => import("../3d/OurelScultaIcon").then((m) => m.OurelScultaIcon),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="w-20 h-20 sm:w-24 sm:h-24 rounded-[12px] bg-[#14131B] border border-[rgba(255,255,255,0.12)] shrink-0"
      />
    ),
  }
);

interface StackCardProps {
  act: ActDefinition;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function StackCard({ act, index, total, progress }: StackCardProps) {
  const shouldReduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const startRange = index / total;
  const scale = useTransform(progress, [startRange, 1], [1, targetScale]);
  const rotateX = useTransform(progress, [startRange, Math.min(1, startRange + 0.25)], [0, -3]);
  const topOffset = 92 + index * 22;

  return (
    <div
      className="sticky h-[290px] sm:h-[310px] flex items-center justify-center"
      style={{ top: `${topOffset}px`, perspective: "1200px" }}
    >
      <motion.article
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={
          shouldReduce
            ? undefined
            : { scale, rotateX, transformOrigin: "top center" }
        }
        className="w-full rounded-[10px] border border-[var(--rule-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md p-6 sm:p-9 shadow-[0_14px_40px_rgba(0,0,0,0.12)] grid grid-cols-1 md:grid-cols-12 gap-5 items-center will-change-transform"
      >
        <div className="md:col-span-4 flex items-center gap-5">
          <OurelScultaIcon letter={act.letter as OurelGlyphKey} hovered={hovered} />
          <div>
            <span className="tabular-slate text-xs font-medium uppercase text-[var(--accent-bright)]">
              Stage {act.processStep}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink-primary)]">
              {act.processLabel}
            </h3>
            <p className="text-xs font-medium uppercase tracking-[0.1em] text-[var(--ink-muted)]">
              {act.word}
            </p>
          </div>
        </div>

        <div className="md:col-span-8 md:pl-6 md:border-l border-[var(--rule-hairline)] space-y-2">
          <p className="font-display text-xl sm:text-2xl font-medium text-[var(--ink-primary)]">
            {act.headline}
          </p>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            <span className="text-[var(--ink-primary)] font-medium">{act.lead}</span> {act.body}
          </p>
        </div>
      </motion.article>
    </div>
  );
}

/**
 * ReactBits ScrollStack / 21st.dev 3D Stacked Website Cards Scroll:
 * 5 O-U-R-E-L production workflow cards stack interactively in 3D depth
 * directly over the live continuous background scroll stage.
 */
export function ScrollStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      ref={containerRef}
      className="py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-transparent"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl space-y-3 mb-12">
          <BlurText
            as="h2"
            mode="scroll"
            text="The five-step Ourel pipeline"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-[var(--ink-primary)]"
          />
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
            Every campaign moves chronologically from cultural research through in-house soundstage production and multi-ratio delivery.
          </p>
        </div>

        <div className="relative space-y-12 pb-16">
          {ONE_TAKE_ACTS.map((act, idx) => (
            <StackCard
              key={act.act}
              act={act}
              index={idx}
              total={ONE_TAKE_ACTS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
