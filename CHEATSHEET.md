# JavaScript cheat sheet (everything from the course)

## Variables and types

```js
const name = "Spendly"; // cannot be reassigned
let count = 0; // can be reassigned
typeof 42; // "number"
`Total: $${total.toFixed(2)}`; // template literal
```

## Decisions

```js
if (total > budget) {
  /* ... */
} else if (total === budget) {
  /* ... */
} else {
  /* ... */
}
const label = total > budget ? "Over" : "OK";
total === "5"; // use === (strict). Falsy: false 0 "" null undefined NaN
```

## Arrays

```js
items.map((item) => item.title); // transform
items.filter((item) => item.amount > 10); // keep some
items.find((item) => item.id === "2"); // first match
items.reduce((sum, item) => sum + item.amount, 0); // combine
const copy = [...items, newItem]; // spread
```

## Functions

```js
function add(a, b = 0) {
  return a + b;
}
const double = (n) => n * 2;
```

## Objects

```js
const { title, amount } = expense; // destructuring
const updated = { ...expense, amount: 5 }; // copy and change
expense.note?.trim() ?? "no note"; // optional chaining
JSON.stringify(data); // to text
JSON.parse(text); // from text
```

## The DOM

```js
document.querySelector("#total").textContent = "$0.00";
form.addEventListener("submit", (event) => event.preventDefault());
list.addEventListener("click", (event) => event.target.closest("button"));
localStorage.setItem("key", JSON.stringify(value));
```

## Async

```js
async function load() {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(response.status);
    return await response.json();
  } catch (error) {
    console.error(error);
  }
}
```

## Modules and classes

```js
export function formatMoney() {}
import { formatMoney } from "./money.js";

class Store {
  #items = [];
  add(item) {
    this.#items.push(item);
  }
}
```

## Tools

`node file.js` runs a script. `node --test` runs tests. `npx prettier --write .` formats. `npx eslint .` lints.
