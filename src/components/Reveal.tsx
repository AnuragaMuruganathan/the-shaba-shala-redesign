"use client";
import { m, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Heading whose words rise inside their own line box (kinetic type that never leaves its line). */
export function KineticHeading({
  text,
  as = "h2",
  className = "",
  id,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
}) {
  const reduce = useReducedMotion();
  const Tag = m[as];
  const words = text.split(" ");
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <m.span
            className="inline-block"
            variants={{
              hidden: reduce ? { y: 0 } : { y: "105%" },
              show: { y: 0, transition: { duration: 0.8, ease, delay: i * 0.06 } },
            }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </m.span>
        </span>
      ))}
    </Tag>
  );
}

/** Fade-up once on entry. Layout is reserved from the start (opacity/transform only). */
export function Rise({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </m.div>
  );
}
