import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { CaseStudies } from "@/components/CaseStudies";
import { Skills } from "@/components/Skills";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <div
          className="max-w-5xl mx-auto px-6"
          style={{ height: "1px", backgroundColor: "var(--line)" }}
        />
        <About />
        <div
          className="max-w-5xl mx-auto px-6"
          style={{ height: "1px", backgroundColor: "var(--line)" }}
        />
        <Experience />
        <div style={{ height: "1px", backgroundColor: "var(--line)" }} />
        <CaseStudies />
        <div style={{ height: "1px", backgroundColor: "var(--line)" }} />
        <Skills />
        <Certifications />
      </main>
      <Contact />
      <Footer />
    </>
  );
}
