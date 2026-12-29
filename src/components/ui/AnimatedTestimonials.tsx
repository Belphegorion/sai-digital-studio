"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface HighlightSlide {
  id: string;
  eyebrow: string;
  statement: string;
  attributionName: string;
  attributionMeta: string;
  image: string;
  imageAlt: string;
}

interface AnimatedTestimonialsProps {
  slides: HighlightSlide[];
}

const ROTATIONS = [-4, 3, -2];

/**
 * Stacked editorial plinth showcase displaying real Sai Digital Studio credentials,
 * founder leadership, Odisha wedding scale, and honest written review verification status.
 */
export function AnimatedTestimonials({ slides }: AnimatedTestimonialsProps) {
  const [active, setActive] = useState(0);
  const shouldReduce = useReducedMotion();

  if (slides.length === 0) return null;

  const handleNext = () => setActive((prev) => (prev + 1) % slides.length);
  const handlePrev = () => setActive((prev) => (prev - 1 + slides.length) % slides.length);

  const current = slides[active];
  const words = current.statement.split(" ");

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
      {/* Left 3D Stacked Photographic Plinth */}
      <div className="md:col-span-5 relative h-[220px] sm:h-[320px] w-full max-w-[400px] mx-auto md:mx-0">
        {slides.map((item, index) => {
          const isActive = index === active;
          const offsetIdx = (index - active + slides.length) % slides.length;
          const rotateDeg = shouldReduce ? 0 : isActive ? 0 : ROTATIONS[index % ROTATIONS.length];
          const scaleVal = isActive ? 1 : 1 - offsetIdx * 0.055;
          const yVal = shouldReduce ? 0 : isActive ? 0 : offsetIdx * 10;

          return (
            <motion.div
              key={item.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0.65 - offsetIdx * 0.12,
                transform: `translate3d(0, ${yVal}px, 0) scale(${scaleVal}) rotate(${rotateDeg}deg)`,
                zIndex: isActive ? 30 : 20 - offsetIdx,
              }}
              transition={{ duration: shouldReduce ? 0.01 : 0.38, ease: [0.23, 1, 0.32, 1] }}
              className="dark absolute inset-0 rounded-[10px] overflow-hidden bg-[#141313] border border-[#C9A24D]/30 shadow-[0_20px_48px_rgba(20,19,19,0.20)] select-none will-change-transform"
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                width={420}
                height={340}
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#141313]/92 via-[#141313]/30 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E2BE6B]">
                  {item.eyebrow}
                </span>
                <p className="font-display text-lg font-medium text-[#F5F0E6] mt-0.5">
                  {item.attributionName}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Right Editorial Statement & Controls */}
      <div className="md:col-span-7 flex flex-col justify-between space-y-6 sm:space-y-8 bg-[var(--bg-surface)]/90 backdrop-blur-[2px] border border-[var(--rule-hairline)] rounded-[12px] p-5 sm:p-7">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={current.id}
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, transform: "translate3d(0, 10px, 0)" }}
            animate={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
            exit={shouldReduce ? { opacity: 1 } : { opacity: 0, transform: "translate3d(0, -8px, 0)" }}
            transition={{ duration: shouldReduce ? 0.01 : 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-6"
          >
            <p className="font-display text-xl sm:text-2xl lg:text-[26px] font-medium leading-[1.35] tracking-[-0.01em] text-[var(--ink-primary)]">
              {shouldReduce
                ? current.statement
                : words.map((word, idx) => (
                    <motion.span
                      key={`${current.id}-${idx}`}
                      initial={{ opacity: 0, transform: "translate3d(0, 4px, 0)" }}
                      animate={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
                      transition={{
                        duration: 0.2,
                        delay: Math.min(idx * 0.014, 0.26),
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="inline-block mr-[0.26em] will-change-transform"
                    >
                      {word}
                    </motion.span>
                  ))}
            </p>

            <footer>
              <p className="font-display text-base font-medium text-[var(--ink-primary)]">
                {current.attributionName}
              </p>
              <p className="text-sm text-[var(--ink-secondary)]">
                <span className="text-[var(--accent-bright)] font-medium">
                  {current.attributionMeta}
                </span>
              </p>
            </footer>
          </motion.blockquote>
        </AnimatePresence>

        <div className="flex items-center justify-between pt-4 border-t border-[var(--rule-hairline)]">
          <span className="tabular-slate text-xs font-medium text-[var(--ink-secondary)]">
            0{active + 1} / 0{slides.length}
          </span>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous highlight"
              className="w-11 h-11 rounded-full border border-[var(--rule-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent-metallic)] hover:text-[var(--accent-bright)] flex items-center justify-center text-[var(--ink-primary)] transition-colors"
            >
              <ArrowLeft size={17} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next highlight"
              className="w-11 h-11 rounded-full border border-[var(--rule-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent-metallic)] hover:text-[var(--accent-bright)] flex items-center justify-center text-[var(--ink-primary)] transition-colors"
            >
              <ArrowRight size={17} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
