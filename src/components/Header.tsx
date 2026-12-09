"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { NAV, ENQUIRE_URL } from "@/data/content";

export default function Header() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const reduce = useReducedMotion();

  // Highlight the section that owns the middle of the screen.
  useEffect(() => {
    // Sections without their own menu item light up the item they belong to.
    const alias: Record<string, string> = { rooms: "location", terms: "packages" };
    const els = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(alias[e.target.id] ?? e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // While the menu is open the page behind it is inert: no scrolling, no tabbing into it.
  useEffect(() => {
    const behind = [document.querySelector("main"), document.querySelector("footer")].filter(Boolean) as HTMLElement[];
    document.documentElement.style.overflow = open ? "hidden" : "";
    behind.forEach((el) => (el.inert = open));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Focus goes back to the menu button when the menu closes without a link being chosen.
  const landing = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open && !landing.current) toggle.current?.focus();
    wasOpen.current = open;
    landing.current = false;
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    // New tab, new window and download clicks keep their normal browser behaviour.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    landing.current = open;
    setOpen(false);
    document.documentElement.style.overflow = "";
    document.querySelectorAll<HTMLElement>("main, footer").forEach((el) => (el.inert = false));
    const el = document.getElementById(id);
    if (!el) return;
    // Wait one frame so the closed menu no longer blocks layout, then land the section under the bar.
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <header className="sticky top-0 z-50 h-[var(--header-h)] border-b border-[var(--line)] bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-6 px-[var(--gutter)]">
        <a href="#top" onClick={(e) => go(e, "top")} className="flex shrink-0 items-center gap-3" aria-label="The Shaba Shala, back to top">
          <Image src="/img/logo-mark.png" alt="" width={84} height={156} className="h-11 w-auto" priority />
          <Image src="/img/logo-wordmark.png" alt="Shaba Shala" width={240} height={28} className="h-[15px] w-auto" priority />
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-[clamp(18px,2vw,34px)]">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => go(e, n.id)}
                  aria-current={active === n.id ? "true" : undefined}
                  className="ulink text-[length:var(--nav-size)] tracking-[0.03em] text-ink hover:text-bronze-deep aria-[current=true]:text-bronze-deep"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={ENQUIRE_URL} target="_blank" rel="noopener" className="btn btn-solid hidden !min-h-[44px] sm:inline-flex">
            Enquire
          </a>
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] xl:hidden"
          >
            <span className={`absolute h-px w-5 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span className={`absolute h-px w-5 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0.01 : 0.25 }}
            className="fixed inset-x-0 top-[var(--header-h)] h-[calc(100svh-var(--header-h))] overflow-y-auto overscroll-contain bg-cream px-[var(--gutter)] py-6 xl:hidden"
          >
            <ul className="flex flex-col">
              {NAV.map((n, i) => (
                <m.li
                  key={n.id}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.3 }}
                  className="border-b border-[var(--line)]"
                >
                  <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} className="flex min-h-[56px] items-center text-[24px] uppercase tracking-[0.12em] text-taupe">
                    {n.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <a href={ENQUIRE_URL} target="_blank" rel="noopener" className="btn btn-solid mt-[5px] w-full">
              Enquire About Campuhan
            </a>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
