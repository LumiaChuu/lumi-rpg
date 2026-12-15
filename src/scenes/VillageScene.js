import Phaser from 'phaser';
import { Lumi } from '../entities/Lumi.js';
import { NPC } from '../entities/NPC.js';
import { DialogueManager } from '../systems/DialogueManager.js';

const WORLD = { width: 1024, height: 768, tile: 16 };

export class VillageScene extends Phaser.Scene {
  constructor() {
    super('VillageScene');
    this.touchDirection = { x: 0, y: 0 };
  }

  create() {
    this.physics.world.setBounds(0, 0, WORLD.width, WORLD.height);
    this.cameras.main.setBounds(0, 0, WORLD.width, WORLD.height);

    this.drawGround();
    this.drawVillage();
    this.createObstacles();

    this.player = new Lumi(this, 510, 560);
    this.physics.add.collider(this.player, this.obstacles);

    this.villageChief = new NPC(this, 510, 350);
    this.physics.add.collider(this.player, this.villageChief);
    this.dialogue = new DialogueManager(this);
    this.nearbyNPC = null;

    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.cameras.main.setZoom(2);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys('W,A,S,D,E');
    this.interactKeys = [
      this.keys.E,
      this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER),
      this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
    ];
    this.createTouchControls();

    this.add.text(12, 12, 'ASTERIA VILLAGE', {
      fontFamily: 'monospace', fontSize: '10px', color: '#fff7fc',
      stroke: '#69435e', strokeThickness: 3,
    }).setScrollFactor(0).setDepth(10000);
    this.add.text(12, 28, 'Move: WASD / Arrow keys  •  Talk: E', {
      fontFamily: 'monospace', fontSize: '7px', color: '#fff7fc',
      stroke: '#69435e', strokeThickness: 2,
    }).setScrollFactor(0).setDepth(10000);

