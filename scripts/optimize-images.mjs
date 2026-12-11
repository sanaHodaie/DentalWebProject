import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
await mkdir("public/images", { recursive: true });
let before = 0,
  after = 0;
for (const name of await readdir("assets/originals")) {
  if (!name.endsWith(".png")) continue;
  const input = `assets/originals/${name}`;
  const output = `public/images/${name.replace(".png", ".webp")}`;
  let pipeline = sharp(input);
  // Both mouth photos use the same normalized full-bleed canvas, without a baked-in footer.
  if (name === "whitening.png") {
    const { width, height } = await pipeline.metadata();
    pipeline = pipeline.extract({
      left: 0,
      top: 0,
      width,
      height: Math.round(height * 0.57),
    });
  }
  await pipeline
    .resize({
      width: name === "doctor.png" ? 800 : 520,
      withoutEnlargement: true,
    })
    .webp({ quality: 86, alphaQuality: 95, effort: 6 })
    .toFile(output);
  const a = (await stat(input)).size,
    b = (await stat(output)).size;
  before += a;
  after += b;
  console.log(
    `${name}: ${(a / 1024).toFixed(0)} KB -> ${(b / 1024).toFixed(0)} KB`,
  );
}
console.log(`Total reduction: ${(100 * (1 - after / before)).toFixed(1)}%`);
