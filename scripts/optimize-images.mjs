import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
await mkdir("public/images", { recursive: true });
let before = 0,
  after = 0;
for (const name of await readdir("assets/originals")) {
  if (!name.endsWith(".png")) continue;
  const input = `assets/originals/${name}`,
    output = `public/images/${name.replace(".png", ".webp")}`;
  if (name === "clinic.png") {
    await sharp(input)
      .resize({ width: 1600, withoutEnlargement: true })
      .blur(2)
      .webp({ quality: 83, effort: 6 })
      .toFile(output);
    before += (await stat(input)).size;
    after += (await stat(output)).size;
    continue;
  }
  let pipeline = sharp(input);

  if (name === "whitening.png") {
    // Remove the baked-in footer and match the orthodontic mouth's optical center.
    pipeline = pipeline
      .extract({ left: 240, top: 0, width: 1056, height: 594 })
      .resize(520, 293);
  } else if (name === "braces.png") {
    pipeline = pipeline
      .extract({ left: 160, top: 60, width: 1350, height: 760 })
      .resize(520, 293);
  } else
    pipeline = pipeline.resize({
      width: name === "doctor.png" ? 800 : 520,
      withoutEnlargement: true,
    });
  if (name !== "doctor.png") {
    let { data, info } = await pipeline
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    if (name === "whitening.png") {
      const aligned = await sharp(data, { raw: info })
        .extend({
          top: 25,
          bottom: 0,
          left: 0,
          right: 0,
          extendWith: "mirror",
        })
        .extract({ left: 0, top: 0, width: 520, height: 293 })
        .raw()
        .toBuffer({ resolveWithObject: true });
      data = aligned.data;
      info = aligned.info;
    }
    for (let y = 0; y < info.height; y++)
      for (let x = 0; x < info.width; x++) {
        const i = (y * info.width + x) * 4,
          r = data[i],
          g = data[i + 1],
          b = data[i + 2];
        // Neutralize cyan studio backdrops to the shared card color, retaining soft edges.
        const blue = Math.min(b - r - 8, g - r - 4);
        const blend = Math.max(0, Math.min(1, blue / 22));
        if (blend > 0) {
          data[i] = Math.round(r * (1 - blend) + 210 * blend);
          data[i + 1] = Math.round(g * (1 - blend) + 229 * blend);
          data[i + 2] = Math.round(b * (1 - blend) + 241 * blend);
        }
        if (
          name === "whitening.png" &&
          x < info.width / 2 &&
          y > info.height * 0.17 &&
          y < info.height * 0.62 &&
          r > 175 &&
          g > 165 &&
          b > 140 &&
          Math.abs(r - g) < 32 &&
          r - b < 55
        ) {
          const amount = Math.max(
            0,
            Math.min(
              1,
              (g - 165) / 35,
              (y / info.height - 0.17) / 0.05,
              (0.62 - y / info.height) / 0.05,
            ),
          );
          data[i] = Math.min(255, data[i] + Math.round(4 * amount));
          data[i + 1] = Math.max(0, data[i + 1] - Math.round(7 * amount));
          data[i + 2] = Math.max(0, data[i + 2] - Math.round(34 * amount));
        }
      }
    pipeline = sharp(data, { raw: info });
    if (name === "whitening.png")
      pipeline = pipeline.composite([
        {
          input: Buffer.from(
            '<svg width="520" height="293"><path d="M260 0V293" stroke="white" stroke-width="2" opacity=".9"/></svg>',
          ),
        },
      ]);
  }
  await pipeline
    .webp({ quality: 88, alphaQuality: 95, effort: 6 })
    .toFile(output);
  const a = (await stat(input)).size,
    b = (await stat(output)).size;
  before += a;
  after += b;
  console.log(`${name}: ${Math.round(b / 1024)} KB`);
}
console.log(
  `Total ${Math.round(after / 1024)} KB; reduction ${(100 * (1 - after / before)).toFixed(1)}%`,
);
