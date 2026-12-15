import Phaser from 'phaser';

const DIRECTIONS = {
  down: 0,
  left: 1,
  right: 2,
  up: 3,
};
const FRAMES_PER_ROW = 21;
const COLUMNS = {
  idle: [0, 1],
  walk: [2, 5],
  run: [6, 9],
  attack: [10, 12],
  cast: [13, 15],
  hurt: [16, 17],
  victory: [18, 20],
};

function frameRange(row, start, end) {
  return Array.from(
    { length: end - start + 1 },
    (_, index) => row * FRAMES_PER_ROW + start + index,
  );
}

export class Lumi extends Phaser.Physics.Arcade.Sprite {
  static createAnimations(scene) {
    Object.entries(DIRECTIONS).forEach(([direction, row]) => {
      Object.entries(COLUMNS).forEach(([action, range]) => {
        const key = `lumi-${action}-${direction}`;
        if (scene.anims.exists(key)) return;

        scene.anims.create({
          key,
          frames: scene.anims.generateFrameNumbers('lumi-sheet', {
            frames: frameRange(row, range[0], range[1]),
          }),
          frameRate: action === 'idle' ? 3 : action === 'walk' ? 8 : action === 'run' ? 12 : 10,
          repeat: ['idle', 'walk', 'run'].includes(action) ? -1 : 0,
        });
      });
    });
  }

  constructor(scene, x, y) {
    Lumi.createAnimations(scene);
    super(scene, x, y, 'lumi-sheet', 0);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setScale(2);
    this.setDepth(y);
    this.setCollideWorldBounds(true);
    this.body.setSize(18, 12);
    this.body.setOffset(7, 19);
    this.facing = 'down';
    this.speed = 150;
    this.isMoving = false;
    this.isCasting = false;
    this.play('lumi-idle-down');
  }

  move(x, y) {
    const moving = x !== 0 || y !== 0;
    if (moving) {
      const direction = Math.abs(x) > Math.abs(y)
        ? (x < 0 ? 'left' : 'right')
        : (y < 0 ? 'up' : 'down');
      this.facing = direction;
      this.setFlipX(false);
      this.isMoving = true;
      this.setVelocity(x * this.speed, y * this.speed);
      if (x !== 0 && y !== 0) this.body.velocity.normalize().scale(this.speed);
      if (!this.isCasting) {
        const animation = `lumi-walk-${direction}`;
        if (this.anims.currentAnim?.key !== animation) this.play(animation, true);
      }
      return;
    }

    this.setVelocity(0, 0);
    this.isMoving = false;
    if (!this.isCasting) {
      const animation = `lumi-idle-${this.facing}`;
      if (this.anims.currentAnim?.key !== animation) this.play(animation, true);
    }
  }

  cast() {
    this.playAction('cast');
  }

  playAction(action) {
    const key = `lumi-${action}-${this.facing}`;
    if (!this.scene.anims.exists(key)) return;
    this.isCasting = true;
    this.play(key);
    this.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
      this.isCasting = false;
      this.play(this.isMoving ? `lumi-walk-${this.facing}` : `lumi-idle-${this.facing}`);
    });
  }

  preUpdate(time, delta) {
    super.preUpdate(time, delta);
    this.setDepth(this.y);
  }
}
