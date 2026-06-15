import type { Metadata } from "next";
import { Fraunces, Public_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { identity } from "@/content/identity";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://manasi-deo.vercel.app"),
  title: "Manasi Deo — Business Analyst & Program Operations",
  description:
    "Business Analyst (NextLeap Fellow) who scaled EdTech ops to 500K+ learners, 92%+ satisfaction, and 12–24h SLA. 3+ years in Project & Content Operations at PhysicsWallah.",
  openGraph: {
    title: "Manasi Deo — Business Analyst & Program Operations",
    description:
      "Business Analyst (NextLeap Fellow) who scaled EdTech ops to 500K+ learners, 92%+ satisfaction, and 12–24h SLA.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manasi Deo — Business Analyst & Program Operations",
    description:
      "Business Analyst (NextLeap Fellow) who scaled EdTech ops to 500K+ learners, 92%+ satisfaction, and 12–24h SLA.",
    images: ["/og.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  jobTitle: "Business Analyst",
  email: identity.email,
  url: "https://manasi-deo.vercel.app",
  sameAs: [identity.linkedin],
  description:
    "Business Analyst (NextLeap Fellow) with 3+ years in Project & Content Operations, EdTech.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${publicSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t;}else if(window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.dataset.theme='dark';}else{document.documentElement.dataset.theme='light';}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
