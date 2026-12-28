import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/portfolio/Contact";
import { Hero } from "@/components/portfolio/Hero";
import {
  About,
  Certifications,
  Education,
  Goals,
  Projects,
  Skills,
} from "@/components/portfolio/Sections";
import { SiteHeader } from "@/components/portfolio/SiteHeader";
import { profile } from "@/content/portfolio";

const title = "Samia Jannat Mommy — Aspiring AI Engineer";
const description =
  "Portfolio of Samia Jannat Mommy, a Computer Science and Engineering student at Independent University, Bangladesh, working toward becoming an AI Engineer.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="page-glow min-h-screen bg-no-repeat">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Goals />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-8 font-mono text-xs text-muted-foreground sm:px-6">
          <p>
            © {new Date().getFullYear()} {profile.fullName}
          </p>
          <a href="#home" className="transition-colors hover:text-primary">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
