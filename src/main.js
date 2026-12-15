import Phaser from 'phaser';
import './style.css';

class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  create() {
    this.add.text(24, 24, 'Lumi RPG', {
      fontFamily: 'monospace',
      fontSize: '28px',
      color: '#8b4770',
    });
    this.add.text(26, 66, 'The Little Star Who Never Stops Shining', {
      fontFamily: 'monospace',
      fontSize: '12px',
      color: '#805b70',
    });
    this.add.text(26, 112, 'Prototype scaffold — Lumi is getting ready for her adventure!', {
      fontFamily: 'monospace',
      fontSize: '10px',
      color: '#805b70',
      wordWrap: { width: 520 },
    });
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: 640,
  height: 360,
  backgroundColor: '#fff0f7',
  pixelArt: true,
  scene: [BootScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
});
