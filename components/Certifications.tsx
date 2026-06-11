"use client";

import { useScrollReveal } from "@/components/useScrollReveal";
import { certifications } from "@/content/certifications";

export function Certifications() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`reveal ${isVisible ? "visible" : ""} py-8 md:py-12 max-w-5xl mx-auto px-6`}
    >
      <div
        className="pb-6 mb-8"
        style={{ borderBottom: "1px solid var(--line)" }}
      >
        <h2
          className="text-2xl md:text-3xl font-semibold"
          style={{ fontFamily: "var(--font-fraunces)", color: "var(--ink)" }}
        >
          Certifications
        </h2>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2" role="list">
        {certifications.map((cert) => (
          <li key={cert.title}>
            <a
              href={cert.href}
              target={cert.href !== "#" ? "_blank" : undefined}
              rel={cert.href !== "#" ? "noopener noreferrer" : undefined}
              className="flex items-center gap-3 p-4 rounded-xl border transition-all duration-150 group hover:border-[var(--accent)]"
              style={{ borderColor: "var(--line)" }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "var(--accent-light)" }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="8"
                    cy="8"
                    r="5.5"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M5.5 8.5l1.5 1.5 3-3"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <div
                  className="text-sm font-medium truncate group-hover:text-[var(--accent)] transition-colors"
                  style={{ color: "var(--ink)" }}
                >
                  {cert.title}
                </div>
                <div className="text-xs" style={{ color: "var(--muted)" }}>
                  {cert.issuer}
                </div>
              </div>
              {cert.href !== "#" && (
                <svg
                  className="ml-auto flex-shrink-0 opacity-40 group-hover:opacity-100 transition-opacity"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 7h10M7 2l5 5-5 5"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
