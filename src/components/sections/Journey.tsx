"use client";
import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import Pic from "@/components/Pic";
import { KineticHeading } from "@/components/Reveal";
import { DAYS, RHYTHM, HEALING_CHOICE } from "@/data/content";
import { useTabKeys } from "@/components/useTabKeys";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Journey() {
  const [k, setK] = useState(0);
  const reduce = useReducedMotion();
  const d = DAYS[k];
  const { onKeyDown, tab } = useTabKeys(DAYS.length, k, setK);

  return (
    <section id="journey" aria-labelledby="jour-h" className="frame grain bg-ivory">
      <div className="wrap flex flex-col gap-[5px] xl:flex-row xl:items-end xl:justify-between">
        <KineticHeading id="jour-h" text="Your Retreat Journey" className="h-display h2" />
        <ul className="grid grid-cols-2 gap-[var(--seam)] sm:grid-cols-4" aria-label="The rhythm of your days">
          {RHYTHM.map((r) => (
            <li key={r.time} className="bg-cream px-3 py-2">
              <span className="block text-[14px] uppercase tracking-[0.12em] text-taupe">{r.time}</span>
              <span className="block text-[15px] leading-snug">{r.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap grid min-h-0 gap-[var(--seam)] lg:grid-cols-[minmax(200px,0.62fr)_minmax(0,1.4fr)_minmax(0,0.9fr)]">
        <div role="tablist" aria-label="Retreat days" aria-orientation="vertical" onKeyDown={onKeyDown} className="grid grid-cols-5 gap-[var(--seam)] lg:flex lg:flex-col">
          {DAYS.map((x, idx) => (
            <button
              key={x.day}
              role="tab"
              {...tab(idx)}
              id={`day-tab-${idx}`}
              aria-selected={idx === k}
              aria-controls="day-panel"
              onClick={() => setK(idx)}
              className={`relative flex min-h-[52px] flex-col justify-center px-2 py-2 text-center lg:px-4 lg:text-left transition-colors duration-300 focus-visible:outline-offset-[-4px] lg:flex-1 ${
                idx === k ? "text-ivory" : "bg-cream text-ink hover:bg-sand"
              }`}
            >
              {idx === k && (
                <m.span
                  layoutId="day-pill"
                  className="absolute inset-0 bg-espresso"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 36 }}
                />
              )}
              <span className="relative text-[15px] uppercase tracking-[0.08em] lg:text-[clamp(18px,1.4vw,22px)] lg:tracking-[0.12em]">{x.day}</span>
              <span className={`relative hidden text-[14px] leading-tight lg:block ${idx === k ? "text-ivory/75" : "text-ink/70"}`}>{x.theme}</span>
            </button>
          ))}
        </div>

        <div id="day-panel" role="tabpanel" aria-labelledby={`day-tab-${k}`} className="flex min-h-0 flex-col bg-cream p-[clamp(16px,1.8vw,28px)]">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={d.day}
              initial={reduce ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -12 }}
              transition={{ duration: 0.4, ease }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <h3 className="h-display h3">{d.theme}</h3>
              <ol className="mt-[5px] grid flex-1 lg:[grid-auto-rows:minmax(0,1fr)]">
                {d.slots.map(([t, what]) => (
                  <li key={t + what} className="grid grid-cols-[minmax(140px,0.42fr)_1fr] items-center gap-[5px] border-b border-[var(--line)] py-[clamp(5px,0.9vh,9px)] last:border-0">
                    <span className="text-[15px] tabular-nums tracking-[0.02em] text-taupe">{t}</span>
                    <span className={`leading-snug ${d.slots.length < 6 ? "text-[clamp(17px,1.4vw,22px)]" : "text-[16px]"}`}>{what}</span>
                  </li>
                ))}
              </ol>
              {d.slots.some(([, w]) => w.startsWith("Healing")) && <p className="mt-[5px] text-[14px] italic leading-snug text-ink/75">{HEALING_CHOICE}</p>}
            </m.div>
          </AnimatePresence>
        </div>

        <div className="relative hidden min-h-0 overflow-hidden lg:block">
          <AnimatePresence initial={false}>
            <m.div
              key={d.img}
              className="absolute inset-0"
              initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }}
              animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0 0 0)" }}
              exit={{ opacity: 1 }}
              transition={{ duration: 0.85, ease }}
            >
              <Pic name={d.img} alt={d.alt} sizes="(min-width:1024px) 30vw, 100vw" />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
