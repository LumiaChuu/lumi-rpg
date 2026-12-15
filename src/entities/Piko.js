import Phaser from 'phaser';

export class Piko extends Phaser.GameObjects.Sprite {
  static createAnimations(scene) {
    if (scene.anims.exists('piko-float')) return;
    scene.anims.create({
      key: 'piko-float',
      frames: scene.anims.generateFrameNumbers('piko-sheet', { start: 0, end: 7 }),
      frameRate: 6,
      repeat: -1,
    });
  }

  constructor(scene, target) {
    Piko.createAnimations(scene);
    super(scene, target.x - 24, target.y - 24, 'piko-sheet', 0);
    this.target = target;
    this.followLerp = 0.006;
    this.setScale(0.32);
    this.setDepth(target.y + 1);
    scene.add.existing(this);
    this.play('piko-float');
  }

  update(time, delta) {
    if (!this.target?.active) return;
    const offsets = {
      down: { x: -22, y: -22 }, up: { x: 22, y: 18 },
      left: { x: 22, y: -22 }, right: { x: -22, y: -22 },
    };
    const offset = offsets[this.target.facing] ?? offsets.down;
    const bob = Math.sin(time / 190) * 3;
    const targetX = this.target.x + offset.x;
    const targetY = this.target.y + offset.y + bob;
    const lerp = 1 - Math.exp(-this.followLerp * delta);
    this.x = Phaser.Math.Linear(this.x, targetX, lerp);
    this.y = Phaser.Math.Linear(this.y, targetY, lerp);
    this.setRotation(Math.sin(time / 360) * 0.1);
    this.setDepth(this.y + 1);
  }
}
