/**
 * Centralized asset manifest for the Asteria village scene.
 * Frame dimensions match the supplied character atlases.
 */
export const GAME_ASSETS = Object.freeze({
  characters: Object.freeze({
    lumi: Object.freeze({
      key: 'lumi-sheet',
      path: '/assets/characters/lumi.png',
      frameWidth: 153,
      frameHeight: 155,
    }),
    piko: Object.freeze({
      key: 'piko-sheet',
      path: '/assets/characters/piko.png',
      frameWidth: 110,
      frameHeight: 100,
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
