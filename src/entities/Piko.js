import Phaser from 'phaser';

const PIKO_TEXTURE = 'piko-star';

export class Piko extends Phaser.GameObjects.Sprite {
  static createTexture(scene) {
    if (scene.textures.exists(PIKO_TEXTURE)) return;

    const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
    const points = [];
    const centerX = 12;
    const centerY = 12;
    const outerRadius = 11;
    const innerRadius = 5;

    for (let i = 0; i < 10; i += 1) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;
      points.push({
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
      });
    }

    graphics.fillStyle(0xffd45c, 1);
    graphics.fillPoints(points, true);
    graphics.lineStyle(1.5, 0xfff4b0, 1);
    graphics.strokePoints(points, true);
    graphics.fillStyle(0x79516e, 1);
    graphics.fillRect(8, 11, 2, 3);
    graphics.fillRect(14, 11, 2, 3);
    graphics.fillRect(11, 16, 2, 1);
    graphics.generateTexture(PIKO_TEXTURE, 24, 24);
    graphics.destroy();
  }

  constructor(scene, target) {
    Piko.createTexture(scene);
    super(scene, target.x - 24, target.y - 24, PIKO_TEXTURE);

    this.target = target;
    this.followLerp = 0.006;
    this.setScale(1.25);
    this.setDepth(target.y + 1);
    scene.add.existing(this);
  }

  update(time, delta) {
    if (!this.target?.active) return;

    const offsets = {
      down: { x: -22, y: -22 },
      up: { x: 22, y: 18 },
      left: { x: 22, y: -22 },
      right: { x: -22, y: -22 },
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
