import { PhotoWithFallback } from "@/components/PhotoWithFallback";
import { identity } from "@/content/identity";

const metrics = [
  { value: "500K+", label: "Learners" },
  { value: "92%+", label: "Satisfaction" },
  { value: "12–24h", label: "SLA (from weeks)" },
];

function PhotoPlaceholder() {
  return (
    <div
      className="w-full h-full flex items-center justify-center rounded-2xl text-4xl font-semibold select-none"
      style={{
        backgroundColor: "var(--accent)",
        color: "#fff",
        fontFamily: "var(--font-fraunces)",
        minHeight: "320px",
      }}
      aria-label="Manasi Deo"
    >
      MD
    </div>
  );
}

export function Hero() {
  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24 max-w-5xl mx-auto px-6">
      <div className="flex flex-col-reverse md:flex-row md:items-start md:gap-16 gap-10">
        {/* Text column */}
        <div className="flex-1 min-w-0">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-4"
            style={{
              fontFamily: "var(--font-fraunces)",
              color: "var(--ink)",
              letterSpacing: "-0.02em",
            }}
          >
            {identity.name}
          </h1>
          <p
            className="text-lg md:text-xl leading-snug mb-8 max-w-xl"
            style={{ color: "var(--ink)", fontWeight: 400, opacity: 0.7 }}
          >
            {identity.tagline}
          </p>

          <div className="flex flex-wrap gap-3 mb-12">
            <a
              href="#case-studies"
              className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 hover:-translate-y-px active:scale-[0.98] active:translate-y-0"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-fg)",
              }}
            >
              View case studies
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-medium border transition-all duration-150 hover:-translate-y-px active:scale-[0.98] active:translate-y-0"
              style={{
                borderColor: "var(--line)",
                color: "var(--ink)",
                backgroundColor: "transparent",
              }}
            >
              Get in touch
            </a>
          </div>

          {/* Metrics */}
          <div
            className="flex gap-10 pt-8"
            style={{ borderTop: "1px solid var(--line)" }}
          >
            {metrics.map((m) => (
              <div key={m.label}>
                <div
                  className="tabular-nums text-3xl sm:text-4xl font-black leading-none mb-1.5"
                  style={{
                    fontFamily: "var(--font-fraunces)",
                    color: "var(--ink)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {m.value}
                </div>
                <div className="text-xs" style={{ color: "var(--muted)" }}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo column */}
        <div className="w-full md:w-72 lg:w-80 flex-shrink-0">
          <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden">
            <PhotoWithFallback src={identity.photo} alt="Manasi Deo" />
          </div>
        </div>
      </div>
    </section>
  );
}
