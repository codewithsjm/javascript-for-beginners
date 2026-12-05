const appName = "Spendly";
const budget = 50;

const expenses = [
  { title: "Coffee", amount: 4.5, category: "food" },
  { title: "Lunch", amount: 12.25, category: "food" },
  { title: "Train ticket", amount: 18.4, category: "transport" },
  { title: "Groceries", amount: 61.4, category: "food" },
  { title: "Movie night", amount: 14, category: "fun" },
];

const titles = expenses.map((expense) => expense.title);
const bigOnes = expenses.filter((expense) => expense.amount > 15);
const train = expenses.find((expense) => expense.category === "transport");

console.log(titles);
console.log(bigOnes);
console.log(train);
