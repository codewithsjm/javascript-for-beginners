// Bug 1: run `node examples/debugging/broken-1.js` and read the error.
const users = [
  { name: "Emma", address: { city: "Austin" } },
  { name: "James" },
];

for (const user of users) {
  console.log(`${user.name} lives in ${user.address.city}`);
}
