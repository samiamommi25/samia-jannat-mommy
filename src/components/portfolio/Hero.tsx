import { ArrowDown, ImageIcon } from "lucide-react";

import { profile } from "@/content/portfolio";

export function Hero() {
  return (
    <section id="home" className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 lg:pb-28 lg:pt-24">
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="rise-in min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-online" aria-hidden />
            CSE Student · {profile.location}
          </p>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.firstName} <span className="text-primary">{profile.lastName}</span>
          </h1>
          <p className="mt-5 font-mono text-base text-sage-soft sm:text-lg">{profile.title}</p>
          <p className="mt-8 max-w-md text-2xl font-bold leading-snug sm:text-[1.7rem]">
            {profile.headline}
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#about"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              About Me <ArrowDown className="size-4" />
            </a>
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-md border border-border bg-card/60 px-5 text-[15px] font-semibold text-foreground transition-colors hover:bg-accent"
            >
              Projects <ArrowDown className="size-4" />
            </a>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-8">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="font-mono text-3xl font-semibold tracking-tight">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rise-in mx-auto w-full max-w-md rounded-2xl border border-border bg-card/70 p-5 shadow-frame [animation-delay:120ms]">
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
    </section>
  );
}
