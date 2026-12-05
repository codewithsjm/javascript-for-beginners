// 12, 12.5 and 12.50 are fine. "abc", "-3" and "1e3" are not.
const AMOUNT_PATTERN = /^\d+(\.\d{1,2})?$/;

export function isValidAmount(text) {
  return AMOUNT_PATTERN.test(text.trim());
}

export function isValidTitle(text) {
  return text.trim().length > 0;
}
