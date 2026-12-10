import { products, type Detail } from "@/lib/content";
import { euro, percent } from "@/lib/format";
import { salaryBudgetBonus, tiers } from "@/lib/membership.mjs";
import { links, path } from "@/lib/site";
import { cashRate, productTerms } from "@/lib/terms.mjs";

export function ProductTerms({ detail }: { detail: Detail }) {
  const { everyday, cash, direct, personal, home, kids, future } = productTerms;
  switch (detail) {
    case products.everyday:
      return <aside className="terms theme--sage">
        <strong>{euro(0)} Kontoführung ab {euro(everyday.salaryThreshold)} Gehalt im Monat</strong>
        <p>Sonst zahlst du {euro(everyday.monthlyFee)} monatlich. Eine Debitkarte pro Kontoinhaber und ein Gemeinschaftskonto sind inklusive.</p>
        <p>Als Mitglied erhältst du {euro(salaryBudgetBonus)} zusätzliches Vorteilsbudget pro Kalenderjahr, wenn in den letzten drei Kalendermonaten jeweils mindestens {euro(everyday.salaryThreshold)} Gehalt eingegangen sind.</p>
      </aside>;
    case products.cash:
      return <aside className="terms theme--peach">
        <strong>{percent(cash.annualRate, 2)} p. a. variabel auf Guthaben bis {euro(cash.interestLimit)}</strong>
        <p>{tiers[1].name} erhält {percent(cashRate(tiers[1]), 2)}, {tiers[2].name} {percent(cashRate(tiers[2]), 2)} p. a. Für Guthaben über {euro(cash.interestLimit)} fallen auf den übersteigenden Betrag keine Zinsen an. Die Kontoführung kostet {euro(0)}.</p>
        <p>Bei konstant {euro(cash.interestExampleBalance)} und unverändertem Basiszins erhältst du für ein Jahr {euro(cash.interestExampleBalance * cash.annualRate / 100)} brutto.</p>
      </aside>;
    case products.direct:
      return <aside className="terms theme--sage">
        <strong>{euro(0)} Depotführung · {euro(direct.orderFee)} pro Einzelorder</strong>
        <p>Sparpläne ab {euro(direct.monthlySavingsMinimum)} monatlich haben kein Ausführungsentgelt. Produktkosten und gegebenenfalls Handelsplatzentgelte fallen separat an.</p>
        <p>{tiers[1].name} zahlt {euro(tiers[1].directOrderFee)} pro Einzelorder. {tiers[2].name} zahlt für die ersten {tiers[2].freeOrdersPerMonth} Einzelorders pro Kalendermonat {euro(0)}, danach {euro(tiers[2].directOrderFee)} je Order.</p>
      </aside>;
    case products.personal:
      return <aside className="terms theme--lavender">
        <strong>{personal.initialSessionMinutes} Minuten Erstgespräch für {euro(0)}</strong>
        <p>Wenn du ein Depot eröffnest, beträgt das Depotentgelt {percent(personal.annualDepotRate, 2)} p. a. Wir berechnen je Quartal {percent(personal.annualDepotRate / 4, 2)} des Depotwerts zum Quartalsende. Produktkosten fallen separat an.</p>
      </aside>;
    case products.home:
      return <aside className="terms theme--peach">
        <strong>{home.initialSessionMinutes} Minuten Finanzierungsgespräch für {euro(0)}</strong>
        <p>Für Kauf, Neubau und Anschlussfinanzierung kannst du zwischen {home.fixedRateYears[0]}, {home.fixedRateYears[1]} und {home.fixedRateYears[2]} Jahren Zinsbindung wählen. Jährliche Sondertilgungen bis zu {percent(home.annualExtraRepaymentRate)} der ursprünglichen Darlehenssumme sind inklusive.</p>
      </aside>;
    case products.kids:
      return <aside className="terms theme--peach">
        <strong>{euro(0)} für Kinderkonto und JuniorDepot</strong>
        <p>Das Kinderkonto gibt es ab {kids.accountMinimumAge} Jahren, das JuniorDepot ab der Geburt. ETF-Sparpläne starten ab {euro(kids.monthlySavingsMinimum)} im Monat ohne Ausführungsentgelt. Produktkosten fallen separat an.</p>
      </aside>;
    case products.future:
      return <aside className="terms theme--sage">
        <strong>{future.initialSessionMinutes} Minuten Vorsorgegespräch für {euro(0)}</strong>
        <p>Du gehst mit einer Übersicht über deine Einnahmen, Rücklagen und nächsten Schritte aus dem Gespräch. Wenn du anschließend ein Depot mit Beratung eröffnest, gelten die <a href={path(links.personal)}>Konditionen von Invest Personal</a>.</p>
      </aside>;
    default:
      return null;
  }
}
