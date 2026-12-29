import { ArrowDown, ImageIcon } from "lucide-react";

import { profile } from "@/content/portfolio";

export function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-6xl overflow-x-clip px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-14 lg:pb-28 lg:pt-24"
    >
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="min-w-0">
          <p className="rise-in inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-online" aria-hidden />
            CSE Student · {profile.location}
          </p>
          <h1 className="rise-in mt-6 text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-balance [animation-delay:70ms] sm:text-6xl lg:text-7xl">
            {profile.firstName} <span className="text-primary">{profile.lastName}</span>
          </h1>
          <p className="rise-in mt-5 flex items-center gap-3 font-mono text-base text-sage-soft [animation-delay:140ms] sm:text-lg">
            <span className="h-px w-8 bg-primary/60" aria-hidden />
            {profile.title}
          </p>
          <div className="rise-in [animation-delay:210ms]">
            <p className="mt-8 max-w-md text-2xl font-bold leading-snug text-balance sm:text-[1.7rem]">
              {profile.headline}
            </p>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-pretty text-muted-foreground">
              {profile.intro}
            </p>
          </div>

          <div className="rise-in mt-8 flex flex-wrap gap-3 [animation-delay:280ms]">
            <a
              href="#about"
              className="group inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-[15px] font-semibold text-primary-foreground shadow-cta transition-colors hover:bg-primary/90"
            >
              About Me{" "}
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#projects"
              className="group inline-flex h-12 items-center gap-2 rounded-md border border-border bg-card/60 px-6 text-[15px] font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
            >
              Projects{" "}
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>

          <dl className="rise-in mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8 [animation-delay:350ms] sm:max-w-lg sm:gap-8">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="flex min-w-0 flex-col-reverse">
                <dt className="mt-1.5 text-[13px] leading-snug text-muted-foreground sm:text-sm">
                  {stat.label}
                </dt>
                <dd className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rise-in relative mx-auto w-full max-w-md [animation-delay:160ms]">
          <div className="absolute -inset-8 -z-20 rounded-full bg-glow/60 blur-3xl" aria-hidden />
          <div
            className="absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-2xl border border-primary/25"
            aria-hidden
          />
          <div className="rounded-2xl border border-border bg-card p-4 shadow-frame sm:p-5">
            <div className="aspect-[4/5] overflow-hidden rounded-lg bg-muted">
              {profile.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt={`Portrait of ${profile.fullName}`}
                  className="size-full object-cover object-top"
                  width={520}
                  height={800}
                  fetchPriority="high"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Profile photo placeholder"
                  className="flex size-full flex-col items-center justify-center gap-4 border border-dashed border-border text-muted-foreground"
                >
                  <span className="flex size-24 items-center justify-center rounded-full bg-accent font-serif text-5xl text-primary">
                    S
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                    <ImageIcon className="size-4" /> Profile photo
                  </span>
                </div>
              )}
            </div>
            <ul className="mt-5 flex flex-wrap justify-center gap-2">
              {profile.heroTags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border bg-background/60 px-3 py-1.5 font-mono text-xs text-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
