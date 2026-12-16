"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface TrueFocusProps {
  sentence?: string;
  manualMode?: boolean;
  blurAmount?: number;
  borderColor?: string;
  animationDuration?: number;
  pauseBetweenAnimations?: number;
  activeIndexOverride?: number;
  darkSurface?: boolean;
  className?: string;
  wordClassName?: string;
}

/**
 * ReactBits TrueFocus:
 * highlights one word at a time inside an animated Royal Violet corner-bracket
 * reticle while gently defocusing neighboring terms.
 */
export function TrueFocus({
  sentence = "Outreach Understanding Reach Engagement Loyalty",
  manualMode = false,
  blurAmount = 3,
  borderColor = "#6D28D9",
  animationDuration = 0.45,
  pauseBetweenAnimations = 1.6,
  activeIndexOverride,
  darkSurface = false,
  className = "",
  wordClassName = "",
}: TrueFocusProps) {
  const shouldReduce = useReducedMotion();
  const words = sentence.split(" ");
  const [internalIndex, setInternalIndex] = useState(0);
  const [focusRect, setFocusRect] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const currentIndex =
    typeof activeIndexOverride === "number"
      ? Math.max(0, Math.min(words.length - 1, activeIndexOverride))
      : internalIndex;

  useEffect(() => {
    if (manualMode || shouldReduce || typeof activeIndexOverride === "number") return;
    const interval = window.setInterval(() => {
      setInternalIndex((prev) => (prev + 1) % words.length);
    }, (animationDuration + pauseBetweenAnimations) * 1000);
    return () => window.clearInterval(interval);
  }, [manualMode, shouldReduce, activeIndexOverride, animationDuration, pauseBetweenAnimations, words.length]);

  useEffect(() => {
    const parentEl = containerRef.current;
    const activeEl = wordRefs.current[currentIndex];
    if (!parentEl || !activeEl) return;

    const pRect = parentEl.getBoundingClientRect();
    const wRect = activeEl.getBoundingClientRect();
    setFocusRect({
      x: wRect.left - pRect.left,
      y: wRect.top - pRect.top,
      width: wRect.width,
      height: wRect.height,
    });
  }, [currentIndex, words.length]);

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={sentence}
      className={`relative inline-flex flex-wrap items-center gap-x-2.5 gap-y-1.5 select-none ${className}`}
    >
      {words.map((word, index) => {
        const isActive = index === currentIndex || Boolean(shouldReduce);
        return (
          <button
            key={`${word}-${index}`}
            type="button"
            ref={(el) => {
              wordRefs.current[index] = el;
            }}
            onMouseEnter={() => {
              if (manualMode) setInternalIndex(index);
            }}
            onClick={() => setInternalIndex(index)}
            className={`relative px-1.5 py-0.5 cursor-pointer bg-transparent border-0 transition-[filter,opacity,color] duration-300 ${
              darkSurface
                ? isActive
                  ? "text-white opacity-100"
                  : "text-white/75 opacity-90"
                : isActive
                  ? "text-[#111113] opacity-100"
                  : "text-[#3F3F46] opacity-90"
            } ${wordClassName}`}
            style={{
              filter: isActive ? "blur(0px)" : `blur(${blurAmount}px)`,
            }}
          >
            {word}
          </button>
        );
      })}

      {/* Animated Optical Reticle Corner Brackets */}
      {!shouldReduce && focusRect.width > 0 && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 will-change-transform"
          animate={{
            transform: `translate3d(${focusRect.x}px, ${focusRect.y}px, 0)`,
            width: focusRect.width,
            height: focusRect.height,
          }}
          transition={{ duration: animationDuration, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            className="absolute -top-1 -left-1"
          >
            <path d="M1 9V1H9" stroke={borderColor} strokeWidth="2" strokeLinecap="square" />
          </svg>
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            className="absolute -top-1 -right-1"
          >
            <path d="M1 1H9V9" stroke={borderColor} strokeWidth="2" strokeLinecap="square" />
          </svg>
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            className="absolute -bottom-1 -left-1"
          >
            <path d="M1 1V9H9" stroke={borderColor} strokeWidth="2" strokeLinecap="square" />
          </svg>
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            className="absolute -bottom-1 -right-1"
          >
            <path d="M9 1V9H1" stroke={borderColor} strokeWidth="2" strokeLinecap="square" />
          </svg>
        </motion.div>
      )}
    </div>
  );
}
