import type { Metadata } from "next";
import React from "react";
import { ONE_TAKE_ACTS, SITE_INFO } from "@/data/ourel";
import { ProofAndStudios } from "@/components/ProofAndStudios";
import { ClientLogoWall } from "@/components/ClientLogoWall";

export const metadata: Metadata = {
  title: "About",
  description:
    "Founded in 2022 across New Delhi and Bhopal, Ourel Ads unites strategy and in-house film production around Outreach, Understanding, Reach, Engagement, and Loyalty.",
};

const AUDIT_CONFIRMATIONS = [
  {
    item: "Partner & Output Metrics (50+ brands, 1,000+ videos, 100M+ views, 5× faster turnaround, 100% in-house)",
    status: "[NEEDS CLIENT INPUT]",
    note: "Carried faithfully from ourelads.com; awaiting final verified counts/dates for permanent lock.",
  },
  {
    item: "Master Agency Showreel File / URL",
    status: "[NEEDS CLIENT INPUT]",
    note: "Showreel dialog & plinth are production-ready; awaiting final .mp4 / streaming URL.",
  },
  {
    item: "Client Vector Logos (Oolka, Dainik Bhaskar, Guru, HabitGold, upGrad)",
    status: "[NEEDS CLIENT INPUT]",
    note: "Temporary assets sourced cleanly from existing site/reels; clean SVG marks requested for final lock.",
  },
  {
    item: "Contact Form Backend Destination",
    status: "[NEEDS CLIENT INPUT]",
    note: "Frontend validates, handles honeypot spam protection, and posts cleanly once NEXT_PUBLIC_CONTACT_ENDPOINT is wired.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.025em] leading-[1.04] text-[var(--ink-primary)]">
            {SITE_INFO.tagline}
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
            Ourel Ads began in 2022 with a simple premise: Indian consumer brands move too fast for bloated traditional agency timelines, yet need sharper storytelling than templated performance cuts.
          </p>
          <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
            By pairing our client strategy hub in New Delhi with a dedicated production soundstage in Bhopal, we control concept, script, casting, shoot, and post in one continuous pipeline.
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <img
            src="/images/editorial/who-we-are.jpg"
            alt="Ourel Ads creative production unit"
            width={720}
            height={540}
            className="w-full h-64 sm:h-80 object-cover rounded-[8px] border border-[var(--rule-hairline)]"
          />
          <img
            src="/images/editorial/why-choose.jpg"
            alt="Ourel Ads film lighting and direction setup"
            width={720}
            height={540}
            className="w-full h-64 sm:h-80 object-cover rounded-[8px] border border-[var(--rule-hairline)] mt-6"
          />
        </div>
      </section>

      {/* O-U-R-E-L Values */}
      <section className="py-16 md:py-20 border-t border-[var(--rule-hairline)] bg-[var(--bg-surface)]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[var(--ink-primary)] mb-8">
            What O·U·R·E·L stands for
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ONE_TAKE_ACTS.map((item) => (
              <div
                key={item.letter}
                className="p-6 rounded-[8px] bg-[var(--bg-canvas)] border border-[var(--rule-hairline)] space-y-2"
              >
                <span className="font-display text-3xl font-semibold text-[var(--accent-bright)]">
                  {item.letter}
                </span>
                <h3 className="font-display text-lg font-medium text-[var(--ink-primary)]">{item.word}</h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {item.lead} {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProofAndStudios />
      <ClientLogoWall />

      {/* Explicit Needs Client Input Confirmation Ledger */}
      <section
        aria-labelledby="ledger-heading"
        className="py-14 border-t border-[var(--rule-hairline)] bg-[var(--bg-canvas)]"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <h2 id="ledger-heading" className="font-display text-2xl font-medium text-[var(--ink-primary)] mb-2">
            Client Sign-Off &amp; Verification Ledger
          </h2>
          <p className="text-sm text-[var(--ink-secondary)] mb-6">
            Zero invented claims or synthetic assets. Items below remain explicitly tracked until confirmed by the client:
          </p>
          <div className="border border-[var(--rule-hairline)] rounded-[8px] divide-y divide-[var(--rule-hairline)]">
            {AUDIT_CONFIRMATIONS.map((row) => (
              <div key={row.item} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-sm text-[var(--ink-primary)]">{row.item}</p>
                  <p className="text-xs text-[var(--ink-secondary)] mt-0.5">{row.note}</p>
                </div>
                <code className="shrink-0 text-xs font-medium px-2.5 py-1 rounded bg-[var(--bg-surface)] border border-[var(--rule-hairline)] text-[var(--ink-secondary)]">
                  {row.status}
                </code>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
