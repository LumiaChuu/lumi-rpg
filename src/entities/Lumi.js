import Phaser from 'phaser';

const PALETTE = {
  outline: 0x493a67,
  pink: 0xf58fc2,
  pinkLight: 0xffc4df,
  pinkShadow: 0xc95f9a,
  skin: 0xffd5bd,
  skinShadow: 0xe9a99e,
  gold: 0xffd45c,
  goldLight: 0xfff0a6,
  navy: 0x39436f,
  navyLight: 0x59699c,
  white: 0xfff4fb,
};

const DIRECTIONS = ['down', 'up', 'left', 'right'];
const FRAME_COUNT = 3;

export class Lumi extends Phaser.Physics.Arcade.Sprite {
  static drawFrame(graphics, direction, frame) {
    graphics.clear();

    const step = frame === 0 ? -1 : frame === 2 ? 1 : 0;
    const tailSwing = frame === 0 ? -1 : frame === 2 ? 1 : 0;
    const side = direction === 'left' ? -1 : 1;
    const isSide = direction === 'left' || direction === 'right';
    const isBack = direction === 'up';

    // Soft ground shadow.
    graphics.fillStyle(0x648b62, 0.35);
    graphics.fillRect(8, 28, 16, 3);

    // Twin tails, drawn behind the body.
    graphics.fillStyle(PALETTE.outline);
    graphics.fillRect(4 + tailSwing, 9, 7, 13);
    graphics.fillRect(21 - tailSwing, 9, 7, 13);
    graphics.fillStyle(PALETTE.pinkShadow);
    graphics.fillRect(5 + tailSwing, 10, 5, 10);
    graphics.fillRect(22 - tailSwing, 10, 5, 10);
    graphics.fillStyle(PALETTE.pink);
    graphics.fillRect(6 + tailSwing, 10, 4, 8);
    graphics.fillRect(22 - tailSwing, 10, 4, 8);
    graphics.fillStyle(PALETTE.pinkLight);
    graphics.fillRect(6 + tailSwing, 11, 2, 3);
    graphics.fillRect(23 - tailSwing, 11, 2, 3);

    // Short cape and the large academy ribbon.
    graphics.fillStyle(PALETTE.outline);
    graphics.fillRect(7, 19, 18, 9);
    graphics.fillStyle(PALETTE.navy);
    graphics.fillRect(8, 20, 16, 7);
    graphics.fillStyle(PALETTE.navyLight);
    graphics.fillRect(9, 20, 4, 5);
    graphics.fillStyle(PALETTE.pinkShadow);
    graphics.fillRect(3, 20, 8, 6);
    graphics.fillRect(21, 20, 8, 6);
    graphics.fillStyle(PALETTE.pinkLight);
    graphics.fillRect(4, 21, 5, 3);
    graphics.fillRect(23, 21, 4, 3);
    graphics.fillStyle(PALETTE.gold);
    graphics.fillRect(14, 22, 4, 4);

    // Boots alternate to create a readable three-frame walk cycle.
    graphics.fillStyle(PALETTE.outline);
    if (frame === 1) {
      graphics.fillRect(10, 25, 5, 5);
      graphics.fillRect(18, 25, 5, 5);
    } else {
      graphics.fillRect(8 + step, 25, 6, 5);
      graphics.fillRect(19 - step, 25, 6, 5);
    }
    graphics.fillStyle(PALETTE.white);
    graphics.fillRect(10 + (frame === 0 ? 1 : 0), 26, 3, 2);
    graphics.fillRect(20 - (frame === 2 ? 1 : 0), 26, 3, 2);

    // Dress silhouette.
    graphics.fillStyle(PALETTE.outline);
    graphics.fillRect(9, 17, 14, 10);
    graphics.fillStyle(PALETTE.pink);
    graphics.fillRect(10, 18, 12, 8);
    graphics.fillStyle(PALETTE.white);
    graphics.fillRect(12, 18, 8, 4);
    graphics.fillStyle(PALETTE.pinkLight);
    graphics.fillRect(13, 19, 6, 2);
    graphics.fillStyle(PALETTE.gold);
    graphics.fillRect(15, 21, 2, 3);

    // Head and hair silhouette.
    graphics.fillStyle(PALETTE.outline);
    graphics.fillRect(8, 5, 16, 15);
    graphics.fillStyle(PALETTE.skinShadow);
    graphics.fillRect(10, 9, 12, 10);
    graphics.fillStyle(PALETTE.skin);
    graphics.fillRect(10, 8, 12, 10);

    if (isBack) {
      graphics.fillStyle(PALETTE.pinkShadow);
      graphics.fillRect(8, 6, 16, 11);
      graphics.fillStyle(PALETTE.pink);
      graphics.fillRect(9, 6, 14, 9);
      graphics.fillStyle(PALETTE.pinkLight);
      graphics.fillRect(11, 7, 8, 3);
    } else {
      // Side profile uses a shifted fringe and one visible eye.
      graphics.fillStyle(PALETTE.pinkShadow);
      graphics.fillRect(8, 5, 16, 6);
      graphics.fillStyle(PALETTE.pink);
      graphics.fillRect(9, 5, 14, 5);
      graphics.fillRect(isSide ? (direction === 'left' ? 9 : 17) : 11, 9, 10, 3);
      graphics.fillStyle(PALETTE.pinkLight);
      graphics.fillRect(11, 6, 7, 2);

      if (direction === 'down') {
        graphics.fillStyle(PALETTE.navy);
        graphics.fillRect(12, 13, 3, 4);
        graphics.fillRect(18, 13, 3, 4);
        graphics.fillStyle(PALETTE.goldLight);
        graphics.fillRect(13, 13, 1, 1);
        graphics.fillRect(19, 13, 1, 1);
        graphics.fillStyle(PALETTE.pinkShadow);
        graphics.fillRect(15, 17, 3, 1);
      } else if (isSide) {
        graphics.fillStyle(PALETTE.navy);
        graphics.fillRect(direction === 'left' ? 11 : 19, 13, 3, 4);
        graphics.fillStyle(PALETTE.goldLight);
        graphics.fillRect(direction === 'left' ? 11 : 19, 13, 1, 1);
      }
    }

    // Ahoge and star-shaped hair ornament.
    graphics.fillStyle(PALETTE.pinkShadow);
    graphics.fillRect(18, 2, 3, 5);
    graphics.fillStyle(PALETTE.pinkLight);
    graphics.fillRect(19, 1, 2, 4);
    graphics.fillStyle(PALETTE.gold);
    const clipX = direction === 'left' ? 20 : 9;
    graphics.fillRect(clipX + 1, 5, 3, 3);
    graphics.fillRect(clipX, 6, 5, 1);
    graphics.fillStyle(PALETTE.goldLight);
    graphics.fillRect(clipX + 2, 6, 1, 1);

    // Tiny ribbon highlights on the back of the cape.
    if (isBack) {
      graphics.fillStyle(PALETTE.gold);
      graphics.fillRect(14, 22, 4, 3);
    }
  }

