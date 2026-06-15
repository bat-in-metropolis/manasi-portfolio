import Link from "next/link";
import { CaseStudy } from "@/content/case-studies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group block rounded-2xl border p-6 cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 card-hover-shadow"
      style={{ borderColor: "var(--line)", backgroundColor: "var(--bg)" }}
    >
      <h3
        className="text-lg font-semibold mb-2 group-hover:text-[var(--accent)] transition-colors"
        style={{ fontFamily: "var(--font-fraunces)", color: "var(--ink)" }}
      >
        {study.title}
      </h3>
      <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>
        {study.oneLiner}
      </p>

      {study.metrics.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {study.metrics.map((m) => (
            <span
              key={m}
              className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{
                backgroundColor: "var(--accent-light)",
                color: "var(--accent)",
              }}
            >
              {m}
            </span>
          ))}
        </div>
      )}

      {study.tools.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-5">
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

      <span
        className="inline-flex items-center gap-1 text-sm font-medium transition-transform group-hover:translate-x-0.5"
        style={{ color: "var(--accent)" }}
      >
        Read case study
        <span className="transition-transform duration-150 group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
