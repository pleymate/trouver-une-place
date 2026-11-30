/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Generates every favicon / app icon from public/logo.svg.
 *
 * Outputs:
 *   app/favicon.ico          16, 32 and 48 px (PNG-encoded ICO)
 *   public/apple-icon.png    180 px, square corners (iOS rounds them itself)
 *   public/icon-192.png      PWA manifest
 *   public/icon-512.png      PWA manifest
 *   public/icon-maskable-512.png  PWA manifest (maskable, logo inside the safe zone)
 *
 * Run: npm run generate:icons
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const logo = fs.readFileSync(path.join(root, 'public', 'logo.svg')).toString();

// The logo is the map's parking icon (Lucide "circle-parking", 24x24 viewBox) on a
// transparent background. App icons need an opaque tile, so we add a white one.
const VIEWBOX = 'viewBox="0 0 24 24"';

/** Logo on a white tile; `pad` is the margin around the 24x24 artwork, `rx` the corner radius. */
function onTile(pad, rx = 0) {
  const size = 24 + pad * 2;
  return Buffer.from(
    logo
      .replace(VIEWBOX, `viewBox="${-pad} ${-pad} ${size} ${size}"`)
      .replace(/(<svg[^>]*>)/, `$1<rect x="${-pad}" y="${-pad}" width="${size}" height="${size}" rx="${rx}" fill="#FFFFFF" stroke="none"/>`),
  );
}

function png(size, svg = Buffer.from(logo)) {
  return sharp(svg, { density: Math.max(72, (72 * size) / 24) * 2 })
    .resize(size, size)
    .png()
    .toBuffer();
}

/** Builds an ICO file whose entries are PNG images (supported by all modern browsers). */
function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);

  const entries = [];
  let offset = 6 + images.length * 16;
  for (const { size, data } of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(entry);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

async function main() {
  const icoSizes = [16, 32, 48];
  const icoImages = await Promise.all(icoSizes.map(async (size) => ({ size, data: await png(size) })));
  fs.writeFileSync(path.join(root, 'app', 'favicon.ico'), buildIco(icoImages));

  // iOS rounds the corners itself, so the tile stays square.
  fs.writeFileSync(path.join(root, 'public', 'apple-icon.png'), await png(180, onTile(3)));
  fs.writeFileSync(path.join(root, 'public', 'icon-192.png'), await png(192, onTile(3, 6.5)));
  fs.writeFileSync(path.join(root, 'public', 'icon-512.png'), await png(512, onTile(3, 6.5)));

  // Maskable: full-bleed white square, artwork kept inside the 80% safe zone.
  fs.writeFileSync(path.join(root, 'public', 'icon-maskable-512.png'), await png(512, onTile(4)));

  console.log('Icons generated.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
