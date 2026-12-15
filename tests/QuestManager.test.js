import test from 'node:test';
import assert from 'node:assert/strict';
import { QuestManager } from '../src/systems/QuestManager.js';

function createManager() {
  const manager = new QuestManager();
  manager.addQuest({
    id: 'shrine',
    title: 'Investigate the Old Shrine',
    description: 'Find the old shrine.',
    objective: 'Reach the shrine.',
    targetId: 'old-shrine',
  });
  return manager;
}

test('new quests start inactive and are retrievable', () => {
  const manager = createManager();
  assert.equal(manager.getQuest('shrine').status, 'inactive');
  assert.equal(manager.getActiveQuest(), null);
});

test('a quest can be started and completed exactly once', () => {
  const manager = createManager();
  assert.equal(manager.start('shrine'), true);
  assert.equal(manager.getActiveQuest().id, 'shrine');
  assert.equal(manager.complete('shrine'), true);
  assert.equal(manager.getQuest('shrine').status, 'completed');
  assert.equal(manager.getActiveQuest(), null);
  assert.equal(manager.start('shrine'), false);
  assert.equal(manager.complete('shrine'), false);
});

test('only one quest can be active at a time', () => {
  const manager = createManager();
  manager.addQuest({
    id: 'forest',
    title: 'Explore the Forest',
    description: 'Explore the forest.',
    objective: 'Find the forest path.',
    targetId: 'forest-path',
  });

  assert.equal(manager.start('shrine'), true);
  assert.equal(manager.start('forest'), false);
  assert.equal(manager.getActiveQuest().id, 'shrine');
});

test('unknown quest IDs fail safely', () => {
  const manager = createManager();
  assert.equal(manager.start('missing'), false);
  assert.equal(manager.complete('missing'), false);
  assert.equal(manager.getQuest('missing'), null);
});

test('duplicate quest IDs are rejected', () => {
  const manager = createManager();
  assert.throws(() => manager.addQuest({
    id: 'shrine',
    title: 'Duplicate',
    description: '',
    objective: '',
    targetId: 'duplicate',
  }), /Quest already exists: shrine/);
});
