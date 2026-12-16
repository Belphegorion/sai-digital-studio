"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

interface ScrollRevealProps {
  children: string;
  as?: "h2" | "h3" | "p";
  className?: string;
  baseOpacity?: number;
  fadeOutAtTop?: boolean;
}

interface WordTokenProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  baseOpacity: number;
  fadeOutAtTop: boolean;
}

function WordToken({
  word,
  index,
  total,
  progress,
  baseOpacity,
  fadeOutAtTop,
}: WordTokenProps) {
  // Asymmetric staggered band so each word reveals crisply on arrival
  // and gently recedes ("coming & going") as it leaves above viewport.
  const slice = 0.42 / Math.max(1, total);
  const enterStart = Math.min(0.45, index * slice);
  const enterEnd = Math.min(0.62, enterStart + 0.18);

  const opacity = useTransform(
    progress,
    fadeOutAtTop ? [0, enterStart, enterEnd, 0.78, 1] : [0, enterStart, enterEnd, 1],
    fadeOutAtTop ? [baseOpacity, baseOpacity, 1, 1, baseOpacity] : [baseOpacity, baseOpacity, 1, 1]
  );

  const filter = useTransform(
    progress,
    fadeOutAtTop ? [0, enterStart, enterEnd, 0.78, 1] : [0, enterStart, enterEnd, 1],
    fadeOutAtTop
      ? ["blur(4px)", "blur(4px)", "blur(0px)", "blur(0px)", "blur(3px)"]
      : ["blur(4px)", "blur(4px)", "blur(0px)", "blur(0px)"]
  );

  const y = useTransform(
    progress,
    fadeOutAtTop ? [0, enterStart, enterEnd, 0.78, 1] : [0, enterStart, enterEnd, 1],
    fadeOutAtTop ? [8, 8, 0, 0, -6] : [8, 8, 0, 0]
  );

  return (
    <motion.span
      style={{ opacity, filter, y }}
      className="inline-block mr-[0.26em] will-change-[transform,opacity]"
    >
      {word}
    </motion.span>
  );
}

/**
 * ReactBits ScrollReveal ("coming & going" bidirectional scroll-scrubbed text):
 * words illuminate smoothly into sharp focus as they enter the reading band
 * and soften progressively as the reader scrolls forward past the passage.
 */
export function ScrollReveal({
  children,
  as: Tag = "h2",
  className = "",
  baseOpacity = 0.14,
  fadeOutAtTop = true,
}: ScrollRevealProps) {
  const shouldReduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.92", "end 0.12"],
  });

  if (shouldReduce) {
    return <Tag className={className}>{children}</Tag>;
  }

  const words = children.split(" ");

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {words.map((word, idx) => (
          <WordToken
            key={`${word}-${idx}`}
            word={word}
            index={idx}
            total={words.length}
            progress={scrollYProgress}
            baseOpacity={baseOpacity}
            fadeOutAtTop={fadeOutAtTop}
          />
        ))}
      </Tag>
    </div>
  );
}
