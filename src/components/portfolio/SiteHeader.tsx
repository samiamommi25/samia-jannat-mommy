import { useState } from "react";
import { Menu, X } from "lucide-react";

import { navLinks, profile } from "@/content/portfolio";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-lg border border-border bg-background/90 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between gap-6 px-5 sm:px-7">
          <a href="#home" className="shrink-0 font-serif text-3xl leading-none tracking-tight text-foreground">
            {profile.logo}
          </a>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 font-mono text-[13px] text-muted-foreground">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <nav aria-label="Mobile" className="border-t border-border px-5 py-3 lg:hidden">
            <ul className="grid gap-1 font-mono text-sm text-muted-foreground">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-2 py-2 transition-colors hover:bg-accent hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
