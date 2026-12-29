"use client";

import React from "react";
import { STUDIO_SERVICES } from "@/data/saiStudio";
import { InteractiveButton } from "./ui/InteractiveButton";
import { FlowingMenu } from "./ui/FlowingMenu";
import { BlurText } from "./ui/BlurText";

export function ServicesIndex() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-[var(--bg-canvas)]/76 backdrop-blur-[2px]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
              Studio Disciplines &middot; 07 Core Capabilities
            </span>
            <BlurText
              as="h2"
              id="services-heading"
              mode="scroll"
              text="Crafted for weddings, portraits & cinema"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] leading-[1.06] text-[var(--ink-primary)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <InteractiveButton href="/packages" variant="primary">
              View Packages
            </InteractiveButton>
            <InteractiveButton href="/services" variant="secondary">
              Service guide
            </InteractiveButton>
          </div>
        </div>

        <FlowingMenu items={STUDIO_SERVICES} />
      </div>
    </section>
  );
}
