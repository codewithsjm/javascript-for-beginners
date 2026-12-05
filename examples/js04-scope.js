const appName = "Spendly"; // global: visible everywhere

function showTotal() {
  const total = 78.15; // local: only exists inside this function
  console.log(appName, total);
}

showTotal();
console.log(total); // ReferenceError: total is not defined
