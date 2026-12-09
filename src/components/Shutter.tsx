"use client";
import { m, useReducedMotion } from "motion/react";

const ease = [0.65, 0, 0.35, 1] as const;

/**
 * Image frame that opens like the louvred wooden shutters of The Shaba Shala:
 * vertical slats fold away once when the frame enters the viewport. Slats live inside
 * the clipped frame, so nothing ever leaves its section. Transform/opacity only.
 */
export default function Shutter({
  children,
  className = "",
  slats = 6,
  tone = "var(--ivory)",
}: {
  children: React.ReactNode;
  className?: string;
  slats?: number;
  tone?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <m.div
      className={`relative overflow-hidden ${className}`}
      initial="closed"
      whileInView="open"
      viewport={{ once: true, amount: 0.15 }}
    >
      <m.div
        className="h-full w-full"
        variants={{ closed: { scale: reduce ? 1 : 1.08 }, open: { scale: 1, transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] } } }}
      >
        {children}
      </m.div>
      {!reduce && (
        <div aria-hidden className="pointer-events-none absolute inset-0 flex">
          {Array.from({ length: slats }).map((_, i) => (
            <m.span
              key={i}
              className="h-full flex-1 origin-right"
              style={{ background: tone, boxShadow: "inset -1px 0 0 rgba(63,59,53,0.08)" }}
              variants={{ closed: { scaleX: 1 }, open: { scaleX: 0, transition: { duration: 0.9, ease, delay: i * 0.06 } } }}
            />
          ))}
        </div>
      )}
    </m.div>
  );
}
