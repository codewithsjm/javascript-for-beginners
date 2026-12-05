const appName = "Spendly";

const settings = {
  budget: 50,
  currency: "USD",
  owner: { name: "Emma", city: "Austin" },
};

const { budget } = settings;

let expenses = [
  { id: "seed-1", title: "Coffee", amount: 4.5, category: "food" },
  { id: "seed-2", title: "Lunch", amount: 12.25, category: "food" },
  { id: "seed-3", title: "Train ticket", amount: 18.4, category: "transport" },
  { id: "seed-4", title: "Movie night", amount: 14, category: "fun" },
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

function addExpense(items, newExpense) {
  return [...items, newExpense];
}

function removeExpense(items, id) {
  return items.filter((item) => item.id !== id);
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
    .map(({ id, title, amount, category, note }) => {
      const cleanNote = note?.trim();
      return `
        <li>
          <span class="title">
            ${title}
            ${cleanNote ? `<small>${cleanNote}</small>` : ""}
          </span>
          <span class="tag">${category}</span>
          <span class="amount">${formatMoney(amount)}</span>
          <button class="delete" data-id="${id}" aria-label="Delete ${title}">
            &times;
          </button>
        </li>`;
    })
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

  document.querySelector("#json").textContent = JSON.stringify(
    expenses,
    null,
    2,
  );
}

const form = document.querySelector("#expense-form");
const errorElement = document.querySelector("#form-error");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const data = new FormData(form);
  const title = data.get("title").trim();
  const amount = Number(data.get("amount")); // form values are strings!

  if (!title || !(amount > 0)) {
    errorElement.textContent = "Enter a title and an amount above 0.";
    return;
  }

  errorElement.textContent = "";
  expenses = addExpense(expenses, {
    id: String(Date.now()),
    title,
    amount,
    category: data.get("category"),
  });

  render();
  form.reset();
  form.elements.title.focus();
});

// One listener on the list handles every delete button (event delegation).
document.querySelector("#expenses").addEventListener("click", (event) => {
  const button = event.target.closest("button.delete");
  if (!button) return;

  expenses = removeExpense(expenses, button.dataset.id);
  render();
});

render();
