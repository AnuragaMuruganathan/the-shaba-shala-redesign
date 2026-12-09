"use client";
import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import Pic from "@/components/Pic";
import { HERO_SLIDES, ENQUIRE_URL, DATES_2027 } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;
const next = DATES_2027[0];

export default function Hero() {
  const [i, setI] = useState(0);
  // Slides 2–4 mount only after the first photo has had time to paint, so they never compete with it.
  const [extra, setExtra] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = window.setTimeout(() => setExtra(true), 2500);
    return () => window.clearTimeout(t);
  }, []);

  // Pauses automatically, without any buttons: off screen, hidden tab, hover or keyboard focus.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let onScreen = true;
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      setVisible(onScreen && !document.hidden);
    }, { threshold: 0.2 });
    io.observe(el);
    const onVis = () => setVisible(onScreen && !document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const running = extra && !reduce && !hover && !focus && visible;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setI((v) => (v + 1) % HERO_SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [running]);

  const word = "CAMPUHAN";

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Campuhan retreat"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false);
      }}
      className="frame-hero relative isolate flex min-h-[calc(100svh-var(--header-offset))] items-end overflow-clip bg-espresso text-ivory"
    >
      {HERO_SLIDES.map((s, k) =>
        k === 0 || extra ? (
          <div
            key={s.img}
            aria-hidden={k !== i}
            className="absolute inset-0 -z-10 overflow-hidden transition-opacity duration-[1600ms] ease-out"
            style={{ opacity: k === i ? 1 : 0 }}
          >
            <div className="h-full w-full" style={{ animation: k === i && !reduce ? "kenburns 9s ease-out forwards" : undefined }}>
              <Pic name={s.img} alt={s.alt} pos={s.pos} priority={k === 0} sizes="100vw" />
            </div>
          </div>
        ) : null,
      )}
      {/* legibility scrim: darkens only the lower area where the text sits */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(29,25,21,0.18)_0%,rgba(29,25,21,0.05)_35%,rgba(29,25,21,0.62)_78%,rgba(29,25,21,0.78)_100%)]" />

      <div className="wrap grid w-full gap-[5px] px-[var(--gutter)] pb-[clamp(28px,6vh,64px)] lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h1 className="whitespace-nowrap font-medium leading-[0.9] tracking-[0.12em] text-[clamp(44px,8.4vw,132px)]">
            <span className="sr-only">Campuhan</span>
            {word.split("").map((ch, k) => (
              <span key={k} aria-hidden className="inline-block overflow-hidden align-bottom">
                <m.span
                  className="inline-block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.15 + k * 0.06 }}
                >
                  {ch}
                </m.span>
              </span>
            ))}
          </h1>
          <m.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.7 }}
            className="mt-[5px] max-w-[640px] text-[clamp(17px,1.25vw,21px)] leading-snug text-ivory/90"
          >
            A five-day wellness retreat at The Shaba Shala, Balquisse Heritage Hotel, Jimbaran. Next retreat{" "}
            <span className="whitespace-nowrap tabular-nums">
              {next.days} {next.month} 2027
            </span>
            .
          </m.p>
        </div>
        <m.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.85 }}
          className="flex flex-wrap gap-[5px]"
        >
          <a href={ENQUIRE_URL} target="_blank" rel="noopener" className="btn btn-light">
            Enquire About Campuhan
          </a>
          <a href="#journey" className="btn btn-line light">
            View the Journey
          </a>
        </m.div>
      </div>
    </section>
  );
}
