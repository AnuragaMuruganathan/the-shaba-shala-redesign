"use client";
import { useState } from "react";
import Pic from "@/components/Pic";
import { KineticHeading } from "@/components/Reveal";
import { LOCATIONS } from "@/data/content";

export default function Location() {
  const [k, setK] = useState(0);
  return (
    <section id="location" aria-labelledby="loc-h" className="frame grain bg-ivory">
      <div className="wrap flex flex-col gap-[5px] lg:flex-row lg:items-end lg:justify-between">
        <KineticHeading id="loc-h" text="The Location" className="h-display h2" />
        <p className="lede max-w-[520px] text-ink/85 lg:text-right">
          The Wellness House of Balquisse Heritage Hotel, in the coastal village of Jimbaran, Bali.
        </p>
      </div>

      <ul className="wrap flex min-h-0 flex-col gap-[var(--seam)] lg:flex-row">
        {LOCATIONS.map((l, idx) => {
          const on = idx === k;
          return (
            <li
              key={l.title}
              onMouseEnter={() => setK(idx)}
              onFocus={() => setK(idx)}
              className="relative min-h-[340px] overflow-hidden text-ivory transition-[flex-grow] duration-700 ease-[var(--ease)] lg:min-h-0"
              style={{ flexGrow: on ? 2.4 : 1, flexBasis: 0 }}
            >
              <div className={`absolute inset-0 transition-transform duration-[1200ms] ease-[var(--ease)] ${on ? "scale-100" : "scale-[1.06]"}`}>
                <Pic name={l.img} alt="" pos={l.pos} cell={{ vw: 25, r: 0.44, mr: 1.05 }} />
              </div>
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(29,25,21,0)_40%,rgba(29,25,21,0.72)_100%)]" />
              <button
                type="button"
                onClick={() => setK(idx)}
                aria-expanded={on}
                className="absolute inset-0 flex flex-col justify-end p-5 text-left focus-visible:outline-offset-[-4px] lg:p-7"
              >
                <h3 className="text-[clamp(20px,1.7vw,28px)] uppercase leading-tight tracking-[0.1em]">{l.title}</h3>
                <p
                  className={`mt-[5px] max-w-[460px] text-[16px] leading-snug text-ivory/90 transition-[opacity,transform] duration-500 ${
                    on ? "translate-y-0" : "translate-y-1"
                  }`}
                >
                  {l.text}
                </p>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
