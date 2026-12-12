import ecbSnapshot from "./ecb-deposit-rate.json" with { type: "json" };

export const productTerms = {
  everyday: { monthlyFee: 4.9, salaryThreshold: 1000 },
  cash: { benchmark: ecbSnapshot, interestLimit: 50000 },
  direct: {
    underlyingProduct: "meinDepot Neo",
    depotFee: 0,
    savingsExecutionFee: 0,
    bestExecutionFee: 0.9,
    chosenVenueRate: 0.25,
    chosenVenueOrderCap: 49.99,
    foreignVenueFee: 25,
    minimumAge: 18,
    priceList: "https://atruvia.scene7.com/is/content/atruvia/10000013_PLVpdf",
  },
  personal: { initialSessionMinutes: 30, annualDepotRate: 0.6 },
  home: { initialSessionMinutes: 30, fixedRateYears: [10, 15, 20], annualExtraRepaymentRate: 5 },
  kids: { accountMinimumAge: 7, monthlySavingsMinimum: 10 },
  future: { initialSessionMinutes: 60 },
};

export const lifeTerms = {
  young: {
    freeUntilAge: 30,
    etfStarterCredit: 150,
    etfRequiredMonths: 24,
    etfMonthlyMinimum: 25,
    moneyStartMinutes: 30,
  },
  family: {
    familyBonusRate: 0.1,
    familyBonusExampleLoan: 300000,
    familyBonusExampleYears: 10,
    familyBonusExampleMonthly: 25,
    familyBonusExampleTotal: 3000,
    starterCredit: 25,
    requiredSavingsRuns: 6,
    savingsWindowMonths: 12,
    financeCheckMinutes: 45,
  },
  best: {
    goldCardAnnualFee: 84,
    goldCardHalfRefundSpend: 4000,
    goldCardFullRefundSpend: 8000,
    goldCardInsuranceCount: 5,
    retirementCheckMinutes: 60,
    yearsToRetirement: 10,
    energyAdviceReimbursement: 150,
  },
};

export function cashRate(tier) {
  return (Math.round(productTerms.cash.benchmark.annualRate * 100) + Math.round((tier?.cashRateBonus ?? 0) * 100)) / 100;
}
