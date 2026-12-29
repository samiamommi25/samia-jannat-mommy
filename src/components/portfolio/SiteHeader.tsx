import { useCallback, useEffect, useRef, useState } from "react";
import {
  Award,
  BriefcaseBusiness,
  Code,
  GraduationCap,
  House,
  Mail,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { navLinks, profile } from "@/content/portfolio";

type Indicator = { x: number; y: number; width: number; height: number };

const navIcons: Record<string, LucideIcon> = {
  "#home": House,
  "#about": UserRound,
  "#education": GraduationCap,
  "#skills": Code,
  "#projects": BriefcaseBusiness,
  "#certifications": Award,
  "#contact": Mail,
};

/** How far the highlight extends past the text on each side. */
const PILL_PAD = 8;

/** How long a click keeps its item highlighted while the page glides to the section. */
const CLICK_LOCK_MS = 1000;

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());
  const lockedUntil = useRef(0);
  const [active, setActive] = useState<string>(navLinks[0]?.href ?? "#home");
  const [indicator, setIndicator] = useState<Indicator | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // The small-screen menu closes on Escape, on a tap outside it, and when the screen grows wide.
  useEffect(() => {
    if (!menuOpen) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onPointer = (e: PointerEvent) => {
      if (e.target instanceof Node && !headerRef.current?.contains(e.target)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    wide.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      wide.removeEventListener("change", close);
    };
  }, [menuOpen]);

  // Highlight the menu item whose section is currently under the header.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (Date.now() < lockedUntil.current) return;
      const line = (headerRef.current?.getBoundingClientRect().bottom ?? 80) + 40;
      let current = navLinks[0]?.href;
      for (const link of navLinks) {
        const section = document.getElementById(link.href.slice(1));
        if (section && section.getBoundingClientRect().top <= line) current = link.href;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = navLinks[navLinks.length - 1]?.href;
      if (current) setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Slide the underline beneath the highlighted item.
  const measure = useCallback(() => {
    const link = linkRefs.current.get(active);
    if (!link || link.offsetWidth === 0) {
      setIndicator(null); // the row of links is hidden on small screens
      return;
    }
    setIndicator({
      x: link.offsetLeft - PILL_PAD,
      y: link.offsetTop,
      width: link.offsetWidth + PILL_PAD * 2,
      height: link.offsetHeight,
    });
  }, [active]);

  useEffect(() => {
    measure();
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    void document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [measure]);

  function onNavClick(href: string) {
    setActive(href);
    setMenuOpen(false);
    lockedUntil.current = Date.now() + CLICK_LOCK_MS;
    window.setTimeout(() => window.dispatchEvent(new Event("scroll")), CLICK_LOCK_MS + 50);
  }

  return (
    <header ref={headerRef} className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="relative mx-auto max-w-6xl">
        <div className="flex min-h-16 items-center justify-between gap-x-6 rounded-lg border border-border bg-background/90 px-5 py-2.5 backdrop-blur-md sm:px-7">
          <a
            href="#home"
            onClick={() => onNavClick("#home")}
            className="shrink-0 font-serif text-3xl leading-none tracking-tight text-foreground"
          >
            {profile.logo}
          </a>

          <nav aria-label="Main" className="hidden min-w-0 lg:block">
            <ul
              ref={listRef}
              className="relative flex items-center gap-x-5 font-mono text-[13px] text-muted-foreground xl:gap-x-7"
            >
              {navLinks.map((link) => {
                const isActive = link.href === active;
                const Icon = navIcons[link.href];
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      ref={(node) => {
                        if (node) linkRefs.current.set(link.href, node);
                        else linkRefs.current.delete(link.href);
                      }}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => onNavClick(link.href)}
                      className={`nav-link relative z-10 flex items-center gap-1.5 rounded-md py-1.5 transition-colors duration-300 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${
                        isActive ? "font-medium text-primary" : ""
                      }`}
                    >
                      {Icon ? <Icon className="nav-icon size-[15px] shrink-0" aria-hidden /> : null}
                      <span className="sr-only">{link.label}</span>
                      <span aria-hidden="true">
                        {Array.from(link.label).map((letter, i) => (
                          <span
                            key={i}
                            className="nav-letter"
                            style={{ transitionDelay: `${i * 20}ms` }}
                          >
                            {letter}
                          </span>
                        ))}
                      </span>
                    </a>
                  </li>
                );
              })}
              <li
                aria-hidden="true"
                data-testid="nav-underline"
                className="nav-underline"
                style={
                  indicator
                    ? {
                        opacity: 1,
                        width: indicator.width,
                        height: indicator.height,
                        transform: `translate(${indicator.x}px, ${indicator.y}px)`,
                      }
                    : { opacity: 0 }
                }
              />
            </ul>
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="menu-toggle flex size-11 shrink-0 items-center justify-center rounded-md border border-border bg-card/60 text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
          >
            <span className="menu-bars" aria-hidden>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Main menu"
          inert={!menuOpen}
          data-open={menuOpen}
          className="mobile-menu absolute inset-x-0 top-full mt-2 rounded-lg border border-border bg-background/95 p-2 shadow-frame backdrop-blur-md lg:hidden"
        >
          <ul className="grid gap-1 font-mono text-sm text-muted-foreground sm:grid-cols-2">
            {navLinks.map((link, i) => {
              const isActive = link.href === active;
              const Icon = navIcons[link.href];
              return (
                <li
                  key={link.href}
                  className="mobile-menu-item"
                  style={{ transitionDelay: menuOpen ? `${60 + i * 35}ms` : "0ms" }}
                >
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => onNavClick(link.href)}
                    className={`flex min-h-12 items-center gap-3 rounded-md px-3 transition-colors duration-300 hover:bg-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-ring ${
                      isActive ? "bg-primary/10 font-medium text-primary" : ""
                    }`}
                  >
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-md ${
                        isActive ? "bg-primary/15" : "bg-accent"
                      }`}
                    >
                      {Icon ? <Icon className="size-4" aria-hidden /> : null}
                    </span>
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
