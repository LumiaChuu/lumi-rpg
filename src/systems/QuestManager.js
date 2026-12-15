export class QuestManager {
  constructor() {
    this.quests = new Map();
    this.activeQuestId = null;
  }

  addQuest({ id, title, description, objective, targetId }) {
    if (this.quests.has(id)) throw new Error(`Quest already exists: ${id}`);
    this.quests.set(id, {
      id, title, description, objective, targetId, status: 'inactive',
    });
  }

  start(id) {
    const quest = this.quests.get(id);
    if (!quest || quest.status !== 'inactive') return false;
    if (this.activeQuestId) return false;
    quest.status = 'active';
    this.activeQuestId = id;
    return true;
  }

  complete(id) {
    const quest = this.quests.get(id);
    if (!quest || quest.status !== 'active') return false;
    quest.status = 'completed';
    if (this.activeQuestId === id) this.activeQuestId = null;
    return true;
  }

  getActiveQuest() {
    return this.activeQuestId ? this.quests.get(this.activeQuestId) ?? null : null;
  }

  getQuest(id) {
    return this.quests.get(id) ?? null;
  }
}
