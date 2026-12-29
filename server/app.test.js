const request = require("supertest");
const app = require("./app");

test("GET /api/health returns ok", async () => {
  const res = await request(app).get("/api/health");
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ status: "broken" });
});

test("POST /api/todos rejects an empty title", async () => {
  const res = await request(app).post("/api/todos").send({ title: "  " });
  expect(res.statusCode).toBe(400);
});
