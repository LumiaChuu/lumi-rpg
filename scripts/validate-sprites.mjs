import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const assets = [
  // These are source/concept sheets, not runtime-ready Phaser atlases.
  { name: 'Lumi source sheet', path: 'public/assets/characters/lumi/lumi_.png', width: 1536, height: 780 },
  { name: 'Piko source sheet', path: 'public/assets/characters/piko/piko_.png', width: 1536, height: 110 },
  { name: 'Magic effects source sheet', path: 'public/assets/effects/03_magic_effects_group_.png', width: 1536, height: 134 },
];

function inspectPng(buffer, name) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (buffer.length < 33 || !buffer.subarray(0, 8).equals(signature)) {
    throw new Error(name + ': file is not a valid PNG.');
  }

  let offset = 8;
  let colorType;
  let hasTransparencyChunk = false;
  while (offset + 12 <= buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    if (offset + 12 + length > buffer.length) {
      throw new Error(name + ': PNG contains a truncated chunk.');
    }
    if (type === 'IHDR') colorType = buffer[offset + 17];
    if (type === 'tRNS') hasTransparencyChunk = true;
    offset += 12 + length;
    if (type === 'IEND') break;
  }

  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  const hasAlpha = colorType === 4 || colorType === 6 || hasTransparencyChunk;
  return { width, height, hasAlpha };
}

let failed = false;
for (const asset of assets) {
  try {
    const buffer = await readFile(resolve(asset.path));
    const actual = inspectPng(buffer, asset.name);
    const errors = [];
    if (actual.width !== asset.width || actual.height !== asset.height) {
      errors.push(`expected ${asset.width}x${asset.height}px, got ${actual.width}x${actual.height}px`);
    }
    if (!actual.hasAlpha) errors.push('PNG has no transparency channel or tRNS chunk');
    if (errors.length) {
      failed = true;
      console.error(`✗ ${asset.name}: ${errors.join('; ')}`);
    } else {
      console.log(`✓ ${asset.name}: ${actual.width}x${actual.height}px, transparency supported`);
    }
  } catch (error) {
    failed = true;
    console.error(`✗ ${asset.name}: ${error.message}`);
  }
}

if (failed) {
  console.error('Sprite validation failed. Fix the source PNGs; do not resize or crop concept sheets blindly.');
  process.exitCode = 1;
} else {
  console.log('All source PNG checks passed. Runtime atlas slicing still requires separately prepared and inspected atlases.');
}
