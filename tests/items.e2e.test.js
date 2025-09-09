import request from "supertest";
import createApp from "../src/app/app.js";
import { buildContainer } from "../src/container.js";

function makeTestApp() {
  const deps = buildContainer();
  return createApp(deps);
}

describe("Items API (E2E)", () => {
  let app;
  beforeEach(() => {
    app = makeTestApp();
  });

  test("GET /api/v1/status", async () => {
    const res = await request(app).get("/api/v1/status");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  test("GET /api/v1/items - 목록 조회", async () => {
    const res = await request(app).get("/api/v1/items");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test("POST /api/v1/items - 생성", async () => {
    const payload = {
      title: "테스트 생성",
      description: "Jest로 생성",
      tags: ["test"],
    };
    const res = await request(app).post("/api/v1/items").send(payload);
    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe(payload.title);
  });

  test("PATCH /api/v1/items/:id - 수정", async () => {
    const createRes = await request(app)
      .post("/api/v1/items")
      .send({ title: "초기", description: "" });
    const id = createRes.body.data.id;
    const res = await request(app)
      .patch(`/api/v1/items/${id}`)
      .send({ done: true });
    expect(res.status).toBe(200);
    expect(res.body.data.done).toBe(true);
  });

  test("DELETE /api/v1/items/:id - 삭제", async () => {
    const createRes = await request(app)
      .post("/api/v1/items")
      .send({ title: "삭제대상" });
    const id = createRes.body.data.id;
    const res = await request(app).delete(`/api/v1/items/${id}`);
    expect(res.status).toBe(204);
  });
});
