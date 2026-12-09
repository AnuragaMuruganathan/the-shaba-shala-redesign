import Pic from "@/components/Pic";
import { KineticHeading, Rise } from "@/components/Reveal";
import { PACKAGES, ENQUIRE_URL } from "@/data/content";

export default function Packages() {
  return (
    <section id="packages" aria-labelledby="pack-h" className="frame on-dark bg-espresso text-ivory">
      <div className="wrap flex flex-col gap-[5px] lg:flex-row lg:items-end lg:justify-between">
        <KineticHeading id="pack-h" text="Three Ways to Join" className="h-display h2" />
        <p className="lede max-w-[460px] text-ivory/80 lg:text-right">Stay with us, join from nearby, or spend a single day.</p>
      </div>

      <ul className="wrap grid min-h-0 gap-[var(--seam)] lg:grid-cols-3 lg:grid-rows-[minmax(0,1fr)_auto]">
        {PACKAGES.map((p, idx) => (
          <li key={p.name} className="min-h-0 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-y-0">
            <Rise delay={idx * 0.08} className="h-full min-h-0 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-y-0">
              {/* image rows and text rows are shared across the three cards, so photos and titles line up */}
              <article className="group flex h-full min-h-0 flex-col bg-espresso-2 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:gap-y-0">
                <div className="zoom relative h-[200px] lg:h-auto lg:min-h-[90px]">
                  <Pic name={p.img} alt="" cell={{ vw: 33, r: 1, mr: 1.9 }} className="absolute inset-0" />
                </div>
                <div className="flex flex-col gap-[5px] p-[clamp(16px,1.6vw,26px)]">
                  <div>
                    <h3 className="text-[clamp(20px,1.6vw,26px)] uppercase leading-tight tracking-[0.1em]">{p.name}</h3>
                    <p className="mt-[5px] text-[15px] text-ivory/80">
                      <span className="text-[#d9bfa6]">{p.kind}.</span> {p.intro}
                    </p>
                  </div>
                  <ul className="grid gap-[2px] text-[15px] leading-snug text-ivory/90">
                    {p.includes.map((x) => (
                      <li key={x} className={`flex gap-2 ${x.includes("not included") ? "text-ivory/70" : ""}`}>
                        <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-[#d9bfa6]" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-[5px] flex items-end justify-between gap-[5px] border-t border-[var(--line-light)] pt-[5px]">
                    <div className="grid gap-0.5">
                      {p.prices.map((pr) => (
                        <p key={pr.amount} className="leading-tight">
                          <span className="text-[clamp(17px,1.25vw,21px)] tabular-nums tracking-[0.03em]">{pr.amount}</span>
                          <span className="ml-2 text-[14px] text-ivory/70">{pr.note}</span>
                        </p>
                      ))}
                    </div>
                    <a href={ENQUIRE_URL} target="_blank" rel="noopener" className="btn btn-light !min-h-[44px] !px-5" aria-label={`Enquire about ${p.name}`}>
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}
