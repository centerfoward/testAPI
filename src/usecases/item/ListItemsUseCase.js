export default class ListItemsUseCase {
  constructor({ repository }) {
    this.repository = repository;
  }
  execute({ tag, done } = {}) {
    let items = this.repository.getAll();
    if (typeof done === "boolean")
      items = items.filter((it) => it.done === done);
    if (tag) items = items.filter((it) => it.tags?.includes(tag));
    return items;
  }
}
