// Downloads the original assets from the live site into assets-original/ (git-ignored)
// and writes compressed, resized WebP copies into public/img/.
// Usage: node scripts/assets.mjs
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const A = "https://cdn.prod.website-files.com/6a2b9ed45613e2e8aafb14ce/";
const B = "https://cdn.prod.website-files.com/6a33d8c847aa1f0c142daaaf/";

// [outputName, url, widths[]]  — first width is the small (mobile) copy, last is the large one.
const HERO = [960, 1440, 1920, 2400];
const WIDE = [640, 1000, 1600];
const CARD = [480, 800, 1100];
const PORT = [400, 700, 1000];
const GAL = [540, 900];
const ICON = [96];
const TALL = [640, 1000, 1400, 2000]; // landscape photos shown in tall "cover" cells


const list = [
  // hero / welcome
  ["hero-exterior", B + "6a8eeb317f40cbc4af910243_the-shaba-shala-exterior-bamboo-wooden.webp", HERO],
  ["hero-pool", B + "6a8ef16be01847a2463bed3a_the-shaba-shala-luxury-swimming-pool-sunbeds.webp", HERO],
  ["hero-studio", B + "6a8ef2a2de58001ef35208c1_the-shaba-shala-open-air-wooden-yoga-studio.webp", HERO],
  ["hero-shrine", B + "6a8eeb6652f96970a01ac28e_the-shaba-shala-sacred-water-pool-balinese-shrine.webp", HERO],
  ["welcome-blessing", A + "6a8a901662645fab0c5f4de7_campuhan-retreat-balinese-sacred-blessing-ceremony.webp", WIDE],
  ["who-meditation", A + "6a8a7f73792d6b0860f91c93_balquisse-wellness-retreat-mindful-meditation-session.webp", WIDE],
  // experience
  ["exp-mindful", A + "6a8aada7fcc541cde33ecab3_mindful-yoga-practice-shaba-shala-bali.webp", CARD],
  ["exp-hatha", A + "6a8aada79d08318be0341bde_hatha-yoga-triangle-pose-shaba-shala.webp", CARD],
  ["exp-vinyasa", A + "6a8aada72449c0868b995cf5_vinyasa-flow-yoga-class-shaba-shala.webp", TALL],
  ["exp-yin", A + "6a8aada5d6a14123fb75184a_yin-yoga-sphinx-pose-restorative-session.webp", TALL],
  ["exp-guided", A + "6a8aaf7ecafcedc39ab206b8_guided-meditation-session-shaba-shala.webp", CARD],
  ["exp-flying", A + "6a8aaf7e0df595767a65fc17_flying-meditation-aerial-hammock-shaba-shala.webp", CARD],
  ["exp-soundbath", A + "6a8aaf7f496ed67dd3110d10_sound-bath-meditation-singing-bowl-shaba-shala.webp", CARD],
  ["exp-floating", A + "6a8aaf7fcafcedc39ab20706_floating-sound-healing-pool-session-shaba-shala.webp", CARD],
  ["exp-reiki", A + "6a8ab4be7b6c441c0faea0ec_reiki-energy-healing-session-shaba-shala.webp", CARD],
  ["exp-holistic", A + "6a8ab4bead3ab4b5c21b6a71_holistic-massage-essential-oils-glass-bottles-shaba-shala.webp", CARD],
  ["exp-balinese", A + "6a8ab4bead3ab4b5c21b6a75_traditional-balinese-massage-therapy-treatment-shaba-shala.webp", CARD],
  ["exp-lounge", A + "6a8ab4bdaeab542ec26e79e3_balquisse-healing-lounge-outdoor-sanctuary.webp", CARD],
  ["exp-offerings", A + "6a8ab7f15c88ac6c3b125fca_sacred-art-balinese-canang-sari-shaba-shala.webp", CARD],
  ["exp-oil", A + "6a8ab7ef3b4e660e254499e4_create-your-own-healing-oil-shaba-shala.webp", CARD],
  ["exp-incense", A + "6a8ab7ee8cf8841cf6da9c2c_ritual-of-crafting-incense-handmade-dupa-shaba-shala.webp", CARD],
  ["exp-herbal", A + "6a8ab7efa9b496536e756f14_herbal-incense-workshop-shaba-shala.webp", CARD],
  ["exp-melukat", A + "6a8abdf85217eb84be983a5d_balinese-melukat-water-purification-ceremony-shaba-shala.webp", CARD],
  ["exp-marigold", A + "6a8abdfcb6f3c366486e71cc_balinese-melukat-preparation-marigold-pool-blessing.webp", CARD],
  ["exp-guidance", A + "6a8d3c3cb70f3cd112c65484_spiritual-ancestral-guidance-jero-ani-balinese-balian.webp", CARD],
  ["exp-balian", A + "6a8d3c3bdf1a38892e271500_balinese-balian-offering-ritual-ancestral-guidance.webp", CARD],
  ["exp-mandala", A + "6a8d3e3b40b1ebc718095491_flower-mandala-opening-ceremony-retreat-bali-shaba-shala.webp", CARD],
  ["exp-cacao", A + "6a8abf07fcc541cde3415951_heart-opening-cacao-ceremony-night-bonfire-shaba-shala.webp", CARD],
  ["exp-dance", A + "6a8abf16d143897062879205_traditional-balinese-dance-performance-ceremony-shaba-shala.webp", CARD],
  // practitioners
  ["p-brian", B + "6a8a499bfcc541cde334bdfb_sound-healing-brian-balquisse-hotel-jimbaran.webp", TALL],
  ["p-adam", B + "6a8a4a657b6c441c0fa433fa_sound-healing-adam-balquisse-hotel-jimbaran.webp", PORT],
  ["p-koming", B + "6a8d4330944ad3a1f9fab012_traditional-balinese-herbal-koming-balquisse-hotel-jimbaran.webp", TALL],
  ["p-jeroani", B + "6a8d444daca8982865f4c421_balinese-spiritual-healing-jeroani-balquisse-hotel-jimbaran.webp", TALL],
  ["p-jeromade", B + "6a8a5819a65dccdfd7f52cf4_balinese-ritual-ibu-jero-made-balquisse-hotel-jimbaran.webp", PORT],
  ["p-joko", B + "6a8a58ebad3ab4b5c2123fbc_traditional-holistic-massage-healing-joko-balquisse-hotel-jimbaran.webp", PORT],
  ["p-ketut", B + "6a8a595cc7bedab2e3c25c8f_reiki-tummo-meditation-ketut-balquisse-hotel-jimbaran.webp", PORT],
  // location + rooms
  ["loc-shala", A + "6a8a74af5217eb84be8fb1b9_shaba-shala-wellness-house-balquisse-hotel-jimbaran.webp", TALL],
  ["loc-hotel", A + "6a8a760ab5ae54a09cdf747f_gardens-pools-balquisse-hotel-jimbaran.webp", TALL],
  ["loc-saybah", A + "6a8a76a69ff9353d303280c9_saybah-restaurant-balquisse-hotel-jimbaran.webp", TALL],
  ["room-bedroom", A + "6a8a7af6f3192ef3a4ad094c_balquisse-heritage-hotel-bedroom.webp", TALL],
  ["room-daybed", A + "6a8a7af60df595767a5fa9b7_balquisse-heritage-hotel-daybed-seating-area.webp", CARD],
  ["room-tub", A + "6a8a7af4c9bd1a4f47b0ab3e_balquisse-heritage-hotel-ensuite-suite-freestanding-tub.webp", TALL],
  ["room-cozy", A + "6a8a7989ce974591e0d32ab6_balquisse-heritage-hotel-cozy-bedroom-reflection.webp", TALL],
  ["icon-bed", A + "6a8bc4d78505e9c8f0cccbe1_bed-icon.webp", ICON],
  ["icon-view", A + "6a8bc4d65e761793aa43f1c0_view-icon.webp", ICON],
  ["icon-amenities", A + "6a8bc4d7b9d3c1f706eaed57_amenities-icon.webp", ICON],
  ["icon-bathroom", A + "6a8bc4d7ab3a72ddeff71d29_bathroom-icon.webp", ICON],
  ["icon-terrace", A + "6a8bc4d765d7cad47ab920cf_chair-icon.webp", ICON],
  ["icon-tv", A + "6a8bc4d77e644cd54a8d3db4_tv-icon.webp", ICON],
  // journey days
  ["day-1", B + "6a8a9877e2aa7f9669e70ba8_campuhan-retreat-day-1-sage-smudging-cleansing-ceremony.webp", CARD],
  ["day-2", B + "6a8a9e90fcc541cde33cbeba_campuhan-retreat-day-2-morning-meditation-shaba-shala.webp", CARD],
  ["day-3", B + "6a8aa16a5217eb84be943c4f_campuhan-retreat-day-3-swimming-pool-relaxation.webp", CARD],
  ["day-4", B + "6a8aa2dafcc541cde33d495c_campuhan-retreat-day-4-outdoor-cacao-ceremony-dinner-table.webp", CARD],
  ["day-5", B + "6a8aa44fe1b5a04b8b3cf5c5_campuhan-retreat-day-5-closing-ceremony-balinese-gate.webp", CARD],
  // gallery (moments)
  ...[
    "6a964097b353a8b3263a1925_the-shaba-shala-poolside-gourmet-dining-spread",
    "6a8ef2cb844d4657f5fc47db_the-shaba-shala-balinese-dance-performance",
    "6a8ef28c1873ec090c1040c4_the-shaba-shala-restorative-yin-yoga-bolster-session",
    "6a8ef27217af93772263cb96_the-shaba-shala-authentic-balinese-nasi",
    "6a8ef251df64e94cd6c1b41e_the-shaba-shala-balinese-shrine-offering-ceremony",
    "6a8ef226f9c7cb44bb6cbc3e_the-shaba-shala-wooden-building",
    "6a8ef209f2822ca919c12485_the-shaba-shala-balinese-incense-blessing-ritual",
    "6a8ef1e979df60f2441571bd_the-shaba-shala-essential-oil-aromatherapy-wellness",
    "6a8ef1cdde58001ef3516bff_the-shaba-shala-mediterranean-courtyard-water-feature",
    "6a8ef1b43b8b168f3a5924be_the-shaba-shala-balinese-brick-gate",
    "6a8ef18aef1bc25b5b941494_the-shaba-shala-energy-healing-reiki",
    "6a8ef147aaae9dbaec87e9ed_the-shaba-shala-outdoor-dining-deck-chandeliers",
    "6a8ef11f0e745ef1bfe9f9e6_the-shaba-shala-candlelit-dining-lounge",
    "6a8ef1003b8b168f3a581cce_the-shaba-shala-traditional-balinese-gate",
    "6a8ef0e04e776e899d54a28a_the-shaba-shala-bali-coastal-beach-landscape",
    "6a8ef0c2e01847a2463af448_the-shaba-shala-vintage-car-tour-bali",
    "6a8ef0a032204a20acfcece6_the-shaba-shala-indoor-fitness-gym-studio",
    "6a8ef079e1fbab8cc2689a3c_the-shaba-shala-aerial-yoga-hammock-session",
    "6a8ef04f0c8e69e3018c5fc2_the-shaba-shala-stone-pathway",
    "6a8eefc00d5f3b3faff165f9_the-shaba-shala-balinese-healer-spiritual-blessing",
    "6a8eefa557c66853e4810b12_the-shaba-shala-balinese-flower-mandala-incense",
    "6a8eef8517af937722614db3_the-shaba-shala-sage-green-luxury-suite-interior",
    "6a8eef6596f1a1890983253f_the-shaba-shala-balinese-spa-massage-treatment",
    "6a8eef3cecb1d833bc378b75_the-shaba-shala-gourmet-breakfast-croissant-scrambled-eggs",
    "6a8eef13e70615dcdde03426_the-shaba-shala-luxury-bedroom-ensuite-bathtub",
    "6a8eeee40c8e69e3018af147_the-shaba-shala-swimming-pool-villa-deck-loungers",
    "6a8eeeb717af93772260a434_the-shaba-shala-heritage-bedroom-suite-interior",
    "6a8eee894e776e899d5234c0_the-shaba-shala-tropical-garden-pavilion-grounds",
    "6a8eed6433ebe8876695d0b0_the-shaba-shala-swimming-pool-sun-loungers-bali",
    "6a8eec00eccc3c9c6ee6b538_the-shaba-shala-balinese-water-purification-ritual",
    "6a8eebd86076cc2dfbe5cbc9_the-shaba-shala-bedroom-suite-bali",
    "6a8eeba0eccc3c9c6ee67861_the-shaba-shala-meditation-instructor-lotus-pose",
    "6a8eeb057a60f5052e364d9f_the-shaba-shala-floating-sound-healing-pool",
    "6a8eeae3d9c6aa98919124c2_the-shaba-shala-yoga-class-instructor-bali",
    "6a8eeabaeccc3c9c6ee5d6af_the-shaba-shala-garden-outdoor-lounge-bali",
    "6a8eea7d36c9b8c8974bf364_the-shaba-shala-luxury-suite-bathroom-interior",
    "6a8ee9a3e702bbcf7e9479ef_the-shaba-shala-swimming-pool-villa-retreat",
  ].map((f) => ["g-" + f.split("_the-shaba-shala-")[1], B + f + ".webp", GAL]),
];

