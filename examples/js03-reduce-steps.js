// What reduce does, one step at a time
const prices = [4.5, 12.25, 18.4];

const total = prices.reduce((sum, price) => {
  console.log(`sum so far: ${sum}, next price: ${price}`);
  return sum + price;
}, 0);

console.log("total:", total);
