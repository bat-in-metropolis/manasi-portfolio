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
          <p
            className="text-sm font-medium tracking-widest uppercase mb-3"
            style={{ color: "var(--accent)" }}
          >
            Portfolio
          </p>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight mb-4"
            style={{ fontFamily: "var(--font-fraunces)", color: "var(--ink)" }}
          >
            {identity.name}
          </h1>
          <p
            className="text-lg md:text-xl leading-snug mb-8 max-w-xl"
            style={{ color: "var(--muted)" }}
          >
            {identity.tagline}
          </p>

          <div className="flex flex-wrap gap-3 mb-12">
            <a
              href="#case-studies"
              className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 hover:-translate-y-px"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-fg)",
              }}
            >
              View case studies
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-medium border transition-all duration-150 hover:-translate-y-px"
              style={{
                borderColor: "var(--line)",
                color: "var(--ink)",
                backgroundColor: "transparent",
              }}
            >
              Get in touch
            </a>
          </div>

          {/* Metric ledger */}
          <div
            className="flex items-stretch divide-x rounded-xl overflow-hidden border"
            style={{
              borderColor: "var(--line)",
            }}
          >
            {metrics.map((m) => (
              <div
                key={m.label}
                className="flex-1 px-5 py-4 text-center"
                style={{ borderColor: "var(--line)" }}
              >
                <div
                  className="tabular-nums text-2xl sm:text-3xl font-semibold leading-none mb-1"
                  style={{
                    fontFamily: "var(--font-fraunces)",
                    color: "var(--accent)",
                  }}
                >
                  {m.value}
                </div>
                <div
                  className="text-xs uppercase tracking-wider"
                  style={{ color: "var(--muted)" }}
                >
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
