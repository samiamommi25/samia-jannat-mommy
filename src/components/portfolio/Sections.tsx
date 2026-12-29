import { useEffect, useRef, useState, type ReactNode } from "react";
import { Award, Check, ExternalLink, GraduationCap, Sparkles } from "lucide-react";

import {
  about,
  certificates,
  education,
  goals,
  profile,
  projects,
  skillGroups,
} from "@/content/portfolio";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  // Sections already on screen when the page opens stay as they are; the ones
  // further down are hidden after load and revealed as they scroll into view.
  const [reveal, setReveal] = useState<"pending" | "shown" | undefined>(undefined);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    setReveal("pending");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReveal("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      data-reveal={reveal}
      className="mx-auto max-w-6xl border-t border-border px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <p className="reveal-item flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-sage-soft">
        <span className="h-px w-8 bg-primary/50" aria-hidden />
        {eyebrow}
      </p>
      <h2
        className="reveal-item mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
        style={{ transitionDelay: "90ms" }}
      >
        {title}
      </h2>
      <div className="reveal-item mt-8 sm:mt-10" style={{ transitionDelay: "200ms" }}>
        {children}
      </div>
    </section>
  );
}

const card =
  "rounded-xl border border-border bg-card/60 p-5 transition-colors duration-300 hover:border-primary/25 sm:p-6";
const label = "font-mono text-[11px] uppercase tracking-widest text-sage-soft";
const chip =
  "rounded-md border border-border bg-background/60 px-3 py-1.5 font-mono text-xs text-foreground";

export function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="About Me">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-5 text-[17px] leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className={`${card} grid gap-5 self-start`}>
          {[
            ["Name", profile.fullName],
            ["Role", profile.position],
            ["University", profile.university],
            ["Location", profile.location],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className={label}>{k}</dt>
              <dd className="mt-1 font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="02 — Education" title="Education">
      <ol className="grid gap-4 md:grid-cols-2">
        {education.map((item) => (
          <li key={item.school} className={`${card} flex gap-4`}>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent text-primary">
              <GraduationCap className="size-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold leading-snug">{item.school}</h3>
              <p className="mt-1 font-mono text-sm text-sage-soft">{item.degree}</p>
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                {item.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="03 — Skills" title="Technical Skills">
      <div className="grid gap-4 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title} className={card}>
            <h3 className={label}>{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className={chip}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="04 — Projects" title="Projects">
      <div className="grid gap-6">
        {projects.map((project, index) => (
          <article
            key={project.name}
            className="overflow-hidden rounded-xl border border-border bg-card/60 transition-colors duration-300 hover:border-primary/25"
          >
            <div
              className="h-px bg-linear-to-r from-primary/70 via-primary/20 to-transparent"
              aria-hidden
            />
            <div className="grid gap-8 p-5 sm:p-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10 lg:p-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-online" aria-hidden />
                    {project.status}
                  </p>
                  <span className="font-mono text-sm text-muted-foreground" aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-2 font-mono text-sm text-sage-soft">{project.subtitle}</p>
                <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">
                  {project.description}
                </p>
                <h4 className={`${label} mt-7`}>Built with</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <li key={t} className={chip}>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 rounded-lg border border-border bg-background/50 p-5">
                <h4 className={label}>Key features</h4>
                <ul className="mt-4 grid gap-3 text-[15px]">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                        <Check className="size-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="05 — Certifications" title="Certifications">
      <ul className="grid gap-6">
        {certificates.map((cert) => {
          const preview = cert.thumbnailUrl ? (
            <img
              src={cert.thumbnailUrl}
              alt={`${cert.title} certificate`}
              loading="lazy"
              width={880}
              height={680}
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <div
              role="img"
              aria-label="Certificate preview placeholder"
              className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 border border-dashed border-border font-mono text-xs uppercase tracking-widest text-muted-foreground"
            >
              <Award className="size-6" />
              Certificate preview
            </div>
          );
          return (
            <li
              key={`${cert.title}-${cert.issuer}`}
              className={`${card} grid gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-center md:gap-8 lg:p-8`}
            >
              {cert.fileUrl && cert.thumbnailUrl ? (
                <a
                  href={cert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open the ${cert.title} certificate`}
                  className="group block overflow-hidden rounded-lg border border-border bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {preview}
                </a>
              ) : (
                <div className="overflow-hidden rounded-lg border border-border bg-muted">
                  {preview}
                </div>
              )}
              <div className="min-w-0">
                <p className={`${label} inline-flex items-center gap-2`}>
                  <Award className="size-4 text-primary" /> Certificate
                </p>
                <h3 className="mt-3 text-xl font-semibold leading-snug text-balance sm:text-2xl">
                  {cert.title}
                </h3>
                <p className="mt-2 font-mono text-sm text-sage-soft">{cert.issuer}</p>
                {cert.issueDate ? (
                  <p className="mt-1 text-sm text-muted-foreground">Issued {cert.issueDate}</p>
                ) : null}
                <div className="mt-6">
                  {cert.fileUrl ? (
                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-cta transition-colors hover:bg-primary/90"
                    >
                      View Certificate <ExternalLink className="size-4" />
                    </a>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled
                        className="inline-flex h-11 cursor-not-allowed items-center gap-2 rounded-md border border-border px-5 text-sm font-semibold text-muted-foreground"
                      >
                        View Certificate <ExternalLink className="size-4" />
                      </button>
                      <p className="mt-2 text-xs text-muted-foreground">
                        Certificate file not added yet.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function Goals() {
  return (
    <Section id="goals" eyebrow="06 — Goals" title="Career Goals & Interests">
      <p className="max-w-2xl text-[17px] leading-relaxed text-pretty text-muted-foreground sm:text-lg">
        {goals.summary}
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {goals.interests.map((interest) => (
          <li key={interest} className={`${card} flex items-center gap-3 py-5 font-medium`}>
            <Sparkles className="size-4 shrink-0 text-primary" />
            {interest}
          </li>
        ))}
      </ul>
    </Section>
  );
}
