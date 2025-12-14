import sharp from "sharp";

export async function resize(inputPath, outputPath, width) {
  await sharp(inputPath)
    .resize({ width })
    .toFile(outputPath);

  return outputPath;
}

export async function convert(inputPath, outputPath, format) {
  await sharp(inputPath)
    .toFormat(format)
    .toFile(outputPath);

  return outputPath;
}

export async function compress(inputPath, outputPath, quality = 70) {
  await sharp(inputPath)
    .jpeg({ quality })
    .toFile(outputPath);

  return outputPath;
}

export async function filter(inputPath, outputPath, type) {

  let pipeline = sharp(inputPath);

  if (type === "blur") {
    pipeline = pipeline.blur();
  } else if (type === "grayscale") {
    pipeline = pipeline.grayscale();
  }

  await pipeline.toFile(outputPath);

  return outputPath;
}

export async function watermark(inputPath, outputPath, text) {
  const svg = `
    <svg width="500" height="200">
      <text x="10" y="50" font-size="40" fill="white" opacity="0.7">
        ${text}
      </text>
    </svg>
  `;

  await sharp(inputPath)
    .composite([
      {
        input: Buffer.from(svg),
        gravity: "southeast",
      },
    ])
    .toFile(outputPath);

  return outputPath;
}
