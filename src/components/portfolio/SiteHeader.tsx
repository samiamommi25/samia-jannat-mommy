import { useCallback, useEffect, useRef, useState } from "react";

import { navLinks, profile } from "@/content/portfolio";

type Indicator = { x: number; y: number; width: number; height: number };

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
    if (!link) return;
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
    lockedUntil.current = Date.now() + CLICK_LOCK_MS;
    window.setTimeout(() => window.dispatchEvent(new Event("scroll")), CLICK_LOCK_MS + 50);
  }

  return (
    <header ref={headerRef} className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-lg border border-border bg-background/90 backdrop-blur-md">
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2.5 sm:px-7">
          <a
            href="#home"
            className="shrink-0 font-serif text-3xl leading-none tracking-tight text-foreground"
          >
            {profile.logo}
          </a>
          <nav aria-label="Main" className="min-w-0">
            <ul
              ref={listRef}
              className="relative flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[13px] text-muted-foreground xl:gap-x-7"
            >
              {navLinks.map((link) => {
                const isActive = link.href === active;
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
                      className={`nav-link relative z-10 block rounded-md py-1.5 transition-colors duration-300 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${
                        isActive ? "font-medium text-primary" : ""
                      }`}
                    >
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
        </div>
      </div>
    </header>
  );
}
