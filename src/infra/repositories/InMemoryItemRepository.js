import ItemRepository from "../../domain/repositories/ItemRepository.js";
import Item from "../../domain/entities/Item.js";

export default class InMemoryItemRepository extends ItemRepository {
  constructor(initial = []) {
    super();
    this.items = [...initial];
    this._nextId =
      this.items.reduce((max, it) => Math.max(max, it.id || 0), 0) + 1;
  }

  _ensureId() {
    return this._nextId++;
  }

  getAll() {
    return [...this.items];
  }

  getById(id) {
    return this.items.find((it) => it.id === Number(id)) || null;
  }

  create(payload) {
    const item = new Item({ id: this._ensureId(), ...payload });
    this.items.push(item);
    return item;
  }

  update(id, partial) {
    const idx = this.items.findIndex((it) => it.id === Number(id));
    if (idx === -1) return null;
    const merged = { ...this.items[idx], ...partial, id: Number(id) };
    this.items[idx] = merged;
    return merged;
  }

  delete(id) {
    const idx = this.items.findIndex((it) => it.id === Number(id));
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  }

  clear() {
    this.items = [];
  }

  seed(items = []) {
    this.items = items.map(
      (raw, i) => new Item({ id: raw.id ?? i + 1, ...raw })
    );
    this._nextId =
      this.items.reduce((max, it) => Math.max(max, it.id || 0), 0) + 1;
    return this.getAll();
  }
}