const root = path.resolve(import.meta.dirname, "..");
const origDir = path.join(root, "assets-original");
const outDir = path.join(root, "public", "img");
await fs.mkdir(origDir, { recursive: true });
await fs.mkdir(outDir, { recursive: true });

const meta = {};
async function get(url) {
  const file = path.join(origDir, url.split("/").pop());
  try { await fs.access(file); return file; } catch {}
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  await fs.writeFile(file, Buffer.from(await r.arrayBuffer()));
  return file;
}

let i = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (i < list.length) {
      const [name, url, widths] = list[i++];
      const src = await get(url);
      const m = await sharp(src).metadata();
      const out = [];
      for (const w of widths) {
        const tw = Math.min(w, m.width);
        if (out.includes(tw)) continue; // original smaller than this step
        const file = widths.length > 1 ? `${name}-${tw}.webp` : `${name}.webp`;
        await sharp(src)
          .resize({ width: tw, withoutEnlargement: true })
          .webp({ quality: name.startsWith("icon") ? 90 : 72, effort: 6, smartSubsample: true })
          .toFile(path.join(outDir, file));
        out.push(tw);
      }
      meta[name] = { w: m.width, h: m.height, ratio: +(m.width / m.height).toFixed(4), widths: out };
    }
  }),
);

// Hero: portrait crops for phones (cover on a tall screen would otherwise need huge landscape files)
const HERO_POS = { "hero-exterior": 0.42, "hero-studio": 0.5, "hero-pool": 0.35, "hero-shrine": 0.5 };
for (const [name, fx] of Object.entries(HERO_POS)) {
  const url = list.find((x) => x[0] === name)[1];
  const src = await get(url);
  const m = await sharp(src).metadata();
  const cw = Math.round(m.height * (9 / 16));
  const left = Math.max(0, Math.min(m.width - cw, Math.round(m.width * fx - cw / 2)));
  for (const mw of [640, 1000]) {
    await sharp(src).extract({ left, top: 0, width: cw, height: m.height }).resize({ width: mw })
      .webp({ quality: 66, effort: 6 }).toFile(path.join(outDir, `${name}-m-${mw}.webp`));
  }
  meta[name].mobile = [640, 1000];
}

// Logo: trim the transparent padding from the original 512px PNG and keep it lossless.
const logoSrc = await get(A + "6a954b3452443d44de7ccdfe_Logo-09.png");
await sharp(logoSrc).trim().png({ compressionLevel: 9 }).toFile(path.join(outDir, "logo-full.png"));
const lm = await sharp(path.join(outDir, "logo-full.png")).metadata();
meta["logo-full"] = { w: lm.width, h: lm.height };

const sorted = Object.fromEntries(Object.entries(meta).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(path.join(root, "src", "data", "image-meta.json"), JSON.stringify(sorted, null, 1));
console.log("done", Object.keys(meta).length, "assets");
