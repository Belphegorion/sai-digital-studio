"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import type { ClientBrand } from "@/data/ourel";

interface LogoLoopProps {
  clients: ClientBrand[];
}

/**
 * ReactBits LogoLoop: oversized borderless partner marks scrolling smoothly
 * across the stage with zero surrounding card boxes or outlines, plus WCAG 2.2.2
 * Pause/Play control and accessible reduced-motion layout.
 */
export function LogoLoop({ clients }: LogoLoopProps) {
  const shouldReduce = useReducedMotion();
  const [paused, setPaused] = useState(false);

  if (shouldReduce) {
    return (
      <ul
        role="list"
        className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-6 sm:gap-8 items-center justify-items-center"
      >
        {clients.map((client) => (
          <li key={client.slug} className="h-20 sm:h-24 w-full flex items-center justify-center">
            <img
              src={client.logo}
              alt={`${client.name} logo`}
              width={180}
              height={68}
              loading="eager"
              decoding="async"
              className="h-14 sm:h-[68px] w-[148px] sm:w-[184px] object-contain rounded-[6px] bg-white/95 p-1.5"
            />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? "Play stream" : "Pause stream"}
          className="liquid-glass-light inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-bright)] transition-colors"
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          <span>{paused ? "Play stream" : "Pause stream"}</span>
        </button>
      </div>

      <div
        className="relative w-full overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      >
        <div
          className={`flex items-center gap-10 sm:gap-14 w-max will-change-transform ${
            paused ? "[animation-play-state:paused]" : "animate-logo-marquee"
          } hover:[animation-play-state:paused]`}
        >
          {[...clients, ...clients].map((client, idx) => {
            const isClone = idx >= clients.length;
            return (
              <div
                key={`${client.slug}-${idx}`}
                aria-hidden={isClone}
                className="shrink-0 h-20 sm:h-24 flex items-center justify-center opacity-90 hover:opacity-100 transition-opacity duration-200"
              >
                <img
                  src={client.logo}
                  alt={isClone ? "" : `${client.name} logo`}
                  width={184}
                  height={68}
                  loading="eager"
                  decoding="async"
                  className="h-14 sm:h-[68px] w-[148px] sm:w-[184px] object-contain rounded-[6px] bg-white/95 p-1.5"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
