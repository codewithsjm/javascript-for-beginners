const STORAGE_KEY = "spendly:v1";

const defaultState = {
  budget: 50,
  currency: "USD",
  expenses: [
    {
      id: "seed-1",
      title: "Coffee",
      amount: 4.5,
      category: "food",
      date: "2026-11-24",
    },
    {
      id: "seed-2",
      title: "Lunch",
      amount: 12.25,
      category: "food",
      date: "2026-11-25",
    },
    {
      id: "seed-3",
      title: "Train ticket",
      amount: 18.4,
      category: "transport",
      date: "2026-11-26",
    },
    {
      id: "seed-4",
      title: "Movie night",
      amount: 14,
      category: "fun",
      date: "2026-11-28",
    },
  ],
};

export function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
}
