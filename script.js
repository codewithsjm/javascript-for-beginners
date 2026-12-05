const appName = "Spendly";
const budget = 50;
let coffee = 4.5;
let lunch = 12.25;
let groceries = 61.4;
let total = coffee + lunch + groceries;
const remaining = budget - total;

let message;
if (total > budget) {
  message = `Over budget by $${Math.abs(remaining).toFixed(2)}`;
} else if (total === budget) {
  message = "Exactly on budget";
} else {
  message = `$${remaining.toFixed(2)} left this week`;
}

console.log(message);

const category = "food";
let categoryLabel;

switch (category) {
  case "food":
    categoryLabel = "Food & drink";
    break;
  case "transport":
    categoryLabel = "Getting around";
    break;
  default:
    categoryLabel = "Other";
}

console.log(categoryLabel);
