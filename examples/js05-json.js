const expense = { title: "Coffee", amount: 4.5, category: "food" };

const text = JSON.stringify(expense);
console.log(text); // {"title":"Coffee","amount":4.5,"category":"food"}
console.log(typeof text); // string

const back = JSON.parse(text);
console.log(back.title); // Coffee

// Real error: JSON needs double quotes.
JSON.parse("{ title: 'Coffee' }"); // SyntaxError
