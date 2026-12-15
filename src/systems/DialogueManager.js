export class DialogueManager {
  constructor(scene) {
    this.scene = scene;
    this.active = false;
    this.lines = [];
    this.lineIndex = 0;
    this.visibleText = '';
    this.charIndex = 0;
    this.typeSpeed = 28;
    this.lastTypeAt = 0;
    this.onComplete = null;

    const panel = scene.add.rectangle(320, 294, 590, 112, 0x241d3b, 0.94)
      .setStrokeStyle(3, 0xf4c6df).setScrollFactor(0).setDepth(20000);
    const namePlate = scene.add.rectangle(82, 239, 132, 24, 0x9b6488, 1)
      .setStrokeStyle(2, 0xf4c6df).setScrollFactor(0).setDepth(20001);
    this.nameText = scene.add.text(82, 239, '', {
      fontFamily: 'monospace', fontSize: '11px', color: '#fff7fc',
    }).setOrigin(0.5).setScrollFactor(0).setDepth(20002);
    this.bodyText = scene.add.text(42, 264, '', {
      fontFamily: 'monospace', fontSize: '12px', color: '#fff7fc',
      lineSpacing: 7, wordWrap: { width: 548 },
    }).setScrollFactor(0).setDepth(20002);
    this.hintText = scene.add.text(590, 335, 'E / ENTER  ▶', {
      fontFamily: 'monospace', fontSize: '8px', color: '#f8c9e2',
    }).setOrigin(1, 0.5).setScrollFactor(0).setDepth(20002);

    this.panel = [panel, namePlate, this.nameText, this.bodyText, this.hintText];
    this.setVisible(false);
    this.touchAdvance = false;
    scene.input.on('pointerdown', () => { if (this.active) this.touchAdvance = true; });
  }

  layout(width, height) {
    this.panel[0].setPosition(width / 2, height - 66).setSize(width - 24, 112);
    this.panel[1].setPosition(82, height - 121);
    this.nameText.setPosition(82, height - 121);
    this.bodyText.setPosition(24, height - 96);
    this.bodyText.setWordWrapWidth(Math.max(180, width - 48));
    this.hintText.setPosition(width - 20, height - 22);
  }

  start({ speaker, lines, onComplete = null }) {
    if (!Array.isArray(lines) || lines.length === 0 || this.active) return;
    this.active = true;
    this.speaker = speaker;
    this.lines = lines;
    this.lineIndex = 0;
    this.onComplete = onComplete;
    this.setVisible(true);
    this.showLine();
  }

  showLine() {
    this.visibleText = '';
    this.charIndex = 0;
    this.lastTypeAt = 0;
    this.nameText.setText(this.speaker);
    this.bodyText.setText('');
    this.hintText.setText('E / ENTER  ▶');
  }

  update(time, advancePressed) {
    advancePressed = advancePressed || this.touchAdvance;
    this.touchAdvance = false;
    if (!this.active) return;
    const line = this.lines[this.lineIndex];
    if (this.charIndex < line.length) {
      if (time - this.lastTypeAt >= this.typeSpeed) {
        this.charIndex = Math.min(line.length, this.charIndex + 2);
        this.visibleText = line.slice(0, this.charIndex);
        this.bodyText.setText(this.visibleText);
        this.lastTypeAt = time;
      }
      if (advancePressed) {
        this.charIndex = line.length;
        this.bodyText.setText(line);
      }
      return;
    }

    if (advancePressed) {
      this.lineIndex += 1;
      if (this.lineIndex >= this.lines.length) this.close();
      else this.showLine();
    }
  }

  close() {
    if (!this.active) return;
    this.active = false;
    this.setVisible(false);
    const callback = this.onComplete;
    this.onComplete = null;
    callback?.();
  }

  setVisible(visible) {
    for (const object of this.panel) object.setVisible(visible);
  }
}
