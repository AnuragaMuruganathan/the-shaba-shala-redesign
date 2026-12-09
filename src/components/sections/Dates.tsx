import Pic from "@/components/Pic";
import { KineticHeading, Rise } from "@/components/Reveal";
import { DATES_2027, ENQUIRE_URL, WHATSAPP_URL } from "@/data/content";

export default function Dates() {
  return (
    <section id="dates" aria-labelledby="dates-h" className="frame-last bg-cream">
      <div className="wrap grid h-full gap-[var(--seam)] p-[var(--seam)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="relative isolate flex min-h-[380px] flex-col justify-end gap-[5px] overflow-hidden p-[clamp(20px,2.6vw,40px)] pl-[calc(var(--gutter)-var(--seam))] text-ivory">
          <div className="absolute inset-0 -z-10">
            <Pic name="day-5" alt="" pos="50% 62%" cell={{ vw: 47, r: 1.3, mr: 1 }} />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(29,25,21,0.05)_0%,rgba(29,25,21,0.78)_100%)]" />
          <KineticHeading id="dates-h" text="Upcoming Retreat Dates" className="h-display h2 !text-ivory" />
          <Rise delay={0.1}>
            <p className="lede max-w-[460px] !text-ivory/90">Your 2027 Campuhan journey awaits. Choose the moment that feels most yours.</p>
          </Rise>
          <Rise delay={0.15} className="mt-[5px] flex flex-wrap gap-[5px]">
            <a href={ENQUIRE_URL} target="_blank" rel="noopener" className="btn btn-light">
              Enquire About Campuhan
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="btn btn-line light">
              WhatsApp Us
            </a>
          </Rise>
        </div>

        <ul className="grid grid-cols-2 gap-[var(--seam)]" aria-label="2027 retreat dates">
          {DATES_2027.map((d, idx) => (
            <li key={d.month} className="min-h-[140px]">
              <a
                href={ENQUIRE_URL}
                target="_blank"
                rel="noopener"
                className={`group flex h-full flex-col justify-between p-[clamp(16px,2vw,30px)] transition-colors duration-500 focus-visible:outline-offset-[-4px] ${
                  idx === 0 ? "bg-espresso text-ivory hover:bg-bronze-deep" : "grain bg-ivory hover:bg-espresso hover:text-ivory"
                }`}
              >
                <span>
                  <span className="block whitespace-nowrap text-[clamp(40px,5vw,84px)] tabular-nums leading-none tracking-[0.02em]">{d.days}</span>
                  <span className="mt-[5px] block text-[clamp(16px,1.3vw,21px)] uppercase tracking-[0.14em]">{d.month} 2027</span>
                </span>
                <span className="flex items-center justify-between gap-[5px] text-[16px]">
                  <span className={idx === 0 ? "text-ivory/75" : "opacity-70"}>5&nbsp;days, 4&nbsp;nights</span>
                  <span aria-hidden className="text-[20px] transition-transform duration-500 group-hover:translate-x-1">→</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
