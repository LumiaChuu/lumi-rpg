import Phaser from 'phaser';

const TEXTURE = 'star-bolt';

export class StarBolt extends Phaser.Physics.Arcade.Sprite {
  static createTexture(scene) {
    if (scene.textures.exists(TEXTURE)) return;
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xffd45c); g.fillPoints([
      { x: 7, y: 0 }, { x: 9, y: 5 }, { x: 14, y: 7 },
      { x: 9, y: 9 }, { x: 7, y: 14 }, { x: 5, y: 9 },
      { x: 0, y: 7 }, { x: 5, y: 5 },
    ], true);
    g.fillStyle(0xffffff); g.fillRect(6, 4, 2, 4);
    g.generateTexture(TEXTURE, 14, 14);
    g.destroy();
  }

  constructor(scene, x, y, direction) {
    StarBolt.createTexture(scene);
    super(scene, x, y, TEXTURE);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setDepth(y + 5);
    this.body.setCircle(5, 2, 2);
    this.setVelocity(direction.x * 340, direction.y * 340);
    this.setRotation(Math.atan2(direction.y, direction.x));
    this.scene.time.delayedCall(1300, () => this.active && this.destroy());
  }
}
