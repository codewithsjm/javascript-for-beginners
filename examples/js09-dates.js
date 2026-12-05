const date = new Date("2026-11-28T12:00:00");

console.log(date.toISOString()); // for computers
console.log(date.toLocaleDateString("en-US", { dateStyle: "medium" })); // Nov 28, 2026
console.log(date.toLocaleDateString("en-GB", { dateStyle: "medium" })); // 28 Nov 2026

// Real gotcha: months are NOT zero-based in strings, but ARE in the constructor.
console.log(new Date(2026, 0, 15).toDateString()); // Jan 15 (0 means January)
