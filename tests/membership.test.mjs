import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateBudget, calculateOwnership, perks, salaryBudgetBonus, sharePrice, tiers } from "../lib/membership.mjs";
import { cashRate } from "../lib/terms.mjs";

test("Membership Builder rounds a partial month upwards", () => {
  assert.deepEqual(calculateOwnership({ current: 1, goal: 10, monthly: 75, dividends: 0 }),
    { missing: 9, required: 900, remaining: 900, months: 12 });
  assert.equal(calculateOwnership({ current: 1, goal: 10, monthly: 80, dividends: 50 }).months, 11);
});

test("Existing shares and sufficient dividend funds never produce a negative requirement", () => {
  assert.deepEqual(calculateOwnership({ current: 50, goal: 10, monthly: 0, dividends: 0 }),
    { missing: 0, required: 0, remaining: 0, months: 0 });
  assert.equal(calculateOwnership({ current: 9, goal: 10, monthly: 0, dividends: 200 }).months, 0);
});

test("Without a savings rate an uncovered target has no estimated date", () => {
  assert.equal(calculateOwnership({ current: 1, goal: 10, monthly: 0, dividends: 20 }).months, null);
});

test("The active salary account adds the same independent budget at each ownership tier", () => {
  tiers.forEach((tier, index) => {
    assert.equal(calculateBudget(index, true, []).budget, tier.budget + salaryBudgetBonus);
    assert.equal(calculateBudget(index, false, []).budget, tier.budget);
  });
});

test("Benefit choices can go over budget and a duplicate selection is counted once", () => {
  assert.deepEqual(calculateBudget(0, false, ["travel", "travel"]), { budget: 60, used: 70, remaining: -10 });
  assert.deepEqual(calculateBudget(0, true, ["travel"]), { budget: 90, used: 70, remaining: 20 });
});

test("Ownership tiers match the product conditions", () => {
  assert.deepEqual(tiers.map(tier => tier.shares * sharePrice), [100, 1000, 5000]);
});

test("Each ownership tier has its stated interest rate and direct order entitlement", () => {
  assert.deepEqual(tiers.map(cashRate), [2, 2.15, 2.3]);
  assert.deepEqual(tiers.map(tier => [tier.directOrderFee, tier.freeOrdersPerMonth]), [[1, 0], [0.5, 0], [0.5, 5]]);
});

test("Signature with the salary benefit can use its full budget across the offered benefits", () => {
  assert.equal(calculateBudget(2, true, Object.keys(perks)).remaining, 0);
});
