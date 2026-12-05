// Pure: same input, same output, changes nothing outside.
const double = (n) => n * 2;

// Impure: changes something outside, so it is harder to trust.
let tips = 0;
function addTip(amount) {
  tips = tips + amount;
}

console.log(double(4), double(4));
addTip(2);
addTip(2);
console.log(tips);
