export type Artifact =
  | { kind: "image"; src: string; alt: string; caption: string }
  | { kind: "code"; language: "sql"; label: string; code: string }
  | { kind: "link"; label: string; href: string };

export type CaseStudy = {
  slug: string;
  title: string;
  oneLiner: string;
  metrics: string[];
  tools: string[];
  sections: {
    context: string;
    problem: string;
    approach: string;
    analysis: string;
    insights: string;
    impact: string;
  };
  artifacts?: Artifact[];
  draft: boolean;
};

// TODO: Replace these placeholders with real case study content.
// Set draft: false when content is ready — the card will then render on the home page
// and a full page will be generated at /case-studies/[slug].
export const caseStudies: CaseStudy[] = [
  {
    slug: "case-study-1",
    title: "Case Study 1",
    oneLiner: "Coming soon.",
    metrics: [],
    tools: [],
    sections: {
      context: "",
      problem: "",
      approach: "",
      analysis: "",
      insights: "",
      impact: "",
    },
    draft: true,
  },
  {
    slug: "case-study-2",
    title: "Case Study 2",
    oneLiner: "Coming soon.",
    metrics: [],
    tools: [],
    sections: {
      context: "",
      problem: "",
      approach: "",
      analysis: "",
      insights: "",
      impact: "",
    },
    draft: true,
  },
  {
    slug: "case-study-3",
    title: "Case Study 3",
    oneLiner: "Coming soon.",
    metrics: [],
    tools: [],
    sections: {
      context: "",
      problem: "",
      approach: "",
      analysis: "",
      insights: "",
      impact: "",
    },
    draft: true,
  },
];

export const publishedCaseStudies = caseStudies.filter((cs) => !cs.draft);
