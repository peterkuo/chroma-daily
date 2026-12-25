// Generate original Pantone museum swatch icons for Chroma Daily (180/192/512 PNG).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function insideRoundedRect(x, y, x0, y0, x1, y1, r) {
  const cx = Math.max(x0 + r, Math.min(x1 - r, x));
  const cy = Math.max(y0 + r, Math.min(y1 - r, y));
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}

mkdirSync('icons', { recursive: true });

for (const n of [180, 192, 512]) {
  const rowBytes = n * 3 + 1;
  const data = Buffer.alloc(rowBytes * n);
  const pad = n * 0.14;
  const x0 = pad;
  const x1 = n - pad;
  const y0 = n * 0.11;
  const y1 = n - n * 0.11;
  const r = n * 0.08;
  const splitY = y0 + (y1 - y0) * 0.72;
  const border = Math.max(1.5, n * 0.015);

  for (let y = 0; y < n; y++) {
    const rowStart = y * rowBytes;
    data[rowStart] = 0; // filter none
    for (let x = 0; x < n; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      let color = 0xF4F4F1; // warm archival outer background

      if (insideRoundedRect(px, py, x0, y0, x1, y1, r)) {
        const isInner = insideRoundedRect(px, py, x0 + border, y0 + border, x1 - border, y1 - border, Math.max(0, r - border));
        if (!isInner) {
          color = 0x18181B; // crisp charcoal museum frame
        } else if (py < splitY) {
          // Clean diagonal split swatch: Tiffany Blue & Hermès Orange
          const cutX = x0 + (x1 - x0) * 0.56 - (py - y0) * 0.16;
          if (Math.abs(px - cutX) < n * 0.012) {
            color = 0xFFFFFF;
          } else if (px < cutX) {
            color = 0x0ABAB5;
          } else {
            color = 0xF37021;
          }
        } else {
          // Clean white Pantone footer area
          color = 0xFFFFFF;
          const barY0 = splitY + (y1 - splitY) * 0.34;
          const barY1 = barY0 + n * 0.055;
          const subY0 = barY1 + n * 0.04;
          const subY1 = subY0 + n * 0.028;
          if (py >= barY0 && py <= barY1 && px >= x0 + n * 0.09 && px <= x0 + (x1 - x0) * 0.62) {
            color = 0x18181B;
          } else if (py >= subY0 && py <= subY1 && px >= x0 + n * 0.09 && px <= x0 + (x1 - x0) * 0.42) {
            color = 0xA1A1AA;
          }
        }
      }

      data.writeUIntBE(color, rowStart + 1 + x * 3, 3);
    }
  }

  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
