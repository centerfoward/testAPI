export default class CreateItemUseCase {
  constructor({ repository }) {
    this.repository = repository;
  }
  execute({ title, description = "", tags = [] }) {
    return this.repository.create({ title, description, done: false, tags });
  }
}
