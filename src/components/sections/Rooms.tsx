import Pic from "@/components/Pic";
import Shutter from "@/components/Shutter";
import { KineticHeading, Rise } from "@/components/Reveal";
import { AMENITIES } from "@/data/content";

export default function Rooms() {
  return (
    <section id="rooms" aria-labelledby="rooms-h" className="bg-cream">
      <div className="wrap grid gap-[var(--seam)] p-[var(--seam)] screen-h lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-2">
        <div className="grain flex min-h-0 flex-col gap-[5px] bg-ivory p-[clamp(20px,2.4vw,40px)] pl-[calc(var(--gutter)-var(--seam))] lg:row-span-2">
          <div>
            <KineticHeading id="rooms-h" text="The Rooms" className="h-display h2" />
            <Rise delay={0.1}>
              <p className="lede mt-[5px] max-w-[460px]">
                Each room has its own character: warm interiors, antique pieces and views over the gardens or pools. A quiet hideaway to return to.
              </p>
            </Rise>
          </div>
          <Rise delay={0.15} className="flex min-h-0 flex-1 flex-col">
            <ul className="grid flex-1 grid-cols-2 grid-rows-3 gap-[var(--seam)]">
              {AMENITIES.map((a) => (
                <li key={a.label} className="flex flex-col justify-center gap-[5px] bg-cream p-[clamp(12px,1.4vw,20px)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/img/${a.icon}.webp`} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 shrink-0 object-contain" />
                  <span className="min-w-0">
                    <span className="block text-[14px] uppercase tracking-[0.12em] text-taupe">{a.label}</span>
                    <span className="block text-[15px] leading-snug">{a.value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Rise>
        </div>

        <Shutter className="h-[42svh] lg:col-span-2 lg:h-auto" tone="var(--cream)">
          <Pic name="room-bedroom" alt="Heritage bedroom with antique furniture" cell={{ vw: 62, r: 1.75, mr: 1.08 }} pos="50% 60%" />
        </Shutter>
        <Shutter className="h-[42svh] lg:h-auto" tone="var(--cream)" slats={4}>
          <Pic name="room-daybed" alt="Daybed seating area by the window" cell={{ vw: 31, r: 0.88, mr: 1.08 }} pos="50% 65%" />
        </Shutter>
        <Shutter className="h-[42svh] lg:h-auto" tone="var(--cream)" slats={4}>
          <Pic name="room-tub" alt="Ensuite suite with a freestanding tub" cell={{ vw: 31, r: 0.88, mr: 1.08 }} pos="40% 50%" />
        </Shutter>
      </div>
    </section>
  );
}
