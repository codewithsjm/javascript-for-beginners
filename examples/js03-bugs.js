const expenses = [
  { title: "Coffee", amount: 4.5 },
  { title: "Lunch", amount: 12.25 },
];

// Bug 1: an arrow function with braces needs an explicit return.
const titles = expenses.map((expense) => {
  expense.title;
});
console.log(titles); // [ undefined, undefined ]

// Bug 2: <= reads one item too far.
let total = 0;
for (let i = 0; i <= expenses.length; i++) {
  total += expenses[i].amount; // TypeError on the last turn
}
console.log(total);
