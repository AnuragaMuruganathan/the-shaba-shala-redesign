"use client";
import { Children, useEffect, useRef, useState } from "react";

/**
 * Endless photo row. No controls: it pauses on hover, on keyboard focus and on a tap,
 * and the duplicate copy that makes the loop seamless is hidden from assistive tech.
 */
export default function Marquee({ children, dir }: { children: React.ReactNode; dir: "left" | "right" }) {
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className="marquee min-h-0 overflow-hidden focus-visible:outline-offset-[-4px]"
      tabIndex={0}
      role="group"
      aria-label="Photos from the retreat, moving slowly. Tap or focus to pause."
      data-paused={paused || !onScreen}
      onClick={() => setPaused((v) => !v)}
    >
      <div className={`marquee-track h-full ${dir === "left" ? "marquee-left" : "marquee-right"}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex h-full gap-[var(--seam)]">
            {items.map((item, i) => (
              <li key={i} className="relative aspect-[3/2] h-full shrink-0 overflow-hidden">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
