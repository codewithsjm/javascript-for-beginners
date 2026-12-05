import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDate, today } from "../src/dates.js";

test("formats an ISO date for US readers", () => {
  assert.equal(formatDate("2026-11-28"), "Nov 28, 2026");
});

test("today() looks like YYYY-MM-DD", () => {
  assert.match(today(), /^\d{4}-\d{2}-\d{2}$/);
});
