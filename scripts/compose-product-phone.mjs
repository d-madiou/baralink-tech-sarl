/**
 * Places the app screenshot inside the phone of the product image, masked by the
 * phone's blank white display so it follows the real screen shape (rounded corners).
 *   phone:      brand-assets/BaraLink-Tech-Complete/02-website/18-product-showcase.png
 *   screenshot: brand-assets/app-screen/01-c-home.png
 *   output:     public/images/product-phone.webp
 * Usage: node scripts/compose-product-phone.mjs
 */
import { join } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const PHONE = join(
  root,
  "brand-assets/BaraLink-Tech-Complete/02-website/18-product-showcase.png",
);
const SCREEN = join(root, "brand-assets/app-screen/01-c-home.png");
const OUT = join(root, "public/images/product-phone.webp");

const phone = await sharp(PHONE)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H } = phone.info;
const px = phone.data;

// 1. Display box from strictly white pixels, then a soft mask inside that box.
//    The soft threshold is low so the display's light anti-aliased rim is replaced too
//    (no white hairline), but it only applies within the box (skin/background untouched).
let x0 = W,
  y0 = H,
  x1 = 0,
  y1 = 0;
for (let i = 0; i < W * H; i++) {
  if (Math.min(px[i * 3], px[i * 3 + 1], px[i * 3 + 2]) > 240) {
    const x = i % W,
      y = (i / W) | 0;
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
}
const alpha = new Float32Array(W * H);
for (let y = Math.max(0, y0 - 2); y <= Math.min(H - 1, y1 + 2); y++) {
  for (let x = Math.max(0, x0 - 2); x <= Math.min(W - 1, x1 + 2); x++) {
    const i = y * W + x;
    const m = Math.min(px[i * 3], px[i * 3 + 1], px[i * 3 + 2]);
    alpha[i] = Math.max(0, Math.min(1, (m - 110) / 70));
  }
}
const bw = x1 - x0 + 1,
  bh = y1 - y0 + 1;
console.log(`display box ${x0},${y0} ${bw}×${bh}`);

// 2. Screenshot scaled to cover the display box (anchored at the top).
const shot = await sharp(SCREEN)
  .removeAlpha()
  .resize(bw + 4, bh + 4, { fit: "cover", position: "top" })
  .raw()
  .toBuffer();

// 3. Blend: screenshot where the display is, original phone elsewhere.
const out = Buffer.from(px);
for (let y = Math.max(0, y0 - 2); y <= Math.min(H - 1, y1 + 2); y++) {
  for (let x = Math.max(0, x0 - 2); x <= Math.min(W - 1, x1 + 2); x++) {
    const i = y * W + x;
    const a = alpha[i];
    if (a <= 0) continue;
    const sx = x - (x0 - 2),
      sy = y - (y0 - 2);
    const j = (sy * (bw + 4) + sx) * 3;
    for (let c = 0; c < 3; c++)
      out[i * 3 + c] = Math.round(shot[j + c] * a + px[i * 3 + c] * (1 - a));
  }
}

await sharp(out, { raw: { width: W, height: H, channels: 3 } })
  .webp({ quality: 86 })
  .toFile(OUT);
console.log("wrote", OUT);
