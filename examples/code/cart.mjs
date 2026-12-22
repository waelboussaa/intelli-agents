import { parsePrice } from "./parse-price.mjs";

export function cartTotal(lines) {
  return lines.reduce((sum, line) => sum + parsePrice(line.price) * line.quantity, 0);
}
