export const sharePrice = 100;

export const tiers = [
  { name: "Member", shares: 1, budget: 60, benefits: ["Exklusive Mitgliederprodukte", "Partnerangebote und Events", "Mitbestimmung und mögliche Dividende"] },
  { name: "Member+", shares: 10, budget: 150, benefits: ["Alle Member-Vorteile", "Zusätzliche Guthabenzins- und Depotvorteile", "Premium-Bankingleistungen"] },
  { name: "Signature", shares: 50, budget: 350, benefits: ["Alle Member+-Vorteile", "Reise- und Lifestyle-Leistungen", "Weitere finanzielle Vorteile und Premium-Service"] },
];

export const salaryBudgetBonus = 30;

export const perks = [
  { id: "mobility", label: "Mobilität", example: "Bahn oder Leihrad", cost: 25 },
  { id: "sport", label: "Sport", example: "Training oder Kurs", cost: 35 },
  { id: "family", label: "Familie & Kultur", example: "Museum oder Familienausflug", cost: 40 },
  { id: "travel", label: "Reisen", example: "Gepäck oder Reisegutschein", cost: 70 },
];

export function calculateOwnership({ current, goal, monthly, dividends }) {
  const missing = Math.max(0, goal - current);
  const required = missing * sharePrice;
  const remaining = Math.max(0, required - dividends);
  const months = remaining === 0 ? 0 : monthly > 0 ? Math.ceil(remaining / monthly) : null;
  return { missing, required, remaining, months };
}

export function calculateBudget(tierIndex, salary, selected) {
  const budget = tiers[tierIndex].budget + (salary ? salaryBudgetBonus : 0);
  const used = perks.filter((perk) => selected.includes(perk.id)).reduce((sum, perk) => sum + perk.cost, 0);
  return { budget, used, remaining: budget - used };
}

export const demoTerms = {
  currency: "EUR",
  cashApr: 2,
  cashExampleBalance: 5000,
  minimumSalary: 1000,
  everydayBaseMonthlyFee: 4.9,
};
