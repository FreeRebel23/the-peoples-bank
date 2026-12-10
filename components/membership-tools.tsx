"use client";

import { useState } from "react";
import { calculateBudget, calculateOwnership, perks, salaryBudgetBonus, sharePrice, tiers } from "@/lib/membership.mjs";
import { productTerms } from "@/lib/terms.mjs";
import { euro } from "@/lib/format";

type NumericKey = "current" | "monthly" | "dividends";
const numberFields: { key: NumericKey; label: string; max: number }[] = [
  { key: "current", label: "Deine vorhandenen Anteile", max: 50 },
  { key: "monthly", label: "Monatlich separat zurücklegen (€)", max: 5000 },
  { key: "dividends", label: "Verfügbare Dividenden einplanen (€)", max: 5000 },
];

export function OwnershipTool() {
  const [values, setValues] = useState({ current: "1", goal: "10", monthly: "75", dividends: "0" });
  const result = calculateOwnership({
    current: Number(values.current), goal: Number(values.goal),
    monthly: Number(values.monthly), dividends: Number(values.dividends),
  });
  const hasInvalidInput = numberFields.some(({ key, max }) => {
    const value = Number(values[key]);
    return values[key] === "" || !Number.isInteger(value) || value < 0 || value > max;
  });

  return (
    <section className="tool-panel theme--sage" id="membership-builder">
      <div>
        <p className="eyebrow">Membership Builder</p>
        <h2>Dein nächster Anteil.</h2>
        <p>Berechne, wie viel du für weitere Geschäftsanteile zurücklegen musst und wann du dein Ziel erreichst.</p>
      </div>
      <div className="tool-fields">
        <label>Zielstufe
          <select value={values.goal} onChange={(event) => setValues({ ...values, goal: event.target.value })}>
            {tiers.map(tier => <option value={tier.shares} key={tier.name}>{tier.name} · {tier.shares} {tier.shares === 1 ? "Anteil" : "Anteile"}</option>)}
          </select>
        </label>
        {numberFields.map(({ key, label, max }) => (
          <label key={key}>{label}
            <input type="number" inputMode="numeric" min={0} max={max} step={1} required value={values[key]}
              onChange={(event) => setValues({ ...values, [key]: event.target.value })} />
          </label>
        ))}
      </div>
      <div className="tool-result" aria-live="polite" aria-atomic="true">
        {hasInvalidInput ? (
          <p>Gib in allen Feldern ganze Zahlen innerhalb der angegebenen Grenzen ein.</p>
        ) : result.missing === 0 ? (
          <p><strong>Ziel bereits erreicht.</strong> Für diese Stufe brauchst du keine weiteren Anteile.</p>
        ) : (
          <>
            <p><strong>{euro(result.remaining)}</strong> noch zurücklegen</p>
            <p>{result.missing === 1 ? "1 weiterer Anteil" : `${result.missing} weitere Anteile`} zu je {euro(sharePrice)} · {euro(result.required)} insgesamt. {result.months === null ? "Ohne monatliche Rücklage lässt sich kein Zielmonat berechnen." : result.months === 0 ? "Deine eingeplanten Mittel reichen bereits aus." : result.months === 1 ? "Mit deiner Rücklage in rund einem Monat erreichbar." : `Mit deiner Rücklage in rund ${result.months} Monaten erreichbar.`}</p>
          </>
        )}
      </div>
      <p className="tool-note">Dividenden sind ungewiss und werden erst nach einem entsprechenden Beschluss verfügbar. Ansparen und Anteilserwerb sind getrennte Schritte. Für die Zeichnung weiterer Anteile brauchst du die Zustimmung der Genossenschaft.</p>
    </section>
  );
}

export function BenefitTool() {
  const [tier, setTier] = useState(0);
  const [salary, setSalary] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const { budget, used, remaining } = calculateBudget(tier, salary, selected);

  return (
    <section className="tool-panel theme--lavender" id="vorteilsbudget">
      <div>
        <p className="eyebrow">Persönliches Vorteilsbudget</p>
        <h2>Was passt zu dir?</h2>
        <p>Wähle die Erstattungen, die du im laufenden Kalenderjahr nutzen möchtest.</p>
      </div>
      <div className="tool-fields">
        <label>Beteiligungsstufe
          <select value={tier} onChange={(event) => setTier(Number(event.target.value))}>
            {tiers.map((item, index) => <option value={index} key={item.name}>{item.name} · {euro(item.budget)}</option>)}
          </select>
        </label>
        <label className="check-label"><input type="checkbox" checked={salary} onChange={(event) => setSalary(event.target.checked)} />
          <span>Everyday als Gehaltskonto<small>+{euro(salaryBudgetBonus)} pro Jahr</small></span>
        </label>
      </div>
      <p className="tool-note">Der Gehaltsbonus gilt nach jeweils mindestens {euro(productTerms.everyday.salaryThreshold)} Gehalt in den letzten drei Kalendermonaten.</p>
      <fieldset className="benefit-choices">
        <legend>Vorteile auswählen</legend>
        <div className="benefit-grid">
          {Object.entries(perks).map(([id, perk]) => (
            <label key={id} className="check-label">
              <input type="checkbox" checked={selected.includes(id)} onChange={(event) => {
                setSelected(items => event.target.checked ? [...items, id] : items.filter(item => item !== id));
              }} />
              <span>{perk.label}<small>{perk.description}</small></span>
              <strong>{euro(perk.cost)}</strong>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="tool-result" aria-live="polite" aria-atomic="true">
        <p><strong>{euro(Math.abs(remaining))}</strong> {remaining < 0 ? "über deinem Jahresbudget" : "noch verfügbar"}</p>
        <p>{euro(used)} von {euro(budget)} verplant. {remaining < 0 && "Passe deine Auswahl an oder wähle eine andere Stufe."}</p>
      </div>
      <p className="tool-note">Jeder Vorteil ist einmal pro Kalenderjahr wählbar. Du erhältst die tatsächlichen Kosten bis zum angegebenen Höchstbetrag gegen Beleg erstattet. Restbeträge verfallen zum Jahresende. Eine Auszahlung des Budgets ist ausgeschlossen.</p>
    </section>
  );
}
