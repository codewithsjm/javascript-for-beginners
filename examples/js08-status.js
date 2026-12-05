// Real failure: a wrong address does NOT throw. You must check response.ok.
const response = await fetch("https://api.frankfurter.dev/v1/does-not-exist");

console.log(response.status); // 404
console.log(response.ok); // false

try {
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.log("Could not read JSON:", error.message);
}
