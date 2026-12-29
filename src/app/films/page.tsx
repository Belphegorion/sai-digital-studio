import type { Metadata } from "next";
import React from "react";
import { SITE_INFO } from "@/data/saiStudio";
import { FilmsShowcase } from "@/components/FilmsShowcase";
import { ContactFormSection } from "@/components/ContactFormSection";

export const metadata: Metadata = {
  title: "Wedding Films & Pre-Wedding Cinema",
  description:
    "Watch Sai Digital Studio wedding trailers, engagement films, and golden-hour pre-wedding stories captured across Jagatsinghpur, Cuttack, and Odisha.",
};

export default function FilmsPage() {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16 space-y-6">
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
          Cinematography Archive &middot; 4K Wedding Movies
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] leading-[1.04] max-w-3xl">
            Motion &amp; cinema films
          </h1>
          <a
            href={SITE_INFO.youtubeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-5 rounded-full border border-[var(--rule-strong)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-metallic)] transition-colors shrink-0"
          >
            Subscribe on YouTube
          </a>
        </div>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
          Tap any poster frame below to stream full high-definition wedding trailers, pre-wedding films, and engagement highlights inside a distraction-free theater modal.
        </p>

        <div className="pt-4">
          <FilmsShowcase />
        </div>
      </section>

      <ContactFormSection initialService="Wedding Photography & Cinematography" />
    </div>
  );
}
