// Node 18+ has fetch built in: run `node examples/js08-fetch.js`
const url = "https://api.frankfurter.dev/v1/latest?base=USD&symbols=GBP,EUR";

const response = await fetch(url);
console.log(response.status, response.ok); // 200 true

const data = await response.json();
console.log(data.rates);
