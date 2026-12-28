import { navLinks, profile } from "@/content/portfolio";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-lg border border-border bg-background/90 backdrop-blur-md">
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:px-7">
          <a
            href="#home"
            className="shrink-0 font-serif text-3xl leading-none tracking-tight text-foreground"
          >
            {profile.logo}
          </a>
          <nav aria-label="Main" className="min-w-0">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[13px] text-muted-foreground xl:gap-x-7">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="block py-1 transition-colors hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