  static drawWand(graphics, direction) {
    const hand = {
      down: { x: 24, y: 19, dx: 1, dy: -1 },
      up: { x: 23, y: 19, dx: 1, dy: -1 },
      left: { x: 7, y: 19, dx: -1, dy: -1 },
      right: { x: 25, y: 19, dx: 1, dy: -1 },
    }[direction];
    graphics.fillStyle(PALETTE.navy);
    graphics.fillRect(hand.x, hand.y - 4, 2, 8);
    graphics.fillStyle(PALETTE.gold);
    graphics.fillRect(hand.x + hand.dx, hand.y - 10, 3, 3);
    graphics.fillRect(hand.x, hand.y - 11, 5, 1);
    graphics.fillStyle(PALETTE.goldLight);
    graphics.fillRect(hand.x + 1, hand.y - 10, 1, 1);
  }

  static createTextures(scene) {
    const graphics = scene.make.graphics({ x: 0, y: 0, add: false });

    for (const direction of DIRECTIONS) {
      for (let frame = 0; frame < FRAME_COUNT; frame += 1) {
        const key = `lumi-${direction}-${frame}`;
        if (scene.textures.exists(key)) continue;
        this.drawFrame(graphics, direction, frame);
        graphics.generateTexture(key, 32, 32);
      }
    }

    for (const direction of DIRECTIONS) {
      const key = `lumi-cast-${direction}`;
      if (scene.textures.exists(key)) continue;
      this.drawFrame(graphics, direction, 1);
      this.drawWand(graphics, direction);
      graphics.generateTexture(key, 32, 32);
    }

    graphics.destroy();
  }

  static createAnimations(scene) {
    for (const direction of DIRECTIONS) {
      const key = `lumi-walk-${direction}`;
      if (scene.anims.exists(key)) continue;
      scene.anims.create({
        key,
        frames: [0, 1, 2].map((frame) => ({
          key: `lumi-${direction}-${frame}`,
          frame: 0,
        })),
        frameRate: 8,
        repeat: -1,
      });
    }
  }

  constructor(scene, x, y) {
    Lumi.createTextures(scene);
    Lumi.createAnimations(scene);
    super(scene, x, y, 'lumi-down-1');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setDepth(y);
    this.setCollideWorldBounds(true);
    this.body.setSize(14, 12);
    this.body.setOffset(9, 18);
    this.facing = 'down';
    this.speed = 150;
    this.isMoving = false;
  }

  move(x, y) {
    const moving = x !== 0 || y !== 0;
    if (moving) {
      const direction = Math.abs(x) > Math.abs(y)
        ? (x < 0 ? 'left' : 'right')
        : (y < 0 ? 'up' : 'down');

      if (direction !== this.facing || !this.isMoving) {
        this.facing = direction;
        this.play(`lumi-walk-${direction}`, true);
      }
      this.isMoving = true;
      this.setVelocity(x * this.speed, y * this.speed);
      if (x !== 0 && y !== 0) this.body.velocity.normalize().scale(this.speed);
    } else {
      this.setVelocity(0, 0);
      if (this.isMoving || this.anims.isPlaying) {
        this.stop();
        this.setTexture(`lumi-${this.facing}-1`);
      }
      this.isMoving = false;
    }
  }

  cast() {
    if (this.isMoving) this.anims.pause();
    this.castToken = (this.castToken ?? 0) + 1;
    const token = this.castToken;
    this.setTexture(`lumi-cast-${this.facing}`);
    this.scene.time.delayedCall(180, () => {
      if (!this.active || token !== this.castToken) return;
      if (this.isMoving) this.play(`lumi-walk-${this.facing}`, true);
      else this.setTexture(`lumi-${this.facing}-1`);
    });
  }

  preUpdate(time, delta) {
    super.preUpdate(time, delta);
    this.setDepth(this.y);
  }
}
