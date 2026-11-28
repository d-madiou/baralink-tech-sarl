/**
 * Cuts the brand icon sheets (navy background) into individual transparent PNGs.
 * Source: brand-assets/BaraLink-Tech-Complete/03-icons/*.png
 * Output: public/icons/<name>.png (128×128, square, transparent)
 * Usage:  node scripts/extract-icons.mjs
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const SRC = join(process.cwd(), "brand-assets/BaraLink-Tech-Complete/03-icons");
const OUT = join(process.cwd(), "public/icons");
mkdirSync(OUT, { recursive: true });

// Reading order on each sheet (left→right, top→bottom), from the generation brief.
const sheets = {
  "01-services.png": [
    "web",
    "mobile",
    "ai",
    "data",
    "cloud",
    "devops",
    "uiux",
    "consulting",
  ],
  "02-technical.png": [
    "api",
    "automation",
    "database",
    "security",
    "ecommerce",
    "support-tools",
    "performance",
    "dashboard",
  ],
  "03-audiences.png": ["enterprise", "agency", "sme", "individual"],
  "04-process.png": ["discover", "design", "build", "launch", "support"],
  "05-values-and-contact.png": [
    "quality",
    "trust",
    "speed",
    "local",
    "global",
    "phone",
    "email",
    "location",
  ],
};

const BG = [10, 26, 47]; // #0A1A2F
const SIZE = 128;

function runs(mask, minGap) {
  // Groups true indices into [start, end] runs separated by at least minGap falses.
  const out = [];
  let start = -1,
    last = -1;
  mask.forEach((on, i) => {
    if (!on) return;
    if (start === -1) start = i;
    else if (i - last > minGap) {
      out.push([start, last]);
      start = i;
    }
    last = i;
  });
  if (start !== -1) out.push([start, last]);
  return out;
}

for (const [file, names] of Object.entries(sheets)) {
  const { data, info } = await sharp(join(SRC, file))
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;

  // Alpha from the blue channel's lift above the background, colour un-mixed from navy.
  const rgba = Buffer.alloc(W * H * 4);
  const alpha = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const r = data[i * 3],
      g = data[i * 3 + 1],
      b = data[i * 3 + 2];
    const a = Math.max(0, Math.min(1, (b - BG[2] - 14) / (230 - BG[2] - 14)));
    alpha[i] = a;
    const un = (c, bg) =>
      a > 0.02 ? Math.max(0, Math.min(255, bg + (c - bg) / a)) : 0;
    rgba[i * 4] = un(r, BG[0]);
    rgba[i * 4 + 1] = un(g, BG[1]);
    rgba[i * 4 + 2] = un(b, BG[2]);
    rgba[i * 4 + 3] = Math.round(a * 255);
  }

  const rowOn = Array.from({ length: H }, (_, y) => {
    let n = 0;
    for (let x = 0; x < W; x++) if (alpha[y * W + x] > 0.3) n++;
    return n > 2;
  });
  const boxes = [];
  for (const [y0, y1] of runs(rowOn, 40)) {
    const colOn = Array.from({ length: W }, (_, x) => {
      let n = 0;
      for (let y = y0; y <= y1; y++) if (alpha[y * W + x] > 0.3) n++;
      return n > 1;
    });
    for (const [x0, x1] of runs(colOn, 40)) boxes.push({ x0, x1, y0, y1 });
  }

  if (boxes.length !== names.length) {
    throw new Error(
      `${file}: found ${boxes.length} icons, expected ${names.length}`,
    );
  }

  for (const [i, box] of boxes.entries()) {
    const pad = 8;
    const left = Math.max(0, box.x0 - pad),
      top = Math.max(0, box.y0 - pad);
    const w = Math.min(W - left, box.x1 - box.x0 + 1 + pad * 2);
    const h = Math.min(H - top, box.y1 - box.y0 + 1 + pad * 2);
    const icon = await sharp(rgba, {
      raw: { width: W, height: H, channels: 4 },
    })
      .extract({ left, top, width: w, height: h })
      .resize(SIZE, SIZE, {
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png({ compressionLevel: 9 })
      .toBuffer();
    await sharp(icon).toFile(join(OUT, `${names[i]}.png`));
    console.log(`${names[i]}.png  (${w}×${h} from ${file})`);
  }
}
