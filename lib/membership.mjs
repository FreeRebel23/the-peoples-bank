import { productTerms } from "./terms.mjs";

export const sharePrice = 100;

export const tiers = [
  { name: "Member", shares: 1, budget: 60, cashRateBonus: 0, directOrderFee: productTerms.direct.orderFee, freeOrdersPerMonth: 0, accountService: "" },
  { name: "Member+", shares: 10, budget: 150, cashRateBonus: 0.15, directOrderFee: 0.5, freeOrdersPerMonth: 0, accountService: "Ein persönlicher Finanzcheck von 30 Minuten pro Jahr" },
  { name: "Signature", shares: 50, budget: 350, cashRateBonus: 0.30, directOrderFee: 0.5, freeOrdersPerMonth: 5, accountService: "Jährlicher Finanzcheck und Rückruf bis zum nächsten Bankarbeitstag" },
];

export const salaryBudgetBonus = 30;

export const perks = {
  mobility: { label: "Bahn & Leihrad", description: "Bahnfahrkarten und Fahrradmiete", cost: 25 },
  sport: { label: "Sport", description: "Fitnessstudio, Sportverein oder Kurs", cost: 35 },
  family: { label: "Familie & Kultur", description: "Eintritt für Museum, Zoo oder Theater", cost: 40 },
  travel: { label: "Reisen", description: "Gepäck und Sitzplatzreservierungen", cost: 70 },
  stay: { label: "Übernachten", description: "Hotel oder Ferienwohnung", cost: 100 },
  learning: { label: "Finanzbildung", description: "Finanzkurse und Fachbücher", cost: 45 },
  carsharing: { label: "Carsharing", description: "Fahrt- und Mietkosten", cost: 65 },
};

export function calculateOwnership({ current, goal, monthly, dividends }) {
  const missing = Math.max(0, goal - current);
  const required = missing * sharePrice;
  const remaining = Math.max(0, required - dividends);
  const months = remaining === 0 ? 0 : monthly > 0 ? Math.ceil(remaining / monthly) : null;
  return { missing, required, remaining, months };
}

export function calculateBudget(tierIndex, salary, selected) {
  const budget = tiers[tierIndex].budget + (salary ? salaryBudgetBonus : 0);
  const used = Object.entries(perks).reduce((sum, [id, perk]) => sum + (selected.includes(id) ? perk.cost : 0), 0);
  return { budget, used, remaining: budget - used };
}
