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
const logo = fs.readFileSync(path.join(root, 'public', 'logo.svg'));

// Same artwork without rounded corners: iOS and Android apply their own mask.
const squareLogo = Buffer.from(logo.toString().replace(' rx="14"', ''));

function png(size, svg = logo) {
  return sharp(svg, { density: Math.max(72, (72 * size) / 64) * 2 })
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

  fs.writeFileSync(path.join(root, 'public', 'apple-icon.png'), await png(180, squareLogo));
  fs.writeFileSync(path.join(root, 'public', 'icon-192.png'), await png(192));
  fs.writeFileSync(path.join(root, 'public', 'icon-512.png'), await png(512));

  // Maskable: full-bleed square background, logo content shrunk into the 80% safe zone.
  const maskableSvg = logo
    .toString()
    .replace('viewBox="0 0 64 64"', 'viewBox="-8 -8 80 80"')
    .replace('<rect width="64" height="64" rx="14"', '<rect x="-8" y="-8" width="80" height="80"');
  const maskable = await sharp(Buffer.from(maskableSvg), { density: 600 }).resize(512, 512).png().toBuffer();
  fs.writeFileSync(path.join(root, 'public', 'icon-maskable-512.png'), maskable);

  console.log('Icons generated.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
