const appName = "Spendly";
const budget = 50;

const expenses = [
  { title: "Coffee", amount: 4.5, category: "food" },
  { title: "Lunch", amount: 12.25, category: "food" },
  { title: "Train ticket", amount: 18.4, category: "transport" },
  { title: "Groceries", amount: 61.4, category: "food" },
  { title: "Movie night", amount: 14, category: "fun" },
];

// A classic for loop
let total = 0;
for (let i = 0; i < expenses.length; i++) {
  total += expenses[i].amount;
}
console.log(total);

// A friendlier loop
for (const expense of expenses) {
  console.log(`${expense.title}: $${expense.amount.toFixed(2)}`);
}
