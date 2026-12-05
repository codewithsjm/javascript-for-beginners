// Bug 2: the total should be 35.15. What does it print?
const prices = [4.5, 12.25, 18.4];
let total = 0;

for (let i = 0; i <= prices.length; i++) {
  total += prices[i];
}

console.log(total);
