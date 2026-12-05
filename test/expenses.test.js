import { test } from "node:test";
import assert from "node:assert/strict";
import { ExpenseStore, describeSpending } from "../src/expenses.js";

function sampleItems() {
  return [
    {
      id: "1",
      title: "Coffee",
      amount: 4.5,
      category: "food",
      date: "2026-11-24",
    },
    {
      id: "2",
      title: "Lunch",
      amount: 12.25,
      category: "food",
      date: "2026-11-25",
    },
    {
      id: "3",
      title: "Train",
      amount: 18.4,
      category: "transport",
      date: "2026-11-26",
    },
  ];
}

test("total adds up every expense", () => {
  const store = new ExpenseStore(sampleItems());
  assert.equal(store.total.toFixed(2), "35.15");
});

test("add puts a new expense in the list", () => {
  const store = new ExpenseStore(sampleItems());
  store.add({
    id: "4",
    title: "Snack",
    amount: 3,
    category: "food",
    date: "2026-11-27",
  });
  assert.equal(store.items.length, 4);
});

test("remove deletes by id", () => {
  const store = new ExpenseStore(sampleItems());
  store.remove("2");
  assert.deepEqual(
    store.items.map((item) => item.id),
    ["1", "3"],
  );
});

test("items returns a copy, so outside code cannot break the store", () => {
  const store = new ExpenseStore(sampleItems());
  store.items.pop();
  assert.equal(store.items.length, 3);
});

test("totalsByCategory groups with a Map", () => {
  const totals = new ExpenseStore(sampleItems()).totalsByCategory();
  assert.equal(totals.get("food"), 16.75);
  assert.equal(totals.get("transport"), 18.4);
});

test("categories lists each category once", () => {
  const categories = new ExpenseStore(sampleItems()).categories();
  assert.deepEqual([...categories], ["food", "transport"]);
});

test("describeSpending warns when over budget", () => {
  const result = describeSpending(78.15, 50);
  assert.equal(result.isOver, true);
  assert.equal(result.text, "Over budget by $28.15");
});

test("describeSpending shows what is left", () => {
  const result = describeSpending(35.15, 50);
  assert.equal(result.isOver, false);
  assert.equal(result.text, "$14.85 left this week");
});
