"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";

export interface LogoLoopItem {
  node: React.ReactNode;
  label: string;
}

interface LogoLoopProps {
  items: LogoLoopItem[];
}

/**
 * Horizontal seamless photography marquee with Pause/Play WCAG control
 * and accessible reduced-motion grid layout.
 */
export function LogoLoop({ items }: LogoLoopProps) {
  const shouldReduce = useReducedMotion();
  const [paused, setPaused] = useState(false);

  if (shouldReduce) {
    return (
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <ul
          role="list"
          className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 items-center justify-items-center"
        >
          {items.map((item) => (
            <li key={item.label} className="w-full flex items-center justify-center">
              {item.node}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-end">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          className="liquid-glass-light inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-metallic)] transition-colors"
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          <span>{paused ? "Play strip" : "Pause strip"}</span>
        </button>
      </div>

      <div className="relative w-full overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          className={`flex items-center gap-5 sm:gap-7 w-max will-change-transform ${
            paused ? "[animation-play-state:paused]" : "animate-logo-marquee"
          } hover:[animation-play-state:paused]`}
        >
          {[...items, ...items].map((item, idx) => {
            const isClone = idx >= items.length;
            return (
              <div
                key={`${item.label}-${idx}`}
                aria-hidden={isClone}
                className="shrink-0 flex items-center justify-center opacity-95 hover:opacity-100 transition-opacity duration-200"
              >
                {item.node}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
