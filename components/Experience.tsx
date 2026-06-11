"use client";

import { useScrollReveal } from "@/components/useScrollReveal";
import { experience, ExperienceEntry } from "@/content/experience";

function TimelineEntry({ entry }: { entry: ExperienceEntry }) {
  const isEdu = entry.isEducation;
  const isCompact = entry.compact;

  return (
    <div className="relative pl-8">
      {/* Timeline dot */}
      <div
        className="absolute left-0 top-1.5 w-3 h-3 rounded-full border-2 translate-x-[-1px]"
        style={{
          borderColor: isEdu ? "var(--muted)" : "var(--accent)",
          backgroundColor: isEdu ? "transparent" : "var(--accent)",
        }}
      />

      <div className={isCompact ? "py-3" : "py-4"}>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span
            className={`font-semibold ${isCompact ? "text-sm" : "text-base"}`}
            style={{
              fontFamily: isEdu ? undefined : "var(--font-fraunces)",
              color: "var(--ink)",
            }}
          >
            {entry.role}
          </span>
          {entry.isEducation ? null : (
            <span
              className="text-sm font-medium"
              style={{ color: "var(--accent)" }}
            >
              {entry.org}
            </span>
          )}
        </div>

        <div
          className="flex flex-wrap gap-x-3 text-xs mb-3"
          style={{ color: "var(--muted)" }}
        >
          {entry.isEducation && (
            <span className="font-medium">{entry.org}</span>
          )}
          <span>{entry.period}</span>
          {entry.location && <span>{entry.location}</span>}
        </div>

        {entry.bullets.length > 0 && (
          <ul className={`space-y-1.5 ${isCompact ? "text-sm" : "text-sm"}`}>
            {entry.bullets.map((b, i) => (
              <li key={i} className="flex gap-2">
                <span
                  className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                  style={{ backgroundColor: "var(--muted)" }}
                />
                <span style={{ color: "var(--muted)" }}>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function Experience() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="experience"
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
          Experience
        </h2>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-[5px] top-2 bottom-2 w-px"
          style={{ backgroundColor: "var(--line)" }}
        />

        <div className="space-y-2">
          {experience.map((entry, i) => (
            <TimelineEntry key={i} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}
