export type Certification = {
  title: string;
  issuer: string;
  href: string;
};

// TODO: Replace '#' hrefs with LinkedIn credential URLs
export const certifications: Certification[] = [
  {
    title: "Communication Foundations",
    issuer: "LinkedIn Learning",
    href: "#",
  },
  {
    title: "Google Sheets Essential Training",
    issuer: "LinkedIn Learning",
    href: "#",
  },
  {
    title: "Microsoft Excel",
    issuer: "LinkedIn Learning",
    href: "#",
  },
  {
    title: "Project Management",
    issuer: "LinkedIn Learning",
    href: "#",
  },
];
