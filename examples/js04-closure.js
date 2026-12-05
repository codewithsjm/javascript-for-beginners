// A function remembers the variables around it. That is a closure.
function makeCounter() {
  let count = 0;

  return function () {
    count = count + 1;
    return count;
  };
}

const countCoffees = makeCounter();
console.log(countCoffees()); // 1
console.log(countCoffees()); // 2
console.log(countCoffees()); // 3

const countTrips = makeCounter(); // its own private count
console.log(countTrips()); // 1
