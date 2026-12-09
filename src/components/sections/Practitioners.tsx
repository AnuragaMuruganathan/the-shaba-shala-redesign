"use client";
import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import Pic from "@/components/Pic";
import { KineticHeading } from "@/components/Reveal";
import { PRACTITIONERS } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Practitioners() {
  const [k, setK] = useState(0);
  const reduce = useReducedMotion();
  const p = PRACTITIONERS[k];

  return (
    <section id="practitioners" aria-labelledby="prac-h" className="on-dark bg-espresso text-ivory">
      <div className="wrap grid screen-h lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-x-0 lg:gap-y-[5px]">
        {/* Heading first in reading order; on desktop it sits top-right beside the portrait */}
        <div className="flex flex-col gap-[5px] px-[var(--gutter)] py-[var(--section-y)] lg:col-start-2 lg:row-start-1 lg:pb-0">
          <KineticHeading id="prac-h" text="Your Practitioners" className="h-display h2" />
          <p className="lede max-w-[520px] text-ivory/80">Teachers, healers and Balinese priests who guide each day.</p>
        </div>

        {/* Featured practitioner: large portrait with the bio set over its lower edge */}
        <div className="relative h-[78svh] overflow-hidden bg-espresso-2 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:h-full">
          <AnimatePresence initial={false}>
            <m.div
              key={p.img}
              className="absolute inset-0"
              initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 0 100%)" }}
              animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0 0%)" }}
              exit={{ opacity: 1 }}
              transition={{ duration: 0.9, ease }}
            >
              <Pic name={p.img} alt={`Portrait of ${p.name}`} pos={p.pos} cell={{ vw: 47, r: 0.82, mr: 0.5 }} />
            </m.div>
          </AnimatePresence>
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(29,25,21,0)_45%,rgba(29,25,21,0.82)_100%)]" />
          <div aria-live="polite" className="absolute inset-x-0 bottom-0 p-[clamp(20px,2.6vw,40px)]">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={p.name}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease }}
              >
                <h3 className="text-[clamp(30px,3.4vw,56px)] uppercase leading-none tracking-[0.1em]">{p.name}</h3>
                <p className="mt-[5px] text-[17px] tracking-[0.03em] text-[#e3cdb7]">{p.role}</p>
                <p className="mt-[5px] max-w-[540px] text-[clamp(16px,1.1vw,19px)] leading-relaxed text-ivory/90">{p.text}</p>
              </m.div>
            </AnimatePresence>
          </div>
        </div>

        <ul
          className="grid min-h-0 grid-cols-2 gap-[var(--seam)] px-[var(--gutter)] py-[var(--section-y)] sm:grid-cols-4 sm:grid-rows-2 lg:col-start-2 lg:row-start-2 lg:pt-0"
          aria-label="Choose a practitioner"
        >
          {PRACTITIONERS.map((x, idx) => (
            <li key={x.name} className="min-h-[170px] sm:min-h-0">
              <button
                type="button"
                onClick={() => setK(idx)}
                onFocus={() => setK(idx)}
                aria-pressed={idx === k}
                className="group relative block h-full w-full overflow-hidden text-left focus-visible:outline-offset-[-4px]"
              >
                <span className={`absolute inset-0 transition-[transform,filter] duration-700 ease-[var(--ease)] group-hover:scale-[1.04] ${idx === k ? "" : "grayscale-[60%]"}`}>
                  <Pic name={x.img} alt="" pos={x.pos} cell={{ vw: 12, r: 0.6, mr: 0.9 }} />
                </span>
                <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(29,25,21,0)_45%,rgba(29,25,21,0.85)_100%)]" />
                <span aria-hidden className={`absolute inset-0 ring-2 ring-inset transition-colors duration-300 ${idx === k ? "ring-[#e3cdb7]" : "ring-transparent"}`} />
                <span className="absolute inset-x-0 bottom-0 p-3">
                  <span className="block text-[16px] leading-tight">{x.name}</span>
                  <span className="block text-[14px] leading-tight text-ivory/80">{x.role}</span>
                </span>
              </button>
            </li>
          ))}
          <li className="min-h-[170px] sm:min-h-0">
            <a
              href="#journey"
              className="flex h-full flex-col justify-end bg-bronze-deep p-3 text-[17px] leading-snug transition-colors hover:bg-[#6b4f39] focus-visible:outline-offset-[-4px]"
            >
              See Them Across the Five Days <span aria-hidden className="mt-[5px]">→</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
