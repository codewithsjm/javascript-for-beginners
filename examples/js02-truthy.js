// Falsy values: false, 0, "", null, undefined, NaN. Everything else is truthy.
const values = [0, 1, "", "hello", null, undefined, [], {}];

for (const value of values) {
  if (value) {
    console.log(JSON.stringify(value), "is truthy");
  } else {
    console.log(JSON.stringify(value), "is falsy");
  }
}
