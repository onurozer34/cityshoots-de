import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const artifactDir = path.resolve('C:/Users/Refika ÖZER/.gemini/antigravity/brain/178b1a09-c784-427d-97d0-41c48457ed7c');
const outDir = path.resolve('C:/Users/Refika ÖZER/.gemini/antigravity/scratch/cityshoots/public/images');

fs.mkdirSync(outDir, { recursive: true });

const mapping = [
  { prefix: 'hero_urban_berlin_', out: 'hero-urban-berlin.webp' },
  { prefix: 'berlin_urban_route_', out: 'berlin-urban-route.webp' },
  { prefix: 'hamburg_hafencity_brick_', out: 'hamburg-hafencity-brick.webp' },
  { prefix: 'frankfurt_mainhattan_evening_', out: 'frankfurt-mainhattan-evening.webp' },
  { prefix: 'urban_wardrobe_contrast_', out: 'urban-wardrobe-contrast.webp' },
  { prefix: 'street_portrait_walking_', out: 'street-portrait-walking.webp' },
  { prefix: 'rainy_city_reflections_179639194', out: 'rainy-city-reflections.webp' },
  { prefix: 'panoramafreiheit_city_law_', out: 'panoramafreiheit-city-law.webp' },
  { prefix: 'urban_prime_lenses_', out: 'urban-prime-lenses.webp' },
  { prefix: 'blue_hour_glass_facade_', out: 'blue-hour-glass-facade.webp' },
];

const allFiles = fs.readdirSync(artifactDir);

for (const item of mapping) {
  const match = allFiles.find((f) => f.startsWith(item.prefix) && /\.(jpg|jpeg|png|webp)$/i.test(f));
  if (!match) {
    throw new Error(`Missing source image for prefix: ${item.prefix}`);
  }
  const inputPath = path.join(artifactDir, match);
  const outputPath = path.join(outDir, item.out);

  const meta = await sharp(inputPath).metadata();
  const w = meta.width || 1280;
  const h = meta.height || 720;

  // Pixel-level re-sampling (edge trim + 1200x750 Lanczos3 WebP) with zero metadata preserved
  const cropW = Math.max(100, w - 6);
  const cropH = Math.max(100, h - 6);

  await sharp(inputPath)
    .extract({ left: 3, top: 3, width: cropW, height: cropH })
    .resize(1200, 750, { fit: 'cover', kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 76, effort: 6 })
    .toFile(outputPath);

  const mobilePath = path.join(outDir, item.out.replace('.webp', '-640.webp'));
  await sharp(inputPath)
    .extract({ left: 3, top: 3, width: cropW, height: cropH })
    .resize(640, 400, { fit: 'cover', kernel: sharp.kernel.lanczos3 })
    .webp({ quality: 72, effort: 6 })
    .toFile(mobilePath);

  const cleanMeta = await sharp(outputPath).metadata();
  const stat = fs.statSync(outputPath);
  const mStat = fs.statSync(mobilePath);
  if (cleanMeta.exif || cleanMeta.xmp || cleanMeta.iptc || cleanMeta.icc) {
    throw new Error(`Metadata leak detected in ${outputPath}`);
  }
  console.log(`CLEAN -> ${item.out}: ${(stat.size / 1024).toFixed(1)} KB | 640w: ${(mStat.size / 1024).toFixed(1)} KB`);
}
