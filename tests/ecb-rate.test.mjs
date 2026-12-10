import assert from "node:assert/strict";
import { test } from "node:test";
import { ecbDepositSeries, parseEcbDepositRate } from "../lib/ecb-rate.mjs";

const csv = (date, rate, key = ecbDepositSeries) => `KEY,TIME_PERIOD,OBS_VALUE\n${key},${date},${rate}\n`;

test("The ECB observation retains its effective date and annual rate", () => {
  assert.deepEqual(parseEcbDepositRate(csv("2026-09-16", "2.50"), "2026-12-10"),
    { annualRate: 2.5, effectiveFrom: "2026-09-16" });
  assert.equal(parseEcbDepositRate(csv("2019-09-18", "-0.50"), "2026-12-10").annualRate, -0.5);
});

test("An unrelated series, future observation or malformed rate cannot replace the ECB snapshot", () => {
  assert.throws(() => parseEcbDepositRate(csv("2026-09-16", "2.65", "FM.B.U2.EUR.4F.KR.MRR_FR.LEV"), "2026-12-10"), /Unexpected ECB/);
  assert.throws(() => parseEcbDepositRate(csv("2026-12-16", "2.50"), "2026-12-10"), /Invalid ECB/);
  assert.throws(() => parseEcbDepositRate(csv("2026-02-31", "2.50"), "2026-12-10"), /Invalid ECB/);
  assert.throws(() => parseEcbDepositRate(csv("2026-09-16", ""), "2026-12-10"), /Invalid ECB/);
  assert.throws(() => parseEcbDepositRate("", "2026-12-10"), /Unexpected ECB/);
});
