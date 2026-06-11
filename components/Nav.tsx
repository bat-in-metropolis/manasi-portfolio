"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { identity } from "@/content/identity";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-shadow duration-200 ${
          scrolled ? "shadow-sm" : ""
        }`}
        style={{ backgroundColor: "var(--bg)" }}
      >
        <nav
          className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="font-display font-semibold text-base tracking-tight"
            style={{ color: "var(--ink)", fontFamily: "var(--font-fraunces)" }}
          >
            {identity.name}
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-7 text-sm" role="list">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors duration-150 hover:text-[var(--accent)]"
                  style={{ color: "var(--muted)" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 p-1"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span
              className={`block h-0.5 w-full rounded transition-transform duration-200 origin-center ${
                open ? "rotate-45 translate-y-[7px]" : ""
              }`}
              style={{ backgroundColor: "var(--ink)" }}
            />
            <span
              className={`block h-0.5 w-full rounded transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
              style={{ backgroundColor: "var(--ink)" }}
            />
            <span
              className={`block h-0.5 w-full rounded transition-transform duration-200 origin-center ${
                open ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
              style={{ backgroundColor: "var(--ink)" }}
            />
          </button>
        </nav>

        <div style={{ height: "1px", backgroundColor: "var(--line)" }} />
      </header>

      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 flex flex-col pt-20 px-8 md:hidden"
          style={{ backgroundColor: "var(--bg)" }}
        >
          <ul className="flex flex-col gap-8 mt-8" role="list">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="text-2xl font-display font-semibold transition-colors hover:text-[var(--accent)]"
                  style={{
                    color: "var(--ink)",
                    fontFamily: "var(--font-fraunces)",
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div
            className="mt-auto mb-10 pt-8"
            style={{ borderTop: "1px solid var(--line)" }}
          >
            <a
              href={`mailto:${identity.email}`}
              className="text-sm"
              style={{ color: "var(--muted)" }}
            >
              {identity.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
