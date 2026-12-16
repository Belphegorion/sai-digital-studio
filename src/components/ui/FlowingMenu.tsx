"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useReducedMotion } from "motion/react";
import type { ServiceItem } from "@/data/ourel";

interface FlowingMenuProps {
  items: ServiceItem[];
}

/**
 * ReactBits FlowingMenu adapted cleanly for pure light + obsidian + royal-violet theme:
 * hovering/focusing any capability sweeps an obsidian marquee band with deliverables
 * smoothly across the row without trapping keyboard focus or breaking touch accordions.
 */
export function FlowingMenu({ items }: FlowingMenuProps) {
  const shouldReduce = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState<number | null>(0);

  return (
    <>
      {/* Desktop Interactive FlowingMenu */}
      <div className="hidden lg:block border-t border-[var(--rule-hairline)]">
        {items.map((srv, idx) => {
          const isActive = hoveredIdx === idx;
          return (
            <div
              key={srv.slug}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
              className="relative overflow-hidden border-b border-[var(--rule-hairline)]"
            >
              {/* Default Rest Layer */}
              <div className="relative z-10 px-4 xl:px-6 py-6 bg-[var(--bg-surface)]/80 backdrop-blur-[3px] flex items-center justify-between gap-6">
                <div className="flex items-baseline gap-6">
                  <span className="tabular-slate text-xs font-medium text-[var(--accent-bright)]">
                    {srv.num}
                  </span>
                  <h3 className="font-display text-2xl xl:text-[28px] font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
                    {srv.title}
                  </h3>
                </div>

                <div className="flex items-center gap-6">
                  <p className="text-sm text-[var(--ink-secondary)] max-w-md hidden xl:block">
                    {srv.shortDescription}
                  </p>
                  <Link
                    href={`/contact?service=${encodeURIComponent(srv.title)}`}
                    onFocus={() => setHoveredIdx(idx)}
                    onBlur={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-[var(--rule-strong)] bg-[var(--bg-canvas)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] whitespace-nowrap transition-colors"
                  >
                    <span>Request scope</span>
                    <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* ReactBits Sweeping Royal Violet + Obsidian Hover Marquee Band */}
              <div
                aria-hidden={!isActive}
                className={`plinth-dark pointer-events-none absolute inset-0 z-20 bg-[#15141C] text-white flex items-center justify-between px-6 transition-opacity duration-200 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="flex-1 overflow-hidden [mask-image:linear-gradient(to_right,black_0%,black_78%,transparent_100%)]">
                  <div
                    className={`flex items-center gap-8 w-max ${
                      isActive && !shouldReduce ? "animate-logo-marquee" : ""
                    }`}
                  >
                    {[0, 1, 2].map((dup) => (
                      <div key={dup} className="flex items-center gap-6 shrink-0">
                        <span className="font-display text-2xl xl:text-[28px] font-bold tracking-[-0.02em] text-white">
                          {srv.title}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
                        {srv.deliverables.map((d) => (
                          <span
                            key={`${dup}-${d}`}
                            className="text-xs font-medium uppercase tracking-[0.12em] text-white/85"
                          >
                            {d}
                          </span>
                        ))}
                        <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/contact?service=${encodeURIComponent(srv.title)}`}
                  tabIndex={isActive ? 0 : -1}
                  className="pointer-events-auto shrink-0 ml-6 inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full bg-[#6D28D9] hover:bg-[#7C3AED] text-white text-xs font-semibold whitespace-nowrap transition-colors"
                >
                  <span>Request scope</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile / Tablet Accessible Tap Accordion */}
      <div className="lg:hidden border-t border-[var(--rule-hairline)]">
        {items.map((srv, idx) => {
          const isOpen = mobileOpen === idx;
          return (
            <div key={srv.slug} className="border-b border-[var(--rule-hairline)]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setMobileOpen(isOpen ? null : idx)}
                className="w-full min-h-[56px] py-4 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-baseline gap-3">
                  <span className="tabular-slate text-xs font-medium text-[var(--accent-bright)]">
                    {srv.num}
                  </span>
                  <span className="font-display text-lg font-medium text-[var(--ink-primary)]">
                    {srv.title}
                  </span>
                </div>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className={`shrink-0 text-[var(--ink-secondary)] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="pb-5 pt-1 space-y-3">
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {srv.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {srv.deliverables.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--rule-hairline)] text-xs text-[var(--ink-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/contact?service=${encodeURIComponent(srv.title)}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-medium text-[var(--accent-bright)]"
                  >
                    <span>Request scope</span>
                    <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
