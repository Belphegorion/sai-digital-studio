"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { JOURNEY_STAGES, type JourneyStage } from "@/data/saiStudio";
import { BlurText } from "./BlurText";
import { StudioIcon } from "../3d/StudioIcon";

interface StackCardProps {
  stage: JourneyStage;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function StackCard({ stage, index, total, progress }: StackCardProps) {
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
        className="w-full rounded-[12px] border border-[var(--rule-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md p-6 sm:p-9 shadow-[0_14px_40px_rgba(24,21,18,0.08)] grid grid-cols-1 md:grid-cols-12 gap-5 items-center will-change-transform"
      >
        <div className="md:col-span-4 flex items-center gap-5">
          <StudioIcon kind={stage.iconKey} hovered={hovered} />
          <div>
            <span className="tabular-slate text-xs font-medium uppercase text-[var(--accent-bright)]">
              Stage {stage.num}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink-primary)]">
              {stage.title}
            </h3>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              {stage.phase}
            </p>
          </div>
        </div>

        <div className="md:col-span-8 md:pl-6 md:border-l border-[var(--rule-hairline)] space-y-2">
          <p className="font-display text-xl sm:text-2xl font-medium text-[var(--ink-primary)]">
            {stage.headline}
          </p>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            <span className="text-[var(--ink-primary)] font-medium">{stage.lead}</span> {stage.body}
          </p>
        </div>
      </motion.article>
    </div>
  );
}

/**
 * 5 stacked heirloom craft milestones driven by ScrollStack depth choreography
 * paired with bespoke gearless champagne-gold animated SVG medallions.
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
            id="process-heading"
            mode="scroll"
            text="From First Consultation to Heirloom Album"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] leading-[1.06] text-[var(--ink-primary)]"
          />
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
            Every Odisha celebration follows five considered stages from muhurat scheduling through full-frame capture, master colour grading, and bound album print.
          </p>
        </div>

        <div className="relative space-y-12 pb-16">
          {JOURNEY_STAGES.map((stage, idx) => (
            <StackCard
              key={stage.step}
              stage={stage}
              index={idx}
              total={JOURNEY_STAGES.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
