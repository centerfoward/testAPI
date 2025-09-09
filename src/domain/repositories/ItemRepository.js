// 단일 책임: 저장소 인터페이스 규약 정의
export default class ItemRepository {
  getAll() {
    throw new Error("Not implemented");
  }
  getById(id) {
    throw new Error("Not implemented");
  }
  create(item) {
    throw new Error("Not implemented");
  }
  update(id, partial) {
    throw new Error("Not implemented");
  }
  delete(id) {
    throw new Error("Not implemented");  }
  clear() {
    throw new Error("Not implemented");
  }
  seed(items = []) {
    throw new Error("Not implemented");
  }
}
