export default class Item {
  constructor({ id, title, description = "", done = false, tags = [] }) {
    this.id = id; // 고유 식별자 (number)
    this.title = title; // 필수 제목 (string)
    this.description = description; // 설명 (string)
    this.done = done; // 완료 여부 (boolean)
    this.tags = tags; // 태그 목록 (string[])
  }
}
