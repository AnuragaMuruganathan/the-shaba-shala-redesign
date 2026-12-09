import Image from "next/image";
import FooterHeight from "@/components/FooterHeight";
import { EMAIL, FAMILY, INSTAGRAM_URL, PHONE, PHONE_TEL, WHATSAPP_LABEL, WHATSAPP_URL } from "@/data/content";

const link = "ulink inline-block py-[12px] text-[length:var(--nav-size)] leading-tight text-ivory/85 hover:text-ivory md:py-0";

export default function Footer() {
  return (
    <footer id="site-footer" className="bg-espresso text-ivory">
      <FooterHeight />
      <div className="mx-auto grid max-w-[1440px] gap-[5px] px-[var(--gutter)] pb-4 pt-7 md:grid-cols-[1fr_auto_auto] md:gap-x-[clamp(32px,6vw,110px)]">
        <a href="#top" className="flex items-center gap-3 self-start" aria-label="The Shaba Shala, back to top">
          <Image src="/img/logo-mark-light.png" alt="" width={84} height={156} className="h-14 w-auto" />
          <Image src="/img/logo-wordmark-light.png" alt="Shaba Shala" width={240} height={28} className="h-[16px] w-auto" />
        </a>

        <div>
          <p className="text-[14px] uppercase tracking-[0.16em] text-[#d9bfa6]">Contact</p>
          <ul className="mt-[5px] grid grid-cols-1 gap-x-8 gap-y-1 whitespace-nowrap min-[1400px]:grid-cols-2">
            <li><a className={link} href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a className={link} href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp {WHATSAPP_LABEL}</a></li>
            <li><a className={link} href={PHONE_TEL}>{PHONE}</a></li>
            <li><a className={link} href={INSTAGRAM_URL} target="_blank" rel="noopener">Instagram @theshaba_shala</a></li>
          </ul>
        </div>

        <div>
          <p className="text-[14px] uppercase tracking-[0.16em] text-[#d9bfa6]">The Shaba Family</p>
          <ul className="mt-[5px] grid grid-cols-1 gap-x-8 gap-y-1 whitespace-nowrap min-[1400px]:grid-cols-2">
            {FAMILY.map((f) => (
              <li key={f.name} className="text-[length:var(--nav-size)] text-ivory/85">
                {f.name} <span className="text-ivory/70">{f.place}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-[5px] border-t border-[var(--line-light)] px-[var(--gutter)] py-3 text-[14px] text-ivory/70">
        <p>© 2026 The Shaba Shala at Balquisse Heritage Hotel, Jimbaran, Bali</p>
        <p>Campuhan Wellness Retreat</p>
      </div>
    </footer>
  );
}
