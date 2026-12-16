import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { APPROVED_TESTIMONIALS } from "@/data/ourel";
import { ClientLogoWall } from "@/components/ClientLogoWall";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Approved partner reviews from Marketing Directors, Founders, and CMOs across consumer tech, FinTech, and EdTech brands.",
};

export default function TestimonialsPage() {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] leading-[1.04] text-[var(--ink-primary)] max-w-3xl mb-5">
          What brand founders &amp; marketing heads say
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-2xl leading-relaxed mb-12">
          Direct approved perspectives from marketing leadership across consumer technology, digital finance, and video-first learning platforms.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {APPROVED_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between p-8 rounded-[8px] bg-[var(--bg-surface)] border border-[var(--rule-hairline)]"
            >
              <p className="text-lg text-[var(--ink-primary)] leading-relaxed mb-8">
                “{item.quote}”
              </p>
              <footer className="pt-4 border-t border-[var(--rule-hairline)]">
                <p className="font-display text-base font-medium text-[var(--ink-primary)]">{item.name}</p>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {item.designation}, <span className="text-[var(--accent-bright)] font-medium">{item.company}</span>
                </p>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-12 p-8 rounded-[8px] bg-[var(--bg-surface)] border border-[var(--rule-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-medium text-[var(--ink-primary)]">
              Planning a brand film or performance campaign?
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] mt-1">
              Talk directly with our creative directors in New Delhi or Bhopal.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            Start a project
          </Link>
        </div>
      </section>

      <ClientLogoWall />
    </div>
  );
}
