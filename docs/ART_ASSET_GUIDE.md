# 🎨 Character Art & Sprite Production Guide

This document records the approved visual reference supplied for Lumi and Piko. The concept sheet is a design reference, **not a runtime-ready sprite atlas**.

## Approved visual direction

### Lumi
- Pink twin-tails with dark navy bows and star accents.
- Magical Academy dress in white, pink, navy, and gold.
- Star Wand and bright astral magic effects.
- Chibi proportions with a readable silhouette.
- Four directional views: down, left, right, and up.

### Piko
- Small, warm-yellow star spirit.
- Cute expressive face and tiny white wings.
- Floating/bobbing companion animation.

## Planned production atlas

The reference sheet describes this target layout:

| Property | Lumi | Piko |
|---|---:|---:|
| Frame size | 32 × 32 px | 32 × 32 px |
| Frames | 84 | 8 |
| Grid | 21 × 4 | 8 × 1 |
| Target atlas size | 672 × 128 px | 256 × 32 px |
| Background | Transparent | Transparent |

Lumi's 21 columns per direction are planned as:

| Animation | Columns | Frames |
|---|---:|---:|
| Idle | 0–1 | 2 |
| Walk | 2–5 | 4 |
| Run | 6–9 | 4 |
| Attack | 10–12 | 3 |
| Cast Spell | 13–15 | 3 |
| Hurt | 16–17 | 2 |
| Victory | 18–20 | 3 |

Direction rows are planned as Down (0), Left (1), Right (2), and Up (3).

## Important: do not load the concept sheet as a spritesheet

The supplied concept sheet includes labels, info panels, decorative effects, and a colored background. Its printed dimensions describe the intended atlas, not the actual dimensions or pixel grid of the concept image.

Do not pass the concept sheet to Phaser's `load.spritesheet()`. Doing so would slice UI labels and decorative regions into character frames.

Before runtime integration, create clean production files:
- `public/assets/characters/lumi.png`
- `public/assets/characters/piko.png`

Both must have transparent backgrounds, exact 32×32 frame cells, consistent alignment, and no labels or UI. Verify the actual image dimensions and inspect every frame before updating the Phaser loader.

## Phaser loading contract

Once the production atlases are prepared and verified:

```js
this.load.spritesheet('lumi-sheet', '/assets/characters/lumi.png', {
  frameWidth: 32,
  frameHeight: 32,
});

this.load.spritesheet('piko-sheet', '/assets/characters/piko.png', {
  frameWidth: 32,
  frameHeight: 32,
});
```

Keep the concept reference separate from runtime assets. Never overwrite a working character asset with an unverified concept sheet.
