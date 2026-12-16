import type { Metadata } from "next";
import React from "react";
import { ONE_TAKE_ACTS } from "@/data/ourel";
import { ServicesIndex } from "@/components/ServicesIndex";
import { ContactFormSection } from "@/components/ContactFormSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Eight in-house creative production capabilities from Performance Marketing Videos and Brand Films to Micro-Dramas and Motion Graphics.",
};

export default function ServicesPage() {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] leading-[1.04] text-[var(--ink-primary)] max-w-3xl mb-5">
          From insight to final cut, under one roof
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
          We align strategy, scripting, casting, shoot execution, post-production, and multi-ratio delivery across eight specialized capabilities.
        </p>
      </section>

      <ServicesIndex />

      {/* 5-Stage Process Architecture */}
      <section
        aria-labelledby="process-heading"
        className="py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-[var(--bg-canvas)]"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10">
            <h2
              id="process-heading"
              className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[var(--ink-primary)]"
            >
              Five disciplined acts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 border border-[var(--rule-hairline)] rounded-[8px] divide-y md:divide-y-0 md:divide-x divide-[var(--rule-hairline)]">
            {ONE_TAKE_ACTS.map((step) => (
              <div key={step.act} className="p-6 space-y-3 bg-[var(--bg-surface)]">
                <span className="tabular-slate text-xs font-medium uppercase text-[var(--accent-bright)]">
                  {step.processStep} · {step.letter} — {step.word}
                </span>
                <h3 className="font-display text-xl font-medium text-[var(--ink-primary)]">
                  {step.processLabel}
                </h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {step.lead} {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactFormSection />
    </div>
  );
}
