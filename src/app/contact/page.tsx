import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ContactFormSection } from "@/components/ContactFormSection";
import { ProofAndStudios } from "@/components/ProofAndStudios";

export const metadata: Metadata = {
  title: "Book Consultation & Dates",
  description:
    "Check wedding, pre-wedding, candid or cinema film availability with Sai Digital Studio in Jagatsinghpur, Cuttack, Bhubaneswar, Puri, and Paradeep.",
};

async function ContactContent({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const sp = await searchParams;
  return <ContactFormSection initialService={sp.service || ""} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-10 md:py-14 space-y-3">
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-bright)]">
          Redhua, Jagatsinghpur · Odisha
        </span>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] leading-[1.04] max-w-3xl">
          Lock your wedding &amp; pre-wedding dates
        </h1>
      </section>

      <Suspense fallback={<ContactFormSection />}>
        <ContactContent searchParams={searchParams} />
      </Suspense>

      <ProofAndStudios />
    </div>
  );
}
