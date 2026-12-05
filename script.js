// Spendly starts here
const appName = "Spendly";
let coffee = 4.5;
let lunch = 12.25;
let total = coffee + lunch;

console.log(appName);
console.log("Total spent: $" + total);
console.log(`Total spent: $${total.toFixed(2)}`);

document.querySelector("#greeting").textContent = `Welcome to ${appName}`;
document.querySelector("#total").textContent = `$${total.toFixed(2)}`;
