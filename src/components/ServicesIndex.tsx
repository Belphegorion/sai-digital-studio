"use client";

import React from "react";
import { SERVICES_LIST } from "@/data/ourel";
import { FlowingMenu } from "./ui/FlowingMenu";
import { BlurText } from "./ui/BlurText";

export function ServicesIndex() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="overflow-x-clip py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-transparent"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-24 space-y-10">
        <div className="max-w-2xl space-y-3">
          <BlurText
            as="h2"
            mode="scroll"
            text="Eight capabilities under one roof"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-[var(--ink-primary)]"
          />
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
            Strategy, scripting, casting, soundstage production, motion graphics, and platform cutdowns handled end to end.
          </p>
        </div>

        <FlowingMenu items={SERVICES_LIST} />
      </div>
    </section>
  );
}
