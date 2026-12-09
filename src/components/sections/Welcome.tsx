import Pic from "@/components/Pic";
import Shutter from "@/components/Shutter";
import { KineticHeading, Rise } from "@/components/Reveal";
import { AUDIENCES, ENQUIRE_URL } from "@/data/content";

export default function Welcome() {
  return (
    <section id="welcome" aria-labelledby="welcome-h" className="grain bg-ivory">
      <div className="wrap grid screen-h lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Shutter className="h-[56svh] lg:h-full">
          <Pic name="welcome-blessing" alt="A Balinese priest tying a blessing bracelet" cell={{ vw: 45, r: 0.78, mr: 0.83 }} pos="50% 45%" />
        </Shutter>

        <div className="flex min-h-0 flex-col gap-[5px] px-[var(--gutter)] py-[var(--section-y)]">
          <div>
            <KineticHeading id="welcome-h" text="Welcome to Campuhan" className="h-display h2" />
            <Rise delay={0.1}>
              <p className="lede mt-[5px] max-w-[600px]">
                Five days rooted in the traditions of Bali: yoga, meditation, healing, cultural workshops and sacred ceremonies, set in the
                coastal village of Jimbaran. Leave lighter, grounded and renewed.
              </p>
            </Rise>
          </div>

          <Rise delay={0.15}>
            <ul className="grid gap-[var(--seam)] sm:grid-cols-3">
              {AUDIENCES.map((a) => (
                <li key={a.title} className="bg-cream p-5">
                  <h3 className="h-display h3">{a.title}</h3>
                  <p className="small mt-[5px] text-ink/85">{a.text}</p>
                </li>
              ))}
            </ul>
          </Rise>

          <Rise delay={0.2} className="flex min-h-0 flex-1 flex-col">
            <div className="grid flex-1 items-stretch gap-[var(--seam)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
              <div className="zoom relative min-h-[200px]">
                <Pic name="who-meditation" alt="Guests meditating in the wooden shala" cell={{ vw: 23, r: 0.9, mr: 1.6 }} pos="50% 40%" className="absolute inset-0" />
              </div>
              <div className="flex flex-col justify-between gap-[5px] bg-espresso p-[clamp(18px,2vw,32px)] text-ivory">
                <p className="text-[clamp(22px,2vw,32px)] leading-tight tracking-[0.03em]">5&nbsp;days, 4&nbsp;nights. No previous yoga or meditation experience needed.</p>
                <a href={ENQUIRE_URL} target="_blank" rel="noopener" className="btn btn-light self-start">
                  Enquire About Campuhan
                </a>
              </div>
            </div>
          </Rise>
        </div>
      </div>
    </section>
  );
}
