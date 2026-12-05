import { formatMoney } from "./money.js";

export const totalOf = (items) =>
  items.reduce((sum, item) => sum + item.amount, 0);

export function describeSpending(total, limit = 50) {
  const remaining = limit - total;

  if (total > limit) {
    return {
      text: `Over budget by ${formatMoney(Math.abs(remaining))}`,
      isOver: true,
    };
  }

  return { text: `${formatMoney(remaining)} left this week`, isOver: false };
}

export function categoryTotals(items) {
  return items.reduce((totals, item) => {
    totals[item.category] = (totals[item.category] ?? 0) + item.amount;
    return totals;
  }, {});
}

export function addExpense(items, newExpense) {
  return [...items, newExpense];
}

export function removeExpense(items, id) {
  return items.filter((item) => item.id !== id);
}
