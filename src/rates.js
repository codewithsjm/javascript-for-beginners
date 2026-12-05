const RATES_URL =
  "https://api.frankfurter.dev/v1/latest?base=USD&symbols=GBP,EUR";

export async function fetchRates() {
  const response = await fetch(RATES_URL);

  if (!response.ok) {
    throw new Error(`Rates request failed (${response.status})`);
  }

  const data = await response.json();
  return { USD: 1, ...data.rates };
}
