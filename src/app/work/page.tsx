import type { Metadata } from "next";
import React from "react";
import { WorkShowcase } from "@/components/WorkShowcase";
import { ClientLogoWall } from "@/components/ClientLogoWall";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore brand films, performance marketing creatives, micro-dramas, social series, and motion graphics produced in-house by Ourel Ads.",
};

export default function WorkPage() {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] leading-[1.04] text-[var(--ink-primary)] max-w-3xl mb-5">
          Selected films, reels, and performance systems
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
          Crawlable production index across FinTech, Consumer Tech, EdTech, SaaS, and D2C categories. Videos stream only on click.
        </p>
      </section>

      <WorkShowcase showHeaderCta={false} />
      <ClientLogoWall />
    </div>
  );
}
