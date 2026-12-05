// const can't be reassigned. let can.
const appName = "Spendly";
let coffee = 4.5;

coffee = 5; // fine
console.log(coffee);

appName = "Other"; // TypeError: Assignment to constant variable.
