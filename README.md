# 🌸 Lumi RPG

A 2D top-down pixel-art fantasy RPG starring **Lumi**, a cheerful pink-haired mage on a journey through the mysterious world of Asteria.

> *The Little Star Who Never Stops Shining* ⭐

## ✨ Project status

**Playable prototype — Phase 2 in progress.** Explore the first Asteria village, meet its village chief, and read the opening story dialogue. Movement supports keyboard and touch controls; dialogue uses a typewriter effect and can be advanced or fast-forwarded.

## 🎮 Current prototype

- [x] Top-down exploration and four-direction movement
- [x] Procedural village scenery, camera follow, and environment collisions
- [x] Keyboard and on-screen touch movement
- [x] Village Chief NPC with proximity-based interaction
- [x] Reusable dialogue manager with typewriter text, fast-forward, and multiple lines
- [ ] Quest tracking and objective HUD
- [ ] Final 32×32 pixel-art character sprites and walk-cycle animations
- [ ] Combat, skills, inventory, and save/load

## 🌟 Game vision

Explore a charming fantasy world, meet memorable characters, discover ancient secrets, and help Lumi uncover the truth behind the Seven Ancient Stars.

### Main character: Lumi

- **Class:** Astral Mage
- **Personality:** Genki — cheerful, energetic, expressive, and a little clingy.
- **Appearance:** Pastel-pink short twin-tails, golden eyes, star hair clip.
- **Outfit:** Magical Academy dress with a large ribbon and short cape.
- **Weapon:** Star Wand
- **Companion:** Piko, a tiny star spirit.

## 🧰 Tech stack

- [Phaser 3](https://phaser.io/) — 2D game framework
- [Vite](https://vite.dev/) — development server and build tool
- JavaScript (ES modules)
- HTML5 Canvas / WebGL

## 🚀 Getting started

### Requirements

- Node.js 20.19+ or 22.12+
- npm

### Install and run

```bash
git clone https://github.com/LumiaChuu/lumi-rpg.git
cd lumi-rpg
npm install
npm run dev
```

Open the local URL printed by Vite.

### Production build

```bash
npm run build
npm run preview
```

## 📁 Project structure

```text
lumi-rpg/
├── docs/
├── public/assets/
└── src/
    ├── entities/
    │   ├── Lumi.js
    │   └── NPC.js
    ├── scenes/
    │   └── VillageScene.js
    ├── systems/
    │   └── DialogueManager.js
    ├── ui/
    └── main.js
```

## 📖 Documentation

See [docs/GAME_DESIGN.md](docs/GAME_DESIGN.md), [docs/CHARACTER_LUMI.md](docs/CHARACTER_LUMI.md), and [docs/ROADMAP.md](docs/ROADMAP.md).

## 📄 License

This project is currently marked as **All Rights Reserved**. No permission to redistribute, modify, or use the project's assets or source is granted by default. See [LICENSE](LICENSE).

---

Made with 💗 for Lumi and her next adventure.
