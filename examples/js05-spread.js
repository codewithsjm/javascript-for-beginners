const expenses = [
  { title: "Coffee", amount: 4.5 },
  { title: "Lunch", amount: 12.25 },
];

// Spread copies the items into a NEW array.
const withBook = [...expenses, { title: "Bookstore", amount: 22.99 }];
console.log(expenses.length, withBook.length); // 2 3  (the old array is untouched)

// push changes the original: harder to track.
expenses.push({ title: "Snack", amount: 3 });
console.log(expenses.length); // 3

// Rest collects what is left over.
const { title, ...rest } = expenses[0];
console.log(title, rest); // Coffee { amount: 4.5 }

// Spread also copies objects, changing one property.
const cheaper = { ...expenses[0], amount: 3.5 };
console.log(cheaper, expenses[0]);
