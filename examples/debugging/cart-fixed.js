// DevTools practice: the total on the page is wrong. Find out why, using breakpoints.
// Open cart.html, press F12, open the Sources tab, click a line number to set a breakpoint.
const items = [
  { name: "Notebook", price: "12.99", quantity: 2 },
  { name: "Pen set", price: "4.50", quantity: 1 },
  { name: "Backpack", price: "39.00", quantity: 1 },
];

function itemsTotal(list) {
  let sum = 0;
  for (const item of list) {
    sum += item.price * item.quantity;
  }
  return sum;
}

function shippingFor(list) {
  return list.length >= 4 ? 0 : 4.99;
}

function totalToPay(list) {
  return itemsTotal(list) + shippingFor(list);
}

document.querySelector("#items").innerHTML = items
  .map(
    (item) => `
      <li>
        <span class="title">${item.name} x ${item.quantity}</span>
        <span class="amount">$${item.price}</span>
      </li>`,
  )
  .join("");

document.querySelector("#total").textContent =
  `$${totalToPay(items).toFixed(2)}`;
