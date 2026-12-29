"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import {
  FOUNDER_PROFILE,
  PROOF_METRICS,
  SITE_INFO,
} from "@/data/saiStudio";
import { AnimatedTestimonials, type HighlightSlide } from "./ui/AnimatedTestimonials";
import { CountUp } from "./ui/CountUp";
import { SpotlightCard } from "./ui/SpotlightCard";
import { BlurText } from "./ui/BlurText";

const STUDIO_HIGHLIGHT_SLIDES: HighlightSlide[] = [
  {
    id: "founder-bpfti",
    eyebrow: "Founder & Chief Cinematographer",
    statement: FOUNDER_PROFILE.paragraphs[1] + " " + FOUNDER_PROFILE.paragraphs[2],
    attributionName: FOUNDER_PROFILE.name,
    attributionMeta: FOUNDER_PROFILE.education,
    image: FOUNDER_PROFILE.portrait,
    imageAlt: `${FOUNDER_PROFILE.name} — Founder of Sai Digital Studio`,
  },
  {
    id: "scale-odisha",
    eyebrow: "Verified Studio Track Record",
    statement:
      "Over 1,000 weddings captured since 2018 across Jagatsinghpur, Cuttack, Bhubaneswar, Puri, and Paradeep with a reported 4.9+ client rating.",
    attributionName: "Sai Digital Studio · Odisha",
    attributionMeta: "1,000+ Weddings · 4.9+ Reported Client Rating",
    image: "/images/sai/raja-moni.jpg",
    imageAlt: "Raja and Moni wedding celebration portrait by Sai Digital Studio",
  },
  {
    id: "reviews-pending",
    eyebrow: "Honest Review Policy",
    statement:
      "[MISSING — Written couple testimonials & verified Google review quotes are awaiting direct import from Sai Digital Studio. Zero quotes have been fabricated.]",
    attributionName: "Client Quote Slot Pending Confirmation",
    attributionMeta: "Verified Reviews Portal · Ready for Couple Quotes",
    image: "/images/sai/hero-1.jpg",
    imageAlt: "Indian wedding couple hands holding flowers photographed by Sai Digital Studio",
  },
];

export function ProofAndStudios() {
  return (
    <section
      id="about"
      aria-labelledby="proof-heading"
      className="relative z-10 py-16 md:py-24 border-t border-[var(--rule-hairline)] bg-[var(--bg-canvas)]/80 backdrop-blur-[2px]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Heading + Real Proof Metrics */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
              Craft, Training & Odisha Roots
            </span>
            <BlurText
              as="h2"
              id="proof-heading"
              mode="scroll"
              text="Film-institute discipline meets family warmth"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] leading-[1.06] text-[var(--ink-primary)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROOF_METRICS.map((metric) => (
              <SpotlightCard key={metric.label} className="p-6 space-y-2">
                <p className="font-display text-4xl sm:text-5xl font-medium tabular-slate text-[var(--ink-primary)]">
                  <CountUp displayValue={metric.value} />
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-bright)]">
                  {metric.label}
                </p>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {metric.detail}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Founder + Honest Verification Plinth Stack */}
        <AnimatedTestimonials slides={STUDIO_HIGHLIGHT_SLIDES} />

        {/* Studio Address + Areas Served Cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
          <SpotlightCard className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-bright)]">
                <MapPin size={15} aria-hidden="true" />
                <span>Head Studio · Jagatsinghpur</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink-primary)]">
                Visit us in Redhua, Jagatsinghpur
              </h3>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-xl">
                Meet founder Biswajit Biswal in person to browse printed lay-flat albums, compare paper finishes, and confirm availability for your ceremony dates.
              </p>
              <p className="text-sm font-medium text-[var(--ink-primary)]">
                {SITE_INFO.address}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--rule-hairline)]">
              <a
                href={SITE_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] text-xs font-semibold transition-colors"
              >
                <span>Open Google Maps</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-[var(--rule-strong)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-metallic)] transition-colors"
              >
                <span>Read Biswajit&apos;s Story</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </SpotlightCard>

          <SpotlightCard className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-bright)]">
                <ShieldCheck size={15} aria-hidden="true" />
                <span>Local Odisha Coverage</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink-primary)]">
                Five signature wedding hubs
              </h3>
              <ul className="flex flex-wrap gap-2 pt-1">
                {SITE_INFO.areasServed.map((city) => (
                  <li
                    key={city}
                    className="px-3.5 py-1.5 rounded-full bg-[var(--bg-canvas)] border border-[var(--rule-hairline)] text-xs font-medium text-[var(--ink-primary)]"
                  >
                    {city}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed pt-1">
                Outstation dates across Odisha and destination venues welcomed with transparent travel arrangements detailed in our booking terms.
              </p>
            </div>

            <div className="pt-2 border-t border-[var(--rule-hairline)] flex items-center justify-between gap-3">
              <Link
                href="/terms"
                className="inline-flex items-center gap-1 min-h-[44px] text-xs font-medium text-[var(--ink-primary)] hover:text-[var(--accent-bright)]"
              >
                <span>Review booking terms</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/packages"
                className="inline-flex items-center gap-1 min-h-[44px] text-xs font-medium text-[var(--accent-bright)]"
              >
                <span>See INR tiers</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
