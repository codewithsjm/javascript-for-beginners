const appName = "Spendly";
const STORAGE_KEY = "spendly:v1";
const owner = { name: "Emma", city: "Austin" };

const defaultState = {
  budget: 50,
  expenses: [
    { id: "seed-1", title: "Coffee", amount: 4.5, category: "food" },
    { id: "seed-2", title: "Lunch", amount: 12.25, category: "food" },
    {
      id: "seed-3",
      title: "Train ticket",
      amount: 18.4,
      category: "transport",
    },
    { id: "seed-4", title: "Movie night", amount: 14, category: "fun" },
  ],
};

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

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState); // saved text was broken: start fresh
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

// One place changes the data, saves it, and redraws the page.
function setState(changes) {
  state = { ...state, ...changes };
  saveState();
  render();
}

function render() {
  const { budget, expenses } = state;
  const total = totalOf(expenses);
  const summary = describeSpending(total, budget);

  document.querySelector("#greeting").textContent =
    `Welcome back, ${owner.name}`;
  document.querySelector("#total").textContent = formatMoney(total);
  document.querySelector("#budget").value = budget;

  const statusElement = document.querySelector("#status");
  statusElement.textContent = summary.text;
  statusElement.classList.toggle("over", summary.isOver);
  statusElement.classList.toggle("ok", !summary.isOver);

  document.querySelector("#expenses").innerHTML = expenses
    .map(({ id, title, amount, category }) => {
      return `
        <li>
          <span class="title">${title}</span>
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
}

const form = document.querySelector("#expense-form");
const errorElement = document.querySelector("#form-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const title = data.get("title").trim();
  const amount = Number(data.get("amount"));

  if (!title || !(amount > 0)) {
    errorElement.textContent = "Enter a title and an amount above 0.";
    return;
  }

  errorElement.textContent = "";
  setState({
    expenses: addExpense(state.expenses, {
      id: String(Date.now()),
      title,
      amount,
      category: data.get("category"),
    }),
  });

  form.reset();
  form.elements.title.focus();
});

document.querySelector("#expenses").addEventListener("click", (event) => {
  const button = event.target.closest("button.delete");
  if (!button) return;

  setState({ expenses: removeExpense(state.expenses, button.dataset.id) });
});

document.querySelector("#budget").addEventListener("change", (event) => {
  const budget = Number(event.target.value);
  if (budget > 0) setState({ budget });
});

document.querySelector("#reset").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(defaultState);
  render();
});

render();

// First version: promises with .then()
fetch("https://api.frankfurter.dev/v1/latest?base=USD&symbols=GBP,EUR")
  .then((response) => response.json())
  .then((data) => console.log(data));
