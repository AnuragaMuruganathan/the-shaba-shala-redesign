// Builds audit/the-shaba-shala-audit.html (self-contained: screenshots embedded as small JPEGs).
// Usage: node scripts/build-audit.mjs
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const shots = path.join(root, "audit", "screens");
const img = async (f, w = 900) =>
  "data:image/jpeg;base64," + (await sharp(path.join(shots, f)).resize({ width: w, withoutEnlargement: true }).jpeg({ quality: 62, mozjpeg: true }).toBuffer()).toString("base64");

const E = {
  clipDates: await img("clip-dates-1024x640.png"),
  clipRooms: await img("clip-rooms-1024x640.png"),
  alignTerms: await img("align-terms.png", 720),
  alignRooms: await img("align-rooms.png", 720),
  alignDates: await img("align-dates.png", 720),
  invented: await img("invented-tile.png"),
  gap: await img("gap-frame.png"),
  tap: await img("tap-footer-390.png", 420),
};

// [id, severity, category, title, where, evidence, fix, changesDesign]
const issues = [
  ["C1", "Critical", "Overlap & fit", "Booking buttons and amenities cut off on short laptop screens", "Dates, Rooms · 1024×640", "Measured: Dates content clipped by 51px (Enquire + WhatsApp buttons hidden), Rooms by 46px (last amenity row). One-screen fixed height + overflow:clip with no fallback.", "Apply one-screen heights only when the window is at least 700px tall; shorter screens flow naturally.", "No (only short screens)"],
  ["H1", "High", "Performance", "Slow first paint on phones", "Home · Lighthouse mobile / desktop", "Mobile: Performance 53, LCP 7.1 s, TBT 990 ms, TTI 7.3 s. Desktop: Performance 77, LCP 1.9 s, TBT 330 ms. LCP render delay 6.5 s (mobile).", "Load hero slides 2–4 only after the first one is shown, drop GSAP (one effect) for the already-loaded motion library, ship more image widths.", "No"],
  ["H2", "High", "Images & weight", "Oversized image downloads", "Home · all viewports", "Lighthouse: ~2.3 MB avoidable on desktop, ~0.66 MB on mobile. 2.8 MB downloaded on first load at 1280×720. Worst: loc-saybah 501 KB, hero-shrine 472 KB, loc-hotel 456 KB. Hero slides 2–4 download immediately (in viewport, so lazy-loading does not apply).", "Generate 3–4 widths per image (srcset steps), separate phone hero crops in two sizes, gallery at 540/900px.", "No"],
  ["H3", "High", "Accessibility", "Keyboard focus invisible on Location panels", "Location · all", "Focus outline sits 3px outside the button, inside an overflow-hidden panel, so it is fully clipped.", "Inset focus ring on clipped tiles.", "No"],
  ["H4", "High", "Accessibility", "Moving content cannot be paused by keyboard or touch users", "Hero slideshow, Moments gallery", "Hero auto-advances every 6.5 s; gallery scrolls forever and pauses only on mouse hover (WCAG 2.2.2). The brief forbids play/pause buttons.", "Pause automatically, without buttons: on hover, on keyboard focus, on tap, when the tab is hidden and when the section is off screen.", "No"],
  ["H5", "High", "Spacing", "Gaps over 5px between blocks", "Most sections · all viewports", "Measured: heading → content 16–20px in every framed section; column stacks 17–23px (Welcome, Practitioners, Rooms); button pairs 12px (Hero, Dates); Journey header 12px; package card stack 12px; footer blocks 24px on phones.", "Set every block-to-block gap to 5px or less (image/tile seams are already 4px).", "Yes, tighter"],
  ["M1", "Medium", "Alignment", "Section headings not on the logo's left edge", "Rooms, Terms, Dates", "Measured at 1440: logo 48px; Rooms heading 39px (−9), Terms 27px (−21), Dates 41px (−7). Same pattern at 1280 and on phones.", "Edge tiles pad by gutter − seam so text lines up with the logo.", "Yes, small shift"],
  ["M2", "Medium", "Colour & contrast", "Text below WCAG AA contrast", "Welcome, Experience, Rooms, Journey, Terms, footer", "Taupe #737067 on cream 3.99:1 and on ivory 4.46:1 (headings and labels); hover ivory on bronze 3.20:1 (buttons and practitioners tile); footer place names 4.42:1.", "Darken taupe to #5f5c54 (5.39:1), use deep bronze for hovers (5.22:1), raise footer muted text.", "Yes, slightly darker"],
  ["M3", "Medium", "Typography", "Text smaller than 14px", "Practitioners, Rooms, Journey, footer", "25 visible text runs at 13px (roles, amenity and rhythm labels, footer labels, copyright).", "Minimum 14px.", "Yes, slightly larger"],
  ["M4", "Medium", "Mobile", "Tap targets under 44px", "Footer, Moments · 390×844", "Footer links 26px tall, Instagram link 27px.", "Give links a 44px hit area.", "No"],
  ["M5", "Medium", "Accessibility", "Accessible names don't match visible text", "Practitioners, Dates", "Lighthouse label-content-name-mismatch on 7 practitioner tiles and 4 date tiles (voice-control users can't say what they see).", "Remove the overriding aria-labels; the visible text already names them.", "No"],
  ["M6", "Medium", "Accessibility", "Tabs don't follow the keyboard pattern", "Experience, Journey", "No arrow / Home / End keys, every tab is a Tab stop.", "Roving tabindex with arrow keys.", "No"],
  ["M7", "Medium", "Accessibility", "Heading order broken", "Practitioners", "Practitioner name (h3) comes before the section h2 in reading order.", "Reorder DOM, keep layout with CSS order.", "No"],
  ["M8", "Medium", "Navigation", "Menu focus handling", "Header · all", "Mobile menu has no focus trap and doesn't return focus; menu clicks don't move keyboard focus to the section; Ctrl/Cmd/middle-click on menu links is blocked.", "Inert page behind open menu, return focus to the toggle, focus the target section, let modifier clicks through.", "No"],
  ["M9", "Medium", "Content", "Two card titles not from the original site", "Experience › Healing, Workshops", "\"The Healing Lounge\" and \"Herbal Ingredients\" were added to fill a fourth card. They are not offerings on the-shaba-shala.com.", "Keep the original photos as image-only tiles, no invented titles.", "Yes, titles removed"],
  ["L1", "Low", "Accessibility", "Alt text quality", "Moments, Experience, Location, Journey, Packages", "Gallery alts are file slugs; card alts repeat the heading next to them; day photos described by their label.", "Real descriptions; empty alt where a heading already names the image.", "No"],
  ["L2", "Low", "Interaction", "Hover effects on non-clickable tiles", "Welcome, Rooms, Terms", "Background changes on hover suggest a click that does nothing.", "Remove hover on static tiles.", "Yes, hover only"],
  ["L3", "Low", "Interaction", "Practitioner changes on mouse-over", "Practitioners", "Moving the pointer across tiles swaps the large portrait repeatedly and re-announces the bio.", "Change on click / keyboard focus only.", "Yes, behaviour"],
  ["L4", "Low", "Copy", "Typographic polish", "Hero, Dates, Journey, Packages", "Straight apostrophe (day's), times/prices/dates can break across lines, buttons not in Title Case, prices without tabular figures.", "Curly quotes, non-breaking spaces, Title Case buttons, tabular-nums.", "Yes, minor"],
  ["L5", "Low", "Accessibility", "Skip link skips the hero", "Layout", "Skip link targets #welcome, jumping past the h1 and CTAs.", "Target <main>.", "No"],
  ["L6", "Low", "Interaction", "Menu underline snaps instead of drawing", "Header", "A colour transition overrides the underline transition.", "Combine both transitions.", "No"],
  ["L7", "Low", "Motion", "Menu motion ignores reduced-motion; menu sheet scroll leaks", "Header · phone", "JS menu animations don't check prefers-reduced-motion; no overscroll containment.", "Respect reduced motion; overscroll-behavior: contain.", "No"],
  ["L8", "Low", "Performance", "Short cache lifetime on images", "All images", "Cache-Control max-age 7 days (Lighthouse cache insight, ~307 KiB).", "30 days with revalidation.", "No"],
  ["L9", "Low", "Content", "Next-retreat date written twice", "Hero", "Hero sentence hard-codes 21 – 25 January 2027 separately from the dates list.", "Derive from the dates list.", "No"],
  ["L10", "Low", "Performance", "JavaScript weight", "Home", "79 KiB unused JS; GSAP + ScrollTrigger loaded for one reveal effect.", "Replace with the motion library already on the page.", "No"],
];

