export default class SeedItemsUseCase {
  constructor({ repository }) {
    this.repository = repository;
  }
  execute(items) {
    return this.repository.seed(items);
  }
}
