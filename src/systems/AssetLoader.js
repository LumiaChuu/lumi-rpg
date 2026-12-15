/**
 * Centralized asset manifest for the Asteria village scene.
 * Both production atlases use transparent 32x32 pixel cells.
 */
export const GAME_ASSETS = Object.freeze({
  characters: Object.freeze({
    lumi: Object.freeze({
      key: 'lumi-sheet',
      path: '/assets/characters/lumi.png',
      frameWidth: 32,
      frameHeight: 32,
    }),
    piko: Object.freeze({
      key: 'piko-sheet',
      path: '/assets/characters/piko.png',
      frameWidth: 32,
      frameHeight: 32,
    }),
  }),
});

export function loadGameAssets(scene) {
  const { lumi, piko } = GAME_ASSETS.characters;

  scene.load.spritesheet(lumi.key, lumi.path, {
    frameWidth: lumi.frameWidth,
    frameHeight: lumi.frameHeight,
  });

  scene.load.spritesheet(piko.key, piko.path, {
    frameWidth: piko.frameWidth,
    frameHeight: piko.frameHeight,
  });
}
