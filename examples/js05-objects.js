const settings = {
  budget: 50,
  currency: "USD",
  owner: { name: "Emma", city: "Austin" },
};

console.log(settings.budget); // dot notation
console.log(settings["currency"]); // bracket notation
console.log(settings.owner.city); // nested

const { budget, currency } = settings; // destructuring
console.log(budget, currency);

const { name: ownerName, city } = settings.owner; // rename while destructuring
console.log(`${ownerName} lives in ${city}`);
