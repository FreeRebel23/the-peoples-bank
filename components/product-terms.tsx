import { products, type Detail } from "@/lib/content";
import { ecbRateSource } from "@/lib/ecb-rate.mjs";
import { euro, percent } from "@/lib/format";
import { salaryBudgetBonus, tiers } from "@/lib/membership.mjs";
import { links, path } from "@/lib/site";
import { cashRate, lifeTerms, productTerms } from "@/lib/terms.mjs";

export function ProductTerms({ detail }: { detail: Detail }) {
  const { everyday, cash, direct, personal, home, kids, future } = productTerms;
  switch (detail) {
    case products.everyday:
      return <aside className="terms theme--sage">
        <strong>{euro(0)} Kontoführung ab {euro(everyday.salaryThreshold)} Gehalt im Monat</strong>
        <p>Die reguläre Kontogebühr unterhalb der Gehaltsschwelle beträgt {euro(everyday.monthlyFee)} monatlich. Mit dem <a href={path(links.young + "#startvorteil")}>Young Life Startvorteil</a> kostet die Kontoführung bis einschließlich {lifeTerms.young.freeUntilAge} Jahre {euro(0)} – ganz ohne Gehaltseingang. Eine Debitkarte pro Kontoinhaber und ein Gemeinschaftskonto sind inklusive.</p>
        <p>Optional kannst du die <a href={path(links.best + "#goldcard-reiseschutz")}>GoldCard mit {lifeTerms.best.goldCardInsuranceCount} Reiseversicherungen</a> für {euro(lifeTerms.best.goldCardAnnualFee)} im Jahr mit umsatzabhängiger Rückerstattung ergänzen. Als Mitglied erhältst du zudem {euro(salaryBudgetBonus)} zusätzliches Vorteilsbudget pro Kalenderjahr, wenn in den letzten drei Kalendermonaten jeweils mindestens {euro(everyday.salaryThreshold)} Gehalt eingegangen sind.</p>
      </aside>;
    case products.cash:
      return <aside className="terms theme--peach">
        <strong>{percent(cash.benchmark.annualRate, 2)} p. a. variabel auf Guthaben bis {euro(cash.interestLimit)}</strong>
        <p>Der Basiszins entspricht dem <a href={ecbRateSource}>EZB-Einlagensatz</a>. Steigt oder fällt der Einlagensatz, ändert sich dein Guthabenzins um denselben Betrag.</p>
        <p>{tiers[1].name} erhält {tiers[1].cashRateBonus.toLocaleString("de-DE")} Prozentpunkte zusätzlich und damit {percent(cashRate(tiers[1]), 2)} p. a. Für {tiers[2].name} sind es {tiers[2].cashRateBonus.toLocaleString("de-DE")} Prozentpunkte zusätzlich und damit {percent(cashRate(tiers[2]), 2)} p. a.</p>
        <p>Der veröffentlichte Referenzsatz gilt seit <time dateTime={cash.benchmark.effectiveFrom}>{new Intl.DateTimeFormat("de-DE", { dateStyle: "long", timeZone: "UTC" }).format(new Date(cash.benchmark.effectiveFrom))}</time>. Oberhalb von {euro(cash.interestLimit)} bleibt der darüberliegende Betrag unverzinst. Die Kontoführung kostet {euro(0)}.</p>
      </aside>;
    case products.direct:
      return <aside className="terms theme--sage">
        <strong>{euro(direct.depotFee)} Depotführung · {euro(direct.savingsExecutionFee)} Sparplanausführung</strong>
        <p>Eine Onlineorder mit Best Execution kostet {euro(direct.bestExecutionFee)}. Wenn du den Handelsplatz vorgibst, zahlst du {euro(direct.bestExecutionFee)} plus {percent(direct.chosenVenueRate, 2)} des Ordervolumens, maximal {euro(direct.chosenVenueOrderCap)} Orderentgelt.</p>
        <p>An ausländischen Börsen kommt ein Handelsplatzentgelt von {euro(direct.foreignVenueFee)} hinzu. Produktkosten, mögliche Ausgabeaufschläge bei Fondssparplänen und Fremdkosten können zusätzlich anfallen. Mit Young Life gibt es <a href={path(links.young + "#etf-startguthaben")}>{euro(lifeTerms.young.etfStarterCredit)} Startguthaben nach {lifeTerms.young.etfRequiredMonths} ETF-Sparraten</a>.</p>
        <p>Die Konditionen folgen dem <a href={direct.priceList}>Preis- und Leistungsverzeichnis für {direct.underlyingProduct}</a> von GENO Broker.</p>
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
        <p>Mit Family Life erhalten Mitglieder den <a href={path(links.family + "#familybonus")}>Familybonus von {percent(lifeTerms.family.familyBonusRate, 2)} p. a. der Finanzierungssumme</a> als monatlichen Zuschuss in einen Sparplan nach Wahl. Bei einer ausgezahlten Modernisierungsfinanzierung erhalten Mitglieder mit Best Life <a href={path(links.best + "#modernisierungszuschuss")}>bis zu {euro(lifeTerms.best.energyAdviceReimbursement)} zur Energieberatung</a>.</p>
      </aside>;
    case products.kids:
      return <aside className="terms theme--peach">
        <strong>{euro(0)} für Kinderkonto und JuniorDepot</strong>
        <p>Das Kinderkonto gibt es ab {kids.accountMinimumAge} Jahren, das JuniorDepot ab der Geburt. ETF-Sparpläne starten ab {euro(kids.monthlySavingsMinimum)} im Monat ohne Ausführungsentgelt. Produktkosten fallen separat an.</p>
        <p>Mit Family Life bekommt dein Kind <a href={path(links.family + "#junior-startguthaben")}>{euro(lifeTerms.family.starterCredit)} Startguthaben nach {lifeTerms.family.requiredSavingsRuns} Sparraten</a> für sein erstes JuniorDepot.</p>
      </aside>;
    case products.future:
      return <aside className="terms theme--sage">
        <strong>{future.initialSessionMinutes} Minuten Vorsorgegespräch für {euro(0)}</strong>
        <p>Du gehst mit einer Übersicht über deine Einnahmen, Rücklagen und nächsten Schritte aus dem Gespräch. Wenn du anschließend ein Depot mit Beratung eröffnest, gelten die <a href={path(links.personal)}>Konditionen von Invest Personal</a>.</p>
        <p>Best Life bietet dir den <a href={path(links.best + "#ruhestandscheck")}>jährlichen Ruhestandscheck</a> zur Planung deiner Rücklagen und Entnahmen.</p>
      </aside>;
    default:
      return null;
  }
}
