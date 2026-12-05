const amounts = [4.5, 12, 9];
let biggest = 0;

for (const amount of amounts) {
  if (amount > biggest) {
    biggest = amount;
  }
}

console.log(`Biggest: ${biggest}`);