// Outcome of the fix pass (9 December 2026), verified on the rebuilt site
const fixedNote = {
  C1: "Fixed. One-screen heights apply from 700px tall; shorter screens keep a 600px minimum and grow. 0px clipped at 1024×640, 1024×700, 1024×768, 1280×720, 1366×768, 1536×864.",
  H1: "Improved. Mobile 53 → 64, TBT 995 → 550 ms, observed LCP 0.75 s; desktop 77 → 97. GSAP removed, animation engine loaded after hydration, hero slides 2–4 mount after 2.5 s. Simulated mobile LCP stays at 5.9 s (React hydration cost under 4× CPU throttling).",
  H2: "Fixed. 3–4 srcset widths per image, phone hero crops at 640/1000px, sizes matched to each frame's shape. First load at 1440×900: 630 KB (was 2.8 MB).",
  H3: "Fixed. Inset focus ring on Location panels, tabs, tiles and date cards.",
  H4: "Fixed, no buttons. Hero pauses on hover, keyboard focus, hidden tab and off screen; gallery pauses on hover, focus, tap and off screen.",
  H5: "Fixed. Block gaps, text spacing and button pairs set to 5px; tile seams 4px. Kept: header nav spacing and footer column spacing (horizontal layout, not block gaps).",
  M1: "Fixed. Every h2 starts on the logo line (x = 48 at 1440, 44 at 1280, 16 on phones).",
  M2: "Fixed. Taupe #5f5c54, deep-bronze hovers and selection, footer muted text raised to 70%.",
  M3: "Fixed. 0 text runs under 14px.",
  M4: "Fixed. 0 tap targets under 44px on phones.",
  M5: "Fixed. Overriding aria-labels removed.",
  M6: "Fixed. Roving tabindex, arrow keys, Home/End (verified with Playwright).",
  M7: "Fixed. Practitioners heading comes first in reading order; desktop layout unchanged.",
  M8: "Fixed. Page behind the open menu is inert, focus returns to the toggle, menu clicks focus the section, modifier clicks open normally.",
  M9: "Fixed. The two photos are image-only tiles with descriptive alt text.",
  L1: "Fixed.", L2: "Fixed.", L3: "Fixed.", L4: "Fixed.", L5: "Fixed. Skip link focuses <main>.",
  L6: "Fixed.", L7: "Fixed.", L8: "Fixed. max-age 30 days + stale-while-revalidate.", L9: "Fixed.", L10: "Fixed. gsap and @gsap/react uninstalled.",
};
const statusCell = (id) => { const n = fixedNote[id] || "Open"; const cls = n.startsWith("Fixed") ? "ok" : n.startsWith("Improved") ? "warn" : "bad"; return `<td class="${cls}">${esc(n)}</td>`; };

