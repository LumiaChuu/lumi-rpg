# 🎮 Lumi RPG — Game Design Document

## High concept

A single-player, top-down 2D pixel-art fantasy RPG about Lumi, an energetic young Astral Mage exploring Asteria and uncovering the mystery of the Seven Ancient Stars.

## Pillars

1. **Cozy exploration:** inviting villages, forests, ruins, and dungeons.
2. **Expressive characters:** readable portraits, charming dialogue, and memorable NPCs.
3. **Accessible action combat:** clear spell effects, responsive controls, and meaningful upgrades.
4. **Mystery-driven adventure:** a central story supported by optional quests and discoveries.

## World: Asteria

The Seven Ancient Stars once maintained the world's magical balance. One disappeared, and strange monsters and unstable magic began spreading. Lumi's star pendant reacts to remnants of this ancient power.

## Core gameplay loop

1. Explore an area and speak with NPCs.
2. Discover a quest, clue, or dungeon entrance.
3. Fight enemies using spells and movement.
4. Collect rewards and materials.
5. Improve Lumi's equipment and abilities.
6. Unlock the next area and story chapter.

## Player character

See [CHARACTER_LUMI.md](./CHARACTER_LUMI.md) for Lumi's visual design, lore, and skills.

## Planned systems

- Four-direction movement and collision.
- Area transitions and interactable objects.
- Dialogue and quest state management.
- Real-time combat, mana, cooldowns, and damage feedback.
- Inventory, equipment, and progression.
- Enemy AI, boss encounters, and loot.
- Save/load support.

## Initial controls (target)

| Action | Keyboard |
|---|---|
| Move | WASD / Arrow keys |
| Interact | E / Space |
| Basic spell | J |
| Skill | K / L |
| Pause | Escape |

Controls are design targets and may change during implementation. Touch controls will be considered for mobile play.

## Technical direction

- Phaser 3 for rendering, scenes, input, and arcade-style physics.
- Vite for local development and production bundling.
- JavaScript ES modules for the initial prototype.
- Keep gameplay logic separated into scenes, entities, systems, and UI modules as the project expands.

## Scope notes

This document describes the intended game, not a claim that all listed systems are implemented. Track implementation status in [ROADMAP.md](./ROADMAP.md).
