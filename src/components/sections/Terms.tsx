import Pic from "@/components/Pic";
import Shutter from "@/components/Shutter";
import { KineticHeading } from "@/components/Reveal";
import { TERMS, WHATSAPP_URL } from "@/data/content";

export default function Terms() {
  return (
    <section id="terms" aria-labelledby="terms-h" className="bg-cream">
      <div className="wrap grid gap-[var(--seam)] p-[var(--seam)] screen-h lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.95fr)] lg:grid-rows-3">
        <div className="flex flex-col justify-end bg-espresso p-[clamp(16px,1.6vw,26px)] pl-[calc(var(--gutter)-var(--seam))] text-ivory">
          <KineticHeading id="terms-h" text="Terms and Conditions" className="h-display h3 !text-[clamp(22px,1.9vw,32px)] !leading-tight !text-ivory" />
        </div>
        {TERMS.map((t, idx) => (
          <article
            key={t.title}
            // Tiles in the first desktop column (and every tile on phones) line up with the logo
            className={`grain flex flex-col gap-[5px] bg-ivory p-[clamp(16px,1.6vw,26px)] pl-[calc(var(--gutter)-var(--seam))] ${
              idx % 3 === 2 ? "" : "lg:pl-[clamp(16px,1.6vw,26px)]"
            }`}
          >
            <h3 className="h-display h3">{t.title}</h3>
            <p className="text-[15px] leading-relaxed text-ink/90">{t.text}</p>
          </article>
        ))}
        <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="group flex flex-col justify-between gap-[5px] bg-bronze-deep p-[clamp(16px,1.6vw,26px)] pl-[calc(var(--gutter)-var(--seam))] text-ivory transition-colors duration-500 hover:bg-espresso focus-visible:outline-offset-[-4px] lg:pl-[clamp(16px,1.6vw,26px)]">
          <span className="text-[clamp(19px,1.5vw,24px)] leading-snug">Questions before you book?</span>
          <span className="flex items-center gap-[5px] text-[16px]">
            WhatsApp Us <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </span>
        </a>
        <Shutter className="h-[48svh] lg:col-start-4 lg:row-span-3 lg:row-start-1 lg:h-auto" tone="var(--cream)">
          <Pic name="room-cozy" alt="Heritage bedroom reflected in an antique mirror" cell={{ vw: 24, r: 0.42, mr: 0.95 }} pos="58% 50%" />
        </Shutter>
      </div>
    </section>
  );
}
