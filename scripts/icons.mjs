// Generates the PNG app icons in public/icons from the same geometry as
// public/favicon.svg. No dependencies: a tiny anti-aliased rasterizer + PNG
// encoder. Run with `yarn icons` after changing the logo.
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const OUT = new URL('../public/icons/', import.meta.url);
const FROM = [0x3b, 0x82, 0xf6]; // gradient start (top left)
const TO = [0x1d, 0x4e, 0xd8]; // gradient end (bottom right)
const SAMPLES = 5; // supersampling per axis

// Signed distance to a rounded box centred at (cx, cy).
function roundedBox(x, y, cx, cy, half, r) {
  const qx = Math.abs(x - cx) - (half - r);
  const qy = Math.abs(y - cy) - (half - r);
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
  return outside + Math.min(Math.max(qx, qy), 0) - r;
}

function segment(x, y, ax, ay, bx, by) {
  const px = x - ax;
  const py = y - ay;
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(0, Math.min(1, (px * dx + py * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - dx * t, py - dy * t);
}

const ROTORS = [
  [18, 18],
  [46, 18],
  [18, 46],
  [46, 46],
];
const ARMS = [
  [23, 23, 29, 29],
  [41, 23, 35, 29],
  [23, 41, 29, 35],
  [41, 41, 35, 35],
];
const STROKE = 3.5 / 2;

// Is the point (in the 64×64 logo space) on the white drone glyph?
function onGlyph(x, y) {
  if (roundedBox(x, y, 32, 32, 6, 3.5) <= 0) return true;
  for (const [cx, cy] of ROTORS) {
    if (Math.abs(Math.hypot(x - cx, y - cy) - 7) <= STROKE) return true;
  }
  for (const [ax, ay, bx, by] of ARMS) {
    if (segment(x, y, ax, ay, bx, by) <= STROKE) return true;
  }
  return false;
}

/**
 * @param size output size in px
 * @param radius corner radius of the background in logo units (0 = full bleed)
 * @param scale glyph scale around the centre (maskable icons need a safe zone)
 */
function render(size, radius, scale) {
  const px = Buffer.alloc(size * size * 4);
  const unit = 64 / size;
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let sj = 0; sj < SAMPLES; sj++) {
        for (let si = 0; si < SAMPLES; si++) {
          const x = (i + (si + 0.5) / SAMPLES) * unit;
          const y = (j + (sj + 0.5) / SAMPLES) * unit;
          if (radius > 0 && roundedBox(x, y, 32, 32, 32, radius) > 0) continue;
          a += 1;
          if (onGlyph(32 + (x - 32) / scale, 32 + (y - 32) / scale)) {
            r += 255;
            g += 255;
            b += 255;
          } else {
            const t = (x + y) / 128;
            r += FROM[0] + (TO[0] - FROM[0]) * t;
            g += FROM[1] + (TO[1] - FROM[1]) * t;
            b += FROM[2] + (TO[2] - FROM[2]) * t;
          }
        }
      }
      const o = (j * size + i) * 4;
      if (a > 0) {
        px[o] = Math.round(r / a);
        px[o + 1] = Math.round(g / a);
        px[o + 2] = Math.round(b / a);
        px[o + 3] = Math.round((a / SAMPLES ** 2) * 255);
      }
    }
  }
  return png(size, px);
}

const CRC = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});

function crc32(buf) {
  let c = -1;
  for (const byte of buf) c = CRC[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}

function chunk(type, data) {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0);
  head.write(type, 4, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])), 0);
  return Buffer.concat([head, data, crc]);
}

function png(size, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const ICONS = [
  // Rounded like the favicon, for browsers and desktop installs.
  ['icon-192.png', 192, 16, 1],
  ['icon-512.png', 512, 16, 1],
  // Full bleed with the glyph inside the 80 % safe zone (Android masks it).
  ['icon-maskable-192.png', 192, 0, 0.78],
  ['icon-maskable-512.png', 512, 0, 0.78],
  // iOS rounds the corners itself and shows transparency as black.
  ['apple-touch-icon.png', 180, 0, 0.86],
];

mkdirSync(OUT, { recursive: true });
for (const [name, size, radius, scale] of ICONS) {
  writeFileSync(new URL(name, OUT), render(size, radius, scale));
  console.log(`public/icons/${name}`);
}
