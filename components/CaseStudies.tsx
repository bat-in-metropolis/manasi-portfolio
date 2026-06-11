"use client";

import { useScrollReveal } from "@/components/useScrollReveal";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { caseStudies, publishedCaseStudies } from "@/content/case-studies";

function ComingSoonCard({ index }: { index: number }) {
  return (
    <div
      className="rounded-2xl border p-6 opacity-50"
      style={{ borderColor: "var(--line)", borderStyle: "dashed" }}
      aria-label={`Case study ${index + 1} — coming soon`}
    >
      <div className="flex items-center gap-2 mb-3">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="7"
            width="10"
            height="8"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5 7V5a3 3 0 0 1 6 0v2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--muted)" }}>
          Coming soon
        </span>
      </div>
      <div
        className="h-4 rounded mb-2 w-3/4"
        style={{ backgroundColor: "var(--line)" }}
      />
      <div
        className="h-3 rounded mb-1 w-full"
        style={{ backgroundColor: "var(--line)" }}
      />
      <div
        className="h-3 rounded w-2/3"
        style={{ backgroundColor: "var(--line)" }}
      />
    </div>
  );
}

export function CaseStudies() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const draftCount = caseStudies.filter((cs) => cs.draft).length;
  const hasPublished = publishedCaseStudies.length > 0;

  return (
    <section
      id="case-studies"
      ref={ref}
      className={`reveal ${isVisible ? "visible" : ""} py-16 md:py-24 max-w-5xl mx-auto px-6`}
    >
      <div
        className="pb-6 mb-4"
        style={{ borderBottom: "1px solid var(--line)" }}
      >
        <h2
          className="text-2xl md:text-3xl font-semibold"
          style={{ fontFamily: "var(--font-fraunces)", color: "var(--ink)" }}
        >
          Case Studies
        </h2>
      </div>
      <p className="text-sm mb-10" style={{ color: "var(--muted)" }}>
        {hasPublished
          ? "Click any study for the full breakdown."
          : "Full case studies in progress — publishing soon."}
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {publishedCaseStudies.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
        {Array.from({ length: draftCount }).map((_, i) => (
          <ComingSoonCard key={i} index={i} />
        ))}
      </div>
    </section>
  );
}
