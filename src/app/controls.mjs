// Educational, stateless control model. Not real authentication or banking.
const ACCOUNTS = Object.freeze({
  "LAB-001": Object.freeze({ owner: "demo-analyst", balanceCents: 100000 }),
  "LAB-002": Object.freeze({ owner: "demo-other", balanceCents: 50000 })
});

export function parseAmount(value) {
  if (typeof value !== "string" || value.trim() !== value || !/^(?:0|[1-9][0-9]{0,5})(?:\.[0-9]{1,2})?$/.test(value)) {
    return null;
  }
  const [whole, fraction = ""] = value.split(".");
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return cents > 0 ? cents : null;
}

export function evaluateTransfer(actor, input) {
  const reject = (reason) => ({ allowed: false, reason, audit: { action: "transfer_simulation", outcome: "denied", reason } });
  if (!input || typeof input !== "object" || Array.isArray(input)) return reject("invalid_request");
  if (typeof input.from !== "string" || !Object.hasOwn(ACCOUNTS, input.from) || ACCOUNTS[input.from].owner !== actor) return reject("source_not_authorized");
  if (typeof input.to !== "string" || !Object.hasOwn(ACCOUNTS, input.to) || input.to === input.from) return reject("invalid_destination");
  const cents = parseAmount(input.amount);
  if (cents === null) return reject("invalid_amount");
  if (cents > ACCOUNTS[input.from].balanceCents) return reject("insufficient_balance");
  return { allowed: true, reason: "controls_passed", remainingCents: ACCOUNTS[input.from].balanceCents - cents,
    audit: { action: "transfer_simulation", outcome: "allowed", reason: "controls_passed" } };
}
