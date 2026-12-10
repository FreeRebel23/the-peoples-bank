const moneyFormat = new Intl.NumberFormat("de-DE", {
  style: "currency", currency: "EUR", maximumFractionDigits: 2, minimumFractionDigits: 0,
});

export const euro = (amount: number) => moneyFormat.format(amount);
export const percent = (rate: number) => new Intl.NumberFormat("de-DE", { style: "percent", maximumFractionDigits: 2 }).format(rate / 100);
