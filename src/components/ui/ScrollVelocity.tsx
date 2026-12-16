"use client";

import React, { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

interface VelocityStripProps {
  text: string;
  baseVelocity?: number;
  accentDot?: boolean;
}

function VelocityRow({ text, baseVelocity = 38, accentDot = false }: VelocityStripProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 360 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], { clamp: false });
  const directionFactor = useRef<number>(1);
  const trackRef = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) {
      directionFactor.current = -1;
    } else if (vf > 0) {
      directionFactor.current = 1;
    }
    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 4.5);

    let next = baseX.get() + moveBy;
    // Wrap seamlessly at -50% (1/2 of duplicated 4-copy track = -25% each or clean -50% modulo)
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);

    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${next.toFixed(3)}%, 0, 0)`;
    }
  });

  return (
    <div className="overflow-hidden whitespace-nowrap select-none py-2 border-y border-[var(--rule-hairline)]">
      <div ref={trackRef} className="inline-flex items-center gap-8 will-change-transform">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="inline-flex items-center gap-8 shrink-0">
            <span className="font-display text-sm sm:text-base font-medium uppercase tracking-[0.14em] text-[var(--ink-primary)]">
              {text}
            </span>
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full ${accentDot ? "bg-[var(--accent-bright)]" : "bg-[var(--rule-strong)]"}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * ReactBits ScrollVelocity double opposing ticker driven directly by native
 * scroll velocity physics (statically laid out under reduced motion).
 */
export function ScrollVelocity() {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return (
      <div className="py-5 border-y border-[var(--rule-hairline)] text-center space-y-2">
        <p className="font-display text-sm font-medium uppercase tracking-[0.14em] text-[var(--ink-primary)]">
          Brand Films · Performance Video · Micro-Dramas · Motion GFX
        </p>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          Outreach · Understanding · Reach · Engagement · Loyalty
        </p>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="w-full overflow-hidden py-4 bg-[var(--bg-surface)]/50 backdrop-blur-[1px]">
      <VelocityRow
        text="50MM T1.4 · 35MM F/1.4 · 9-BLADE IRIS · ASPHERIC GLASS · CINEMA · MIRRORLESS · RANGEFINDER"
        baseVelocity={-2.6}
        accentDot={true}
      />
      <VelocityRow
        text="BRAND FILMS · PERFORMANCE VIDEO · MICRO-DRAMAS · NEW DELHI HQ · BHOPAL SOUNDSTAGE"
        baseVelocity={2.2}
        accentDot={false}
      />
    </div>
  );
}
