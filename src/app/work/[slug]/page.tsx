import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Film } from "lucide-react";
import { PORTFOLIO_ITEMS } from "@/data/saiStudio";
import { ContactFormSection } from "@/components/ContactFormSection";

interface StoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO_ITEMS.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = PORTFOLIO_ITEMS.find((p) => p.slug === slug);
  if (!entry) return { title: "Story Not Found" };

  return {
    title: `${entry.coupleOrSubject} — ${entry.title}`,
    description: entry.summary,
  };
}

export default async function StoryDetailPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const entry = PORTFOLIO_ITEMS.find((p) => p.slug === slug);
  if (!entry) notFound();

  const related = PORTFOLIO_ITEMS.filter((p) => p.slug !== entry.slug).slice(0, 3);

  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <article className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-10 md:py-16">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] mb-8"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to portfolio archive</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[var(--accent-bright)]">
                {entry.coupleOrSubject}
              </span>
              <span className="text-[var(--ink-muted)] text-xs">&middot;</span>
              <span className="text-xs font-medium text-[var(--ink-secondary)]">
                {entry.categoryLabel}
              </span>
              <span className="text-[var(--ink-muted)] text-xs">&middot;</span>
              <span className="text-xs text-[var(--ink-muted)]">{entry.locationNote}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.06] text-[var(--ink-primary)]">
              {entry.title}
            </h1>

            <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
              {entry.summary}
            </p>

            <div className="pt-4 border-t border-[var(--rule-hairline)] space-y-2">
              <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                Included Deliverables
              </h2>
              <div className="flex flex-wrap gap-2">
                {entry.deliverables.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--rule-hairline)] text-xs font-medium text-[var(--ink-primary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {entry.clientConfirmNeeded && (
              <div className="rounded-[10px] bg-[var(--bg-surface)] border border-[var(--accent-metallic)]/40 p-4 text-xs text-[var(--ink-secondary)] leading-relaxed">
                <strong className="text-[var(--ink-primary)]">Client note:</strong> Specific couple name and ceremony location details for this public gallery frame are marked for confirmation with Sai Digital Studio (`[MISSING — Couple Name]`).
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-ink)] text-xs font-semibold transition-colors"
              >
                <span>Compare Packages</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/films"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-[var(--rule-strong)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-metallic)] transition-colors"
              >
                <Film size={14} aria-hidden="true" />
                <span>Watch Cinema Films</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="dark relative aspect-[16/10] rounded-[12px] overflow-hidden bg-[#141313] border border-[#C9A24D]/35 shadow-xl">
              <img
                src={entry.image}
                alt={`${entry.coupleOrSubject} — ${entry.title}`}
                width={1000}
                height={625}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {entry.youtubeId && (
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-bright)]">
                  Related Cinema Film
                </p>
                <div className="relative aspect-video rounded-[12px] overflow-hidden bg-[#141313] border border-[var(--rule-hairline)]">
                  <iframe
                    src={`https://www.youtube.com/embed/${entry.youtubeId}?rel=0`}
                    title={entry.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Stories */}
        <section className="mt-16 pt-12 border-t border-[var(--rule-hairline)] space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-medium">
            More from Sai Digital Studio
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group rounded-[10px] overflow-hidden bg-[var(--bg-surface)] border border-[var(--rule-hairline)] hover:border-[var(--accent-metallic)] transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#141313]">
                  <img
                    src={item.image}
                    alt={`${item.coupleOrSubject} — ${item.title}`}
                    width={480}
                    height={300}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-xs font-medium text-[var(--accent-bright)]">
                    {item.categoryLabel}
                  </p>
                  <p className="font-display text-lg font-medium text-[var(--ink-primary)]">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <ContactFormSection initialService={entry.categoryLabel} />
    </div>
  );
}
