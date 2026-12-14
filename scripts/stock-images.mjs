// Run after changing a file in public/images/stock: node scripts/stock-images.mjs
// Writes every photo in the fixed sizes the pages load directly (plain files, so the edge cache answers), a list of
// those sizes, and the tiny blurred previews shown while a photo loads.
import { readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const dir = "public/images/stock/";
const WIDTHS = [480, 800, 1200, 1600];
const blur = {};
const widths = {};
for (const file of (await readdir(dir)).filter((f) => /^[a-z0-9-]+\.webp$/.test(f)).sort()) {
  const name = file.replace(".webp", "");
  const full = (await sharp(dir + file).metadata()).width;
  const tiny = await sharp(dir + file).resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();
  blur[name] = "data:image/webp;base64," + tiny.toString("base64");
  widths[name] = [...WIDTHS.filter((w) => w < full), full];
  for (const width of widths[name].slice(0, -1)) await sharp(dir + file).resize(width).webp({ quality: 80 }).toFile(`${dir}${name}.${width}.webp`);
}
await writeFile("src/lib/stock-blur.json", JSON.stringify(blur, null, 1) + "\n");
await writeFile("src/lib/stock-widths.json", JSON.stringify(widths) + "\n");
console.log(Object.keys(blur).length + " photos written");
