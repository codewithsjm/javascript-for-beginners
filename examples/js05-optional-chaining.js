const user = { name: "Emma" };

try {
  console.log(user.address.city);
} catch (error) {
  console.log("Error:", error.message); // Cannot read properties of undefined
}

console.log(user.address?.city); // undefined, no crash
console.log(user.address?.city ?? "Unknown city"); // Unknown city
