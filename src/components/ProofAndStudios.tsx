"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { APPROVED_TESTIMONIALS, ONE_TAKE_ACTS, PROOF_METRICS, STUDIOS } from "@/data/ourel";
import { CountUp } from "./ui/CountUp";
import { AnimatedTestimonials } from "./ui/AnimatedTestimonials";
import { BlurText } from "./ui/BlurText";
import { ScrollReveal } from "./ui/ScrollReveal";
import { InteractiveButton } from "./ui/InteractiveButton";
import { SpotlightCard } from "./ui/SpotlightCard";

const TESTIMONIAL_SLIDES = [
  { ...APPROVED_TESTIMONIALS[0], logo: "/images/clients/infinix.jpeg" },
  { ...APPROVED_TESTIMONIALS[1], logo: "/images/clients/goodscore.jpeg" },
  { ...APPROVED_TESTIMONIALS[2], logo: "/images/clients/seekho.jpeg" },
];

export function ProofAndStudios({ showLoyaltyFinale = false }: { showLoyaltyFinale?: boolean }) {
  return (
    <>
      {/* Scale Metrics (CountUp) + Partner Voices (AnimatedTestimonials) */}
      <section
        id="proof"
        aria-labelledby="proof-heading"
        className="overflow-x-clip py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-transparent"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-24 space-y-16">
          <div className="max-w-2xl space-y-3">
            <BlurText
              as="h2"
              mode="scroll"
              text="Built for outcomes, validated on launch"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-[var(--ink-primary)]"
            />
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Measured execution for consumer brands across India, backed by named client feedback.
            </p>
          </div>

          {/* CountUp Metrics Ledger */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[var(--rule-hairline)] divide-x divide-y lg:divide-y-0 divide-[var(--rule-hairline)] bg-[var(--bg-surface)]/80 backdrop-blur-sm rounded-[8px] overflow-hidden">
            {PROOF_METRICS.map((m) => (
              <div key={m.label} className="py-5 px-4 sm:py-7 sm:px-6 space-y-1.5 sm:space-y-2">
                <p className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--ink-primary)]">
                  <CountUp displayValue={m.value} />
                </p>
                <p className="text-xs sm:text-sm font-medium text-[var(--ink-primary)]">{m.label}</p>
                <p className="text-[11px] sm:text-xs text-[var(--ink-secondary)] leading-relaxed">{m.detail}</p>
              </div>
            ))}
          </div>

          {/* AnimatedTestimonials Stacked Quote Showcase */}
          <AnimatedTestimonials slides={TESTIMONIAL_SLIDES} />
        </div>
      </section>

      {/* Loyalty Resolution Beat */}
      {showLoyaltyFinale && (
        <section
          id="beat-loyalty"
          aria-label="Loyalty resolution"
          className="min-h-[105dvh] max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-16 flex flex-col justify-end md:justify-center items-start text-left"
        >
          <div className="max-w-[460px] space-y-4">
            <ScrollReveal
              as="h2"
              className="font-display text-[clamp(2rem,4vw,3.4rem)] font-medium tracking-[-0.025em] leading-[1.06] text-[var(--ink-primary)]"
            >
              {ONE_TAKE_ACTS[4].headline}
            </ScrollReveal>
            <p className="text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)]">
              <span className="text-[var(--ink-primary)] font-medium">{ONE_TAKE_ACTS[4].lead}</span>{" "}
              {ONE_TAKE_ACTS[4].body}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <InteractiveButton href="#work" variant="primary">
                View our work
              </InteractiveButton>
              <InteractiveButton href="/contact" variant="secondary">
                Brief your campaign
              </InteractiveButton>
            </div>
          </div>
        </section>
      )}

      {/* New Delhi HQ & Bhopal Studio */}
      <section
        id="studios"
        aria-labelledby="studios-heading"
        className="overflow-x-clip py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-transparent"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:pl-12 lg:pr-24 space-y-10">
          <div className="max-w-2xl space-y-3">
            <BlurText
              as="h2"
              mode="scroll"
              text="New Delhi HQ and Bhopal Studio"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-[var(--ink-primary)]"
            />
            <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
              Client strategy anchored in New Delhi, paired with an in-house soundstage and post-production floor in Bhopal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STUDIOS.map((studio) => (
              <SpotlightCard
                key={studio.city}
                spotlightColor="rgba(167, 139, 250, 0.22)"
                className="dark liquid-glass-dark rounded-[12px] p-7 sm:p-8 flex flex-col justify-between gap-6 text-white"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#C4B5FD]">
                      <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
                      {studio.pin}
                    </span>
                    <span className="text-xs text-white/65">Est. 2022</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {studio.city}
                  </h3>
                  <p className="text-sm font-medium text-white/95">{studio.role}</p>
                  <p className="text-sm text-white/75 leading-relaxed">{studio.notes}</p>
                </div>

                <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm text-white/75">{studio.address}</span>
                  <a
                    href={studio.mapsQuery}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 min-h-[44px] px-2 text-xs font-semibold text-[#C4B5FD] hover:text-white transition-colors"
                  >
                    <span>Open in Maps</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
