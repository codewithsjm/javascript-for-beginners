// Turns the expenses into CSV text that opens in Excel, Numbers or Google Sheets.
const COLUMNS = ["date", "title", "category", "amount"];

// Wrap a value in quotes when it holds a comma, a quote or a line break.
// A quote inside a value is doubled: He said "hi" becomes "He said ""hi""".
function escapeCell(value) {
  const text = String(value);

  if (/[",\n\r]/.test(text)) {
    return `"${text.replaceAll('"', '""')}"`;
  }

  return text;
}

export function toCsv(expenses) {
  const rows = expenses.map((expense) =>
    COLUMNS.map((column) => escapeCell(expense[column])).join(","),
  );

  return [COLUMNS.join(","), ...rows].join("\n");
}
