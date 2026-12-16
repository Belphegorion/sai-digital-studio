import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ContactFormSection } from "@/components/ContactFormSection";
import { ProofAndStudios } from "@/components/ProofAndStudios";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a brand film, performance video campaign, or micro-drama series with Ourel Ads across New Delhi and Bhopal.",
};

async function ContactContent({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const sp = await searchParams;
  return <ContactFormSection defaultService={sp.service || ""} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.025em] leading-[1.04] text-[var(--ink-primary)] max-w-3xl">
          Start your next take with us
        </h1>
      </section>

      <Suspense fallback={<ContactFormSection />}>
        <ContactContent searchParams={searchParams} />
      </Suspense>

      <ProofAndStudios />
    </div>
  );
}
