import { NotFoundError, AppError } from "../../../app/errorHandling.js";
import {
  createItemSchema,
  updateItemSchema,
} from "../validators/itemValidator.js";

export default class ItemController {
  constructor({
    listItemsUC,
    getItemUC,
    createItemUC,
    updateItemUC,
    deleteItemUC,
    seedItemsUC,
  }) {
    this.listItemsUC = listItemsUC;
    this.getItemUC = getItemUC;
    this.createItemUC = createItemUC;
    this.updateItemUC = updateItemUC;
    this.deleteItemUC = deleteItemUC;
    this.seedItemsUC = seedItemsUC;
  }

  list = (req, res) => {
    const { tag, done } = req.query;
    const parsedDone = done === undefined ? undefined : done === "true";
    const items = this.listItemsUC.execute({ tag, done: parsedDone });
    res.json({ ok: true, data: items });
  };

  get = (req, res) => {
    const item = this.getItemUC.execute(req.params.id);
    if (!item) throw new NotFoundError("해당 아이템이 존재하지 않습니다.");
    res.json({ ok: true, data: item });
  };

  create = (req, res) => {
    const { error, value } = createItemSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) throw new AppError(`요청 검증 실패: ${error.message}`, 400);
    const created = this.createItemUC.execute(value);
    res.status(201).json({ ok: true, data: created });
  };

  update = (req, res) => {
    const { error, value } = updateItemSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) throw new AppError(`요청 검증 실패: ${error.message}`, 400);
    const updated = this.updateItemUC.execute(req.params.id, value);
    if (!updated)
      throw new NotFoundError("수정 대상 아이템이 존재하지 않습니다.");
    res.json({ ok: true, data: updated });
  };

  delete = (req, res) => {
    const ok = this.deleteItemUC.execute(req.params.id);
    if (!ok) throw new NotFoundError("삭제 대상 아이템이 존재하지 않습니다.");
    res.status(204).send();
  };

  seed = (req, res) => {
    // 테스트/데모 편의를 위한 더미 데이터 리셋
    const seeded = this.seedItemsUC.execute(req.body?.items || []);
    res.json({ ok: true, data: seeded });
  };
}
