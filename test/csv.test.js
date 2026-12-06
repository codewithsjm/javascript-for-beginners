import { test } from "node:test";
import assert from "node:assert/strict";
import { toCsv } from "../src/csv.js";

const coffee = {
  date: "2026-11-24",
  title: "Coffee",
  category: "food",
  amount: 4.5,
};

test("starts with a header row", () => {
  assert.equal(toCsv([]), "date,title,category,amount");
});

test("writes one line per expense", () => {
  assert.equal(
    toCsv([coffee]),
    "date,title,category,amount\n2026-11-24,Coffee,food,4.5",
  );
});

test("quotes titles that contain a comma", () => {
  const csv = toCsv([{ ...coffee, title: "Coffee, large" }]);
  assert.match(csv, /"Coffee, large"/);
});

test("doubles quotes inside a title", () => {
  const csv = toCsv([{ ...coffee, title: 'The "good" bagel' }]);
  assert.match(csv, /"The ""good"" bagel"/);
});

test("stops a title from running as a spreadsheet formula", () => {
  const csv = toCsv([{ ...coffee, title: "=1+1" }]);
  assert.match(csv, /,'=1\+1,/);
});
