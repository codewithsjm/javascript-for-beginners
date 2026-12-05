const appName = "Spendly";

const settings = {
  budget: 50,
  currency: "USD",
  owner: { name: "Emma", city: "Austin" },
};

const { budget } = settings;

const expenses = [
  { title: "Coffee", amount: 4.5, category: "food" },
  { title: "Lunch", amount: 12.25, category: "food", note: "  Team lunch  " },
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

function categoryTotals(items) {
  return items.reduce((totals, item) => {
    totals[item.category] = (totals[item.category] ?? 0) + item.amount;
    return totals;
  }, {});
}

// Never change the old array: build a new one with spread.
function addExpense(items, newExpense) {
  return [...items, newExpense];
}

function removeExpense(items, title) {
  return items.filter((item) => item.title !== title);
}

function render() {
  const total = totalOf(expenses);
  const summary = describeSpending(total, budget);

  document.querySelector("#greeting").textContent =
    `Welcome back, ${settings.owner.name}`;
  document.querySelector("#total").textContent = formatMoney(total);

  const statusElement = document.querySelector("#status");
  statusElement.textContent = summary.text;
  statusElement.classList.toggle("over", summary.isOver);
  statusElement.classList.toggle("ok", !summary.isOver);

  document.querySelector("#expenses").innerHTML = expenses
    .map(
      (expense) => `
        <li>
          <span class="title">${expense.title}</span>
          <span class="tag">${expense.category}</span>
          <span class="amount">${formatMoney(expense.amount)}</span>
        </li>`,
    )
    .join("");

  const totals = categoryTotals(expenses);
  document.querySelector("#categories").innerHTML = Object.keys(totals)
    .map(
      (category) => `
        <li>
          <span class="title">${category}</span>
          <span class="amount">${formatMoney(totals[category])}</span>
        </li>`,
    )
    .join("");
}

render();
