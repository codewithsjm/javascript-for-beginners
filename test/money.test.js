import { test } from "node:test";
import assert from "node:assert/strict";
import { formatMoney } from "../src/money.js";

test("formats US dollars by default", () => {
  assert.equal(formatMoney(4.5), "$4.50");
});

test("adds thousands separators", () => {
  assert.equal(formatMoney(1234.5), "$1,234.50");
});

test("formats British pounds", () => {
  assert.equal(formatMoney(4.5, "GBP"), "£4.50");
});
