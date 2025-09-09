export default class GetItemUseCase {
  constructor({ repository }) {
    this.repository = repository;
  }
  execute(id) {
    return this.repository.getById(id);
  }
}
