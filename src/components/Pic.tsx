/* eslint-disable @next/next/no-img-element */
import meta from "@/data/image-meta.json";

type Meta = Record<string, { w: number; h: number; ratio: number; widths: number[]; mobile?: number[] }>;
const M = meta as unknown as Meta;

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  pos?: string;
  style?: React.CSSProperties;
  /**
   * Shape of the frame for object-fit: cover. vw = frame width on desktop (in vw), r = frame
   * width/height on desktop, mr = frame width/height on phones (frame is full width there).
   * A landscape photo in a tall frame needs width = height × ratio, so sizes is scaled up.
   */
  cell?: { vw: number; r: number; mr: number };
};

function sizesFor(imgR: number, c: { vw: number; r: number; mr: number }) {
  const d = Math.min(200, Math.ceil(c.vw * Math.max(1, imgR / c.r)));
  const m = Math.min(300, Math.ceil(100 * Math.max(1, imgR / c.mr)));
  return `(min-width:1024px) ${d}vw, ${m}vw`;
}

/**
 * Pre-compressed WebP from /public/img with a two-width srcset (images are resized at build
 * time by scripts/assets.mjs, so the Vercel Image Optimization service is never used).
 * Images with a "-m" portrait crop get it on portrait phones.
 */
export default function Pic({ name, alt, sizes: sizesProp = "100vw", priority, className = "", pos, style, cell }: Props) {
  const m = M[name];
  if (!m) throw new Error(`Unknown image ${name}`);
  const sizes = cell ? sizesFor(m.ratio, cell) : sizesProp;
  const ws = m.widths;
  const multi = ws.length > 1;
  const file = (w: number) => (multi ? `/img/${name}-${w}.webp` : `/img/${name}.webp`);
  // default src: a middle step, so browsers without srcset support still get a sensible file
  const fallbackW = ws[Math.min(ws.length - 1, Math.floor(ws.length / 2))];
  const src = file(fallbackW);
  const srcSet = multi ? ws.map((w) => `${file(w)} ${w}w`).join(", ") : undefined;
  const w = fallbackW;
  const h = Math.round(w / m.ratio);
  const img = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={multi ? sizes : undefined}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={`h-full w-full object-cover ${className}`}
      style={{ objectPosition: pos, ...style }}
      draggable={false}
    />
  );
  if (!m.mobile) return img;
  return (
    <picture className="contents">
      <source
        media="(max-width: 767px) and (orientation: portrait)"
        srcSet={m.mobile.map((mw) => `/img/${name}-m-${mw}.webp ${mw}w`).join(", ")}
        sizes="100vw"
      />
      {img}
    </picture>
  );
}
