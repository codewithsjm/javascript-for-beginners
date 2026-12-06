# JavaScript for Beginners: build Spendly

The source code for the **Code with SJM** course _JavaScript for Beginners_. You build one small app,
**Spendly** (an expense tracker), in plain HTML, CSS and JavaScript. No framework, no build step.

> Video: _link added when the video is published_

## How to follow along

Every part of the video is one **tag** in this repository. Check out a tag to get the code exactly as it is at the
end of that part:

```bash
git clone https://github.com/codewithsjm/javascript-for-beginners.git
cd javascript-for-beginners
git checkout js06
```

Then open `index.html` in your browser (or run `npx serve .` and open the address it prints).
Stuck? Compare your code with the tag, or run `git diff js05 js06` to see what changed in that part.

## Parts

| Tag    | Part                          | What you build                                |
| ------ | ----------------------------- | --------------------------------------------- |
| `js00` | Starter                       | The page and styles (no JavaScript yet)       |
| `js01` | Your first running JavaScript | A page that greets you and shows a total      |
| `js02` | Make decisions                | "Over budget" or "left this week" message     |
| `js03` | Repeat things                 | A list of expenses, totals with `reduce`      |
| `js04` | Functions                     | `formatMoney`, `totalOf`, category totals     |
| `js05` | Objects and data shapes       | Destructuring, spread, JSON                   |
| `js06` | The DOM                       | Add and delete expenses on the page           |
| `js07` | Remember things               | Data saved in `localStorage`                  |
| `js08` | Talk to the internet          | Live currency rates with `fetch`              |
| `js09` | Modern JavaScript             | ES modules, a class, `Map`, `Set`, dates      |
| `js10` | Debugging like a pro          | Five broken scripts, fixed with DevTools      |
| `js11` | Test and clean up             | Tests with `node --test`, Prettier and ESLint |
| `js12` | Ship it                       | Deploy to GitHub Pages, what to learn next    |
| `js13` | Bonus: build with AI          | A CSV export written with AI, then reviewed   |

Each part also has a `CHALLENGE.md`: a small task to try yourself before you watch the solution.

## Live demo

The finished app is deployed with GitHub Pages: https://codewithsjm.github.io/javascript-for-beginners/

## Extras

- [`CHEATSHEET.md`](CHEATSHEET.md): the whole course on one page
- [`PRACTICE.md`](PRACTICE.md): a 30-day practice plan and what to learn next
- [`DEBUGGING.md`](DEBUGGING.md): a debugging checklist

## Requirements

A modern browser and a code editor ([VS Code](https://code.visualstudio.com/) works great). For the small terminal examples and the tests you also
need [Node.js](https://nodejs.org/) 20 or newer.

## License

MIT. Use it, change it, learn from it.
