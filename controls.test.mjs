import test from "node:test";
import assert from "node:assert/strict";
import { parseAmount, evaluateTransfer } from "./src/app/controls.mjs";

const valid = { from: "LAB-001", to: "LAB-002", amount: "25.50" };

test("valid decimal amount and fixture balance", () => {
  const result = evaluateTransfer("demo-analyst", valid);
  assert.equal(result.allowed, true);
  assert.equal(result.remainingCents, 97450);
});
test("ownership check ignores claimed client identity", () => {
  const result = evaluateTransfer("demo-analyst", { from: "LAB-002", to: "LAB-001", amount: "1", actor: "demo-other" });
  assert.equal(result.reason, "source_not_authorized");
  assert.equal(evaluateTransfer("demo-analyst", { ...valid, from: ["LAB-001"] }).reason, "source_not_authorized");
});
test("reject invalid destination and self transfer", () => {
  for (const to of ["LAB-001", "missing", "__proto__", null, ["LAB-002"], { toString: null }]) {
    assert.equal(evaluateTransfer("demo-analyst", { ...valid, to }).reason, "invalid_destination");
  }
});
test("strict positive decimal amounts", () => {
  for (const value of ["0", "0.00", "-1", "1e2", "1.001", "NaN", "", " 1", "1\n", "01", 10, null]) assert.equal(parseAmount(value), null);
  assert.equal(parseAmount("0.01"), 1);
  assert.equal(parseAmount("1.2"), 120);
});
test("insufficient balance", () => {
  assert.equal(evaluateTransfer("demo-analyst", { ...valid, amount: "1000.01" }).reason, "insufficient_balance");
});
test("audit uses only allowlisted fields and excludes arbitrary input", () => {
  const result = evaluateTransfer("demo-analyst", { ...valid, password: "fictional-secret", token: "fictional-token" });
  assert.deepEqual(Object.keys(result.audit).sort(), ["action", "outcome", "reason"]);
  assert.ok(!JSON.stringify(result).includes("fictional"));
});
test("stateless and invalid input handling", () => {
  assert.deepEqual(evaluateTransfer("demo-analyst", valid), evaluateTransfer("demo-analyst", valid));
  assert.equal(evaluateTransfer("demo-analyst", null).reason, "invalid_request");
});
