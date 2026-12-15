# 🌸 Lumi RPG

A 2D top-down pixel-art fantasy RPG starring **Lumi**, a cheerful pink-haired mage on a journey through the mysterious world of Asteria.

> *The Little Star Who Never Stops Shining* ⭐

## ✨ Project status

**Playable prototype — Phase 1 in progress.** The first Asteria village scene is now implemented with procedural pixel-style scenery, a controllable Lumi placeholder, camera follow, environmental collisions, and keyboard/touch movement. Final character sprites, walk-cycle animation, combat, NPCs, and story content are still planned work.

## 🎮 Vision

Explore a charming fantasy world, meet memorable characters, discover ancient secrets, and help Lumi uncover the truth behind the Seven Ancient Stars.

### Main character: Lumi

- **Class:** Astral Mage
- **Personality:** Genki — cheerful, energetic, expressive, and a little clingy.
- **Appearance:** Pastel-pink short twin-tails, golden eyes, star hair clip.
- **Outfit:** Magical Academy dress with a large ribbon and short cape.
- **Weapon:** Star Wand
- **Companion:** Piko, a tiny star spirit.

### Planned features

- [x] Top-down 2D exploration and four-direction movement prototype
- [x] First village map, camera follow, and basic environment collisions
- [x] Keyboard and on-screen touch movement controls
- [ ] Final 32×32 pixel-art character sprites and walk-cycle animations
- Real-time magic combat
- Skills: Star Bolt, Meteor Shower, Starlight Barrier, Astral Nova
- NPC dialogue, quests, and story progression
- Inventory, equipment, and character progression
- Dungeons, monsters, bosses, and save/load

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
│   ├── CHARACTER_LUMI.md
│   ├── GAME_DESIGN.md
│   └── ROADMAP.md
├── public/
│   └── assets/
│       ├── characters/
│       ├── enemies/
│       ├── effects/
│       ├── maps/
│       └── audio/
├── src/
│   ├── scenes/
│   ├── entities/
│   ├── systems/
│   ├── ui/
│   └── main.js
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## 🗺️ Development roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md) for milestones.

## 📖 Documentation

- [Game design](docs/GAME_DESIGN.md)
- [Lumi character profile](docs/CHARACTER_LUMI.md)
- [Roadmap](docs/ROADMAP.md)

## 🤝 Contributing

Issues and pull requests are welcome. Please keep changes focused, document gameplay-facing behavior, and avoid committing generated build output or private credentials.

## 📄 License

This project is currently marked as **All Rights Reserved**. No permission to redistribute, modify, or use the project's assets or source is granted by default. See [LICENSE](LICENSE).

---

Made with 💗 for Lumi and her next adventure.
