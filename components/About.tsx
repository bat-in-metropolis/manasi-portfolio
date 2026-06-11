"use client";

import { useScrollReveal } from "@/components/useScrollReveal";
import { about } from "@/content/about";

export function About() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal ${isVisible ? "visible" : ""} py-16 md:py-24 max-w-5xl mx-auto px-6`}
    >
      <div
        className="pb-6 mb-8"
        style={{ borderBottom: "1px solid var(--line)" }}
      >
        <h2
          className="text-2xl md:text-3xl font-semibold"
          style={{ fontFamily: "var(--font-fraunces)", color: "var(--ink)" }}
        >
          About
        </h2>
      </div>
      <p
        className="text-base md:text-lg leading-relaxed max-w-2xl"
        style={{ color: "var(--muted)" }}
      >
        {about}
      </p>
    </section>
  );
}
