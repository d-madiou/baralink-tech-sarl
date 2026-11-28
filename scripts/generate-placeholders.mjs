/**
 * Generates brand-palette placeholder images in /public/images.
 * Existing files are never overwritten, so real images can be dropped in safely.
 * Usage: pnpm placeholders  (add --force to regenerate everything)
 */
import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const OUT = join(process.cwd(), "public", "images");
const force = process.argv.includes("--force");
mkdirSync(OUT, { recursive: true });

const NAVY = "#0A1A2F",
  MID = "#10284A",
  SKY = "#3DA5F4",
  CYAN = "#7FD3FF",
  GOLD = "#F2B33D";

function dotWave(w, h, { rows = 26, cols = 90, amp = 0.12, seed = 1 } = {}) {
  let dots = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c / (cols - 1)) * w;
      const t = c / cols;
      const base = h * 0.35 + r * (h * 0.022);
      const y =
        base +
        Math.sin(t * Math.PI * 2.2 + r * 0.22 + seed) *
          h *
          amp *
          (1 - r / rows / 1.4);
      const fade = Math.sin(t * Math.PI) * (1 - r / rows);
      const op = (0.08 + fade * 0.75).toFixed(3);
      const rad = (0.6 + fade * 1.9) * (w / 1800);
      dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(2)}" fill="${r % 5 === 0 ? CYAN : SKY}" fill-opacity="${op}"/>`;
    }
  }
  return dots;
}

function svg(w, h, { label, seed = 1, hero = false, accent = SKY }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${NAVY}"/><stop offset="1" stop-color="${MID}"/>
    </linearGradient>
    <radialGradient id="glow" cx="${hero ? 0.72 : 0.5 + 0.2 * Math.sin(seed)}" cy="${hero ? 0.55 : 0.45}" r="0.6">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.35"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <g>${dotWave(w, h, { seed, amp: hero ? 0.14 : 0.1, rows: hero ? 30 : 18, cols: hero ? 120 : 70 })}</g>
  ${label ? `<text x="${w * 0.05}" y="${h * 0.92}" font-family="Helvetica, Arial, sans-serif" font-size="${w * 0.022}" fill="#A9B6C8" fill-opacity="0.7" letter-spacing="2">PLACEHOLDER · ${label.replace(/&/g, "&amp;")}</text>` : ""}
</svg>`;
}

const images = [
  ["hero-particles.webp", { hero: true }],
  ["hero-west-africa.webp", { label: "HERO WEST AFRICA", seed: 2 }],
  ["service-web.webp", { label: "WEB", seed: 3 }],
  ["service-mobile.webp", { label: "MOBILE", seed: 4 }],
  ["service-ai.webp", { label: "AI", seed: 5, accent: CYAN }],
  ["service-data.webp", { label: "DATA", seed: 6 }],
  ["service-cloud.webp", { label: "CLOUD", seed: 7, accent: CYAN }],
  ["service-design-consulting.webp", { label: "DESIGN & CONSULTING", seed: 8 }],
  ["consulting-scene.webp", { label: "CONSULTING", seed: 9 }],
  ["audience-enterprises.webp", { label: "ENTERPRISES", seed: 10 }],
  ["audience-agencies.webp", { label: "AGENCIES", seed: 11, accent: CYAN }],
  ["audience-smes.webp", { label: "SMES", seed: 12 }],
  [
    "audience-individuals.webp",
    { label: "INDIVIDUALS", seed: 13, accent: GOLD },
  ],
  ["about-team.webp", { label: "ABOUT TEAM", seed: 14 }],
  ["how-we-work.webp", { label: "HOW WE WORK", seed: 15 }],
  ["careers.webp", { label: "CAREERS", seed: 16 }],
  ["contact-office.webp", { label: "CONTACT OFFICE", seed: 17 }],
  ["product-phone.webp", { label: "PRODUCT PHONE", seed: 18, accent: CYAN }],
  ["blog-cover-1.webp", { label: "BLOG 1", seed: 19 }],
  ["blog-cover-2.webp", { label: "BLOG 2", seed: 20 }],
  ["blog-cover-3.webp", { label: "BLOG 3", seed: 21 }],
];

for (const [name, opts] of images) {
  const file = join(OUT, name);
  if (existsSync(file) && !force) continue;
  const [w, h] = opts.hero ? [2400, 1600] : [1500, 1000]; // 3:2
  await sharp(Buffer.from(svg(w, h, opts)))
    .webp({ quality: 80 })
    .toFile(file);
  console.log("created", name);
}

const og = join(OUT, "og-default.png");
if (!existsSync(og) || force) {
  await sharp(Buffer.from(svg(1200, 630, { seed: 1, hero: true })))
    .png()
    .toFile(og);
  console.log("created og-default.png");
}
