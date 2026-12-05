// Real bug: forgetting await gives you a Promise, not the data.
const response = fetch(
  "https://api.frankfurter.dev/v1/latest?base=USD&symbols=GBP,EUR",
);
console.log(response); // Promise { <pending> }
console.log(response.status); // undefined
