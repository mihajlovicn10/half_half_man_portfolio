// Converts a source image to an optimised WebP sized for how the site shows it.
//
//   node scripts/optimize-image.mjs <preset> <input> [output.webp]
//
// Run it on new images before importing them; don't commit multi-megabyte
// originals to src/assets. Presets:
//   detail      project screenshots for galleries/lightbox (fits 1600×1600)
//   thumb       list/card thumbnails (640px wide)
//   avatar      round profile photos (192×192, cropped to the most salient area)
//   logo        brand mark with transparency (256×256)
//   background  full-width section backgrounds (1920px wide)

import path from 'node:path';
import sharp from 'sharp';

const PRESETS = {
  detail: (img) => img.resize(1600, 1600, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }),
  thumb: (img) => img.resize({ width: 640, withoutEnlargement: true }).webp({ quality: 75 }),
  avatar: (img) => img.resize(192, 192, { fit: 'cover', position: sharp.strategy.attention }).webp({ quality: 80 }),
  logo: (img) => img.resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 85, alphaQuality: 90 }),
  background: (img) => img.resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 65 }),
};

const [preset, input, outputArg] = process.argv.slice(2);
if (!PRESETS[preset] || !input) {
  console.error(`Usage: node scripts/optimize-image.mjs <${Object.keys(PRESETS).join('|')}> <input> [output.webp]`);
  process.exit(1);
}

const defaultName = path.basename(input, path.extname(input)).trim().replace(/\s+/g, '_');
const output = outputArg || path.join(path.dirname(input), `${defaultName}.webp`);

// .rotate() applies EXIF orientation (phone photos) before resizing.
const info = await PRESETS[preset](sharp(input).rotate()).toFile(output);
console.log(`${output}  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
