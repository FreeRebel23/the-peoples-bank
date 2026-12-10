export const productTerms = {
  everyday: { monthlyFee: 4.9, salaryThreshold: 1000 },
  cash: { annualRate: 2, interestLimit: 50000, interestExampleBalance: 5000 },
  direct: { orderFee: 1, monthlySavingsMinimum: 10 },
  personal: { initialSessionMinutes: 30, annualDepotRate: 0.6 },
  home: { initialSessionMinutes: 30, fixedRateYears: [10, 15, 20], annualExtraRepaymentRate: 5 },
  kids: { accountMinimumAge: 7, monthlySavingsMinimum: 10 },
  future: { initialSessionMinutes: 60 },
};

export function cashRate(tier) {
  return (Math.round(productTerms.cash.annualRate * 100) + Math.round((tier?.cashRateBonus ?? 0) * 100)) / 100;
}
