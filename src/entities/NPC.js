import Phaser from 'phaser';

export class NPC extends Phaser.Physics.Arcade.Sprite {
  static createTexture(scene) {
    if (scene.textures.exists('village-chief')) return;
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    // A friendly village elder: teal robe, warm hair, and a tiny golden crest.
    g.fillStyle(0x76503d);
    g.fillRect(3, 2, 10, 7);
    g.fillStyle(0xe8b88e);
    g.fillRect(4, 5, 8, 7);
    g.fillStyle(0x5b8f83);
    g.fillRect(2, 12, 12, 7);
    g.fillStyle(0x8fc4a8);
    g.fillRect(4, 13, 8, 4);
    g.fillStyle(0xffd45c);
    g.fillRect(7, 1, 3, 3);
    g.fillStyle(0x493d52);
    g.fillRect(5, 8, 1, 1);
    g.fillRect(10, 8, 1, 1);
    g.generateTexture('village-chief', 16, 20);
    g.destroy();
  }

  constructor(scene, x, y, { name = 'Village Chief' } = {}) {
    NPC.createTexture(scene);
    super(scene, x, y, 'village-chief');
    scene.add.existing(this);
    scene.physics.add.existing(this, true);
    this.setScale(2);
    this.setDepth(y);
    this.body.setSize(10, 10);
    this.body.setOffset(3, 9);
    this.displayName = name;
  }

  preUpdate(time, delta) {
    super.preUpdate(time, delta);
    this.setDepth(this.y);
  }
}
