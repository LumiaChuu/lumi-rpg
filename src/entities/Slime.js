import Phaser from 'phaser';

const TEXTURE = 'training-slime';

export class Slime extends Phaser.Physics.Arcade.Sprite {
  static createTexture(scene) {
    if (scene.textures.exists(TEXTURE)) return;
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x493a67); g.fillEllipse(12, 15, 22, 13);
    g.fillStyle(0x78c98c); g.fillEllipse(12, 13, 20, 13);
    g.fillStyle(0xb5f0a5); g.fillEllipse(9, 9, 8, 4);
    g.fillStyle(0x493a67); g.fillRect(7, 12, 2, 4); g.fillRect(16, 12, 2, 4);
    g.fillStyle(0xffffff); g.fillRect(7, 12, 1, 1); g.fillRect(16, 12, 1, 1);
    g.generateTexture(TEXTURE, 24, 20);
    g.destroy();
  }

  constructor(scene, x, y) {
    Slime.createTexture(scene);
    super(scene, x, y, TEXTURE);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setDepth(y);
    this.body.setSize(18, 11);
    this.body.setOffset(3, 8);
    this.hp = 3;
    this.maxHp = 3;
    this.hpBar = scene.add.rectangle(x, y - 17, 24, 3, 0x493a67).setDepth(y + 1);
    this.hpFill = scene.add.rectangle(x - 12, y - 17, 24, 2, 0x8ee39b)
      .setOrigin(0, 0.5).setDepth(y + 2);
    this.scene.tweens.add({
      targets: this, y: y - 3, duration: 620, yoyo: true, repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  takeHit(damage) {
    if (!this.active) return;
    this.hp = Math.max(0, this.hp - damage);
    this.setTint(0xffffff);
    this.scene.time.delayedCall(100, () => this.active && this.clearTint());
    this.hpFill.width = 24 * (this.hp / this.maxHp);
    this.hpBar.setPosition(this.x, this.y - 17);
    this.hpFill.setPosition(this.x - 12, this.y - 17);
    if (this.hp <= 0) {
      this.hpBar.destroy();
      this.hpFill.destroy();
      this.scene.tweens.killTweensOf(this);
      this.destroy();
    }
  }

  preUpdate(time, delta) {
    super.preUpdate(time, delta);
    this.setDepth(this.y);
    if (this.hpBar?.active) {
      this.hpBar.setPosition(this.x, this.y - 17).setDepth(this.y + 1);
      this.hpFill.setPosition(this.x - 12, this.y - 17).setDepth(this.y + 2);
    }
  }
}
