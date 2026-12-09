"use client";
import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import Pic from "@/components/Pic";
import { KineticHeading } from "@/components/Reveal";
import { EXPERIENCE } from "@/data/content";
import { useTabKeys } from "@/components/useTabKeys";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Experience() {
  const [k, setK] = useState(0);
  const reduce = useReducedMotion();
  const cat = EXPERIENCE[k];
  const cols = cat.items.length;
  const { onKeyDown, tab } = useTabKeys(EXPERIENCE.length, k, setK);

  return (
    <section id="experience" aria-labelledby="exp-h" className="frame grain bg-cream">
      <div className="wrap flex flex-col gap-[5px]">
        <div className="flex flex-col gap-[5px] lg:flex-row lg:items-end lg:justify-between">
          <KineticHeading id="exp-h" text="The Campuhan Experience" className="h-display h2" />
          <p className="lede max-w-[440px] text-ink/85 lg:text-right">Every practice, workshop and ceremony is included in the retreat.</p>
        </div>
        <div role="tablist" aria-label="Experience categories" onKeyDown={onKeyDown} className="no-scrollbar -mx-[var(--gutter)] flex gap-[var(--seam)] overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0">
          {EXPERIENCE.map((c, idx) => (
            <button
              key={c.key}
              role="tab"
              {...tab(idx)}
              id={`tab-${c.key}`}
              aria-selected={idx === k}
              aria-controls="exp-panel"
              onClick={() => setK(idx)}
              className={`relative min-h-[46px] shrink-0 px-4 text-[16px] tracking-[0.03em] transition-colors duration-300 focus-visible:outline-offset-[-4px] ${
                idx === k ? "text-ivory" : "bg-ivory/70 text-ink hover:bg-sand"
              }`}
            >
              {idx === k && (
                <m.span
                  layoutId="exp-pill"
                  className="absolute inset-0 bg-bronze-deep"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div id="exp-panel" role="tabpanel" aria-labelledby={`tab-${cat.key}`} className="wrap min-h-0">
        <AnimatePresence mode="wait" initial={false}>
          <m.ul
            key={cat.key}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease }}
            className="grid h-full gap-[var(--seam)] sm:grid-cols-2 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]"
            style={{ ["--cols" as string]: cols }}
          >
            {cat.items.map((it) => (
              <li key={it.img} className="group flex min-h-0 flex-col bg-ivory">
                <div className={`relative min-h-[220px] flex-1 overflow-hidden ${it.img2 ? "grid grid-cols-2 gap-[var(--seam)]" : ""}`}>
                  <div className="zoom relative h-full">
                    <Pic name={it.img} alt={it.alt ?? ""} cell={{ vw: 100 / cols / (it.img2 ? 2 : 1), r: it.img2 ? 0.45 : 0.6, mr: it.img2 ? 0.8 : 1.6 }} className="absolute inset-0" />
                  </div>
                  {it.img2 && (
                    <div className="zoom relative h-full">
                      <Pic name={it.img2} alt="" cell={{ vw: 100 / cols / 2, r: 0.45, mr: 0.8 }} className="absolute inset-0" />
                    </div>
                  )}
                </div>
                {it.title && (
                  <div className="p-4 lg:p-5">
                    <h3 className="h-display h3">{it.title}</h3>
                    <p className="small mt-[5px] text-ink/85">{it.text}</p>
                  </div>
                )}
              </li>
            ))}
          </m.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}
