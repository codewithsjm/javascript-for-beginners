import { formatMoney } from "./money.js";
import {
  addExpense,
  categoryTotals,
  describeSpending,
  removeExpense,
  totalOf,
} from "./expenses.js";
import { fetchRates } from "./rates.js";
import { loadState, resetState, saveState } from "./storage.js";

const owner = { name: "Emma", city: "Austin" };

let state = loadState();
let rates = { USD: 1 };
let ratesMessage = "";

// One place changes the data, saves it, and redraws the page.
function setState(changes) {
  state = { ...state, ...changes };
  saveState(state);
  render();
}

function showConverted(totalInDollars) {
  const element = document.querySelector("#converted");
  const rate = rates[state.currency];

  if (state.currency === "USD" || rate === undefined) {
    element.textContent = ratesMessage;
  } else {
    element.textContent = `About ${formatMoney(totalInDollars * rate, state.currency)} at today's rate`;
  }
}

function render() {
  const { budget, expenses, currency } = state;
  const total = totalOf(expenses);
  const summary = describeSpending(total, budget);

  document.querySelector("#greeting").textContent =
    `Welcome back, ${owner.name}`;
  document.querySelector("#total").textContent = formatMoney(total);
  document.querySelector("#budget").value = budget;
  document.querySelector("#currency").value = currency;
  showConverted(total);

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

document.querySelector("#currency").addEventListener("change", (event) => {
  setState({ currency: event.target.value });
});

document.querySelector("#reset").addEventListener("click", () => {
  resetState();
  location.reload();
});

render();
loadRates();
