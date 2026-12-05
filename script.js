const appName = "Spendly";
const budget = 50;

const expenses = [
  { title: "Coffee", amount: 4.5, category: "food" },
  { title: "Lunch", amount: 12.25, category: "food" },
  { title: "Train ticket", amount: 18.4, category: "transport" },
  { title: "Groceries", amount: 61.4, category: "food" },
  { title: "Movie night", amount: 14, category: "fun" },
];

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

const totalOf = (items) => items.reduce((sum, item) => sum + item.amount, 0);

function describeSpending(total, limit = 50) {
  const remaining = limit - total;

  if (total > limit) {
    return {
      text: `Over budget by ${formatMoney(Math.abs(remaining))}`,
      isOver: true,
    };
  }

  return { text: `${formatMoney(remaining)} left this week`, isOver: false };
}

console.log(describeSpending(totalOf(expenses), budget));
