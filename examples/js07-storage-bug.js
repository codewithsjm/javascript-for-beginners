// Real bug: localStorage only stores strings.
// Run this in the browser console (Node has no localStorage).
const expense = { title: "Coffee", amount: 4.5 };

localStorage.setItem("demo", expense);
console.log(localStorage.getItem("demo")); // "[object Object]"  <- data lost

localStorage.setItem("demo", JSON.stringify(expense));
console.log(JSON.parse(localStorage.getItem("demo"))); // { title: "Coffee", amount: 4.5 }
