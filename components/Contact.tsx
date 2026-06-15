"use client";

import { useScrollReveal } from "@/components/useScrollReveal";
import { identity } from "@/content/identity";

export function Contact() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="contact"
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
          Get in touch
        </h2>
      </div>

      <p className="text-base mb-8 max-w-md" style={{ color: "var(--muted)" }}>
        Open to Business Analyst and Program Manager opportunities. Feel free to
        reach out via email or LinkedIn.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href={`mailto:${identity.email}`}
          className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border text-sm font-medium transition-all duration-150 hover:-translate-y-px hover:border-[var(--accent)] active:scale-[0.98] active:translate-y-0"
          style={{ borderColor: "var(--line)", color: "var(--ink)" }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="4"
              width="14"
              height="10"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M2 6l7 5 7-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {identity.email}
        </a>

        <a
          href={identity.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border text-sm font-medium transition-all duration-150 hover:-translate-y-px hover:border-[var(--accent)] active:scale-[0.98] active:translate-y-0"
          style={{ borderColor: "var(--line)", color: "var(--ink)" }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="14"
              height="14"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M6 8v5M6 6v.01M9 13v-2.5a1.5 1.5 0 0 1 3 0V13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          LinkedIn
        </a>
      </div>

      <p className="mt-8 text-xs" style={{ color: "var(--muted)" }}>
        {identity.location}
      </p>
    </section>
  );
}
