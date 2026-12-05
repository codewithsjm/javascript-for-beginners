// Bug 3: a $20 bill plus a $2 tip should be $22.
const bill = 20;
const tip = "2"; // pretend this came from a form field

const totalToPay = bill + tip;
console.log(`Pay: $${totalToPay}`);
