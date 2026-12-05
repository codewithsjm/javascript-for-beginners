const appName = "Spendly";
const budget = 50;

const expenses = [
  { title: "Coffee", amount: 4.5, category: "food" },
  { title: "Lunch", amount: 12.25, category: "food" },
  { title: "Train ticket", amount: 18.4, category: "transport" },
  { title: "Groceries", amount: 61.4, category: "food" },
  { title: "Movie night", amount: 14, category: "fun" },
];

const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
const remaining = budget - total;

const rows = expenses.map(
  (expense) => `
    <li>
      <span class="title">${expense.title}</span>
      <span class="tag">${expense.category}</span>
      <span class="amount">$${expense.amount.toFixed(2)}</span>
    </li>`,
);

document.querySelector("#greeting").textContent = `Welcome to ${appName}`;
document.querySelector("#total").textContent = `$${total.toFixed(2)}`;
document.querySelector("#expenses").innerHTML = rows.join("");

const statusElement = document.querySelector("#status");
statusElement.textContent =
  total > budget
    ? `Over budget by $${Math.abs(remaining).toFixed(2)}`
    : `$${remaining.toFixed(2)} left this week`;
statusElement.classList.toggle("over", total > budget);
statusElement.classList.toggle("ok", total <= budget);
