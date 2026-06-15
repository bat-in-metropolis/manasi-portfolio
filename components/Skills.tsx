"use client";

import { useScrollReveal } from "@/components/useScrollReveal";
import { skills } from "@/content/skills";

function ChipGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3
        className="text-sm font-normal italic mb-4"
        style={{ fontFamily: "var(--font-fraunces)", color: "var(--muted)" }}
      >
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="text-sm px-3 py-1.5 rounded border"
            style={{
              borderColor: "var(--line)",
              color: "var(--ink)",
              backgroundColor: "var(--bg)",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`reveal ${isVisible ? "visible" : ""} py-16 md:py-24 max-w-5xl mx-auto px-6`}
    >
      <div
        className="pb-6 mb-10"
        style={{ borderBottom: "1px solid var(--line)" }}
      >
        <h2
          className="text-2xl md:text-3xl font-semibold"
          style={{ fontFamily: "var(--font-fraunces)", color: "var(--ink)" }}
        >
          Skills & tools
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <ChipGroup title="Tools & Platforms" items={skills.tools} />
        <ChipGroup title="Core Competencies" items={skills.competencies} />
      </div>
    </section>
  );
}
