import { formatMoney } from "./money.js";
import { formatDate, today } from "./dates.js";
import { toCsv } from "./csv.js";
import { ExpenseStore, describeSpending } from "./expenses.js";
import { fetchRates } from "./rates.js";
import { loadState, resetState, saveState } from "./storage.js";
import { isValidAmount, isValidTitle } from "./validate.js";

const owner = { name: "Emma", city: "Austin" };

const saved = loadState();
const store = new ExpenseStore(saved.expenses);
const settings = { budget: saved.budget, currency: saved.currency };

let rates = { USD: 1 };
let ratesMessage = "";

function persist() {
  saveState({ ...settings, expenses: store.items });
}

function showConverted(totalInDollars) {
  const element = document.querySelector("#converted");
  const rate = rates[settings.currency];

  if (settings.currency === "USD" || rate === undefined) {
    element.textContent = ratesMessage;
  } else {
    element.textContent = `About ${formatMoney(totalInDollars * rate, settings.currency)} at today's rate`;
  }
}

function render() {
  const total = store.total;
  const summary = describeSpending(total, settings.budget);

  document.querySelector("#greeting").textContent =
    `Welcome back, ${owner.name}`;
  document.querySelector("#total").textContent = formatMoney(total);
  document.querySelector("#budget").value = settings.budget;
  document.querySelector("#currency").value = settings.currency;
  showConverted(total);

  const statusElement = document.querySelector("#status");
  statusElement.textContent = summary.text;
  statusElement.classList.toggle("over", summary.isOver);
  statusElement.classList.toggle("ok", !summary.isOver);

  document.querySelector("#expenses").innerHTML = store.items
    .map(({ id, title, amount, category, date }) => {
      return `
        <li>
          <span class="title">
            ${title}
            <small>${formatDate(date)}</small>
          </span>
          <span class="tag">${category}</span>
          <span class="amount">${formatMoney(amount)}</span>
          <button class="delete" data-id="${id}" aria-label="Delete ${title}">
            &times;
          </button>
        </li>`;
    })
    .join("");

  const totals = store.totalsByCategory();
  document.querySelector("#categories-title").textContent =
    `By category (${store.categories().size})`;
  document.querySelector("#categories").innerHTML = [...totals]
    .map(
      ([category, amount]) => `
        <li>
          <span class="title">${category}</span>
          <span class="amount">${formatMoney(amount)}</span>
        </li>`,
    )
    .join("");
}

async function loadRates() {
  ratesMessage = "Loading rates...";
  render();

  try {
    rates = await fetchRates();
    ratesMessage = "";
  } catch (error) {
    console.error(error);
    ratesMessage = "Couldn't load live rates. Showing US dollars.";
  }

  render();
}

const form = document.querySelector("#expense-form");
const errorElement = document.querySelector("#form-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const title = data.get("title");
  const rawAmount = data.get("amount");

  if (!isValidTitle(title) || !isValidAmount(rawAmount)) {
    errorElement.textContent = "Enter a title and an amount like 12 or 12.50.";
    return;
  }

  errorElement.textContent = "";
  store.add({
    id: String(Date.now()),
    title: title.trim(),
    amount: Number(rawAmount),
    category: data.get("category"),
    date: today(),
  });

  persist();
  render();
  form.reset();
  form.elements.title.focus();
});

document.querySelector("#expenses").addEventListener("click", (event) => {
  const button = event.target.closest("button.delete");
  if (!button) return;

  store.remove(button.dataset.id);
  persist();
  render();
});

document.querySelector("#budget").addEventListener("change", (event) => {
  const budget = Number(event.target.value);
  if (budget > 0) {
    settings.budget = budget;
    persist();
    render();
  }
});

document.querySelector("#currency").addEventListener("change", (event) => {
  settings.currency = event.target.value;
  persist();
  render();
});

document.querySelector("#reset").addEventListener("click", () => {
  resetState();
  location.reload();
});

document.querySelector("#export").addEventListener("click", () => {
  const blob = new Blob([toCsv(store.items)], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "spendly-expenses.csv";
  link.click();
  URL.revokeObjectURL(link.href);
});

render();
loadRates();
