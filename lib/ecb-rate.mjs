export const ecbRateSource = "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.de.html";
export const ecbDepositSeries = "FM.B.U2.EUR.4F.KR.DFR.LEV";
export const ecbDataService = "https://data-api.ecb.europa.eu/service/data/";

export function parseEcbDepositRate(csv, asOf) {
  const [header, row, ...extra] = csv.trim().split(/\r?\n/);
  const columns = header.split(",");
  const values = row?.split(",");
  if (extra.length || !values || columns[0] !== "KEY" || values[0] !== ecbDepositSeries) {
    throw new Error("Unexpected ECB deposit rate series");
  }

  const effectiveFrom = values[columns.indexOf("TIME_PERIOD")];
  const observation = values[columns.indexOf("OBS_VALUE")];
  const date = new Date(effectiveFrom);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(effectiveFrom) || effectiveFrom > asOf ||
      Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== effectiveFrom ||
      !/^-?\d+(?:\.\d{1,2})?$/.test(observation)) {
    throw new Error("Invalid ECB deposit rate observation");
  }

  return { annualRate: Number(observation), effectiveFrom };
}