    this.interactPrompt = this.add.text(320, 205, 'E  TALK', {
      fontFamily: 'monospace', fontSize: '10px', color: '#fff7fc',
      backgroundColor: '#9b6488', padding: { x: 7, y: 4 },
    }).setOrigin(0.5).setScrollFactor(0).setDepth(15000).setVisible(false);
  }

  drawGround() {
    const g = this.add.graphics();
    g.fillStyle(0x8fca83);
    g.fillRect(0, 0, WORLD.width, WORLD.height);
    for (let y = 0; y < WORLD.height; y += WORLD.tile) {
      for (let x = 0; x < WORLD.width; x += WORLD.tile) {
        const seed = (x * 17 + y * 31) % 11;
        if (seed < 3) {
          g.fillStyle(seed === 0 ? 0x78b975 : 0xa6d58e);
          g.fillRect(x + (seed * 3) % 10 + 2, y + (seed * 5) % 10 + 2, 2, 2);
        }
      }
    }
    g.fillStyle(0xd8bd91);
    g.fillRect(0, 470, WORLD.width, 58);
    g.fillRect(482, 0, 60, WORLD.height);
    g.fillStyle(0xe8d2a9);
    g.fillRect(0, 474, WORLD.width, 3);
    g.fillRect(486, 0, 3, WORLD.height);
    g.fillStyle(0xc5a77e);
    for (let x = 8; x < WORLD.width; x += 38) g.fillRect(x, 510, 12, 2);
    g.setDepth(0);
  }

  drawVillage() {
    const g = this.add.graphics();
    g.fillStyle(0x6eaaae);
    g.fillEllipse(790, 205, 170, 112);
    g.fillStyle(0x9bd4d0);
    g.fillEllipse(790, 199, 145, 84);
    g.fillStyle(0xd6f0d9);
    g.fillRect(755, 176, 28, 3);
    g.fillRect(815, 205, 18, 3);
    for (const [x, y] of [[180, 190], [250, 620], [690, 620], [900, 390], [340, 350]]) {
      g.fillStyle(0xffe6f2); g.fillRect(x, y, 4, 4);
      g.fillStyle(0xffd45c); g.fillRect(x + 1, y + 1, 2, 2);
      g.fillStyle(0xffc4df); g.fillRect(x + 7, y + 5, 4, 4);
    }
    g.setDepth(1);
    this.add.text(510, 430, 'WELCOME TO ASTERIA', {
      fontFamily: 'monospace', fontSize: '10px', color: '#fff8e9',
      stroke: '#795b58', strokeThickness: 3,
    }).setOrigin(0.5).setDepth(2);
    this.add.text(790, 125, 'Moonpond', {
      fontFamily: 'monospace', fontSize: '9px', color: '#fff8e9',
      stroke: '#466f70', strokeThickness: 3,
    }).setOrigin(0.5).setDepth(2);
  }

  createObstacles() {
    const tree = this.make.graphics({ x: 0, y: 0, add: false });
    tree.fillStyle(0x79523e); tree.fillRect(13, 22, 8, 17);
    tree.fillStyle(0x477e52); tree.fillRect(5, 12, 24, 18); tree.fillRect(9, 5, 16, 20);
    tree.fillStyle(0x70a968); tree.fillRect(9, 9, 7, 7); tree.fillRect(19, 14, 6, 5);
    tree.fillStyle(0xa1c77b); tree.fillRect(12, 7, 5, 4);
    tree.generateTexture('village-tree', 34, 42); tree.destroy();

    const rock = this.make.graphics({ x: 0, y: 0, add: false });
    rock.fillStyle(0x82939a); rock.fillRect(3, 5, 18, 10);
    rock.fillStyle(0xb8c4c5); rock.fillRect(6, 5, 9, 4);
    rock.generateTexture('village-rock', 24, 18); rock.destroy();

    this.obstacles = this.physics.add.staticGroup();
    const treePositions = [
      [90, 100], [160, 120], [270, 90], [380, 150], [610, 100],
      [700, 80], [900, 100], [940, 290], [870, 350], [760, 390],
      [100, 340], [190, 390], [300, 650], [390, 610], [620, 650],
      [720, 600], [900, 650], [970, 560], [80, 600], [250, 250],
    ];
    for (const [x, y] of treePositions) {
      const object = this.obstacles.create(x, y, 'village-tree');
      object.setOrigin(0.5, 0.9); object.refreshBody();
      object.body.setSize(18, 12); object.body.setOffset(8, 26); object.setDepth(y);
    }
    for (const [x, y] of [[735, 260], [840, 250], [820, 330], [220, 570]]) {
      const object = this.obstacles.create(x, y, 'village-rock');
      object.refreshBody(); object.body.setSize(18, 10); object.body.setOffset(3, 7);
      object.setDepth(y);
    }
  }

  createTouchControls() {
    const makeButton = (label, x, y, dx, dy) => {
      const button = this.add.text(x, y, label, {
        fontFamily: 'monospace', fontSize: '18px', color: '#ffffff',
        backgroundColor: '#9b6488', padding: { x: 10, y: 7 },
      }).setOrigin(0.5).setScrollFactor(0).setDepth(10001).setAlpha(0.78)
        .setInteractive({ useHandCursor: false });
      button.on('pointerdown', () => { this.touchDirection = { x: dx, y: dy }; });
      const release = () => { this.touchDirection = { x: 0, y: 0 }; };
      button.on('pointerup', release); button.on('pointerout', release);
    };
    makeButton('▲', 54, 276, 0, -1);
    makeButton('◀', 24, 310, -1, 0);
    makeButton('▼', 54, 310, 0, 1);
    makeButton('▶', 84, 310, 1, 0);

    this.add.text(574, 310, 'TALK', {
      fontFamily: 'monospace', fontSize: '9px', color: '#fff',
      backgroundColor: '#9b6488', padding: { x: 10, y: 10 },
    }).setOrigin(0.5).setScrollFactor(0).setDepth(10001).setInteractive()
      .on('pointerdown', () => this.tryTalk());
  }

  tryTalk() {
    if (this.dialogue.active || !this.nearbyNPC) return;
    this.dialogue.start({
      speaker: this.nearbyNPC.displayName,
      lines: [
        'Oh! A visitor! Welcome to Asteria Village, little mage.',
        'I am the village chief. Strange things have been happening since one of the Seven Ancient Stars vanished.',
        'The old shrine to the east has begun to glow at night. Would you investigate it for us?',
        'Please be careful, Lumi. The stars may be calling to you.',
      ],
    });
  }

  update(time) {
    const advancePressed = this.interactKeys.some((key) =>
      Phaser.Input.Keyboard.JustDown(key)
    );

    if (this.dialogue.active) {
      this.player.move(0, 0);
      this.dialogue.update(time, advancePressed);
      return;
    }

    const left = this.cursors.left.isDown || this.keys.A.isDown;
    const right = this.cursors.right.isDown || this.keys.D.isDown;
    const up = this.cursors.up.isDown || this.keys.W.isDown;
    const down = this.cursors.down.isDown || this.keys.S.isDown;
    let x = (right ? 1 : 0) - (left ? 1 : 0);
    let y = (down ? 1 : 0) - (up ? 1 : 0);
    if (x === 0 && y === 0) {
      x = this.touchDirection.x;
      y = this.touchDirection.y;
    }
    this.player.move(x, y);

    const distance = Phaser.Math.Distance.Between(
      this.player.x, this.player.y, this.villageChief.x, this.villageChief.y
    );
    this.nearbyNPC = distance <= 76 ? this.villageChief : null;
    this.interactPrompt.setVisible(Boolean(this.nearbyNPC));
    if (this.nearbyNPC) {
      const screen = this.cameras.main.getWorldPoint(320, 190);
      this.interactPrompt.setPosition(320, 190);
      void screen;
    }
    if (advancePressed) this.tryTalk();
  }
}
