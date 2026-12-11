import sharp from "sharp";
const { data, info } = await sharp("assets/originals/whitening.png")
  .extract({ left: 240, top: 0, width: 1056, height: 594 })
  .resize(900, 506)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
await sharp(data, { raw: info })
  .webp({ quality: 90, effort: 6 })
  .toFile("public/images/whitening-after.webp");
for (let y = 0; y < info.height; y++)
  for (let x = 0; x < info.width; x++) {
    const i = (y * info.width + x) * 4,
      r = data[i],
      g = data[i + 1],
      b = data[i + 2];
    // Include shaded upper side teeth as well as the bright central incisors.
    if (
      x > info.width * 0.14 &&
      x < info.width * 0.88 &&
      y > info.height * 0.17 &&
      y < info.height * 0.5 &&
      r > 100 &&
      g > 85 &&
      b > 75 &&
      Math.abs(r - g) < 55 &&
      r - b < 70
    ) {
      const amount = Math.max(
        0,
        Math.min(
          1,
          (g - 85) / 28,
          (y / info.height - 0.17) / 0.025,
          (0.5 - y / info.height) / 0.025,
        ),
      );
      data[i] = Math.min(255, r + Math.round(5 * amount));
      data[i + 1] = Math.max(0, g - Math.round(7 * amount));
      data[i + 2] = Math.max(0, b - Math.round(38 * amount));
    }
    // The lower incisors are darker in the source, so use a separate tooth-only mask.
    if (
      x > info.width * 0.25 &&
      x < info.width * 0.75 &&
      y > info.height * 0.47 &&
      y < info.height * 0.59 &&
      g > 105 &&
      r - g < 55 &&
      r - b < 65 &&
      b > 95
    ) {
      const strength = Math.max(
        0,
        Math.min(
          1,
          (g - 105) / 35,
          (y / info.height - 0.47) / 0.025,
          (0.59 - y / info.height) / 0.025,
        ),
      );
      data[i] = Math.min(255, data[i] + Math.round(4 * strength));
      data[i + 1] = Math.max(0, data[i + 1] - Math.round(5 * strength));
      data[i + 2] = Math.max(0, data[i + 2] - Math.round(36 * strength));
    }
  }
await sharp(data, { raw: info })
  .webp({ quality: 90, effort: 6 })
  .toFile("public/images/whitening-before.webp");
const source = "assets/originals/ortho-comparison.png";
const { width, height } = await sharp(source).metadata();
const half = Math.floor(height / 2);
for (const [name, top] of [
  ["before", 0],
  ["after", half],
])
  await sharp(source)
    .extract({ left: 0, top, width, height: half })
    .resize(900, 506, { fit: "cover" })
    .webp({ quality: 90, effort: 6 })
    .toFile(`public/images/ortho-${name}.webp`);
