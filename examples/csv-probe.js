// Review check: what does the CSV look like for a title that starts with "="?
import { toCsv } from "../src/csv.js";

const sneaky = {
  date: "2026-11-24",
  title: '=HYPERLINK("http://example.com","Click me")',
  category: "food",
  amount: 4.5,
};

console.log(toCsv([sneaky]));
