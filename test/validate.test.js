import { test } from "node:test";
import assert from "node:assert/strict";
import { isValidAmount, isValidTitle } from "../src/validate.js";

test("accepts normal amounts", () => {
  for (const text of ["12", "12.5", "12.50", " 7 "]) {
    assert.equal(isValidAmount(text), true, text);
  }
});

test("rejects bad amounts", () => {
  for (const text of ["", "abc", "-3", "1e3", "12.505", "1,5"]) {
    assert.equal(isValidAmount(text), false, text);
  }
});

test("a title needs real characters", () => {
  assert.equal(isValidTitle("Coffee"), true);
  assert.equal(isValidTitle("   "), false);
});
