import Phaser from 'phaser';
import { Lumi } from '../entities/Lumi.js';
import { Piko } from '../entities/Piko.js';
import { NPC } from '../entities/NPC.js';
import { Slime } from '../entities/Slime.js';
import { StarBolt } from '../entities/StarBolt.js';
import { DialogueManager } from '../systems/DialogueManager.js';
import { QuestManager } from '../systems/QuestManager.js';

const WORLD = { width: 1024, height: 768, tile: 16 };
const SHRINE_QUEST_ID = 'investigate-old-shrine';

export class VillageScene extends Phaser.Scene {
  constructor() {
    super('VillageScene');
    this.touchDirection = { x: 0, y: 0 };
    this.playerHp = 5;
    this.playerMaxHp = 5;
    this.mana = 5;
    this.maxMana = 5;
    this.lastCastAt = 0;
    this.lastDamageAt = 0;
    this.manaRegenElapsed = 0;
    this.combatUnlocked = false;
  }

  preload() {
    this.load.spritesheet('lumi-sheet', '/assets/characters/Lumi.png', { frameWidth: 32, frameHeight: 32 });
    this.load.spritesheet('piko-sheet', '/assets/characters/Piko.png', { frameWidth: 32, frameHeight: 32 });
  }

  create() {
    this.physics.world.setBounds(0, 0, WORLD.width, WORLD.height);
    this.cameras.main.setBounds(0, 0, WORLD.width, WORLD.height);
    this.drawGround();
    this.drawVillage();
    this.createObstacles();
    this.createShrine();

    this.player = new Lumi(this, 510, 560);
    this.piko = new Piko(this, this.player);
    this.physics.add.collider(this.player, this.obstacles);
    this.villageChief = new NPC(this, 510, 350);
    this.physics.add.collider(this.player, this.villageChief);

    this.dialogue = new DialogueManager(this);
    this.questManager = new QuestManager();
    this.questManager.addQuest({
      id: SHRINE_QUEST_ID,
      title: 'Investigate the Old Shrine',
      description: 'A mysterious light has appeared at the ancient shrine.',
      objective: 'Find and examine the shrine east of the village.',
      targetId: 'old-shrine',
    });
    this.nearbyTarget = null;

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
    this.createHUD();
    this.createCombat();
    this.scale.on('resize', (gameSize) => this.layoutUI(gameSize.width, gameSize.height));
    this.layoutUI(this.scale.width, this.scale.height);
  }

  drawGround() {
    const g = this.add.graphics();
    g.fillStyle(0x8fca83); g.fillRect(0, 0, WORLD.width, WORLD.height);
    for (let y = 0; y < WORLD.height; y += WORLD.tile) {
      for (let x = 0; x < WORLD.width; x += WORLD.tile) {
        const seed = (x * 17 + y * 31) % 11;
        if (seed < 3) {
          g.fillStyle(seed === 0 ? 0x78b975 : 0xa6d58e);
          g.fillRect(x + (seed * 3) % 10 + 2, y + (seed * 5) % 10 + 2, 2, 2);
        }
      }
    }
    g.fillStyle(0xd8bd91); g.fillRect(0, 470, WORLD.width, 58); g.fillRect(482, 0, 60, WORLD.height);
    g.fillStyle(0xe8d2a9); g.fillRect(0, 474, WORLD.width, 3); g.fillRect(486, 0, 3, WORLD.height);
    g.fillStyle(0xc5a77e);
    for (let x = 8; x < WORLD.width; x += 38) g.fillRect(x, 510, 12, 2);
    g.setDepth(0);
  }

