#!/usr/bin/env node
/**
 * Generates all logo and favicon files from logo.jpg in the project root.
 *
 * Run whenever logo.jpg changes:
 *   node scripts/generate-logo.cjs
 *
 * Output goes directly to public/assets/img/. Requires sharp (bundled with Astro).
 */
const path = require("path");
const { createRequire } = require("module");

const root = path.resolve(__dirname, "..");
const sharp = createRequire(path.join(root, "package.json"))("sharp");

const SRC = path.join(root, "logo.jpg");
const OUT = path.join(root, "public", "assets", "img") + path.sep;
const BBOX = { x0: 126, y0: 331, x1: 973, y1: 691 }; // non-white content bounding box
const TAGLINE = { x0: 523, y0: 578 }; // tagline starts right of the wordmark descender

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
  }
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  if (s === 0) return [l * 255, l * 255, l * 255];
  const hue = (p, q, t) => {
    if (t < 0) t += 1; if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [hue(p, q, h + 1 / 3) * 255, hue(p, q, h) * 255, hue(p, q, h - 1 / 3) * 255];
}

(async () => {
  const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;

  // Colour-to-alpha against white: recovers true ink colour and a smooth alpha edge.
  // This removes the white JPG background without leaving a white fringe on any background colour.
  const rgba = Buffer.alloc(W * H * 4);
  for (let p = 0; p < W * H; p++) {
    const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2];
    let a = Math.max(255 - r, 255 - g, 255 - b) / 255;
    if (a < 0.06) a = 0; // suppress JPEG compression noise in the white background
    const un = (c) => (a ? Math.max(0, Math.min(255, (c - 255 * (1 - a)) / a)) : 0);
    rgba[p * 4]     = un(r);
    rgba[p * 4 + 1] = un(g);
    rgba[p * 4 + 2] = un(b);
    rgba[p * 4 + 3] = Math.round(a * 255);
  }

  const variant = (fn) => {
    const out = Buffer.from(rgba);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        if (!out[i + 3]) continue;
        fn(out, i, x, y);
      }
    return out;
  };
  const noTagline = (out, i, x, y) => { if (x >= TAGLINE.x0 && y >= TAGLINE.y0) out[i + 3] = 0; };

  // Light backgrounds: original colours, no processing.
  const colour = variant(() => {});

  // Dark backgrounds: dark/neutral ink -> white; greens lifted so they stay visible on #143620.
  const onDarkBuf = variant((out, i, x, y) => {
    noTagline(out, i, x, y);
    const r = out[i], g = out[i + 1], b = out[i + 2];
    const [h, s, l] = rgbToHsl(r, g, b);
    const neutral = Math.max(r, g, b) - Math.min(r, g, b) < 46 && l < 0.45;
    if (neutral) { out[i] = out[i + 1] = out[i + 2] = 255; return; }
    if (l < 0.75) {
      const [nr, ng, nb] = hslToRgb(h, s * 0.72, 0.3 + l * 0.6);
      out[i] = nr; out[i + 1] = ng; out[i + 2] = nb;
    }
  });

  const save = async (buf, name, crop, height, bg) => {
    let img = sharp(buf, { raw: { width: W, height: H, channels: 4 } }).extract(crop);
    img = sharp(await img.png().toBuffer()).resize({ height, kernel: "lanczos3" });
    if (bg) img = img.flatten({ background: bg });
    await img.png({ compressionLevel: 9, palette: false }).toFile(OUT + name);
    console.log("wrote", name);
  };

  const pad = 6;
  const full = { left: BBOX.x0 - pad, top: BBOX.y0 - pad, width: BBOX.x1 - BBOX.x0 + 2 * pad, height: BBOX.y1 - BBOX.y0 + 2 * pad };

  // logo-on-dark.webp: used in <SiteHeader> and <SiteFooter> (converted to .webp manually or by sharp)
  await save(onDarkBuf, "logo-on-dark.png", full, 240);
  // logo.png: full colour with tagline, used in JSON-LD structured data
  await save(colour, "logo.png", full, 360);

  // Leaf mark only, for favicons.
  const mark = { left: 120, top: BBOX.y0 - 6, width: 272, height: BBOX.y1 - BBOX.y0 + 12 };
  const markPng = await sharp(colour, { raw: { width: W, height: H, channels: 4 } }).extract(mark).png().toBuffer();

  const square = async (size, inset, bg, name) => {
    const inner = Math.round(size * (1 - inset * 2));
    const leaf = await sharp(markPng)
      .resize({ width: inner, height: inner, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png().toBuffer();
    await sharp({ create: { width: size, height: size, channels: 4, background: bg } })
      .composite([{ input: leaf, gravity: "center" }])
      .png({ compressionLevel: 9 })
      .toFile(OUT + name);
    console.log("wrote", name);
  };

  const clear = { r: 0, g: 0, b: 0, alpha: 0 };
  const white = { r: 255, g: 255, b: 255, alpha: 1 };
  await square(32,  0.02, clear, "favicon-32.png");
  await square(48,  0.02, clear, "favicon-48.png");
  await square(180, 0.12, white, "apple-touch-icon.png");
  await square(192, 0.12, white, "icon-192.png");
  await square(512, 0.12, white, "icon-512.png");

  console.log("\nDone. If you updated logo-on-dark.png, convert it to .webp:");
  console.log("  npx sharp-cli -i public/assets/img/logo-on-dark.png -o public/assets/img/logo-on-dark.webp");
})();
