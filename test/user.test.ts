import { test } from "node:test";
import assert from "node:assert/strict";
import { isUser, isRole, parseUsers } from "../src/user.js";

test("isRole accepts known roles only", () => {
  assert.equal(isRole("admin"), true);
  assert.equal(isRole("owner"), false);
  assert.equal(isRole(42), false);
});

test("isUser accepts a valid user with and without email", () => {
  assert.equal(isUser({ id: 1, name: "Ana", role: "viewer" }), true);
  assert.equal(isUser({ id: 2, name: "Ben", email: "b@x.io", role: "admin" }), true);
});

test("isUser rejects malformed records", () => {
  assert.equal(isUser(null), false);
  assert.equal(isUser({ id: 1.5, name: "Ana", role: "viewer" }), false);
  assert.equal(isUser({ id: 1, name: "   ", role: "viewer" }), false);
  assert.equal(isUser({ id: 1, name: "Ana", email: 7, role: "viewer" }), false);
  assert.equal(isUser({ id: 1, name: "Ana", role: "owner" }), false);
});

test("parseUsers returns users for a valid array", () => {
  const result = parseUsers('[{"id":1,"name":"Ana","role":"editor"}]');
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.users[0]?.name, "Ana");
});

test("parseUsers reports bad JSON", () => {
  const result = parseUsers("{not json");
  assert.equal(result.ok, false);
  if (!result.ok) assert.match(result.error, /Invalid JSON/);
});

test("parseUsers reports the indexes of invalid users", () => {
  const result = parseUsers('[{"id":1,"name":"Ana","role":"viewer"},{"id":"x"}]');
  assert.deepEqual(result, { ok: false, error: "Invalid user at index: 1" });
});
