# SPEC — Manasi Deo Portfolio Website

> Hand this file to Claude Code with: "Build this portfolio site exactly per SPEC.md."
> All decisions below are final (resolved in a prior planning conversation). The only
> incomplete part is Section 7 (case studies) — slots are templated and marked TODO.

---

## 1. Project summary

A personal portfolio for **Manasi Deo** — Business Analyst (NextLeap Fellowship) with 3+ years
of program/content operations experience at PhysicsWallah (EdTech, 500K+ learners).

**Primary goal:** land a job. Target roles: **Business Analyst (primary)** and
**Program Manager (secondary)**. Audience: recruiters and hiring managers who will
scan the page in ~30 seconds, then click into one case study if hooked.

**Positioning (use this framing everywhere):** two separate, both-true claims —
she is *currently* a Business Analyst (NextLeap Fellowship; evidenced by the case studies)
and she *separately* has 3+ years of project & content operations (PhysicsWallah; evidenced
by the experience timeline, titles verbatim from the resume). **Never merge them** into
"Business Analyst with 3+ years of experience" — that overclaims and is not
interview-defensible. The PhysicsWallah work supports her Program Manager applications
(her resume's own summary and competencies use "programme management"); the NextLeap case
studies are the Business Analyst evidence; the About section tells the transition as a
deliberate arc (ops at scale → drawn to the analysis side → formalized it). One site,
readable by both audiences.

## 2. Locked technical decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Next.js (App Router, latest stable) | Static export; developer wants Next.js experience |
| Rendering | `output: 'export'` in `next.config.js` — pure SSG | No dynamic data; deployable anywhere |
| Styling | Tailwind CSS | Fast, consistent |
| Content storage | Local typed data files in `/content` (TS objects). **No CMS, no Markdown pipeline** | Only the developer updates the site |
| Images | `next/image` with `unoptimized: true` (required for static export) | — |
| Deployment | Vercel Hobby (free), via GitHub repo, auto-deploy on push | — |
| Domain | Free `*.vercel.app` subdomain for now (try `manasideo` or `manasi-deo`) | Custom domain may be added later — do not hardcode the URL anywhere except metadata config |
| Analytics | Vercel Analytics (free tier) | Know if recruiters visit |

## 3. Site architecture

Single scrolling home page + one route per case study.

```
/                       → Home (all sections, anchor-linked nav)
/case-studies/[slug]    → Full case study pages (statically generated from /content)
```

Nav (sticky, minimal): Name (left) · About · Experience · Case Studies · Skills · Contact (right).
Anchor links scroll on home; case study pages get a "← Back to home" link and the same nav.

## 4. Home page sections (in order)

1. **Hero** — name, positioning line, location, two CTAs: "View case studies" (primary,
   scrolls to §4.4) and "Get in touch" (secondary). Photo right or top depending on viewport.
2. **About** — 3–4 sentences max, first person, warm but professional. Draft in §6.2.
3. **Experience** — vertical timeline of the three PhysicsWallah roles + NextLeap fellowship.
   Each entry: role, dates, 3–4 of the strongest bullets (full set in §6.3). The timeline
   should visually communicate the promotion arc (SME → Senior Associate → Associate Manager
   in ~1.5 years).
4. **Case studies grid** — see §5 for the mandatory affordance pattern.
5. **Skills & tools** — two groups (Tools & Platforms / Core Competencies), rendered as
   quiet chips, not progress bars (skill bars are meaningless and read as filler).
6. **Certifications** — compact list, each linking to its LinkedIn credential URL (§6.5).
7. **Contact** — email + LinkedIn only. **Never render her phone number anywhere on the site**
   (it exists on the resume; it must not be on a public webpage).
8. **Footer** — name, year, links repeated. No "built with Next.js" badge.

## 5. Case study cards — clickability affordance (mandatory)

The user explicitly raised "how will visitors know cards are clickable?" Solve it by stacking signals:

- Every card contains a visible text CTA: **"Read case study →"**.
- The **entire card** is the link (`<Link>` wrapping the card), `cursor: pointer`.
- Hover state: subtle elevation/translate + the arrow nudges right (`transition` ~150ms);
  respect `prefers-reduced-motion`.
- Card anatomy (teaser, not summary): title · one-line problem statement ·
  2–3 metric chips (e.g. "92% CSAT", "12–24h SLA") · tool tags · CTA.
- Section heading subtext: "Click any study for the full breakdown."

## 6. Content (authoritative — use verbatim or lightly edited, do not invent facts)

### 6.1 Identity
- Name: **Manasi Deo**
- Title line: **"Business Analyst (NextLeap Fellow) · 3+ years in Project & Content Operations, EdTech"**
  — "Project & Content Operations" mirrors her official PhysicsWallah title verbatim;
  do not substitute "Program". (PM-leaning variant: "Project & Content Operations → Business
  Analyst · EdTech, 500K+ learners".) Do NOT use any phrasing that implies 3 years *as* a BA.
- **Consistency rule:** job titles in the experience timeline must match the resume verbatim,
  word for word — recruiters cross-check portfolio vs. resume/LinkedIn, and mismatches read
  as embellishment. "Programme Management" may appear in About/skills (it appears in the
  resume's own summary and competencies), but never as a job title.
- Location: Jharkhand, India (omit from hero if it crowds; keep in contact/footer)
- Email: manasideo15@gmail.com
- LinkedIn: https://in.linkedin.com/in/manasideo15
- Photo: provided by the developer — place in `/public/manasi.jpg`
- **Phone: do NOT publish.**

### 6.2 About (draft — refine tone, keep facts)
Ownership-driven operations professional with 3+ years in EdTech, now specialising in
business analysis through the NextLeap BA Fellowship. At PhysicsWallah she led learning
operations for 500K+ students across 5 verticals, designed resolution frameworks that cut
response times from weeks to 12–24 hours, and built performance-tracking systems now used
org-wide. She works at the intersection of data, process design, and stakeholder
management — and brings a builder's mindset to every programme.

### 6.3 Experience

**NextLeap — Business Analyst Fellowship** · Mar 2026 – Present
- Hands-on training in business analysis: requirements gathering, SQL/Excel analysis,
  dashboarding, and stakeholder communication. (Expand once case studies are added —
  reference them here.)

**PhysicsWallah — Associate Manager, Project & Content Operations** · Apr 2024 – Jan 2026 · Noida
- Led end-to-end program ownership for learning initiatives serving 500K+ students across
  5 verticals, driving awareness, engagement, and 92%+ satisfaction outcomes
- Designed and executed the Doubt Resolution Portal, reducing query response time from
  weeks to 12–24 hours at scale
- Collaborated with 20+ stakeholders across 6 departments (Academic, Product, Tech, Sales,
  Data Analytics, Business Ops) for cross-functional execution
- Built a first-of-kind performance tracking framework from scratch — now a core
  organisational tool for engagement, content quality, and academic productivity insight
- Drove 2 major programme innovations (Student Doubt Portal, 12–24h SLA; Employee
  Resolution Portal, 24h SLA), lifting satisfaction to 92%+

**PhysicsWallah — Senior Associate, Operations & Escalation Management** · Dec 2022 – Mar 2024 · Noida
- Managed high-volume student escalations; designed triage systems and SLA protocols that
  cut response time by 90%+
- Produced strategic reports for senior leadership, translating student/parent feedback into
  programme improvements that influenced curriculum investment and product roadmap
- Sustained 92%+ satisfaction over 15+ months through data-driven feedback analysis
- Built scalable solutions for content/engagement gaps, adopted organisation-wide

**PhysicsWallah — Subject-Matter Expert, Content Development** · Nov 2022 – Dec 2022 · Noida
- Developed educational content for competitive exam curriculum; market research to identify
  learning gaps and high-impact topics

**Education:** Indira Gandhi National Open University — BA, English Honours (2019–2021)

### 6.4 Skills
- **Tools & Platforms:** Microsoft Excel (Advanced), Google Workspace, AI tools
  (ChatGPT/Claude for workflow automation), Project Management software, Data Analytics tools
  — *plus whatever the case studies demonstrate (SQL, dashboards, etc.) once added*
- **Core Competencies:** Programme Management, EdTech Operations, Student & Parent
  Engagement, Cross-Functional Collaboration, Process Design & Scaling, Data-Driven
  Decision Making, Workflow Optimisation, Requirements Gathering & Analysis

### 6.5 Certifications (link each title)
- Communication Foundations — LinkedIn Learning
- Google Sheets Essential Training — LinkedIn Learning
- Microsoft Excel — LinkedIn Learning
- Project Management — LinkedIn Learning
(Credential URLs are in the resume file; developer will supply them in `/content/certifications.ts`.)

## 7. Case studies — TODO: content pending

She has **3+ NextLeap case studies**; text/screenshots will be supplied by the developer.
Until then, scaffold `/content/case-studies.ts` with this typed shape and 3 placeholder
entries clearly marked `draft: true` (excluded from the build until filled):

```ts
type CaseStudy = {
  slug: string;
  title: string;
  oneLiner: string;          // problem statement for the card
  metrics: string[];         // 2–3 chips, e.g. "92% CSAT"
  tools: string[];           // e.g. ["SQL", "Excel", "Figma"]
  sections: {                // full page content
    context: string;
    problem: string;
    approach: string;        // the BA thinking — most important section
    analysis: string;        // what she examined, queries/models used
    insights: string;
    impact: string;          // outcomes, numbers
  };
  artifacts?: Artifact[];    // see Artifact type + rules below
  draft: boolean;
};

type Artifact =
  | { kind: "image"; src: string; alt: string; caption: string }   // Excel/dashboard/slide screenshots
  | { kind: "code"; language: "sql"; label: string; code: string } // syntax-highlighted SQL
  | { kind: "link"; label: string; href: string };                 // "View full deck →", view-only Sheets
```

**Artifact rules (recruiters don't download files — show, don't attach):**
- **Excel** → screenshots of pivot tables / dashboards / charts as captioned images in the
  Analysis section; caption states the business question answered. Optionally one
  view-only Google Sheets link per study.
- **SQL** → max 2–3 representative queries per study as highlighted code blocks, each
  preceded by one line naming the business question it answers. Never a query dump.
- **PPT** → 3–5 key slides exported as images woven into the narrative + one
  "View full deck →" link (published Google Slides or a PDF in `/public`). No embedded viewers.
- **Privacy:** anonymize/blur any real student or internal employer data before publishing.

Case study page layout: title → metric strip → context/problem → approach → analysis
(with artifact images) → insights → impact → "Next case study" link → back to home.

## 8. Design system — "minimal & professional, recruiter-safe"

Grounding: her world is **operations dashboards, SLAs, and metrics**. Let precision be the
aesthetic. Minimal direction = the quality lives in spacing, type discipline, and detail.

- **Palette (light, calm, not cream-and-terracotta):**
  - `--bg: #FBFBF9` (paper white)
  - `--ink: #1A1F24` (near-black text)
  - `--muted: #5C6670`
  - `--accent: #0F5C5A` (deep teal — used sparingly: links, CTA, metric figures)
  - `--line: #E4E6E3` (hairline rules)
  - Optional dark mode: skip for v1; it's scope creep for a recruiter site.
- **Type:** a quietly characterful pairing, not the default stack. Suggested: display
  **Fraunces** or **Newsreader** (600) for the name and section headings only; body
  **Public Sans** or **Libre Franklin**; metrics set in **tabular figures**. Type scale
  ~1.25 ratio; generous line-height (1.6 body).
- **Signature element — "the metric ledger":** in the hero (or directly under it), her three
  headline numbers — **500K+** learners · **92%+** satisfaction · **12–24h** SLA (from weeks) —
  set large in tabular figures with small uppercase labels, separated by hairline rules,
  echoing an operations dashboard. This is the one bold move; keep everything else quiet.
- **Motion:** one scroll-reveal on section entry (fade + 8px rise, 200ms) and the card hover
  from §5. Nothing else. Respect `prefers-reduced-motion`.
- **Quality floor:** responsive to 360px, visible keyboard focus states, semantic HTML
  (`<main>`, `<section>`, `<nav>`), alt text on all images, WCAG AA contrast.

## 9. SEO / metadata

- `<title>`: "Manasi Deo — Business Analyst & Program Operations"
- Meta description: one sentence with the 500K+/92% hook.
- Open Graph + Twitter card: generate a simple OG image (name + title on the design palette)
  — recruiters share links on LinkedIn/WhatsApp and the preview card matters.
- `sitemap.xml` and `robots.txt` via Next conventions. JSON-LD `Person` schema in the layout.

## 10. Build & deploy steps

1. `npx create-next-app@latest manasi-portfolio` (TypeScript, Tailwind, App Router, ESLint).
2. Set `output: 'export'` and `images: { unoptimized: true }` in `next.config.js`.
3. Build per this spec; content in `/content/*.ts`.
4. `npm run build` must pass with zero errors and emit `/out`.
5. Push to a new GitHub repo (e.g. `manasi-portfolio`).
6. vercel.com → Add New Project → import repo → defaults → Deploy.
7. In Vercel project settings, rename so the URL is `manasi-deo.vercel.app` (or nearest available).
8. Enable Vercel Analytics.
9. Verify: Lighthouse ≥95 performance/accessibility/SEO; all links work; phone number absent;
   OG preview correct (use opengraph.xyz); mobile at 360px clean.

## 11. Acceptance checklist

- [ ] Static export builds (`output: 'export'`), no server features used
- [ ] Single-scroll home + per-case-study routes
- [ ] Card affordance pattern from §5 implemented exactly
- [ ] Metric ledger signature element present
- [ ] Phone number nowhere in source or rendered output
- [ ] Email + LinkedIn contact working
- [ ] Certifications link out correctly
- [ ] Draft case studies excluded from build until content arrives
- [ ] Responsive 360px–1440px; keyboard navigable; reduced motion respected
- [ ] Deployed on Vercel with analytics on