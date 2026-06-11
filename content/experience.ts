export type ExperienceEntry = {
  org: string;
  role: string;
  period: string;
  location?: string;
  bullets: string[];
  compact?: boolean;
  isEducation?: boolean;
};

export const experience: ExperienceEntry[] = [
  {
    org: "NextLeap",
    role: "Business Analyst Fellowship",
    period: "Mar 2026 – Present",
    bullets: [
      "Hands-on training in business analysis: requirements gathering, SQL/Excel analysis, dashboarding, and stakeholder communication.",
      "Completed 3 end-to-end case studies applying BA frameworks to real-world product and operations problems.",
    ],
  },
  {
    org: "PhysicsWallah",
    role: "Associate Manager, Project & Content Operations",
    period: "Apr 2024 – Jan 2026",
    location: "Noida",
    bullets: [
      "Led end-to-end program ownership for learning initiatives serving 500K+ students across 5 verticals, driving awareness, engagement, and 92%+ satisfaction outcomes.",
      "Designed and executed the Doubt Resolution Portal, reducing query response time from weeks to 12–24 hours at scale.",
      "Collaborated with 20+ stakeholders across 6 departments (Academic, Product, Tech, Sales, Data Analytics, Business Ops) for cross-functional execution.",
      "Built a first-of-kind performance tracking framework from scratch — now a core organisational tool for engagement, content quality, and academic productivity insight.",
    ],
  },
  {
    org: "PhysicsWallah",
    role: "Senior Associate, Operations & Escalation Management",
    period: "Dec 2022 – Mar 2024",
    location: "Noida",
    bullets: [
      "Managed high-volume student escalations; designed triage systems and SLA protocols that cut response time by 90%+.",
      "Produced strategic reports for senior leadership, translating student/parent feedback into programme improvements that influenced curriculum investment and product roadmap.",
      "Sustained 92%+ satisfaction over 15+ months through data-driven feedback analysis.",
    ],
  },
  {
    org: "PhysicsWallah",
    role: "Subject-Matter Expert, Content Development",
    period: "Nov 2022 – Dec 2022",
    location: "Noida",
    compact: true,
    bullets: [
      "Developed educational content for competitive exam curriculum; market research to identify learning gaps and high-impact topics.",
    ],
  },
  {
    org: "Indira Gandhi National Open University",
    role: "BA, English Honours",
    period: "2019 – 2021",
    isEducation: true,
    bullets: [],
  },
];
