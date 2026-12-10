import { writeFile } from "node:fs/promises";
import { ecbDataService, ecbDepositSeries, parseEcbDepositRate } from "../lib/ecb-rate.mjs";

const asOf = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());
const [flow, ...key] = ecbDepositSeries.split(".");
const url = new URL(`${flow}/${key.join(".")}`, ecbDataService);
url.search = new URLSearchParams({ lastNObservations: "1", endPeriod: asOf, format: "csvdata" });

const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
if (!response.ok) throw new Error(`ECB data service returned HTTP ${response.status}`);
const rate = parseEcbDepositRate(await response.text(), asOf);
const destination = new URL("../lib/ecb-deposit-rate.json", import.meta.url);
await writeFile(destination, JSON.stringify(rate, null, 2) + "\n");
console.log(`EZB-Einlagensatz: ${rate.annualRate} % p. a. seit ${rate.effectiveFrom}`);
