"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Magnet } from "./Magnet";

interface InteractiveButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
  showArrow?: boolean;
  ariaLabel?: string;
}

/**
 * 21st.dev Arrow-Fill + Shimmer Magnetic Pill CTA:
 * combines ReactBits magnetic pull (pointer: fine gated) with a smooth sweeping
 * fill sheen and dual-chevron slide without CSS transform collisions.
 */
export function InteractiveButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  showArrow = true,
  ariaLabel,
}: InteractiveButtonProps) {
  const shouldReduce = useReducedMotion();

  const baseStyles =
    variant === "primary"
      ? "group relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 sm:px-6 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-medium text-sm leading-none whitespace-nowrap shadow-sm border border-[var(--accent-metallic)]/40"
      : "group relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 sm:px-6 py-2.5 rounded-full bg-[var(--bg-surface)] text-[var(--ink-primary)] font-medium text-sm leading-none whitespace-nowrap border border-[var(--rule-strong)] hover:border-[var(--accent-metallic)]";

  const innerContent = (
    <>
      {/* 21st.dev Circular Radial Hover Fill Sweep */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full origin-center scale-0 opacity-0 group-hover:scale-110 group-hover:opacity-100 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          variant === "primary" ? "bg-[var(--accent-hover)]" : "bg-[var(--accent-subtle)]"
        }`}
      />

      {/* Perimeter / Surface Shimmer Pass */}
      {!shouldReduce && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
      )}

      <span className="relative z-10 inline-flex items-center gap-2">
        <span>{children}</span>
        {showArrow && (
          <span
            aria-hidden="true"
            className="relative w-4 h-4 overflow-hidden inline-flex items-center justify-center"
          >
            <ArrowRight
              size={14}
              strokeWidth={2}
              className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-4"
            />
            <ArrowRight
              size={14}
              strokeWidth={2}
              className="absolute -translate-x-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0"
            />
          </span>
        )}
      </span>
    </>
  );

  const wrappedNode = (
    <Magnet strength={0.2}>
      <motion.div
        whileTap={shouldReduce ? undefined : { scale: 0.97 }}
        transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}
        className="inline-flex"
      >
        {href ? (
          href.startsWith("#") ? (
            <a href={href} aria-label={ariaLabel} className={`${baseStyles} ${className}`}>
              {innerContent}
            </a>
          ) : (
            <Link href={href} aria-label={ariaLabel} className={`${baseStyles} ${className}`}>
              {innerContent}
            </Link>
          )
        ) : (
          <button
            type={type}
            onClick={onClick}
            aria-label={ariaLabel}
            className={`${baseStyles} ${className}`}
          >
            {innerContent}
          </button>
        )}
      </motion.div>
    </Magnet>
  );

  return wrappedNode;
}
