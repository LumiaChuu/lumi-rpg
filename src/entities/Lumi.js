import Phaser from 'phaser';

const PALETTE = {
  pink: 0xf28fbd,
  lightPink: 0xffc4df,
  darkPink: 0xb94f85,
  skin: 0xffd5bd,
  hair: 0xf58fc2,
  hairShadow: 0xc95f9a,
  gold: 0xffd45c,
  navy: 0x39436f,
  white: 0xfff4fb,
};

export class Lumi extends Phaser.Physics.Arcade.Sprite {
  static createTextures(scene) {
    const directions = {
      down: { hair: 0, face: 1, outfit: 2 },
      up: { hair: 3, face: 0, outfit: 4 },
      left: { hair: 5, face: 6, outfit: 7 },
      right: { hair: 8, face: 9, outfit: 10 },
    };

    const graphics = scene.make.graphics({ x: 0, y: 0, add: false });

    for (const [direction, pose] of Object.entries(directions)) {
      graphics.clear();

      // Twin tails and the little ahoge.
      graphics.fillStyle(PALETTE.hairShadow);
      graphics.fillRect(2, 7, 4, 8);
      graphics.fillRect(10, 7, 4, 8);
      graphics.fillStyle(PALETTE.hair);
      graphics.fillRect(1, 6, 4, 7);
      graphics.fillRect(11, 6, 4, 7);
      graphics.fillRect(4, 2, 8, 9);
      graphics.fillRect(10, 1, 2, 4);

      // Face and hair fringe.
      graphics.fillStyle(PALETTE.skin);
      graphics.fillRect(4, 6, 8, 7);
      graphics.fillStyle(PALETTE.hair);
      graphics.fillRect(3, 4, 10, 4);
      graphics.fillRect(7, 7, 3, 2);

      if (direction === 'down') {
        graphics.fillStyle(PALETTE.navy);
        graphics.fillRect(5, 9, 2, 2);
        graphics.fillRect(9, 9, 2, 2);
        graphics.fillStyle(PALETTE.white);
        graphics.fillRect(5, 9, 1, 1);
        graphics.fillRect(9, 9, 1, 1);
      } else if (direction === 'left' || direction === 'right') {
        graphics.fillStyle(PALETTE.navy);
        graphics.fillRect(direction === 'left' ? 5 : 9, 9, 2, 2);
      }

      // Star hair clip.
      graphics.fillStyle(PALETTE.gold);
      graphics.fillRect(direction === 'left' ? 10 : 4, 5, 2, 2);
      graphics.fillRect(direction === 'left' ? 11 : 5, 4, 1, 4);

      // Academy dress and short cape.
      graphics.fillStyle(PALETTE.navy);
      graphics.fillRect(3, 13, 10, 5);
      graphics.fillStyle(PALETTE.pink);
      graphics.fillRect(4, 13, 8, 5);
      graphics.fillStyle(PALETTE.lightPink);
      graphics.fillRect(6, 13, 4, 3);
      graphics.fillStyle(PALETTE.gold);
      graphics.fillRect(7, 14, 2, 2);

      // Boots.
      graphics.fillStyle(PALETTE.navy);
      graphics.fillRect(4, 18, 4, 2);
      graphics.fillRect(9, 18, 4, 2);
      graphics.fillStyle(PALETTE.white);
      graphics.fillRect(5, 18, 2, 1);
      graphics.fillRect(10, 18, 2, 1);

      graphics.generateTexture(`lumi-${direction}`, 16, 20);
    }

    graphics.destroy();
  }

  constructor(scene, x, y) {
    Lumi.createTextures(scene);
    super(scene, x, y, 'lumi-down');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setDepth(y);
    this.setCollideWorldBounds(true);
    this.body.setSize(10, 10);
    this.body.setOffset(3, 9);
    this.setScale(2);
    this.facing = 'down';
    this.speed = 150;
  }

  move(x, y) {
    const moving = x !== 0 || y !== 0;
    if (moving) {
      const direction = Math.abs(x) > Math.abs(y)
        ? (x < 0 ? 'left' : 'right')
        : (y < 0 ? 'up' : 'down');

      if (direction !== this.facing) {
        this.facing = direction;
        this.setTexture(`lumi-${direction}`);
      }
      this.setVelocity(x * this.speed, y * this.speed);
      if (x !== 0 && y !== 0) this.body.velocity.normalize().scale(this.speed);
    } else {
      this.setVelocity(0, 0);
    }
  }

  preUpdate(time, delta) {
    super.preUpdate(time, delta);
    this.setDepth(this.y);
  }
}
