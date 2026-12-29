import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { PackagesShowcase } from "@/components/PackagesShowcase";
import { ContactFormSection } from "@/components/ContactFormSection";

export const metadata: Metadata = {
  title: "Wedding & Pre-Wedding Packages (INR)",
  description:
    "Transparent 1-day, 2-day, 3-day Cinematic, Silver/Gold Professional, 4-day Both Side & Pre-Wedding photography packages across Odisha.",
};

export default function PackagesPage() {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16 space-y-6">
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
          Transparent INR Coverage Tiers
        </span>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] leading-[1.04] max-w-4xl">
          Wedding &amp; pre-wedding packages
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
          Select 1 Day, 2 Days, or 3 Days inside each tier to inspect crew count, drone coverage, reels, photobook page counts, and exact investment. Payment terms: 30% advance · 60% first day · 10% on delivery.{" "}
          <Link href="/terms" className="text-[var(--accent-bright)] underline">
            Read terms &amp; delivery timelines
          </Link>
          .
        </p>

        <div className="pt-4">
          <PackagesShowcase />
        </div>
      </section>

      <ContactFormSection />
    </div>
  );
}
