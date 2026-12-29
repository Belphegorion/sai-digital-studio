import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { LEGAL_CLAUSES, SITE_INFO } from "@/data/saiStudio";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Official copyright, payment schedule (30% / 60% / 10%), cancellation policy, and 45-day album/film delivery terms for Sai Digital Studio.",
};

export default function TermsPage() {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[960px] mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-10">
        <div className="space-y-3 border-b border-[var(--rule-hairline)] pb-8">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
            Studio Booking Policy
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em]">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            Transparent production terms governing bookings with {SITE_INFO.legalName} across Jagatsinghpur, Cuttack, Bhubaneswar, Puri, Paradeep, and outstation weddings.
          </p>
        </div>

        <ol className="space-y-6">
          {LEGAL_CLAUSES.map((clause) => (
            <li
              key={clause.num}
              className="rounded-[12px] bg-[var(--bg-surface)] border border-[var(--rule-hairline)] p-6 space-y-2"
            >
              <div className="flex items-baseline gap-3">
                <span className="tabular-slate text-xs font-semibold text-[var(--accent-bright)]">
                  {clause.num}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-medium text-[var(--ink-primary)]">
                  {clause.title}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed pl-7">
                {clause.summary}
              </p>
            </li>
          ))}
        </ol>

        <div className="pt-4 flex flex-wrap items-center gap-4">
          <Link
            href="/packages"
            className="inline-flex items-center min-h-[44px] px-5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] text-xs font-semibold transition-colors"
          >
            Back to Packages
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center min-h-[44px] px-5 rounded-full border border-[var(--rule-strong)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-metallic)] transition-colors"
          >
            Ask a policy question
          </Link>
        </div>
      </section>
    </div>
  );
}