  drawVillage() {
    const g = this.add.graphics();
    g.fillStyle(0x6eaaae); g.fillEllipse(790, 205, 170, 112);
    g.fillStyle(0x9bd4d0); g.fillEllipse(790, 199, 145, 84);
    g.fillStyle(0xd6f0d9); g.fillRect(755, 176, 28, 3); g.fillRect(815, 205, 18, 3);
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

  createShrine() {
    const g = this.add.graphics();
    // Small ancient stone altar with a glowing star crystal.
    g.fillStyle(0x756b83); g.fillRect(838, 492, 52, 10);
    g.fillStyle(0xa9a0b5); g.fillRect(844, 482, 40, 10);
    g.fillStyle(0x514968); g.fillRect(849, 472, 30, 10);
    g.fillStyle(0xf7d66f); g.fillPoints([
      { x: 864, y: 454 }, { x: 870, y: 463 }, { x: 864, y: 472 },
      { x: 858, y: 463 },
    ], true);
    g.lineStyle(2, 0xf8e8a1, 0.9);
    g.strokeCircle(864, 463, 19);
    g.setDepth(490);
    this.add.text(864, 514, 'OLD SHRINE', {
      fontFamily: 'monospace', fontSize: '9px', color: '#fff8e9',
      stroke: '#514968', strokeThickness: 3,
    }).setOrigin(0.5).setDepth(515);
    this.shrineTarget = { x: 864, y: 478, id: 'old-shrine', displayName: 'Ancient Shrine' };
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

  createHUD() {
    this.add.text(12, 12, 'ASTERIA VILLAGE', {
      fontFamily: 'monospace', fontSize: '10px', color: '#fff7fc',
      stroke: '#69435e', strokeThickness: 3,
    }).setScrollFactor(0).setDepth(10000);
    this.add.text(12, 28, 'Move: WASD / Arrows  •  Interact: E', {
      fontFamily: 'monospace', fontSize: '7px', color: '#fff7fc',
      stroke: '#69435e', strokeThickness: 2,
    }).setScrollFactor(0).setDepth(10000);

    this.questPanel = this.add.rectangle(492, 48, 280, 66, 0x241d3b, 0.88)
      .setOrigin(0.5).setStrokeStyle(2, 0xf4c6df).setScrollFactor(0).setDepth(10000);
    this.questTitle = this.add.text(360, 24, 'MAIN QUEST  •  NOT STARTED', {
      fontFamily: 'monospace', fontSize: '8px', color: '#f8d98a',
    }).setScrollFactor(0).setDepth(10001);
    this.questObjective = this.add.text(360, 39, 'Meet the Village Chief.', {
      fontFamily: 'monospace', fontSize: '8px', color: '#fff7fc',
      wordWrap: { width: 250 },
    }).setScrollFactor(0).setDepth(10001);

    this.combatStatus = this.add.text(12, 48, '', {
      fontFamily: 'monospace', fontSize: '8px', color: '#fff7fc',
      stroke: '#493a67', strokeThickness: 3,
    }).setScrollFactor(0).setDepth(10001);
    this.interactPrompt = this.add.text(320, 205, 'E  TALK', {
      fontFamily: 'monospace', fontSize: '10px', color: '#fff7fc',
      backgroundColor: '#9b6488', padding: { x: 7, y: 4 },
    }).setOrigin(0.5).setScrollFactor(0).setDepth(15000).setVisible(false);
    this.refreshQuestHUD();
    this.refreshCombatHUD();
  }

  refreshCombatHUD() {
    const hearts = '♥'.repeat(this.playerHp) + '♡'.repeat(this.playerMaxHp - this.playerHp);
    const mana = '✦'.repeat(this.mana) + '·'.repeat(this.maxMana - this.mana);
    this.combatStatus.setText(this.combatUnlocked
      ? `HP ${hearts}   MP ${mana}   J: STAR BOLT`
      : `HP ${hearts}   MP ${mana}`);
  }

  createCombat() {
    this.projectiles = this.physics.add.group({ runChildUpdate: true });
    this.enemies = this.physics.add.group();
    this.physics.add.overlap(this.projectiles, this.enemies, (bolt, enemy) => {
      if (!bolt.active || !enemy.active) return;
      bolt.destroy();
      enemy.takeHit(1);
    });
    this.physics.add.overlap(this.player, this.enemies, () => this.damagePlayer());
    this.attackKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.J);
  }

  unlockCombat() {
    if (this.combatUnlocked) return;
    this.combatUnlocked = true;
    const slime = new Slime(this, 760, 550);
    this.enemies.add(slime);
    this.add.text(760, 518, 'TRAINING SLIME', {
      fontFamily: 'monospace', fontSize: '8px', color: '#fff7fc',
      stroke: '#493a67', strokeThickness: 3,
    }).setOrigin(0.5).setDepth(600);
    this.refreshCombatHUD();
  }

  castStarBolt() {
    if (!this.combatUnlocked || this.dialogue.active || this.mana < 1) return;
    const now = this.time.now;
    if (now - this.lastCastAt < 450) return;
    this.lastCastAt = now;
    this.mana -= 1;
    this.player.cast();
    const directions = {
      down: { x: 0, y: 1 }, up: { x: 0, y: -1 },
      left: { x: -1, y: 0 }, right: { x: 1, y: 0 },
    };
    const direction = directions[this.player.facing];
    const bolt = new StarBolt(this, this.player.x + direction.x * 18,
      this.player.y + direction.y * 18, direction);
    this.projectiles.add(bolt);
    this.refreshCombatHUD();
  }

  damagePlayer() {
    if (this.time.now - this.lastDamageAt < 900 || this.playerHp <= 0) return;
    this.lastDamageAt = this.time.now;
    this.playerHp = Math.max(0, this.playerHp - 1);
    this.player.setTint(0xff7777);
    this.time.delayedCall(180, () => this.player?.clearTint());
    this.refreshCombatHUD();
    if (this.playerHp === 0) {
      this.playerHp = this.playerMaxHp;
      this.player.setPosition(510, 560);
      this.player.setVelocity(0, 0);
      this.refreshCombatHUD();
      this.dialogue.start({ speaker: 'Piko', lines: [
        'Piii! Lumi, hati-hati! Aku bantu pulihkan sedikit energi bintangmu!'
      ] });
    }
  }

  refreshQuestHUD() {
    const quest = this.questManager.getActiveQuest();
    const completed = this.questManager.getQuest(SHRINE_QUEST_ID)?.status === 'completed';
    if (quest) {
      this.questTitle.setText(`MAIN QUEST  •  ${quest.title.toUpperCase()}`);
      this.questObjective.setText(`◇ ${quest.objective}`);
    } else if (completed) {
      this.questTitle.setText('MAIN QUEST  •  COMPLETED');
      this.questObjective.setText('★ The shrine has answered your call.');
    } else {
      this.questTitle.setText('MAIN QUEST  •  NOT STARTED');
      this.questObjective.setText('Meet the Village Chief.');
    }
  }

  createTouchControls() {
    const makeButton = (label, x, y, dx, dy) => {
      const button = this.add.text(x, y, label, {
        fontFamily: 'monospace', fontSize: '18px', color: '#ffffff',
        backgroundColor: '#514078', padding: { x: 10, y: 7 },
      }).setOrigin(0.5).setScrollFactor(0).setDepth(10001).setAlpha(0.88)
        .setInteractive({ useHandCursor: false });
      button.on('pointerdown', () => { this.touchDirection = { x: dx, y: dy }; });
      const release = () => { this.touchDirection = { x: 0, y: 0 }; };
      button.on('pointerup', release);
      button.on('pointerout', release);
      return button;
    };
    this.touchButtons = {
      up: makeButton('▲', 54, 276, 0, -1),
      left: makeButton('◀', 24, 310, -1, 0),
      down: makeButton('▼', 54, 310, 0, 1),
      right: makeButton('▶', 84, 310, 1, 0),
    };
    this.magicButton = this.add.text(574, 260, '✦ MAGIC', {
      fontFamily: 'monospace', fontSize: '10px', color: '#fff',
      backgroundColor: '#6d65a8', padding: { x: 10, y: 10 },
    }).setOrigin(0.5).setScrollFactor(0).setDepth(10001).setInteractive()
      .on('pointerdown', () => this.castStarBolt());
    this.talkButton = this.add.text(574, 310, 'TALK', {
      fontFamily: 'monospace', fontSize: '10px', color: '#fff',
      backgroundColor: '#9b6488', padding: { x: 13, y: 10 },
    }).setOrigin(0.5).setScrollFactor(0).setDepth(10001).setInteractive()
      .on('pointerdown', () => this.tryInteract());
  }

  layoutUI(width, height) {
    this.questPanel?.setPosition(width - 150, 48);
    this.questTitle?.setPosition(width - 278, 24);
    this.questObjective?.setPosition(width - 278, 39);
    this.combatStatus?.setPosition(12, 54);
    this.interactPrompt?.setPosition(width / 2, height * 0.68);
    this.touchButtons?.up?.setPosition(56, height - 112);
    this.touchButtons?.left?.setPosition(24, height - 76);
    this.touchButtons?.down?.setPosition(56, height - 76);
    this.touchButtons?.right?.setPosition(88, height - 76);
    this.magicButton?.setPosition(width - 66, height - 112);
    this.talkButton?.setPosition(width - 66, height - 62);
    this.dialogue?.layout(width, height);
  }

  startChiefDialogue() {
    this.dialogue.start({
      speaker: this.villageChief.displayName,
      lines: [
        'Oh! A visitor! Welcome to Asteria Village, little mage.',
        'I am the village chief. Strange things have been happening since one of the Seven Ancient Stars vanished.',
        'The old shrine to the east has begun to glow at night. Would you investigate it for us?',
        'Please be careful, Lumi. The stars may be calling to you.',
      ],
      onComplete: () => {
        this.questManager.start(SHRINE_QUEST_ID);
        this.refreshQuestHUD();
        this.dialogue.start({
          speaker: 'Piko',
          lines: [
            'Piii! Lumi, did you hear that? The shrine is glowing!',
            'I can feel a star sparkle coming from the east. Let’s go, let’s go! ✨',
          ],
        });
      },
    });
  }

  tryInteract() {
    if (this.dialogue.active || !this.nearbyTarget) return;
    if (this.nearbyTarget.type === 'chief') {
      this.startChiefDialogue();
      return;
    }
    if (this.nearbyTarget.type === 'shrine') {
      this.dialogue.start({
        speaker: 'Ancient Shrine',
        lines: [
          'The star crystal trembles as Lumi approaches.',
          'A warm light surrounds the pendant around her neck. A faint voice echoes: "The lost star remembers you."',
          'The shrine falls silent, but a new constellation appears in the sky.',
        ],
        onComplete: () => {
          this.questManager.complete(SHRINE_QUEST_ID);
          this.refreshQuestHUD();
          this.dialogue.start({
            speaker: 'Piko',
            lines: [
              'Piii?! Your pendant answered the shrine, Lumi!',
              'I think the missing star knows who you are. This adventure is getting exciting! ⭐',
              'Wait... a little monster appeared nearby! Try your Star Wand. Press J to cast Star Bolt!'
            ],
            onComplete: () => this.unlockCombat(),
          });
        },
      });
    }
  }

  update(time, delta) {
    this.piko.update(time, delta);
    if (this.combatUnlocked && this.playerHp > 0) {
      if (this.mana < this.maxMana) {
        this.manaRegenElapsed += delta;
        if (this.manaRegenElapsed >= 2200) {
          this.mana += 1;
          this.manaRegenElapsed = 0;
          this.refreshCombatHUD();
        }
      } else {
        this.manaRegenElapsed = 0;
      }
    }
    const advancePressed = this.interactKeys.some((key) => Phaser.Input.Keyboard.JustDown(key));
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
    if (Phaser.Input.Keyboard.JustDown(this.attackKey)) this.castStarBolt();

    const chiefDistance = Phaser.Math.Distance.Between(
      this.player.x, this.player.y, this.villageChief.x, this.villageChief.y
    );
    const shrineDistance = Phaser.Math.Distance.Between(
      this.player.x, this.player.y, this.shrineTarget.x, this.shrineTarget.y
    );
    const activeQuest = this.questManager.getActiveQuest();
    if (chiefDistance <= 76 && !activeQuest && this.questManager.getQuest(SHRINE_QUEST_ID).status === 'inactive') {
      this.nearbyTarget = { type: 'chief', x: this.villageChief.x, y: this.villageChief.y };
      this.interactPrompt.setText('E  TALK');
    } else if (activeQuest?.targetId === 'old-shrine' && shrineDistance <= 76) {
      this.nearbyTarget = { type: 'shrine', x: this.shrineTarget.x, y: this.shrineTarget.y };
      this.interactPrompt.setText('E  INVESTIGATE');
    } else {
      this.nearbyTarget = null;
    }
    this.interactPrompt.setVisible(Boolean(this.nearbyTarget));
    if (advancePressed) this.tryInteract();
  }
}
