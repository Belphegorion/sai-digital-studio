import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ProofAndStudios } from "@/components/ProofAndStudios";
import { ContactFormSection } from "@/components/ContactFormSection";

export const metadata: Metadata = {
  title: "Reviews & Client Trust",
  description:
    "4.9+ reported client rating across 1,000+ weddings documented by Sai Digital Studio in Odisha since 2018.",
};

export default function TestimonialsPage() {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16 space-y-5">
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
          Verified Studio Standing
        </span>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] leading-[1.04] max-w-4xl">
          1,000+ weddings &amp; a 4.9+ client rating
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
          We never invent fake quotes or couple reviews. Written testimonials directly provided by Sai Digital Studio families will populate this page once confirmed (`[MISSING — Individual Couple Quotes]`).
        </p>

        <div className="rounded-[12px] bg-[var(--bg-surface)] border border-[var(--accent-metallic)]/40 p-6 max-w-2xl text-sm text-[var(--ink-secondary)] space-y-2">
          <p className="font-medium text-[var(--ink-primary)]">
            Client Input Requested:
          </p>
          <p>
            Please provide 3–6 approved written couple reviews (with couple name, wedding city, and date) or approve direct embedding of Google Maps reviews before publishing final testimonials.
          </p>
          <Link href="/work" className="inline-block text-xs font-semibold text-[var(--accent-bright)] underline pt-1">
            View Raja &amp; Moni and real Odisha galleries &rarr;
          </Link>
        </div>
      </section>

      <ProofAndStudios />
      <ContactFormSection />
    </div>
  );
}
