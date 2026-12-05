// === compares value AND type. == converts types first (surprising!).
console.log(5 === 5); // true
console.log(5 === "5"); // false
console.log(5 == "5"); // true  <- surprise
console.log(0 == false); // true  <- surprise
console.log(0 === false); // false

// Real bug: form fields give you strings.
const amountFromForm = "5";
console.log(amountFromForm + 5); // "55", not 10
console.log(Number(amountFromForm) + 5); // 10
