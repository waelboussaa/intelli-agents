import assert from "node:assert/strict";
import test from "node:test";
import { cartTotal } from "./cart.mjs";

test("small prices", () => {
  assert.equal(cartTotal([{ price: "12,50", quantity: 2 }]), 25);
});

test("a big order", () => {
  assert.equal(cartTotal([{ price: "1 200,50", quantity: 1 }]), 1200.5);
});
