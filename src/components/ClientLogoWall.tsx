import React from "react";
import { CONFIRMED_CLIENTS } from "@/data/ourel";
import { LogoLoop } from "./ui/LogoLoop";
import { BlurText } from "./ui/BlurText";
import { ScrollVelocity } from "./ui/ScrollVelocity";

export function ClientLogoWall() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="overflow-x-clip py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-transparent"
    >
      <div className="mb-12">
        <ScrollVelocity />
      </div>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-24 space-y-8">
        <div className="max-w-2xl space-y-3">
          <BlurText
            as="h2"
            mode="scroll"
            text="Brands we build with"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] text-[var(--ink-primary)]"
          />
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
            Partnering with consumer tech, fintech, edtech, and media teams across India since 2022.
          </p>
        </div>

        <LogoLoop clients={CONFIRMED_CLIENTS} />
      </div>
    </section>
  );
}
