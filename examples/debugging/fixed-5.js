async function getRate() {
  return 0.77;
}

const rate = await getRate();
console.log(`£${(100 * rate).toFixed(2)}`);
