"use client";

import React from "react";
import { SHOWCASE_HIGHLIGHTS } from "@/data/saiStudio";
import { LogoLoop, type LogoLoopItem } from "./ui/LogoLoop";
import { BlurText } from "./ui/BlurText";

/**
 * Curated horizontal photography strip showcasing authentic Odisha wedding,
 * pre-wedding, candid, and fashion imagery from Sai Digital Studio without borders.
 */
export function ClientLogoWall() {
  const stripItems: LogoLoopItem[] = SHOWCASE_HIGHLIGHTS.map((item) => ({
    node: (
      <figure className="relative w-36 sm:w-44 aspect-[4/3] overflow-hidden rounded-[8px] group">
        <img
          src={item.image}
          alt={item.alt}
          width={240}
          height={180}
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141313]/85 via-[#141313]/35 to-transparent px-2.5 py-2">
          <span className="block text-[11px] font-medium text-[#F5F0E6] truncate">
            {item.name}
          </span>
        </figcaption>
      </figure>
    ),
    label: item.name,
  }));

  return (
    <section
      id="clients"
      aria-label="Signature celebration moments photographed across Odisha"
      className="relative z-10 py-12 md:py-16 border-t border-[var(--rule-hairline)] bg-[var(--bg-canvas)]/70 backdrop-blur-[2px]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
            Coastal Odisha Stories · Since 2018
          </span>
          <BlurText
            as="h2"
            mode="scroll"
            text="1,000+ weddings & once-in-a-lifetime celebrations"
            className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.015em] text-[var(--ink-primary)]"
          />
        </div>
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Jagatsinghpur · Cuttack · Bhubaneswar · Puri · Paradeep
        </p>
      </div>

      <LogoLoop items={stripItems} />
    </section>
  );
}
