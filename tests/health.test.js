import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

test("GET /health returns service status", async () => {
  process.env.DATABASE_URL ||= "file:./test.db";
  process.env.ADMIN_API_KEY ||= "test-key";

  const { default: app } = await import("../src/app.js");
  const response = await request(app).get("/health").expect(200);

  assert.equal(response.body.status, "ok");
  assert.equal(response.body.service, "local-url-shortener-api");
});
