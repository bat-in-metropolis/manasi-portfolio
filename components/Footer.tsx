import { identity } from "@/content/identity";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-8 max-w-5xl mx-auto px-6"
      style={{ borderTop: "1px solid var(--line)" }}
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <span style={{ color: "var(--muted)" }}>
          © {year} {identity.name}
        </span>
        <div className="flex items-center gap-6">
          <a
            href="#about"
            className="transition-colors hover:text-[var(--ink)]"
            style={{ color: "var(--muted)" }}
          >
            About
          </a>
          <a
            href="#case-studies"
            className="transition-colors hover:text-[var(--ink)]"
            style={{ color: "var(--muted)" }}
          >
            Case Studies
          </a>
          <a
            href={`mailto:${identity.email}`}
            className="transition-colors hover:text-[var(--ink)]"
            style={{ color: "var(--muted)" }}
          >
            Email
          </a>
          <a
            href={identity.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--ink)]"
            style={{ color: "var(--muted)" }}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
