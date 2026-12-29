import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { STUDIO_SERVICES } from "@/data/saiStudio";
import { ServicesIndex } from "@/components/ServicesIndex";
import { ContactFormSection } from "@/components/ContactFormSection";

export const metadata: Metadata = {
  title: "Photography & Cinema Services",
  description:
    "Wedding photography & cinematography, pre-wedding sessions, candid storytelling, engagement, fashion, maternity & birthday shoots in Odisha.",
};

export default function ServicesPage() {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16 space-y-6">
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
          Full-Service Visual House · Odisha
        </span>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] leading-[1.04] max-w-4xl">
          Seven disciplines crafted under one roof
        </h1>
        <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
          From multi-day bridal ceremonies to coastal pre-wedding films and commercial portraits across Jagatsinghpur, Cuttack, Bhubaneswar, Puri, and Paradeep.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {STUDIO_SERVICES.map((srv) => (
            <div
              key={srv.slug}
              className="rounded-[12px] overflow-hidden bg-[var(--bg-surface)] border border-[var(--rule-hairline)] flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#141313]">
                  <img
                    src={srv.galleryImages[0]}
                    alt={srv.title}
                    width={640}
                    height={400}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="tabular-slate text-xs font-semibold text-[var(--accent-bright)]">
                      {srv.num}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      {srv.tagline}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-medium text-[var(--ink-primary)]">
                    {srv.title}
                  </h2>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {srv.shortDescription}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-2 border-t border-[var(--rule-hairline)]">
                <Link
                  href={`/contact?service=${encodeURIComponent(srv.title)}`}
                  className="inline-flex items-center min-h-[44px] text-xs font-semibold text-[var(--accent-bright)] hover:underline"
                >
                  Enquire for {srv.title.split(" ")[0]} &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ServicesIndex />
      <ContactFormSection />
    </div>
  );
}
