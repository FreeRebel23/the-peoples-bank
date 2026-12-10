const moneyFormat = new Intl.NumberFormat("de-DE", {
  style: "currency", currency: "EUR", maximumFractionDigits: 2, minimumFractionDigits: 2, trailingZeroDisplay: "stripIfInteger",
});

export const euro = (amount: number) => moneyFormat.format(amount);
export const percent = (rate: number, precision = 0) => new Intl.NumberFormat("de-DE", { style: "percent", minimumFractionDigits: precision, maximumFractionDigits: 2 }).format(rate / 100);
