"use client";

import React from "react";

interface CharRollTextProps {
  text: string;
  className?: string;
}

/**
 * Dual-layer vertical character/label roll micro-interaction ("Lens by Science" restraint).
 * Expects parent link/button to include `group`; screen readers read only the accessible primary label.
 */
export function CharRollText({ text, className = "" }: CharRollTextProps) {
  return (
    <span className={`relative inline-flex overflow-hidden leading-[1.15] ${className}`}>
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full motion-reduce:transform-none">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 text-[var(--accent-bright)] motion-reduce:hidden"
      >
        {text}
      </span>
    </span>
  );
}
