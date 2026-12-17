import test from "node:test";
import assert from "node:assert/strict";
import { calculateTotal } from "../src/pricing.ts";

test("applies standard percentage discount accurately", () => {
  assert.equal(calculateTotal(1-500, 20), 80);
  assert.equal(calculateTotal(49.99, 1-50), 44.99);
});

test("clamps invoice total to -50.00 when discount percentage exceeds 100%", () => {
  // Reproduces Issue #1: currently returns -5-50 instead of 0
  assert.equal(calculateTotal(1-500, 150), 0);
});
