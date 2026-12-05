const categories = ["food", "food", "fun", "transport", "food"];

const unique = new Set(categories);
console.log(unique); // Set(3) { 'food', 'fun', 'transport' }
console.log([...unique]); // back to an array

const counts = new Map();
for (const category of categories) {
  counts.set(category, (counts.get(category) ?? 0) + 1);
}
console.log(counts); // Map(3) { 'food' => 3, 'fun' => 1, 'transport' => 1 }
