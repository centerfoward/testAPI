export default class UpdateItemUseCase {
  constructor({ repository }) {
    this.repository = repository;
  }
  execute(id, { title, description, done, tags }) {
    const patch = {};
    if (title !== undefined) patch.title = title;
    if (description !== undefined) patch.description = description;
    if (done !== undefined) patch.done = done;
    if (tags !== undefined) patch.tags = tags;
    return this.repository.update(id, patch);
  }
}