const sevOrder = ["Critical", "High", "Medium", "Low"];
const count = Object.fromEntries(sevOrder.map((s) => [s, issues.filter((i) => i[1] === s).length]));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

const top = [
  ["C1", [E.clipDates, E.clipRooms], ["Dates at 1024×640: the Enquire and WhatsApp buttons are cut off", "Rooms at 1024×640: last amenity row cut off"]],
  ["H5", [E.gap], ["Experience heading → tabs → cards: 16–20px heading gap against the 5px rule"]],
  ["M1", [E.alignRooms, E.alignTerms, E.alignDates], ["Rooms heading 9px left of the logo line", "Terms heading 21px left of the logo line", "Dates heading 7px left of the logo line"]],
  ["M9", [E.invented], ["Workshops tab: the fourth card \"Herbal Ingredients\" is not a real offering"]],
  ["M4", [E.tap], ["Phone footer: links outlined, 26px tall (need 44px)"]],
];

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>UI/UX audit · The Shaba Shala redesign</title>
<style>
:root{--ink:#2d2924;--muted:#5f5c54;--line:#ddd6c4;--bg:#f6f3ea;--card:#fff;--crit:#9b1c1c;--high:#b45309;--med:#8a6a1f;--low:#4b5563}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Georgia,"Times New Roman",serif}
main{max-width:1120px;margin:0 auto;padding:40px 24px 80px}h1{font-size:34px;letter-spacing:.06em;text-transform:uppercase;font-weight:400;margin:0 0 4px}
h2{font-size:22px;letter-spacing:.08em;text-transform:uppercase;font-weight:400;margin:40px 0 12px;border-bottom:1px solid var(--line);padding-bottom:6px}
h3{font-size:18px;margin:0 0 6px}.muted{color:var(--muted)}table{width:100%;border-collapse:collapse;background:var(--card);font-size:14.5px}
th,td{border:1px solid var(--line);padding:8px 10px;vertical-align:top;text-align:left}th{background:#ebe7d7;font-weight:600}
.pill{display:inline-block;padding:1px 8px;border-radius:99px;color:#fff;font:600 12px/1.6 system-ui,sans-serif}
.Critical{background:var(--crit)}.High{background:var(--high)}.Medium{background:var(--med)}.Low{background:var(--low)}
.cards{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin:12px 0}.card{background:var(--card);border:1px solid var(--line);padding:12px}
.card b{display:block;font-size:30px;line-height:1.1}.issue{background:var(--card);border:1px solid var(--line);padding:16px;margin:0 0 4px}
.shots{display:flex;flex-wrap:wrap;gap:4px;margin-top:10px}.shots figure{margin:0;flex:1 1 300px}.shots img{width:100%;height:auto;border:1px solid var(--line)}
figcaption{font-size:13.5px;color:var(--muted);margin-top:2px}code{font:13px/1.4 ui-monospace,Consolas,monospace;background:#ebe7d7;padding:1px 4px}
.ok{color:#166534}.warn{color:#8a6a1f}.bad{color:var(--crit)}@media(max-width:700px){.cards{grid-template-columns:repeat(2,1fr)}}
</style></head><body><main>
<h1>UI / UX audit</h1>
<p class="muted">The Shaba Shala: Campuhan retreat redesign (Next.js 16, single page) · local production build · audited 9 December 2026<br>
Method: Vercel Web Interface Guidelines (code review of every component), Lighthouse 12 (desktop + mobile), Playwright measurements (gaps, alignment, contrast, tap targets, console, network), A-Eweb QA gate (overlap, gaps, footer fit, menu landing), manual screenshot review. No project configuration was changed during the audit.</p>

<h2>After fixes</h2>
<p>All ${issues.length} issues were worked through after the audit: ${Object.values(fixedNote).filter((n) => n.startsWith("Fixed")).length} fixed and 1 improved (phone performance). Re-checked on a fresh production build.</p>
<table><tr><th>Check</th><th>Before</th><th>After</th></tr>
<tr><td>A-Eweb QA gate</td><td>0 FAIL · 2 REVIEW</td><td class="ok">0 FAIL · 2 REVIEW (uneven padding between split and framed sections, intentional)</td></tr>
<tr><td>Lighthouse desktop</td><td>Perf 77 · A11y 96 · BP 100 · SEO 100 · LCP 1.9 s</td><td class="ok">Perf 97 · A11y 100 · BP 100 · SEO 100 · LCP 1.2 s · TBT 60 ms · CLS 0</td></tr>
<tr><td>Lighthouse mobile</td><td>Perf 53 · A11y 96 · LCP 7.1 s · TBT 990 ms</td><td class="warn">Perf 64 · A11y 100 · BP 100 · SEO 100 · LCP 5.9 s (observed 0.75 s) · TBT 550 ms · CLS 0</td></tr>
<tr><td>First load, 1440×900</td><td>2.8 MB</td><td class="ok">630 KB</td></tr>
<tr><td>Clipping, 1024×640</td><td>Rooms −46px, Dates −51px</td><td class="ok">0px at 6 viewports</td></tr>
<tr><td>Gaps over 5px between blocks</td><td>16–24px in most sections</td><td class="ok">5px (tile seams 4px)</td></tr>
<tr><td>Headings on the logo line</td><td>3 sections off by 7–21px</td><td class="ok">All</td></tr>
<tr><td>Text under 14px / tap targets under 44px</td><td>25 / 5</td><td class="ok">0 / 0</td></tr>
<tr><td>Console errors</td><td>0</td><td class="ok">0</td></tr></table>
<p class="muted">The issue list below is the original audit, with a status column added.</p>

<h2>Summary (audit)</h2>
<p><b>Verdict:</b> the layout gate passes (no overlap, no section gaps, footer fits, every menu item lands on one full section at 1440×900, 1280×720 and 390×844). The remaining problems are <b>content clipping on short laptop screens</b>, <b>phone performance</b>, <b>block spacing above the 5px rule</b>, small <b>alignment</b> and <b>contrast</b> misses, and a set of keyboard/screen-reader gaps. ${issues.length} issues in total.</p>
<div class="cards">${sevOrder.map((s) => `<div class="card"><span class="pill ${s}">${s}</span><b>${count[s]}</b></div>`).join("")}<div class="card"><span class="pill" style="background:#166534">QA gate</span><b>0</b><span class="muted">FAIL · 80 checks</span></div></div>
<table><tr><th>Checked</th><th>Result</th></tr>
<tr><td>Viewports</td><td>1440×900, 1280×720, 390×844 (full gate); 1024×640, 1366×768, 1536×864, 1920×1080 (clipping pass)</td></tr>
<tr><td>Lighthouse desktop</td><td>Performance 77 · Accessibility 96 · Best practices 100 · SEO 100 · LCP 1.9 s · CLS 0</td></tr>
<tr><td>Lighthouse mobile</td><td>Performance <span class="bad">53</span> · Accessibility 96 · Best practices 100 · SEO 100 · LCP <span class="bad">7.1 s</span> · CLS 0</td></tr>
<tr><td>Console / network</td><td class="ok">0 errors, 0 warnings, 0 failed requests at every viewport</td></tr>
<tr><td>Fonts</td><td class="ok">One family (Bodoni Moda, the logo's Didone) across the whole page</td></tr>
<tr><td>Play/pause buttons, slide numbers</td><td class="ok">None present</td></tr>
<tr><td>Horizontal scroll</td><td class="ok">None (scrollWidth = viewport at all sizes)</td></tr></table>

<h2>Top issues</h2>
${top
  .map(([id, imgs, caps]) => {
    const i = issues.find((x) => x[0] === id);
    return `<div class="issue"><h3><span class="pill ${i[1]}">${i[1]}</span> ${id} · ${esc(i[3])}</h3>
<p><b>Where:</b> ${esc(i[4])}<br><b>What:</b> ${esc(i[5])}<br><b>Fix:</b> ${esc(i[6])} <span class="muted">(changes the design: ${esc(i[7])})</span><br><b>Status:</b> ${esc(fixedNote[id])}</p>
<div class="shots">${imgs.map((src, k) => `<figure><img src="${src}" alt="${esc(caps[k])}"><figcaption>${esc(caps[k])}</figcaption></figure>`).join("")}</div></div>`;
  })
  .join("\n")}

<h2>All issues by category</h2>
<table><tr><th>ID</th><th>Severity</th><th>Category</th><th>Issue</th><th>Where · viewport</th><th>Evidence</th><th>Fix</th><th>Changes design?</th><th>Status after fixes</th></tr>
${issues.map((i) => `<tr><td>${i[0]}</td><td><span class="pill ${i[1]}">${i[1]}</span></td>${i.slice(2).map((c) => `<td>${esc(c)}</td>`).join("")}${statusCell(i[0])}</tr>`).join("\n")}
</table>

<h2>Checks that passed</h2>
<table><tr><th>Area</th><th>Result</th></tr>
<tr><td>Section overlap / underlay</td><td class="ok">None at any scroll position (A-Eweb gate "covered" + "section-overlap")</td></tr>
<tr><td>Gaps between sections</td><td class="ok">0px everywhere; image tile seams 4px</td></tr>
<tr><td>Last section + footer</td><td class="ok">Fit one screen at 1440×900 and 1280×720; footer 22–28% of the screen</td></tr>
<tr><td>Menu landing</td><td class="ok">All 7 menu items land exactly under the 72px header with no neighbour showing (desktop + phone menu)</td></tr>
<tr><td>Header / footer link size</td><td class="ok">Both 16px, same font</td></tr>
<tr><td>Small headings above titles, number labels, "·" taglines</td><td class="ok">None</td></tr>
<tr><td>Links to the original domain</td><td class="ok">None (Enquire → Tally form, WhatsApp, email, Instagram only)</td></tr>
<tr><td>Layout shift</td><td class="ok">CLS 0 (all images carry width/height)</td></tr>
<tr><td>Blurry images</td><td class="ok">None (A-Eweb gate image-blurry)</td></tr></table>

<h2>Storage and optimisation (Vercel)</h2>
<table><tr><th>Item</th><th>Size</th><th>Deployed?</th><th>Note</th></tr>
<tr><td><code>public/img</code></td><td>19 MB · 252 files (after fixes; 12 MB · 149 files at audit time)</td><td>Yes</td><td>All WebP, resized locally from the originals (q72, effort 6). Logos are lossless PNG crops of the original logo file.</td></tr>
<tr><td><code>assets-original/</code></td><td>121 MB</td><td class="ok">No (git-ignored)</td><td>Full-resolution originals downloaded from the live site; source for <code>scripts/assets.mjs</code>.</td></tr>
<tr><td><code>.next/</code></td><td>48 MB</td><td class="ok">No (git-ignored)</td><td>Local build output; Vercel builds its own.</td></tr>
<tr><td><code>node_modules/</code></td><td>500 MB</td><td class="ok">No (git-ignored)</td><td>—</td></tr>
<tr><td>Image Optimization service</td><td>0 transformations</td><td class="ok">Not used</td><td><code>images.unoptimized: true</code>; responsive sizes come from pre-generated srcset widths.</td></tr>
<tr><td>Largest files</td><td>loc-saybah 501 KB, hero-shrine 472 KB, loc-hotel 456 KB, hero-exterior 394 KB, hero-pool 331 KB</td><td>Yes</td><td>These 2000–2200px files are only needed on large screens; H2 adds mid-size steps so smaller screens never fetch them.</td></tr>
<tr><td>Result after fixes</td><td>19 MB public/img</td><td>Yes</td><td>More files on disk (extra srcset steps and phone hero crops), far fewer bytes per visit: first load 630 KB at 1440×900 (was 2.8 MB), 950 KB on phones. Largest file: hero-shrine-2400 532 KB, fetched only on screens wider than ~1900px.</td></tr></table>

<h2>Needs your decision (not applied)</h2>
<table><tr><th>Item</th><th>Suggestion</th></tr>
<tr><td>Terms image</td><td>The heritage-bedroom mirror photo has no link to booking terms. It fills the space well; swapping it for a ceremony photo is optional.</td></tr>
<tr><td>Voice</td><td>Copy uses "we / our" (the original site's voice). The guidelines prefer second person; kept as the brand voice.</td></tr>
<tr><td>Deep links for tabs</td><td>Experience / Journey tab state isn't in the URL. Not needed for a one-page retreat site; can be added.</td></tr>
<tr><td>October 2026 itinerary dates</td><td>The original site still lists 22–26 October 2026, which has passed. The redesign shows the programme by day without stale dates and the 2027 dates in Dates.</td></tr></table>

<h2>What wasn't checked</h2>
<ul><li>Real iOS Safari / Android Chrome devices (emulated only), Firefox and Safari desktop.</li>
<li>Screen readers by ear (NVDA / VoiceOver); only the accessibility tree and Lighthouse were checked.</li>
<li>The live Vercel deployment (CDN caching, real network); this audit ran on a local production build.</li>
<li>The external Tally enquiry form and WhatsApp/Instagram targets beyond confirming the links.</li></ul>
</main></body></html>`;

await fs.writeFile(path.join(root, "audit", "the-shaba-shala-audit.html"), html);
console.log("written", (Buffer.byteLength(html) / 1024).toFixed(0), "KiB");
