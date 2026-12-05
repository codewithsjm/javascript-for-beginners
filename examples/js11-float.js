// Real surprise: run `node examples/js11-float.js`.
// Computers store decimals in binary, so some sums are very slightly off.
import assert from "node:assert/strict";

console.log(0.1 + 0.2); // 0.30000000000000004

assert.equal(0.1 + 0.2, 0.3); // AssertionError: 0.30000000000000004 !== 0.3
