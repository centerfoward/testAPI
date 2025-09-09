import { Router } from "express";

export default function createItemRouter(controller) {
  const r = Router();
  r.get("/", controller.list);
  r.get("/:id", controller.get);
  r.post("/", controller.create);
  r.patch("/:id", controller.update);
  r.delete("/:id", controller.delete);

  // 데모/테스트용 시드 엔드포인트
  r.post("/__seed", controller.seed);
  return r;
}
