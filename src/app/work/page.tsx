import type { Metadata } from "next";
import React from "react";
import { WorkShowcase } from "@/components/WorkShowcase";
import { ContactFormSection } from "@/components/ContactFormSection";

export const metadata: Metadata = {
  title: "Portfolio Archive",
  description:
    "Explore wedding, pre-wedding, candid, engagement, and editorial fashion photography galleries from Sai Digital Studio in Odisha.",
};

export default function WorkPage() {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-10 md:py-14 space-y-4">
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
          Sai Digital Studio Archive
        </span>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] leading-[1.04] max-w-4xl">
          Stories captured across Odisha
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
          Browse real weddings, pre-weddings, candid celebrations, and editorial portraits photographed across Jagatsinghpur, Cuttack, Bhubaneswar, Puri, and Paradeep.
        </p>
      </section>

      <WorkShowcase />
      <ContactFormSection />
    </div>
  );
}
