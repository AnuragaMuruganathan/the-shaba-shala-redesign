import Pic from "@/components/Pic";
import { KineticHeading } from "@/components/Reveal";
import { GALLERY, INSTAGRAM_URL } from "@/data/content";
import Marquee from "@/components/Marquee";

const label = (s: string) => {
  const t = s.replace(/-/g, " ").replace(/\bbali\b/, "").replace(/\s+/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

export default function Moments() {
  const half = Math.ceil(GALLERY.length / 2);
  return (
    <section id="moments" aria-labelledby="mom-h" className="frame grain bg-cream !px-0">
      <div className="wrap flex flex-col gap-[5px] px-[var(--gutter)] lg:flex-row lg:items-end lg:justify-between">
        <KineticHeading id="mom-h" text="Moments of Campuhan" className="h-display h2" />
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="self-start inline-flex min-h-[44px] items-center text-[16px] text-bronze-deep lg:self-auto">
          <span className="ulink">Follow @theshaba_shala</span>
        </a>
      </div>
      <div className="grid h-[440px] min-h-0 grid-rows-2 gap-[var(--seam)] lg:h-auto">
        <Marquee dir="left">
          {GALLERY.slice(0, half).map((g) => (
            <Pic key={g} name={`g-${g}`} alt={label(g)} sizes="(min-width:1024px) 40vw, 90vw" className="absolute inset-0" />
          ))}
        </Marquee>
        <Marquee dir="right">
          {GALLERY.slice(half).map((g) => (
            <Pic key={g} name={`g-${g}`} alt={label(g)} sizes="(min-width:1024px) 40vw, 90vw" className="absolute inset-0" />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
