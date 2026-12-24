import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Keep the originals in the repository. Only compress the large JPEG copies in
// the Pages artifact, keeping their paths, orientation and embedded credits.
const dist = await fs.realpath(fileURLToPath(new URL('../dist/', import.meta.url)));
const images = await fs.realpath(path.join(dist, 'images'));
if (!images.startsWith(dist + path.sep)) throw Error('Expected a build-local images directory');
const files = (await fs.readdir(images, { recursive: true })).filter(f => /\.jpe?g$/i.test(f));
let saved = 0;
async function optimize() {
  while (files.length) {
    const file = path.join(images, files.pop());
    const { size } = await fs.stat(file);
    if (size < 250000) continue;
    const image = sharp(await fs.readFile(file)).rotate()
      .resize(3200, 3200, { fit: 'inside', withoutEnlargement: true })
      .keepExif().keepXmp().jpeg({ quality: 90, progressive: true });
    const buffer = await image.toBuffer();
    if (buffer.length >= size * 0.9) continue;
    await fs.writeFile(file, buffer);
    saved += size - buffer.length;
  }
}
await Promise.all([optimize(), optimize()]);
console.log('Pages JPEG savings:', Math.round(saved / 1e6), 'MB');
