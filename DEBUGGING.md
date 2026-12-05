# Debugging checklist

1. **Read the error.** The first line says what went wrong; the next lines say where.
2. **Reproduce it.** Find the smallest input that breaks it.
3. **Look at the real values.** `console.log`, or better, a breakpoint (DevTools > Sources).
4. **Change one thing**, run again, check the result.
5. **Explain it** out loud (rubber duck). Most bugs show up while you explain.

Common beginner bugs:

| Symptom                               | Usual cause                                                  |
| ------------------------------------- | ------------------------------------------------------------ |
| `Cannot read properties of undefined` | A value is missing: use `?.` or check the data first         |
| `NaN` in a total                      | Off-by-one in a loop, or `Number("abc")`                     |
| `"202"` instead of `22`               | A string from a form: convert with `Number()`                |
| `x is not defined`                    | Scope: the variable lives inside a block or function         |
| `Promise { <pending> }`               | Missing `await`                                              |
| Nothing happens on click              | Wrong selector, script loaded before the element, typo in id |
