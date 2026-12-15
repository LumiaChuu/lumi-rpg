/**
 * Centralized runtime asset manifest for the Asteria village scene.
 *
 * Keep frame dimensions in sync with the verified production atlases.
 * Do not add concept sheets or unverified assets here.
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

/**
 * Queue all verified character assets used by the current prototype.
 *
 * @param {Phaser.Scene} scene Active Phaser scene.
 */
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
