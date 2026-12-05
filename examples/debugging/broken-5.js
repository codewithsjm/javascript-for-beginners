// Bug 5: convert $100 to pounds.
async function getRate() {
  return 0.77; // pretend this came from an API
}

const rate = getRate();
console.log(`£${100 * rate}`);
