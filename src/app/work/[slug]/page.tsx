import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { WORK_PROJECTS } from "@/data/ourel";
import { ContactFormSection } from "@/components/ContactFormSection";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return WORK_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.brand} — ${project.title}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = WORK_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="pt-20 md:pt-24 bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <article className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-16">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] mb-8"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to all work</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[var(--accent-bright)]">
                {project.brand}
              </span>
              <span className="text-[var(--ink-muted)] text-xs">·</span>
              <span className="text-xs font-medium text-[var(--ink-secondary)]">{project.categoryLabel}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.06] text-[var(--ink-primary)]">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
              {project.summary}
            </p>

            <div className="pt-4 border-t border-[var(--rule-hairline)] space-y-2">
              <h2 className="text-xs font-medium text-[var(--ink-muted)]">
                Scope &amp; Deliverables
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.deliverables.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--rule-hairline)] text-xs font-medium text-[var(--ink-primary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[8px] bg-[var(--bg-surface)] border border-[var(--rule-hairline)] p-5 space-y-2 text-sm text-[var(--ink-secondary)]">
              <p className="font-medium text-[var(--ink-primary)]">
                Full Case Study Narrative <code className="text-xs font-normal">[NEEDS CLIENT INPUT]</code>
              </p>
              <p>
                Detailed campaign brief, production credits, release year, and verified campaign outcome metrics will populate here upon client sign-off.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="dark rounded-[4px] overflow-hidden bg-[#111113] border border-[rgba(17,17,19,0.16)]">
              {project.reelUrl ? (
                <video
                  src={project.reelUrl}
                  poster={project.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full aspect-[16/10] object-contain"
                />
              ) : (
                <div className="relative aspect-[16/10]">
                  <img
                    src={project.poster}
                    alt={`${project.brand} — ${project.title}`}
                    width={960}
                    height={600}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded bg-[#111113]/85 border border-white/20 text-xs text-white">
                    Campaign video URL pending [NEEDS CLIENT INPUT]
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Productions */}
        <section aria-labelledby="related-heading" className="mt-16 pt-12 border-t border-[rgba(17,17,19,0.1)]">
          <div className="flex items-center justify-between mb-6">
            <h2 id="related-heading" className="font-display text-2xl font-bold text-[#111113]">
              More Productions
            </h2>
            <Link href="/work" className="inline-flex items-center gap-1 text-sm font-semibold text-[#6D28D9]">
              <span>All projects</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group rounded-[4px] border border-[rgba(17,17,19,0.11)] bg-white overflow-hidden hover:border-[#6D28D9]/50 transition-colors"
              >
                <div className="dark aspect-[16/10] bg-[#111113] overflow-hidden">
                  <img
                    src={item.poster}
                    alt={`${item.brand} — ${item.title}`}
                    width={640}
                    height={400}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6D28D9]">
                    {item.brand}
                  </p>
                  <p className="font-display font-bold text-base text-[#111113] group-hover:text-[#6D28D9]">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <ContactFormSection />
    </div>
  );
}
