const users = [
  { name: "Emma", address: { city: "Austin" } },
  { name: "James" },
];

for (const user of users) {
  const city = user.address?.city ?? "an unknown city";
  console.log(`${user.name} lives in ${city}`);
}
