import { formatMoney } from "./money.js";

export class ExpenseStore {
  #items; // private: only code inside the class can touch it

  constructor(items = []) {
    this.#items = [...items];
  }

  get items() {
    return [...this.#items];
  }

  get total() {
    return this.#items.reduce((sum, item) => sum + item.amount, 0);
  }

  add(expense) {
    this.#items.push(expense);
  }

  remove(id) {
    this.#items = this.#items.filter((item) => item.id !== id);
  }

  // A Map remembers the order you add keys and works with any key type.
  totalsByCategory() {
    const totals = new Map();

    for (const { category, amount } of this.#items) {
      totals.set(category, (totals.get(category) ?? 0) + amount);
    }

    return totals;
  }

  // A Set keeps every value only once.
  categories() {
    return new Set(this.#items.map((item) => item.category));
  }
}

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
