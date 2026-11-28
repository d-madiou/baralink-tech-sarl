/**
 * Cuts the horizontal BaraLink Technologies lockup out of the brand PNGs
 * with a transparent background.
 *   public/brand/logo-white.png   ← 01-logos/02-horizontal-white-on-navy.png (for dark backgrounds)
 *   public/brand/logo-colour.png  ← 01-logos/01-horizontal-full-colour.png  (for light backgrounds)
 * Usage: node scripts/extract-logo.mjs
 */
import { join } from "node:path";
import sharp from "sharp";

const SRC = join(process.cwd(), "brand-assets/BaraLink-Tech-Complete/01-logos");
const OUT = join(process.cwd(), "public/brand");
const HEIGHT = 200; // ~5× the 40px display height

async function toPng(rgba, width, height, out) {
  const buf = await sharp(rgba, { raw: { width, height, channels: 4 } })
    .trim({ threshold: 1 })
    .png()
    .toBuffer();
  await sharp(buf)
    .resize({ height: HEIGHT })
    .png({ compressionLevel: 9 })
    .toFile(out);
  const m = await sharp(out).metadata();
  console.log(out, `${m.width}×${m.height}`);
}

// White logo on navy → white with luminance alpha.
{
  const { data, info } = await sharp(
    join(SRC, "02-horizontal-white-on-navy.png"),
  )
    .removeAlpha()
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const rgba = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const a = Math.max(0, Math.min(255, ((data[i] - 40) * 255) / (235 - 40)));
    rgba.set([255, 255, 255, a], i * 4);
  }
  await toPng(rgba, width, height, join(OUT, "logo-white.png"));
}

// Full-colour logo on white → "colour to alpha" against white.
{
  const { data, info } = await sharp(join(SRC, "01-horizontal-full-colour.png"))
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const rgba = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
    let a = Math.max(255 - r, 255 - g, 255 - b) / 255;
    if (a < 0.04) a = 0;
    const un = (c) => (a > 0 ? Math.round(255 - (255 - c) / a) : 0);
    rgba.set([un(r), un(g), un(b), Math.round(a * 255)], i * 4);
  }
  await toPng(rgba, width, height, join(OUT, "logo-colour.png"));
}
