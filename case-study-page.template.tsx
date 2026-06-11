/**
 * TEMPLATE — Case Study Page
 *
 * When ready to publish a case study:
 * 1. Set draft: false for that study in /content/case-studies.ts
 * 2. Copy this file to app/case-studies/[slug]/page.tsx
 * 3. Run pnpm build
 *
 * This file is intentionally NOT inside app/ so it is not compiled.
 */

import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, publishedCaseStudies, Artifact } from "@/content/case-studies";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return publishedCaseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((cs) => cs.slug === slug && !cs.draft);
  if (!study) return {};
  return {
    title: `${study.title} — Manasi Deo`,
    description: study.oneLiner,
  };
}

function ArtifactBlock({ artifact }: { artifact: Artifact }) {
  if (artifact.kind === "image") {
    return (
      <figure className="my-8">
        <img
          src={artifact.src}
          alt={artifact.alt}
          className="w-full rounded-xl border"
          style={{ borderColor: "var(--line)" }}
        />
        <figcaption
          className="mt-2 text-sm text-center"
          style={{ color: "var(--muted)" }}
        >
          {artifact.caption}
        </figcaption>
      </figure>
    );
  }

  if (artifact.kind === "code") {
    return (
      <div className="my-6">
        <p className="text-xs font-medium mb-2" style={{ color: "var(--muted)" }}>
          {artifact.label}
        </p>
        <pre
          className="overflow-x-auto rounded-xl p-5 text-sm leading-relaxed"
          style={{ backgroundColor: "#1a1f24", color: "#e4e6e3" }}
        >
          <code>{artifact.code}</code>
        </pre>
      </div>
    );
  }

  if (artifact.kind === "link") {
    return (
      <a
        href={artifact.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium mt-4"
        style={{ color: "var(--accent)" }}
      >
        {artifact.label} →
      </a>
    );
  }

  return null;
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((cs) => cs.slug === slug && !cs.draft);

  if (!study) notFound();

  const currentIndex = publishedCaseStudies.findIndex((cs) => cs.slug === slug);
  const nextStudy = publishedCaseStudies[currentIndex + 1] ?? null;

  const sections = [
    { key: "context", label: "Context" },
    { key: "problem", label: "Problem" },
    { key: "approach", label: "Approach" },
    { key: "analysis", label: "Analysis" },
    { key: "insights", label: "Key Insights" },
    { key: "impact", label: "Impact" },
  ] as const;

  return (
    <>
      <Nav />
      <main className="pt-24 pb-16 max-w-3xl mx-auto px-6">
        <Link
          href="/#case-studies"
          className="inline-flex items-center gap-1 text-sm mb-10 transition-colors hover:text-[var(--ink)]"
          style={{ color: "var(--muted)" }}
        >
          ← Back to home
        </Link>

        <h1
          className="text-3xl sm:text-4xl font-semibold mb-4 leading-tight"
          style={{ fontFamily: "var(--font-fraunces)", color: "var(--ink)" }}
        >
          {study.title}
        </h1>

        <p className="text-lg mb-8" style={{ color: "var(--muted)" }}>
          {study.oneLiner}
        </p>

        {study.metrics.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {study.metrics.map((m) => (
              <span
                key={m}
                className="text-sm font-medium px-3 py-1.5 rounded-full"
                style={{ backgroundColor: "var(--accent-light)", color: "var(--accent)" }}
              >
                {m}
              </span>
            ))}
          </div>
        )}

        {study.tools.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {study.tools.map((t) => (
              <span
                key={t}
                className="text-xs px-2.5 py-1 rounded-full border"
                style={{ borderColor: "var(--line)", color: "var(--muted)" }}
              >
                {t}
              </span>
            ))}
          </div>
        )}

        <div style={{ height: "1px", backgroundColor: "var(--line)", marginBottom: "3rem" }} />

        {sections.map(({ key, label }) => {
          const text = study.sections[key];
          if (!text) return null;
          return (
            <section key={key} className="mb-12">
              <h2
                className="text-xl font-semibold mb-4"
                style={{ fontFamily: "var(--font-fraunces)", color: "var(--ink)" }}
              >
                {label}
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                {text}
              </p>
              {key === "analysis" && study.artifacts?.map((a, i) => (
                <ArtifactBlock key={i} artifact={a} />
              ))}
            </section>
          );
        })}

        <div style={{ height: "1px", backgroundColor: "var(--line)", margin: "3rem 0" }} />

        <div className="flex items-center justify-between">
          <Link
            href="/#case-studies"
            className="text-sm transition-colors hover:text-[var(--ink)]"
            style={{ color: "var(--muted)" }}
          >
            ← All case studies
          </Link>
          {nextStudy && (
            <Link
              href={`/case-studies/${nextStudy.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
              style={{ color: "var(--accent)" }}
            >
              Next: {nextStudy.title} →
            </Link>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
