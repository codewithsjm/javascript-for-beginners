const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
});

// "2026-11-28" becomes "Nov 28, 2026"
export function formatDate(isoDate) {
  return dateFormatter.format(new Date(`${isoDate}T12:00:00`));
}

// Today's date as "YYYY-MM-DD" in the visitor's own time zone
export function today() {
  return new Date().toLocaleDateString("en-CA");
}
