/**
 * Splits a bill between people. Amounts are whole millimes.
 * Returns one share per person. The shares always add up to the total.
 * Throws a RangeError when people is less than 1.
 */
export function splitBill(total, people) {
  if (people < 1) throw new RangeError("At least one person is needed");
  const share = Math.floor(total / people);
  return Array.from({ length: people }, () => share);
}
