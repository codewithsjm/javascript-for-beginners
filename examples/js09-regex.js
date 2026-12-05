const amount = /^\d+(\.\d{1,2})?$/;

for (const text of ["12", "12.5", "12.50", "12.505", "abc", "-3", "1e3"]) {
  console.log(text.padEnd(8), amount.test(text));
}
